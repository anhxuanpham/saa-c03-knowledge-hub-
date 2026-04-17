import { DecisionsView } from "@/components/decisions-view";

export const metadata = { title: "Decision Trees — AWS SAA-C03" };

export default function DecidePage() {
  return (
    <div className="mx-auto max-w-5xl">
      <DecisionsView />
    </div>
  );
}
