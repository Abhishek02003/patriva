import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";
import TwitterProvider from "next-auth/providers/twitter";
import mongoose from "mongoose";
import User from "@/app/models/User";
import connectDB from "@/db/connectDB";

export const authoptions = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_ID,
      clientSecret: process.env.GOOGLE_SECRET,
    }),
    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
    TwitterProvider({
      clientId: process.env.TWITTER_CLIENT_ID,
      clientSecret: process.env.TWITTER_CLIENT_SECRET,
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile, email, credentials }) {
      await connectDB(); // Ensure DB connection
      if (!user.email) {
        return false; // or throw new Error("Email is required for sign in");
      }

      const currentuser = await User.findOne({ email: user.email });
      if (["google", "github", "twitter"].includes(account.provider)) {
        if (!currentuser) {
          const newuser = new User({
            email: user.email,
            username: user.email.split("@")[0],
          });
          await newuser.save();
          user.name = newuser.username;
        }
      } else {
        if (currentuser) {
          user.name = currentuser.username;
        }
      }
      return true;
    },
    async session({ session, user, token }) {
      await connectDB(); // Ensure DB connection
      const dbuser = await User.findOne({ email: session.user.email });
      if (dbuser) {
        session.user.name = dbuser.username;
      }
      return session;
    },
  },
  // ...existing code...
});
export { authoptions as GET, authoptions as POST };
