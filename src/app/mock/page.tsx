import { MockExamView } from "@/components/mock-exam-view";

export const metadata = { title: "Mock Exam — AWS SAA-C03" };

export default function MockPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <MockExamView />
    </div>
  );
}
