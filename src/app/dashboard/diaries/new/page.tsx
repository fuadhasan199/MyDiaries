import DiaryForm from "@/components/diary/DiaryForm";


export default function NewDiaryPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">New Diary</h1>
      <DiaryForm/>
    </div>
  );
}