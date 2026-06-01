"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { activities, districts } from "@/lib/data";
import {
  createRegistration,
  isUsernameAvailable,
  isValidUsername,
  normalizeUsername,
  startPayment,
  type RegistrationPayload,
} from "@/lib/candidateService";

export function RegistrationForm() {
  const searchParams = useSearchParams();
  const initialDistrict = searchParams.get("district") || "";
  const initialActivity = searchParams.get("activity") || "";
  const [username, setUsername] = useState("");
  const [usernameState, setUsernameState] = useState<"idle" | "ok" | "bad">("idle");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  const usernameMessage = useMemo(() => {
    if (!username) return "Use 4-20 letters, numbers, or underscores.";
    if (usernameState === "ok") return "Username available.";
    if (usernameState === "bad") return "This username cannot be used.";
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
    }, 280);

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
      const form = event.currentTarget;
      const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
      const payload = data as RegistrationPayload;
      const registration = await createRegistration(payload);
      const paymentMessage = await startPayment(registration.id, registration.fee, {
        name: payload.fullName,
        email: payload.email,
        phone: payload.phone,
      });
      setStatus(paymentMessage);
      form.reset();
      setUsername("");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="registration-form" onSubmit={onSubmit}>
      <div className="form-grid">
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
          <span className={`field-note ${usernameState}`}>{usernameMessage}</span>
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          Phone
          <input name="phone" type="tel" pattern="[0-9]{10}" placeholder="10 digit number" required />
        </label>
        <label>
          Password
          <input name="password" type="password" autoComplete="new-password" minLength={8} required />
        </label>
        <label>
          Date of birth
          <input name="dob" type="date" required />
        </label>
        <label>
          Gender
          <select name="gender" required defaultValue="">
            <option value="" disabled>
              Select
            </option>
            <option>Female</option>
            <option>Male</option>
            <option>Non-binary</option>
            <option>Prefer not to say</option>
          </select>
        </label>
        <label>
          District
          <select name="district" required defaultValue={initialDistrict}>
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
          Activity
          <select name="activity" required defaultValue={initialActivity}>
            <option value="" disabled>
              Select activity
            </option>
            {activities.map((activity) => (
              <option key={activity.id} value={activity.id}>
                {activity.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Emergency contact
          <input name="emergency" type="tel" pattern="[0-9]{10}" placeholder="10 digit number" required />
        </label>
        <label>
          Government ID number
          <input name="idNumber" required />
        </label>
        <label className="wide">
          Candidate statement
          <textarea
            name="bio"
            rows={4}
            maxLength={360}
            placeholder="Why should you represent your district?"
            required
          />
        </label>
      </div>

      <aside className="payment-card">
        <p className="eyebrow">Entry fee</p>
        <strong>Rs 999</strong>
        <p>
          Includes qualifier access, digital admit card, district ranking profile, and
          finale eligibility if selected in the top 10.
        </p>
        <button className="primary-button compact" type="submit" disabled={busy}>
          {busy ? "Processing" : "Continue"}
        </button>
        <span className="form-status">{status}</span>
      </aside>
    </form>
  );
}
