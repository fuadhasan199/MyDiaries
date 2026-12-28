import { Schema, model, models, type InferSchemaType } from "mongoose";

const noteSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 150 },
    subject: { type: String, required: true, trim: true, maxlength: 60 },
    topic: { type: String, default: "", trim: true, maxlength: 80 },
    chapter: { type: String, default: "", trim: true, maxlength: 80 },
    content: { type: String, default: "", maxlength: 100000 },
    excerpt: { type: String, default: "" },
    tags: { type: [String], default: [] },
    isFavourite: { type: Boolean, default: false },
    isArchived: { type: Boolean, default: false },
    isTrashed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

noteSchema.index({ userId: 1, updatedAt: -1 });
noteSchema.index({ userId: 1, subject: 1 });

export type INote = InferSchemaType<typeof noteSchema>;
export default models.Note ?? model("Note", noteSchema);