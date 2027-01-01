import NextAuth from "next-auth";
import { authConfig } from "./auth.config";
import Credentials from "next-auth/providers/credentials";
// import { connectDB } from "./lib/db";
// import user from "./models/User";
// import bcrypt from "bcryptjs";

import { consumeLoginOtp } from "@/services/otp.service";



export const {handlers,auth,signIn,signOut}=NextAuth({...authConfig , 
       providers:[
         Credentials({
  credentials: { identifier: {}, otp: {} },
  async authorize(creds) {
    const identifier = String(creds?.identifier ?? "");
    const otp = String(creds?.otp ?? "");
    if (!identifier || !/^\d{6}$/.test(otp)) return null;

    const user = await consumeLoginOtp(identifier, otp);
    if (!user) return null;

    return {
      id: user._id.toString(),
      name: user.fullName,
      email: user.email,
      image: user.profilePicture || undefined,
      role: user.role,
    };
  },
}),
       ]
})