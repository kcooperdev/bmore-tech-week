import { ApplyForm } from "@/components/ApplyForm";
import { speakFields } from "@/lib/involve";
import { pageMeta, site } from "@/lib/site";

export const metadata = pageMeta(
  "Give a Talk",
  "Pitch a workshop or tech talk at Bmore Tech Week across AI, software engineering, product, design, cybersecurity, GovTech, HealthTech, life sciences, and entrepreneurship. Applications close December 30, 2026.",
);

const formats = new Set(["workshop", "techtalk"]);

export default async function SpeakPage({
  searchParams,
}: {
  searchParams: Promise<{ format?: string }>;
}) {
  const params = await searchParams;
  const format = formats.has(params.format ?? "") ? params.format : undefined;

  return (
    <main className="plain-page">
      <div className="page-top">
        <div className="week-wrap speak-flow">
          <header id="main">
            <p className="week-kicker">Applications close December 30, 2026</p>
            <h1>Share the work</h1>
            <p className="plain-lede">
              Pitch a workshop or tech talk for the Bmore Build Summit across artificial
              intelligence, software engineering, product management, UX and design, cybersecurity,
              GovTech, HealthTech, life sciences, and entrepreneurship.
            </p>
          </header>
          <ApplyForm
            endpoint="/api/speakers"
            defaults={format ? { format } : undefined}
            submitLabel="Submit a session proposal"
            successTitle="Thanks. We have your session."
            successBody="We read every application. If it fits a day, we will write you."
            fields={speakFields}
            note={`Speaking at ${site.name} is voluntary. We’re unable to offer speaker fees for the 2027 conference.`}
          />
        </div>
      </div>
    </main>
  );
}
