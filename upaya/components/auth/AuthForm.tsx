"use client";

import Link from "next/link";
import { useState } from "react";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useForm, type UseFormRegister } from "react-hook-form";
import { AuthDto } from "@/lib/dto/auth.dto";

type AuthMode = "register" | "login" | "forgot";
type AuthValues = {
  mode: AuthMode;
  fullName: string;
  phone: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: "customer" | "provider";
  location: string;
};

const pageCopy: Record<AuthMode, { eyebrow: string; title: string; description: string; button: string }> = {
  register: {
    eyebrow: "YOUR NEIGHBORHOOD, CLOSER",
    title: "Create your account",
    description: "Good work starts with a good connection.",
    button: "Create account",
  },
  login: {
    eyebrow: "WELCOME BACK",
    title: "Sign in to Upaya",
    description: "Your local help is just a little closer.",
    button: "Sign in",
  },
  forgot: {
    eyebrow: "WE’VE GOT YOU",
    title: "Reset your password",
    description: "Enter the email you used to join. We’ll get you back on your way.",
    button: "Send reset link",
  },
};

function Brand() {
  return <Link aria-label="Upaya home" className="brand brand-light" href="/"><span className="brand-mark">u</span><span>upaya</span></Link>;
}

function Field({
  id,
  label,
  type = "text",
  placeholder,
  error,
  autoComplete,
  register,
}: {
  id: keyof AuthValues;
  label: string;
  type?: string;
  placeholder: string;
  error?: string;
  autoComplete?: string;
  register: UseFormRegister<AuthValues>;
}) {
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <input
        aria-describedby={error ? `${id}-error` : undefined}
        aria-invalid={Boolean(error)}
        autoComplete={autoComplete}
        id={id}
        placeholder={placeholder}
        type={type}
        {...register(id)}
      />
      {error && <span className="field-error" id={`${id}-error`}>{error}</span>}
    </div>
  );
}

export default function AuthForm({ mode }: { mode: AuthMode }) {
  const [submitted, setSubmitted] = useState(false);
  const copy = pageCopy[mode];
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<AuthValues>({
    resolver: classValidatorResolver(AuthDto),
    mode: "onTouched",
    defaultValues: {
      mode,
      fullName: "",
      phone: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "customer",
      location: "",
    },
  });

  function onValidSubmit() {
    setSubmitted(true);
    window.alert("Ready to send to backend");
  }

  return (
    <main className="auth-page">
      <aside className="auth-aside">
        <Brand />
        <div className="auth-aside-copy">
          <span className="aside-spark">✳</span>
          <p className="aside-kicker">{mode === "login" ? "A LITTLE CLOSER TO HOME" : "GOOD WORK, GOOD PEOPLE"}</p>
          <h1>{mode === "login" ? <>Your local help<br />is closer than<br />you think.</> : <>Good work starts<br />with a good<br />connection.</>}</h1>
          <p className="aside-description">Discover trusted people and helpful services, right in your own neighborhood.</p>
          <div className="aside-location"><span>⌖</span> Made for the neighborhoods of Nepal</div>
        </div>
        <div className="aside-bottom"><span>UPAYA COMMUNITY</span><span>THERE WHEN YOU NEED US</span></div>
        <div className="aside-decoration aside-decoration-one" />
        <div className="aside-decoration aside-decoration-two" />
      </aside>

      <section className="auth-main">
        <div className="auth-topline">
          <Link className="back-home" href="/">← <span>Back to home</span></Link>
          {mode !== "forgot" && <p>{mode === "register" ? "Already a member?" : "New to Upaya?"} <Link href={mode === "register" ? "/login" : "/register"}>{mode === "register" ? "Sign in" : "Create account"}</Link></p>}
        </div>
        <div className="auth-form-wrap">
          <div className="auth-heading">
            <p className="form-eyebrow">{copy.eyebrow}</p>
            <h2>{copy.title}</h2>
            <p>{copy.description}</p>
          </div>
          <form noValidate onChange={() => setSubmitted(false)} onSubmit={handleSubmit(onValidSubmit)}>
            {mode === "register" && <>
              <fieldset className="role-picker">
                <legend>I’m here as a...</legend>
                <label className="role-option">
                  <input defaultChecked name="role-choice" onChange={() => setValue("role", "customer", { shouldValidate: true })} type="radio" />
                  <span className="role-icon">♡</span>
                  <span><b>Customer</b><small>Find trusted local help</small></span>
                  <span className="role-check">✓</span>
                </label>
                <label className="role-option">
                  <input name="role-choice" onChange={() => setValue("role", "provider", { shouldValidate: true })} type="radio" />
                  <span className="role-icon">✦</span>
                  <span><b>Service provider</b><small>Offer your skills nearby</small></span>
                  <span className="role-check">✓</span>
                </label>
              </fieldset>
              <input type="hidden" {...register("role")} />
              <div className="form-row">
                <Field autoComplete="name" error={errors.fullName?.message} id="fullName" label="Full name" placeholder="Your name" register={register} />
                <Field autoComplete="tel" error={errors.phone?.message} id="phone" label="Phone number" placeholder="+977 98..." register={register} />
              </div>
            </>}

            <Field autoComplete="email" error={errors.email?.message} id="email" label="Email address" placeholder="you@example.com" register={register} type="email" />

            {mode !== "forgot" && <div className={mode === "register" ? "form-row" : ""}>
              <Field autoComplete={mode === "login" ? "current-password" : "new-password"} error={errors.password?.message} id="password" label="Password" placeholder="At least 8 characters" register={register} type="password" />
              {mode === "register" && <Field autoComplete="new-password" error={errors.confirmPassword?.message} id="confirmPassword" label="Confirm password" placeholder="Enter it again" register={register} type="password" />}
            </div>}

            {mode === "register" && <div className="form-field">
              <label htmlFor="location">Your area</label>
              <select aria-invalid={Boolean(errors.location)} id="location" {...register("location")}>
                <option value="">Select your neighborhood</option>
                <option value="Kathmandu">Kathmandu</option>
                <option value="Lalitpur">Lalitpur</option>
                <option value="Bhaktapur">Bhaktapur</option>
                <option value="Pokhara">Pokhara</option>
                <option value="Other">Somewhere else in Nepal</option>
              </select>
              {errors.location && <span className="field-error">{errors.location.message}</span>}
            </div>}

            {mode === "login" && <div className="form-options">
              <label className="remember-check"><input type="checkbox" /> <span>Keep me signed in</span></label>
              <Link href="/forget-password">Forgot password?</Link>
            </div>}
            {mode === "register" && <p className="terms-note">By continuing, you agree to our <a href="#terms">Terms</a> and <a href="#privacy">Privacy Policy</a>.</p>}

            <button className="button button-dark submit-button" disabled={isSubmitting} type="submit">{isSubmitting ? "Please wait..." : copy.button}<span>→</span></button>
            {submitted && <p aria-live="polite" className="success-message"><span>✓</span> Ready to send to backend. Your form is valid.</p>}
            {mode === "forgot" && <p className="form-footnote">For this demo, a reset email is not sent to a real address.</p>}
          </form>
        </div>
        <div className="auth-footer"><span>© 2025 Upaya</span><span>Made for neighbors, by neighbors <b>♡</b></span></div>
      </section>
    </main>
  );
}
