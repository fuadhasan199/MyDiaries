import NoteForm from "@/components/note/NoteForm";

export default function NewNotePage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">New Note</h1>
      <NoteForm />
    </div>
  );
}