"use client"; // Needed because usePathname is a client hook
import React from "react";
import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const { data: session } = useSession();
  const pathname = usePathname(); // Get current route

  const isActive = (path) => pathname === path;

  // safe user path (will be undefined if no session or no name)
  const userPath = session?.user?.name ? `/${session.user.name}` : null;

  return (
    <nav className="fixed top-0 left-0 w-full bg-black/80 backdrop-blur-md border-b border-gray-800 text-white flex items-center justify-between px-10 h-16 z-50">
      <div className="font-bold text-2xl text-blue-400 tracking-wide">Patriva</div>

      <div className="flex gap-6 items-center">
        <ul className="flex gap-6 text-gray-300">
          <Link href={"/"}>
            <li className={`cursor-pointer transition-colors relative ${isActive("/") ? "text-blue-400 font-semibold" : "hover:text-white"}`}>
              Home
              {isActive("/") && <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-blue-400 rounded" />}
            </li>
          </Link>

          <Link href={"/about"}>
            <li className={`cursor-pointer transition-colors relative ${isActive("/about") ? "text-blue-400 font-semibold" : "hover:text-white"}`}>
              About
              {isActive("/about") && <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-blue-400 rounded" />}
            </li>
          </Link>

          {session && (
            <Link href={"/dashboard"}>
              <li className={`cursor-pointer transition-colors relative ${isActive("/dashboard") ? "text-blue-400 font-semibold" : "hover:text-white"}`}>
                Dashboard
                {isActive("/dashboard") && <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-blue-400 rounded" />}
              </li>
            </Link>
          )}

          {userPath && (
            <Link href={userPath}>
              <li className={`cursor-pointer transition-colors relative ${isActive(userPath) ? "text-blue-400 font-semibold" : "hover:text-white"}`}>
                Your page
                {isActive(userPath) && <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-blue-400 rounded" />}
              </li>
            </Link>
            
            
          )}
        </ul>

        {session ? (
          <button onClick={() => signOut()} className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 shadow-md shadow-blue-700/40 transition-all text-sm">
            Sign out
          </button>
        ) : (
          <Link href={"/login"}>
            <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 shadow-md shadow-blue-700/40 transition-all text-sm">
              Login
            </button>
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;