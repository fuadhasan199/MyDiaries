import { InferSchemaType, model, models, Schema } from "mongoose";

 

 const userSchema = new Schema(
      {
    fullName: { type: String, required: true, trim: true },
    username: { type: String, required: true, unique: true, lowercase: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
     profilePicture: { type: String, default: "" },
      otpHash: { type: String, select: false },
      otpExpires: { type: Date, select: false },
      otpAttempts: { type: Number, default: 0, select: false },
    whatsappNumber: { type: String, default: "" },
    whatsappVisible: { type: Boolean, default: false },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    isBlocked: { type: Boolean, default: false },
      } ,
      {timestamps:true}
 ) 

export type IUser = InferSchemaType<typeof userSchema>;
export default models.User ?? model("User", userSchema);