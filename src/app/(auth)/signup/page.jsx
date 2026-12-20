"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Playfair_Display } from "next/font/google";
import { authClient } from "@/lib/auth-client";

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
});

const SignupPage = () => {
// const {
//     register,
//     handleSubmit,
//     formState: { errors, isSubmitting },
//   } = useForm();

  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    image:"",
    phone: "",
    password: "",
    role: "customer",
  });

  const handleGoogleSignin = async () => {
    const data = await authClient.signIn.social({
      provider: "google",
    });
    console.log(data, "data");
  };

  const handleRegisterFunc = async (data) => {
    console.log(data, "data");

    const { name, email, password, image, phone, role } = data;

    const { data: res, error } = await authClient.signUp.email({
      name, // required
      email, // required
      image,
      phone,
      password, // required
      role,
      // autoSignIn: false,
      callbackURL: "/signin",
    });

    console.log("data:res", res, "Error", error);

    if (error) {
      alert(error.message);
      return;
    }

    if (res) {
      // await authClient.signOut();
      alert("Signup Successful");
      router.push("/signin");
    }
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Design preview only — no accounts or sessions are created.
const handleSubmit = async (e) => {
  e.preventDefault();
  await handleRegisterFunc(form);
};


  const inputClass =
    "w-full rounded-lg border border-[#E4E1DA] bg-white px-4 py-2.5 text-sm text-[#1F1F1B] placeholder:text-[#A3A29B] outline-none transition focus:border-[#1B4B3C] focus:ring-2 focus:ring-[#1B4B3C]/15";

  const labelClass = "mb-1.5 block text-[13px] font-medium text-[#2B2B26]";

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-[#FBF9F3] px-4 py-10">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl border border-[#ECE9E1] bg-white shadow-[0_24px_60px_-32px_rgba(20,35,28,0.35)] md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        {/* ================= LEFT — HERO IMAGE ================= */}
        <div className="relative min-h-[260px] md:min-h-[660px]">
          <Image
            src="/assets/signup-banquet.jpg"
            alt="Elegant catering banquet table dressed with white flowers and candles"
            fill
            sizes="(max-width: 768px) 100vw, 45vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/25 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 p-7 md:p-8">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#E7B24C]">
              Welcome to CaterPro
            </p>
            <h2
              className={`${playfair.className} text-3xl font-bold leading-[1.08] text-white md:text-[40px]`}
            >
              Something worth
              <br />
              gathering for.
            </h2>
          </div>
        </div>

        {/* ================= RIGHT — SIGN UP FORM ================= */}
        <div className="flex flex-col justify-center px-6 py-9 sm:px-10 md:py-12">
          <h1
            className={`${playfair.className} text-[30px] font-bold leading-tight text-[#13251D] md:text-[34px]`}
          >
            Create an account
          </h1>
          <p className="mt-1 text-[13px] text-[#77776F]">
            Design preview only. No accounts or sessions are created.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {/* Full name */}
            <div>
              <label htmlFor="name" className={labelClass}>
                Full name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            {/* Email address */}
            <div>
              <label htmlFor="email" className={labelClass}>
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            {/* Phone (optional) */}
            <div>
              <label htmlFor="phone" className={labelClass}>
                Phone (optional)
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={form.phone}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            {/* Image */}
            <div>
              <label htmlFor="email" className={labelClass}>
               Photo Url
              </label>
              <input
                id="image"
                name="image"
                type="text"
                autoComplete="image"
                value={form.image}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className={labelClass}>
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                placeholder="At least 8 characters"
                value={form.password}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>
            {/* role selection */}
             {/* <fieldset className="fieldset">
              <label className="font-medium">Role Selection</label>
              <select
                {...register("role", { required: "role is required" })}
                className="rounded-2xl border-2 font-bold mr-20 p-2 bg-white w-full"
              >
                <option value="customer">customer</option>
                <option value="owner">owner</option>
              </select>
              {errors.role && (
                <p className="text-red-500">{errors.role.message}</p>
              )}
            </fieldset> */}
             <div>
              <label htmlFor="role" className={labelClass}>
                Role Selection
              </label>
              <select
                id="role"
                name="role"
                value={form.role}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="customer">Customer</option>
                <option value="manager">Manager</option>
                <option value="admin">Admin</option>
              </select>
              {/* {errors.role && (
                <p className="text-red-500">{errors.role.message}</p>
              )} */}
            </div>

            {/* Create Account */}
            <button
              type="submit"
              className="w-full rounded-lg bg-[#1B4B3C] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#163E33] focus:outline-none focus:ring-2 focus:ring-[#1B4B3C]/40 focus:ring-offset-2"
            >
              Create Account
            </button>

            {/* Continue with Google */}
            <button
              type="button"
               onClick={handleGoogleSignin}
              className="w-full rounded-lg border border-[#E4E1DA] bg-white px-4 py-3 text-sm font-medium text-[#1F1F1B] transition hover:bg-[#F7F5EF] focus:outline-none focus:ring-2 focus:ring-[#1B4B3C]/20"
            >
              Continue with Google
            </button>
          </form>

          {/* Already have an account? */}
          <p className="mt-5 text-[13px] text-[#77776F]">
            Already have an account?{" "}
            <Link
              href="/signin"
              className="font-medium text-[#13251D] underline underline-offset-2 hover:text-[#1B4B3C]"
            >
              Sign in
            </Link>
          </p>

          {/* Preview Customer Dashboard */}
          <button
            type="button"
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-[#E4E1DA] bg-white px-4 py-3 text-sm font-medium text-[#1F1F1B] transition hover:bg-[#F7F5EF] focus:outline-none focus:ring-2 focus:ring-[#1B4B3C]/20"
          >
            Preview Customer Dashboard
            <span aria-hidden="true">&rarr;</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
