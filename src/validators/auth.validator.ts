import z from "zod";

 


 export const registerSchema=z.object({
    fullName: z.string().min(2).max(60),
    username: z.string().min(3).max(20).regex(/^[a-zA-Z0-9_]+$/, "Only letters, numbers, _"),
    email: z.string().email(),
    password: z.string().min(8).max(72),
    confirmPassword: z.string(),
    
    whatsappNumber: z.string().regex(/^8801\d{9}$/).optional().or(z.literal("")),
 }) 
 .refine((d)=>d.password ===d.confirmPassword,{
      path:["confirmPassword"],
      message:"Passwords do not match"
 }) 

 export type RegisterInput= z.infer<typeof registerSchema>