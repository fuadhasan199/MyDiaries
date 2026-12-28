export const AI_FEATURES = [
  {
    id: "explain_bn",
    label: "বাংলায় বিস্তারিত ব্যাখ্যা",
    task: "নিচের note টা সহজ বাংলায় বিস্তারিত ব্যাখ্যা করো। কঠিন শব্দের অর্থ বুঝিয়ে দাও, ইংরেজি technical term গুলো ইংরেজিতেই রাখো।",
  },
  {
    id: "simple",
    label: "একদম সহজ করে বোঝাও",
    task: "নিচের note টা এমনভাবে বোঝাও যেন আমি এই বিষয়ে একদম নতুন। সহজ ভাষা আর দৈনন্দিন জীবনের তুলনা ব্যবহার করো।",
  },
  {
    id: "steps",
    label: "ধাপে ধাপে বোঝাও",
    task: "নিচের note টা ধাপে ধাপে ভেঙে বোঝাও। প্রতিটা ধাপ আগেরটার সাথে কীভাবে যুক্ত তাও বলো।",
  },
  {
    id: "examples",
    label: "উদাহরণসহ ব্যাখ্যা",
    task: "নিচের note এর প্রতিটা গুরুত্বপূর্ণ অংশ বাস্তব উদাহরণসহ বাংলায় ব্যাখ্যা করো।",
  },
  {
    id: "terms",
    label: "Key terms",
    task: "নিচের note থেকে গুরুত্বপূর্ণ term/concept গুলোর তালিকা করো এবং প্রতিটার সংজ্ঞা বাংলায় সহজ করে লেখো।",
  },
  {
    id: "summary",
    label: "সংক্ষেপে summary",
    task: "নিচের note টা বাংলায় সংক্ষেপে summary করো, সবচেয়ে গুরুত্বপূর্ণ পয়েন্টগুলো bullet আকারে দাও।",
  },
] as const;

export type FeatureId = (typeof AI_FEATURES)[number]["id"];

export type NoteInput = {
  title: string;
  subject: string;
  topic?: string;
  chapter?: string;
  content: string;
};

const MAX_CHARS = 12000;

export function htmlToText(html: string) {
  const withBreaks = html.replace(/<\/(p|li|h[1-6]|blockquote)>|<br\s*\/?>/gi, "\n");
  const doc = new DOMParser().parseFromString(withBreaks, "text/html");
  return (doc.body.textContent ?? "").replace(/\n{3,}/g, "\n\n").trim();
}

export function buildPrompt(featureId: FeatureId, note: NoteInput) {
  const feature = AI_FEATURES.find((f) => f.id === featureId)!;
  const meta = [
    `Subject: ${note.subject}`,
    note.topic && `Topic: ${note.topic}`,
    note.chapter && `Chapter: ${note.chapter}`,
  ]
    .filter(Boolean)
    .join("\n");

  return `${feature.task}

Title: ${note.title}
${meta}

--- Note শুরু ---
${htmlToText(note.content).slice(0, MAX_CHARS)}
--- Note শেষ ---`;
}