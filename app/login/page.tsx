import AuthSubmit from "@/components/AuthSubmit";
import Link from "next/link";
import { redirect } from "next/navigation";
import { currentProfile } from "@/lib/auth";
import { login } from "@/app/actions";
import Notice from "@/components/Notice";
import PasswordInput from "@/components/PasswordInput";

export default async function Login({ searchParams }: { searchParams: Promise<{ message?: string; error?: string }> }) {
  let profile = null;
  try { profile = await currentProfile(); } catch { redirect("/setup"); }
  if (profile) redirect("/dashboard");
  const params = await searchParams;
  return <div className="auth-card">
    <p className="eyebrow">Connection Stories</p>
    <h1>Welcome to Connection Stories</h1>
    <p>First time here? <Link href="/signup">Create an account</Link> to share and read connection stories.</p>
    <p>Already have an account? Log in below with your email address and password.</p>
    <Notice {...params} />
    <form action={login}>
      <div className="field"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" autoComplete="email" required /></div>
      <div className="field"><label htmlFor="password">Password</label><PasswordInput /></div>
      <AuthSubmit pendingText="Logging in…">Log in</AuthSubmit>
    </form>
    <div className="auth-links"><Link href="/forgot-password">Forgot your password?</Link><Link href="/signup">Create an account</Link><Link href="/verify-email">Resend confirmation email</Link></div>
  </div>;
}
