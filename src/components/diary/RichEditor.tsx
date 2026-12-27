"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import TextAlign from "@tiptap/extension-text-align";
import Highlight from "@tiptap/extension-highlight";
import { useSyncExternalStore } from "react";

function EditorInner({
  value,
  onChange,
}: {
  value: string;
  onChange: (html: string) => void;
}) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({ link: { openOnClick: false } }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Highlight,
    ],
    content: value,
    immediatelyRender: false,
      shouldRerenderOnTransaction: true,
    editorProps: { attributes: { class: "prose max-w-none min-h-64 p-4 focus:outline-none" } },
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
  });

  if (!editor) return <div className="skeleton h-64 w-full" />;

  const c = () => editor.chain().focus();
  const tools: [string, () => void, boolean][] = [
    ["B", () => c().toggleBold().run(), editor.isActive("bold")],
    ["I", () => c().toggleItalic().run(), editor.isActive("italic")],
    ["U", () => c().toggleUnderline().run(), editor.isActive("underline")],
    ["S", () => c().toggleStrike().run(), editor.isActive("strike")],
    ["H1", () => c().toggleHeading({ level: 1 }).run(), editor.isActive("heading", { level: 1 })],
    ["H2", () => c().toggleHeading({ level: 2 }).run(), editor.isActive("heading", { level: 2 })],
    ["H3", () => c().toggleHeading({ level: 3 }).run(), editor.isActive("heading", { level: 3 })],
    ["• List", () => c().toggleBulletList().run(), editor.isActive("bulletList")],
    ["1. List", () => c().toggleOrderedList().run(), editor.isActive("orderedList")],
    ["❝", () => c().toggleBlockquote().run(), editor.isActive("blockquote")],
    ["Mark", () => c().toggleHighlight().run(), editor.isActive("highlight")],
    ["Left", () => c().setTextAlign("left").run(), editor.isActive({ textAlign: "left" })],
    ["Center", () => c().setTextAlign("center").run(), editor.isActive({ textAlign: "center" })],
    ["Right", () => c().setTextAlign("right").run(), editor.isActive({ textAlign: "right" })],
    ["Undo", () => c().undo().run(), false],
  ];

  return (
    <div className="border border-base-300 rounded-box bg-base-100">
      <div className="flex flex-wrap gap-1 p-2 border-b border-base-300">
        {tools.map(([label, run, active]) => (
          <button
            key={label}
            type="button"
            onClick={run}
            className={`btn btn-xs ${active ? "btn-primary" : "btn-ghost"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <EditorContent editor={editor} /> 
      
    </div>
  );
}
const subscribe = () => () => {};

export default function RichEditor(props: {
  value: string;
  onChange: (html: string) => void;
}) {
  // server এ false, browser এ true, তাই useEditor server এ চলে না
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  if (!mounted) return <div className="skeleton h-64 w-full" />;
  return <EditorInner {...props} />;
}