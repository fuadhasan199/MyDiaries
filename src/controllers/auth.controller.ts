import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { registerSchema } from "@/validators/auth.validator";
import User from "@/models/User";



export class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

export async function registerUser(input: unknown) {
  const { confirmPassword, password, ...data } = registerSchema.parse(input);
  await connectDB();
  
  const exists = await User.findOne({
    $or: [{ email: data.email.toLowerCase() }, { username: data.username.toLowerCase() }],
  }).lean();
  if (exists) throw new HttpError(409, "Email or username already taken");

  const user = await User.create({ ...data, password: await bcrypt.hash(password, 12) });
  return { id: user._id.toString(), username: user.username, email: user.email };
}