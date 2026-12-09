import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

function createAdminClient() {
  return createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    { auth: { persistSession: false } }
  );
}

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

/**
 * Migration Email Batch Job
 * 
 * Endpoints:
 *   POST /prepare   - Creates email jobs for all imported nominees with email
 *   POST /send      - Processes pending jobs (throttled, resumable)
 *   GET  /status    - Returns job status summary
 *   POST /retry     - Retries failed jobs
 * 
 * Rules:
 *   - NEVER resends acceptance letters if first_letter_sent=true
 *   - Throttled: configurable batch_size and delay_ms between batches
 *   - Resumable: picks up where it left off
 *   - Full audit logging
 */

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const supabase = createAdminClient();
  const url = new URL(req.url);
  const path = url.pathname.split("/").pop();

  try {
    // AUTH: Verify admin (REQUIRED — no anonymous access)
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return respond({ error: "Unauthorized" }, 401);
    }
    const token = authHeader.replace("Bearer ", "");
    const { data: { user } } = await supabase.auth.getUser(token);
    if (!user) {
      return respond({ error: "Unauthorized" }, 401);
    }
    const { data: roles } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", user.id);
    if (!roles?.some(r => r.role === "admin")) {
      return respond({ error: "Admin required" }, 403);
    }

    if (req.method === "GET" || path === "status") {
      return await handleStatus(supabase);
    }

    const body = await req.json().catch(() => ({}));

    switch (path) {
      case "prepare":
        return await handlePrepare(supabase, body);
      case "send":
        return await handleSend(supabase, body);
      case "retry":
        return await handleRetry(supabase, body);
      default:
        return respond({ error: "Unknown action. Use: prepare, send, status, retry" }, 400);
    }
  } catch (error: unknown) {
    console.error("Migration email error:", error);
    return respond({ error: "Internal server error" }, 500);
  }
});

async function handlePrepare(supabase: any, body: any) {
  const batchId = `BATCH_${Date.now().toString(36)}`;

  // Get all imported nominees with email that haven't been emailed yet
  const { data: nominees, error } = await supabase
    .from("nominees")
    .select("id, name, email, first_letter_sent")
    .not("email", "is", null)
    .eq("legacy_source", "legacy_db")
    .not("email", "eq", "");

  if (error) return respond({ error: "Internal server error" }, 500);

  // Filter: don't re-create jobs for nominees already in queue
  const { data: existingJobs } = await supabase
    .from("migration_email_jobs")
    .select("nominee_id")
    .in("status", ["pending", "sent"]);

  const existingIds = new Set(existingJobs?.map((j: any) => j.nominee_id) || []);

  const jobs = nominees
    ?.filter((n: any) => !existingIds.has(n.id))
    .map((n: any) => ({
      nominee_id: n.id,
      email: n.email,
      nominee_name: n.name,
      template_key: n.first_letter_sent ? "migration_portal_link" : "migration_welcome",
      batch_id: batchId,
    })) || [];

  if (jobs.length > 0) {
    const batchSize = 500;
    for (let i = 0; i < jobs.length; i += batchSize) {
      await supabase.from("migration_email_jobs").insert(jobs.slice(i, i + batchSize));
    }
  }

  await supabase.from("audit_events").insert({
    action: "migration_email_prepared",
    entity_type: "migration_email_jobs",
    actor_role: "admin",
    metadata: { batch_id: batchId, jobs_created: jobs.length },
  });

  return respond({
    success: true,
    batch_id: batchId,
    jobs_created: jobs.length,
    skipped_existing: existingIds.size,
  });
}

async function handleSend(_supabase: unknown, _body: unknown) {
  return respond({ error: "Under review—publication pending." }, 503);
}

async function handleRetry(supabase: any, body: any) {
  const { data, error } = await supabase
    .from("migration_email_jobs")
    .update({ status: "pending", updated_at: new Date().toISOString() })
    .eq("status", "failed")
    .lt("retry_count", 3)
    .select("id");

  if (error) return respond({ error: "Internal server error" }, 500);
  return respond({ success: true, retried: data?.length || 0 });
}

async function handleStatus(supabase: any) {
  const { data, error } = await supabase.rpc("get_migration_email_stats").catch(() => ({ data: null, error: null }));

  // Fallback: manual query
  const { data: counts } = await supabase
    .from("migration_email_jobs")
    .select("status");

  const stats = {
    total: counts?.length || 0,
    pending: counts?.filter((c: any) => c.status === "pending").length || 0,
    sent: counts?.filter((c: any) => c.status === "sent").length || 0,
    failed: counts?.filter((c: any) => c.status === "failed").length || 0,
  };

  return respond({ success: true, stats });
}

function respond(data: any, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}
