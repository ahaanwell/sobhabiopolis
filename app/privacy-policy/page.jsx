import Link from "next/link";
import PageHero from "@/components/PageHero";
import { buildMetadata } from "@/lib/seo";

const PATH = "/privacy-policy";
const TITLE = "Privacy Policy | Sobha Biopolis";
const DESCRIPTION =
  "Read the privacy policy for Sobha Biopolis to understand how enquiry information may be collected, used and protected.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "Sobha Biopolis privacy policy",
    "Website privacy policy",
    "Personal data policy",
  ],
});

export default function PrivacyPolicyPage() {
  return (
    <main className="w-full bg-white">
      <PageHero title="Privacy Policy" />

      <div className="max-w-5xl mx-auto px-4 md:px-0 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center">
          Privacy Policy
        </h1>

        <div className="space-y-6 text-gray-700 mt-8">
          <p>
            This Privacy Policy explains how information is collected and used
            when you visit this website or submit an enquiry for Sobha Biopolis.
            By using this website, you agree to the practices described below.
          </p>

          <h2 className="text-xl font-bold text-gray-900">
            Information We May Collect
          </h2>
          <p>
            We may collect the name, email address, mobile number and country
            code entered in enquiry or site visit forms. We may also collect
            basic technical information such as browser type, device type,
            pages visited and approximate usage data.
          </p>

          <h2 className="text-xl font-bold text-gray-900">
            How We Use Your Information
          </h2>
          <p>
            Information submitted through this website may be used to respond
            to enquiries, provide project details, arrange a call or site
            visit, share price or availability updates and improve website
            services.
          </p>

          <h2 className="text-xl font-bold text-gray-900">
            Sharing of Information
          </h2>
          <p>
            Enquiry information may be shared with the website owner,
            authorised sales partners or relevant real estate professionals to
            respond to your request. Information may also be shared when
            required by law or to protect legal rights.
          </p>

          <h2 className="text-xl font-bold text-gray-900">
            Cookies and Website Data
          </h2>
          <p>
            The website may use cookies or similar technologies to understand
            website usage, remember preferences and improve page performance.
            You can manage or block cookies through your browser settings.
            Some website features may not work correctly if cookies are disabled.
          </p>

          <h2 className="text-xl font-bold text-gray-900">
            Data Protection
          </h2>
          <p>
            Reasonable steps are taken to protect submitted information.
            However, no internet transmission or electronic storage method can
            be guaranteed as completely secure. Please avoid submitting
            sensitive financial or identity information through website forms.
          </p>

          <h2 className="text-xl font-bold text-gray-900">
            External Links
          </h2>
          <p>
            This website may contain links to external websites. We do not
            control their content or privacy practices. Please review the
            privacy policy of any external website before sharing information.
          </p>

          <h2 className="text-xl font-bold text-gray-900">
            Your Choices
          </h2>
          <p>
            You may request correction or removal of your submitted enquiry
            information, subject to legal and recordkeeping requirements. You
            may also ask to stop further marketing calls or messages.
          </p>

          <h2 className="text-xl font-bold text-gray-900">
            Policy Updates
          </h2>
          <p>
            This Privacy Policy may be updated when website or legal practices
            change. The most recent version will be available on this page.
          </p>

          <h2 className="text-xl font-bold text-gray-900">
            Contact
          </h2>
          <p>
            For privacy questions or requests about submitted information,
            please use the{" "}
            <Link href="/contact" className="text-blue-800">contact page</Link>.
          </p>

          <p className="text-sm">
            This page provides general privacy information and should be
            reviewed by the website owner for use in the intended jurisdiction.
          </p>
        </div>
      </div>
    </main>
  );
}
