import { LimitsView } from "@/components/limits-view";

export const metadata = { title: "Limits & Quotas — AWS SAA-C03" };

export default function LimitsPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <LimitsView />
    </div>
  );
}
