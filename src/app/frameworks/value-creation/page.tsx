import type { Metadata } from "next";
import { ValueFramework } from "@/components/frameworks/ValueFramework";
import { FrameworkInPractice } from "@/components/frameworks/FrameworkInPractice";
import { Reveal } from "@/components/Reveal";

const description =
  "How the finance function creates value: analysis, planning and control acting through four decision areas.";

export const metadata: Metadata = {
  title: "Value Creation Framework",
  description,
  alternates: { canonical: "/frameworks/value-creation/" },
  openGraph: { url: "/frameworks/value-creation/", title: "Value Creation Framework", description },
};

export default function ValueCreationPage() {
  return (
    <div className="container framework-page">
      <Reveal as="header" className="section-head section-head--center" y="0.25rem">
        <p className="eyebrow eyebrow--center">Framework / Corporate finance</p>
        <h1>How finance creates value</h1>
        <p className="lede">
          The goal sets the test. Three functions act through four decisions. The market keeps
          score, and the score feeds the next round of analysis.
        </p>
        <p className="fine">
          Adapted from Johns Hopkins Carey Business School EMBA coursework, translated for hospital
          finance.
        </p>
      </Reveal>
      <Reveal delay={400}>
        <ValueFramework />
      </Reveal>
      <section className="framework-practice" aria-labelledby="in-practice">
        <Reveal as="header" className="section-head section-head--center" y="0.25rem" onScroll>
          <p className="eyebrow eyebrow--center">In practice</p>
          <h2 id="in-practice">The same loop, every month</h2>
          <p className="lede">
            Analysis feeds the plan, every decision faces one test, and the forecast is read
            against what has already closed.
          </p>
        </Reveal>
        <FrameworkInPractice />
      </section>
    </div>
  );
}
