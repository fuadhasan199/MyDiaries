"use client";

import { useState } from "react";
import {
  AI_FEATURES,
  buildPrompt,
  type FeatureId,
  type NoteInput,
} from "@/services/prompt.service";

const CHATGPT = "https://chatgpt.com/";
const GEMINI = "https://gemini.google.com/app";
const MAX_QUERY = 6000;

export default function AiAssistant({ note }: { note: NoteInput }) {
  const [feature, setFeature] = useState<FeatureId>("explain_bn");
  const [msg, setMsg] = useState("");

  function openChatGPT() {
    const prompt = buildPrompt(feature, note);
    const q = encodeURIComponent(prompt);
    if (q.length <= MAX_QUERY) {
      window.open(`${CHATGPT}?q=${q}`, "_blank", "noopener,noreferrer");
      setMsg("ChatGPT খুলেছে, prompt box এ বসেছে। Send চাপো।");
    } else {
      navigator.clipboard.writeText(prompt).catch(() => {});
      window.open(CHATGPT, "_blank", "noopener,noreferrer");
      setMsg("Note বড়, তাই prompt copy হয়েছে। ChatGPT তে Paste দিয়ে Send চাপো।");
    }
  }

 async function openGemini() {
  const prompt = buildPrompt(feature, note);
  try {
    await navigator.clipboard.writeText(prompt);
    window.open(GEMINI, "_blank", "noopener,noreferrer");
    setMsg("Prompt copy হয়েছে। Gemini তে box এ paste দিয়ে Send চাপো।");
  } catch {
    window.open(GEMINI, "_blank", "noopener,noreferrer");
    setMsg("Copy হয়নি। 'Copy Prompt' button চাপো, তারপর Gemini তে paste করো।");
  }
}

  return (
    <section className="card bg-base-100 shadow mt-8">
      <div className="card-body p-4 space-y-3">
        <h2 className="card-title text-lg">AI Study Assistant</h2>

        <div className="flex flex-wrap gap-2">
          {AI_FEATURES.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFeature(f.id)}
              className={`btn btn-sm ${feature === f.id ? "btn-primary" : "btn-outline"}`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={openChatGPT} className="btn btn-success btn-sm">
            ChatGPT এ খোলো
          </button>
          <button type="button" onClick={openGemini} className="btn btn-info btn-sm">
            Gemini তে খোলো
          </button>
        </div>

        {msg && <p className="text-sm text-success">{msg}</p>}
        <p className="text-xs opacity-60">এই note এর লেখা ওই AI তে পাঠানো হবে।</p>
      </div>
    </section>
  );
}