"use client";

import { useEffect, useMemo, useState } from "react";
import { districts } from "@/lib/data";
import {
  isUsernameAvailable,
  isValidUsername,
  normalizeUsername,
  signInCandidate,
  signUpCandidate,
} from "@/lib/candidateService";

export function SignUpForm() {
  const [username, setUsername] = useState("");
  const [usernameState, setUsernameState] = useState<"idle" | "ok" | "bad">("idle");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  const note = useMemo(() => {
    if (!username) return "Use 4-20 letters, numbers, or underscores.";
    if (usernameState === "ok") return "Username available.";
    if (usernameState === "bad") return "Username unavailable or invalid.";
    return "Checking username...";
  }, [username, usernameState]);

  useEffect(() => {
    let active = true;
    const safe = normalizeUsername(username);

    if (!safe) {
      setUsernameState("idle");
      return;
    }

    if (!isValidUsername(safe)) {
      setUsernameState("bad");
      return;
    }

    const timer = window.setTimeout(async () => {
      const available = await isUsernameAvailable(safe);
      if (active) setUsernameState(available ? "ok" : "bad");
    }, 260);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [username]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setStatus("");

    try {
      const data = Object.fromEntries(new FormData(event.currentTarget).entries()) as Record<string, string>;
      await signUpCandidate({
        fullName: data.fullName,
        username: data.username,
        email: data.email,
        phone: data.phone,
        district: data.district,
        password: data.password,
      });
      setStatus("Account created. Your candidate profile is ready.");
      event.currentTarget.reset();
      setUsername("");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Unable to create account.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="auth-form" onSubmit={onSubmit}>
      <label>
        Full name
        <input name="fullName" autoComplete="name" required />
      </label>
      <label>
        Unique username
        <input
          name="username"
          autoComplete="username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          required
        />
        <span className={`field-note ${usernameState}`}>{note}</span>
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Phone
        <input name="phone" type="tel" pattern="[0-9]{10}" required />
      </label>
      <label>
        Home district
        <select name="district" required defaultValue="">
          <option value="" disabled>
            Select district
          </option>
          {districts.map((district) => (
            <option key={district.slug} value={district.slug}>
              {district.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="new-password" minLength={8} required />
      </label>
      <button className="primary-button compact" disabled={busy}>
        {busy ? "Creating" : "Create account"}
      </button>
      <span className="form-status">{status}</span>
    </form>
  );
}

export function SignInForm() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setStatus("");

    try {
      const data = Object.fromEntries(new FormData(event.currentTarget).entries()) as Record<string, string>;
      await signInCandidate(data.login, data.password);
      setStatus("Signed in. Your candidate profile is active.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Unable to sign in.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="auth-form" onSubmit={onSubmit}>
      <label>
        Email or username
        <input name="login" autoComplete="username" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="current-password" required />
      </label>
      <button className="primary-button compact" disabled={busy}>
        {busy ? "Checking" : "Sign in"}
      </button>
      <span className="form-status">{status}</span>
    </form>
  );
}
