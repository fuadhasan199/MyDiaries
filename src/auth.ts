import NextAuth from "next-auth";
import { authConfig } from "./auth.config";
import Credentials from "next-auth/providers/credentials";
import { connectDB } from "./lib/db";
import user from "./models/User";
import bcrypt from "bcryptjs";





export const {handlers,auth,signIn,signOut}=NextAuth({...authConfig , 
       providers:[
          Credentials({
              credentials:{
                  identifier:{},password:{} 
              } , 
               async authorize(creds){
                    const identifier = String(creds?.identifier ?? "").toLowerCase().trim();
                     const password = String(creds?.password ?? ""); 

                     if(!creds?.identifier || !creds?.password) return null 

                     await connectDB() 
                     
                const foundUser = await user.findOne({  $or: [{ email: identifier }, { username: identifier }],}).select("+password");

                  if (!foundUser || foundUser.isBlocked) return null;
                 if (!(await bcrypt.compare(password, foundUser.password))) return null; 

                 return {
                             id: foundUser._id.toString(),
                            name: foundUser.fullName,
                            email: foundUser.email,
                            role: foundUser.role,
                                };


               } 

                
          })
       ]
})