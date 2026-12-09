import { PROGRAMME_IDENTITY, CORRECTIONS_URL, escapeHtml, NOMINATION_REVIEW_NOTICE } from "../_shared/public-email.ts";
// Email dispatcher — drains queued rows from public.notifications via Resend.
//
// Safe when unconfigured: if RESEND_API_KEY is absent it sends nothing and
// simply reports how many emails are waiting, so the rest of the pipeline can
// go live before email delivery is switched on.
//
// Trigger options:
//   - Called by the trusted submission function (POST).
//   - On a schedule via Supabase cron (pg_cron -> net.http_post) or an external
//     scheduler with service authorization, when approved.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function json(status: number, body: unknown) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

const EMAIL_TEMPLATES = ["acceptance_letter", "nomination_received", "webinar_confirmation"];
const BRAND = "#C6A24A"; // NESA gold

function shell(title: string, inner: string): string {
  return `<!doctype html><html><body style="margin:0;background:#0f0f0f;font-family:Georgia,serif;color:#eee;padding:24px">
    <div style="max-width:560px;margin:0 auto;background:#161616;border:1px solid #2a2a2a;border-radius:12px;overflow:hidden">
      <div style="padding:20px 28px;border-bottom:1px solid #2a2a2a">
        <span style="color:${BRAND};font-size:20px;font-weight:bold">NESA-Africa</span>
        <span style="color:#888;font-size:13px"> · ${PROGRAMME_IDENTITY.publicIdentity}</span>
      </div>
      <div style="padding:28px;line-height:1.6;font-size:15px">
        <h1 style="color:${BRAND};font-size:20px;margin:0 0 16px">${escapeHtml(title)}</h1>
        ${inner}
      </div>
      <div style="padding:16px 28px;border-top:1px solid #2a2a2a;color:#666;font-size:12px">
        <p style="margin:0 0 8px;color:${BRAND};font-style:italic">Recognising Africa's Education Enablers<br/>Africa sees you. Africa appreciates you. Africa says thank you.</p>
        New Education Standard Award Africa
      </div>
    </div>
  </body></html>`;
}

function button(url: string, label: string, color: string): string {
  if (typeof url !== "string" || !url.startsWith("https://")) return "";
  return `<a href="${escapeHtml(url)}" style="display:inline-block;padding:12px 22px;margin:6px 8px 6px 0;border-radius:8px;background:${color};color:#111;text-decoration:none;font-weight:bold">${label}</a>`;
}

// deno-lint-ignore no-explicit-any
function render(template: string, subject: string, payload: any): { subject: string; html: string } | null {
  const p = payload ?? {};
  switch (template) {
    case "acceptance_letter":
      return {
        subject: subject || "You have been nominated for " + PROGRAMME_IDENTITY.name,
        html: shell(
          `Review your nomination`,
          `<p>You have been nominated for the <strong>${PROGRAMME_IDENTITY.name}</strong>. Nominee consent. Please choose an option below:</p>
           <p>${button(p.accept_url ?? "#", "Accept nomination", BRAND)} ${button(p.decline_url ?? "#", "Decline", "#444")}</p>
           <p style="color:#999;font-size:13px">This link expires in 14 days. If the buttons do not work, copy this link into your browser:<br>${escapeHtml(p.accept_url)}</p>`,
        ),
      };
    case "nomination_received": {
      const receivedAt = typeof p.received_at === "string" ? new Date(p.received_at) : null;
      if (!receivedAt || Number.isNaN(receivedAt.getTime()) ||
          typeof p.submission_reference !== "string" || !p.submission_reference ||
          typeof p.nominator_consent !== "boolean") return null;
      const date = receivedAt.toLocaleDateString("en-GB", { timeZone: "UTC", dateStyle: "long" });
      return {
        subject: "Nomination received",
        html: shell(
          "Nomination received",
          '<dl><dt>Submission reference</dt><dd>' + escapeHtml(p.submission_reference) + '</dd>' +
          '<dt>Date received (UTC)</dt><dd>' + escapeHtml(date) + '</dd>' +
          '<dt>Nominator consent</dt><dd>' + (p.nominator_consent ? "Recorded" : "Consent pending") + '</dd></dl>' +
          '<p>Next steps</p><ol><li>Completeness and duplicate check</li><li>Identity and contact verification</li><li>Nominee consent</li></ol>' +
          '<p>' + NOMINATION_REVIEW_NOTICE + '</p><p>' +
          button(CORRECTIONS_URL, "Request a correction / withdraw consent / report a concern", BRAND) + '</p>',
        ),
      };
    }
    case "webinar_confirmation":
      return {
        subject: subject || `You're registered — ${p.webinar_title ?? "NESA-Africa Webinar"}`,
        html: shell(
          `You're registered, ${p.full_name ?? "friend"}!`,
          `<p>Thank you for reserving your seat for the pre-award session below. We look forward to hosting you.</p>
           <p style="background:#0f0f0f;border:1px solid #2a2a2a;border-radius:8px;padding:16px">
             <strong style="color:${BRAND}">${escapeHtml(p.webinar_title ?? "NESA-Africa Webinar")}</strong><br>
             <span style="color:#bbb">${escapeHtml(p.webinar_date)}${p.webinar_time ? " · " + escapeHtml(p.webinar_time) : ""}</span>
           </p>
           <p>Add it to your calendar and share with a peer who enables education for all across Africa.</p>
           <p>${button(p.calendar_url ?? "#", "Add to calendar", BRAND)} ${button(p.details_url ?? "#", "Session details", "#444")}</p>
           <p style="color:#999;font-size:13px">Confirmation ID: ${escapeHtml(p.registration_id)}</p>`,
        ),
      };
    default: return null;
  }
}


Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  if (req.method !== "POST") return json(405, { error: "Method not allowed" });
  const serviceRole = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!serviceRole || req.headers.get("Authorization") !== "Bearer " + serviceRole) {
    return json(401, { error: "Unauthorised" });
  }
  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    serviceRole,
    { auth: { persistSession: false } },
  );

  // Pull a batch of queued email notifications.
  const { data: queued, error } = await supabase
    .from("notifications")
    .select("id, template, subject, payload, recipient_email, channels, retry_count")
    .eq("status", "queued")
    .in("template", EMAIL_TEMPLATES)
    .contains("channels", ["email"])
    .not("recipient_email", "is", null)
    .order("created_at", { ascending: true })
    .limit(50);

  if (error) return json(500, { error: "Failed to read notifications", details: error.message });

  const pending = queued?.length ?? 0;

  const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
  const RESEND_FROM = Deno.env.get("RESEND_FROM") || "NESA-Africa <nominations@nesa.africa>";

  if (!RESEND_API_KEY) {
    return json(200, {
      ok: false,
      reason: "RESEND_API_KEY not configured — emails left queued.",
      pending,
    });
  }

  let sent = 0;
  let failed = 0;

  for (const n of queued ?? []) {
    const message = render(n.template, n.subject, n.payload);
    if (!message) {
      await supabase.from("notifications").update({ status: "failed" }).eq("id", n.id);
      failed++;
      continue;
    }
    const { subject, html } = message;
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: RESEND_FROM,
          to: [n.recipient_email],
          subject,
          html,
        }),
      });

      if (res.ok) {
        await supabase
          .from("notifications")
          .update({ status: "sent", sent_at: new Date().toISOString() })
          .eq("id", n.id);
        sent++;
      } else {

        console.error(`Resend failed for ${n.id}:`, res.status);
        await supabase
          .from("notifications")
          .update({ status: "failed", retry_count: (n.retry_count ?? 0) + 1 })
          .eq("id", n.id);
        failed++;
      }
    } catch (e) {
      console.error(`Send error for ${n.id}:`, e);
      await supabase
        .from("notifications")
        .update({ status: "failed", retry_count: (n.retry_count ?? 0) + 1 })
        .eq("id", n.id);
      failed++;
    }
  }

  return json(200, { ok: true, pending, sent, failed });
});
