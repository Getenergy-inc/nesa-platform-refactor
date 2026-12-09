import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

export default function Register() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-charcoal px-4 py-12">
      <Helmet>
        <title>Invitation-only account creation | NESA-Africa</title>
        <meta name="description" content="Account creation is by invitation." />
      </Helmet>
      <section className="w-full max-w-lg space-y-5 rounded-xl border border-gold/30 p-6 text-ivory">
        <h1 className="font-display text-3xl font-bold">Account creation</h1>
        <p>Account creation is by invitation. If you received an authorised invitation, use the secure link provided.</p>
        <div className="flex flex-wrap gap-5">
          <Link className="text-gold underline" to="/login">Sign in</Link>
          <Link className="text-gold underline" to="/contact?topic=technical">Technical support</Link>
        </div>
      </section>
    </main>
  );
}
