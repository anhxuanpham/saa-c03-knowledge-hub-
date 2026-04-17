import { ComparisonsView } from "@/components/comparisons-view";

export const metadata = { title: "So sánh dịch vụ — AWS SAA-C03" };

export default function ComparePage() {
  return (
    <div className="mx-auto max-w-6xl">
      <ComparisonsView />
    </div>
  );
}
