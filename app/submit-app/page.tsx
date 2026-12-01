import { publicOpenGraph } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { DeveloperSubmissionFunnel } from "@/components/developer-submission-funnel";
import { PublicInformationLayout } from "@/components/public-information-layout";

export const metadata: Metadata = {
  title: "Submit a Fitness App | Workout App Index",
  description:
    "Submit your fitness app for free to the normal research queue, or choose optional $20 expedited factual assessment and larger research services.",
  alternates: { canonical: "/submit-app" },
};

// Keep social previews aligned with this page canonical.
metadata.openGraph = publicOpenGraph(String(metadata.title), String(metadata.description), "/submit-app");

export default function SubmitAppPage() {
  return (
    <PublicInformationLayout
      eyebrow="FOR APP DEVELOPERS"
      title="Submit your app"
      introduction="Submitting your app is free. Tell us about your product, then submit to the normal research queue or choose optional expedited assessment and research services."
    >
      <section>
        <h2>Requirements before we can consider it</h2>
        <ol>
          <li>
            The app must be publicly available and usable by people outside
            your company, with a working official website or app store listing.
          </li>
          <li>
            It must help people train or track fitness in a substantive way;
            a landing page or waitlist alone is not enough.
          </li>
          <li>
            Its supported platforms, countries, current price, trial terms,
            and free tier limits must be publicly stated or supplied for review.
          </li>
          <li>
            Provide clear details of its workouts or programs, logging,
            progression, coaching, AI use, and any important equipment needs.
          </li>
          <li>
            Provide a public privacy policy and explain what training or
            health information the app collects and shares.
          </li>
          <li>
            If core features require payment or an account, describe the
            ordinary access path. Do not send passwords through this form.
          </li>
        </ol>
        <p>
          Free submissions enter the normal research queue and are considered as capacity allows.
          They carry no promise of hands-on testing, publication or a response by a specific date.
          After saving your details, choose Submit for free to complete your request.
          Optional expedited factual assessment and profile preparation costs $20.
          Assessment is within five business days once payment, complete information and required access are in place.
          If an app is ineligible or WAI cannot deliver, we refund the fee in full.
          Publication requires source checks and owner approval. Payment has no bearing on findings or finder placement.
          Additional testing, promotional writing and comparison services are
          available by agreement. <Link href="/terms">Read the terms</Link>.
          <Link href="/corrections"> Factual corrections remain free</Link>.
        </p>
      </section>
      <DeveloperSubmissionFunnel />
    </PublicInformationLayout>
  );
}
