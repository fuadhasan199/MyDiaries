import { model, models, Schema,type InferSchemaType } from "mongoose";

const diarySchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 150 },
    content: { type: String, default: "", maxlength: 100000 }, 
    date: { type: Date, default: Date.now },
    category: { type: String, default: "General", trim: true },
    tags: { type: [String], default: [] },
    images: { type: [String], default: [] },
    isFavourite: { type: Boolean, default: false },
    isArchived: { type: Boolean, default: false },
    isTrashed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

diarySchema.index({ userId: 1, date: -1 });

export type IDiary = InferSchemaType<typeof diarySchema>;
export default models.Diary ?? model("Diary", diarySchema);