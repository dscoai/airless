import { useState, type FormEvent } from "react";
import { X, Mail, Chrome, LockKeyhole, UserRound, AlertCircle, LoaderCircle } from "lucide-react";
import { firebaseReady } from "../lib/firebase";
import { registerWithEmail, signInWithEmail, signInWithGoogle } from "../lib/auth";

type Props = { open: boolean; onClose: () => void };
export default function AuthModal({ open, onClose }: Props) {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  if (!open) return null;
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      if (mode === "signup") await registerWithEmail(name.trim(), email.trim(), password);
      else await signInWithEmail(email.trim(), password);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };
  const google = async () => {
    setError("");
    setBusy(true);
    try { await signInWithGoogle(); onClose(); }
    catch (err) { setError(err instanceof Error ? err.message : "Google sign-in couldn't be completed."); }
    finally { setBusy(false); }
  };
  return <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
    <section className="auth-modal">
      <button className="auth-close" onClick={onClose} aria-label="Close"><X size={18}/></button>
      <div className="auth-brand"><span className="brand-dot"/>airless</div>
      <h2>{firebaseReady ? (mode === "signin" ? "Welcome back." : "Make yourself at home.") : "Your account is almost ready."}</h2>
      {!firebaseReady ? <>
        <p className="auth-copy">The sign-in screens and Firebase integration are in place, but this project still needs its Firebase web-app configuration.</p>
        <div className="auth-setup"><b>What needs to happen</b><ol><li>Create a Firebase project.</li><li>Enable Google and Email/Password sign-in.</li><li>Add the six Firebase web config values as environment variables.</li></ol><a href="https://console.firebase.google.com/" target="_blank" rel="noreferrer">Open Firebase Console ↗</a></div>
        <button className="auth-submit" onClick={onClose}>Got it</button>
      </> : <>
        <p className="auth-copy">{mode === "signin" ? "Sign in to pick up where you left off." : "A little corner of the internet, just for you."}</p>
        <button className="google-auth" onClick={google} disabled={busy}><Chrome size={17}/> Continue with Google</button>
        <div className="auth-divider"><span>or use email</span></div>
        <form onSubmit={submit}>
          {mode === "signup" && <label><UserRound size={16}/><input value={name} onChange={e => setName(e.target.value)} placeholder="Your name" required maxLength={40}/></label>}
          <label><Mail size={16}/><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email address" required autoComplete="email"/></label>
          <label><LockKeyhole size={16}/><input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password (at least 6 characters)" required minLength={6} autoComplete={mode === "signin" ? "current-password" : "new-password"}/></label>
          {error && <div className="auth-error"><AlertCircle size={15}/>{error}</div>}
          <button className="auth-submit" type="submit" disabled={busy}>{busy?<LoaderCircle className="spin" size={16}/>:null}{mode === "signin" ? "Sign in" : "Create account"}</button>
        </form>
        <p className="auth-switch">{mode === "signin" ? "New around here?" : "Already have an account?"} <button onClick={() => {setMode(mode === "signin" ? "signup" : "signin");setError("");}}>{mode === "signin" ? "Create an account" : "Sign in"}</button></p>
      </>}
    </section>
  </div>;
}