"use client";
import React, { useState,useEffect } from "react";
import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react"
import { useRouter } from "next/navigation";

const login = () => {
    const { data: session } = useSession()
     const router= useRouter()
  const [showPassword, setShowPassword] = useState(false);

   useEffect(() => {
    if (session) {
      router.push("/");
    }
  }, [session, router]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-0 relative">

      {/* Glassmorphic Login Card */}
      <div className="relative w-full max-w-md bg-black/60 backdrop-blur-md border border-gray-800 rounded-2xl shadow-xl p-8">
        {/* Title */}
        <h1 className="text-3xl font-bold text-center text-blue-400">
          Welcome Back
        </h1>
        <p className="text-gray-400 text-center mt-2">
          Login to your Patriva account
        </p>

        {/* Login Form */}
        <form className="mt-8 space-y-6">
          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              className="mt-2 block w-full px-4 py-2 rounded-lg bg-black/40 border border-gray-700 
                text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              required
            />
          </div>

          {/* Password */}
          <div className="relative">
            <label htmlFor="password" className="block text-sm font-medium text-gray-300">
              Password
            </label>
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              className="mt-2 block w-full px-4 py-2 rounded-lg bg-black/40 border border-gray-700 
                text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-[38px] text-gray-400 hover:text-gray-200 text-sm"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-gradient-to-r from-blue-500 to-blue-700 
              hover:from-blue-600 hover:to-blue-800 shadow-md shadow-blue-700/40 
              transition-all text-white font-medium"
          >
            Login
          </button>
        </form>

        {/* Social Login */}
        <div className="mt-6">
          <p className="text-center text-gray-400 text-sm">Or continue with</p>
          <div className="flex items-center justify-center gap-4 mt-4">
            {/* Google */}
            <button className="p-2 rounded-full bg-black/40 border border-gray-700 hover:bg-gray-800 transition" onClick={()=>{signIn("google")}}>
              <svg className="w-6 h-6" viewBox="0 0 48 48">
                <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.6-6 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C33.6 6.1 29 4 24 4 13 4 4 13 4 24s9 20 20 20c11 0 20-9 20-20 0-1.3-.1-2.5-.4-3.5z"/>
                <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.4 15 18.8 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C33.6 6.1 29 4 24 4c-7.4 0-13.7 4-17.2 10.1z"/>
                <path fill="#4CAF50" d="M24 44c5 0 9.6-1.9 13-5.1l-6-4.9c-2 1.5-4.6 2.5-7 2.5-5.3 0-9.7-3.4-11.3-8l-6.6 5C10.3 39.8 16.7 44 24 44z"/>
                <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-0.8 2.3-2.3 4.2-4.3 5.5l6 4.9c3.5-3.2 5.6-8 5.6-13.4 0-1.3-.1-2.5-.4-3.5z"/>
              </svg>
            </button>

            {/* GitHub */}
            <button  className="p-2 rounded-full bg-black/40 border border-gray-700 hover:bg-gray-800 transition" onClick={()=>{signIn("github")}}>
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.1 3.29 9.4 7.86 10.94.58.1.79-.25.79-.55v-2.06c-3.2.7-3.87-1.54-3.87-1.54-.53-1.34-1.3-1.7-1.3-1.7-1.06-.73.08-.72.08-.72 1.17.08 1.78 1.2 1.78 1.2 1.04 1.77 2.73 1.26 3.4.97.1-.76.41-1.26.74-1.55-2.55-.3-5.23-1.28-5.23-5.7 0-1.26.45-2.28 1.2-3.08-.12-.3-.52-1.5.11-3.13 0 0 .97-.31 3.18 1.18a10.9 10.9 0 012.9-.39c.98 0 1.97.13 2.9.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.63.23 2.83.11 3.13.75.8 1.2 1.82 1.2 3.08 0 4.43-2.69 5.39-5.25 5.67.42.36.79 1.07.79 2.16v3.2c0 .3.2.66.8.55A10.5 10.5 0 0023.5 12c0-6.27-5.23-11.5-11.5-11.5z"/>
              </svg>
            </button>

            {/* Twitter */}
            <button className="p-2 rounded-full bg-black/40 border border-gray-700 hover:bg-gray-800 transition" onClick={()=>{signIn("twitter")}}>
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0022.43.36a9 9 0 01-2.88 1.1A4.51 4.51 0 0016.11 0c-2.5 0-4.52 2.03-4.52 4.52 0 .35.04.7.11 1.03A12.8 12.8 0 013 1.13a4.51 4.51 0 001.39 6.03A4.41 4.41 0 012 6.57v.05c0 2.18 1.55 4 3.61 4.42a4.52 4.52 0 01-2.04.08 4.52 4.52 0 004.22 3.13A9.05 9.05 0 012 19.54 12.77 12.77 0 008.29 21c7.55 0 11.68-6.26 11.68-11.68 0-.18-.01-.36-.02-.54A8.36 8.36 0 0023 3z"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Sign Up Link */}
        <p className="text-center text-gray-400 text-sm mt-6">
          Don’t have an account?{" "}
          <Link href="/register" className="text-blue-400 hover:underline">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
};

export default login;
