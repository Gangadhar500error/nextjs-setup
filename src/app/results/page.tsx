import ResultsClient from './ResultsClient';
export const metadata = {
  title: "Results",
  description: "Case studies and measurable outcomes delivered by LeadsConqr.",
  alternates: { canonical: "/results" },
};
export default function Page() {
  // Render interactive client-side results experience
  return <ResultsClient />;
}


