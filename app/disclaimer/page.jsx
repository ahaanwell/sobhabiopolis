import Link from "next/link";
import PageHero from "@/components/PageHero";
import { buildMetadata } from "@/lib/seo";

const PATH = "/disclaimer";
const TITLE = "Disclaimer | Sobha Biopolis";
const DESCRIPTION =
  "Read the disclaimer for Sobha Biopolis project information, prices, images, availability and website content.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "Sobha Biopolis disclaimer",
    "Website disclaimer",
    "Project information disclaimer",
  ],
});

export default function DisclaimerPage() {
  return (
    <main className="w-full bg-white">
      <PageHero title="Disclaimer" />

      <div className="max-w-5xl mx-auto px-4 md:px-0 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center">
          Disclaimer
        </h1>

        <div className="space-y-6 text-gray-700 mt-8">
          <p>
            The information on this website is provided for general project
            awareness and should not be treated as an offer, promise or
            guarantee. Visitors should verify all details directly with the
            developer or authorised sales representatives.
          </p>

          <h2 className="text-xl font-bold text-gray-900">
            Project Information
          </h2>
          <p>
            Information about Sobha Biopolis, including location, apartment
            configurations, sizes, prices, amenities, master plan, status,
            approvals and possession timelines, may change. The latest accurate
            details should be confirmed through official project documents,
            RERA records and the developer.
          </p>

          <h2 className="text-xl font-bold text-gray-900">
            Images and Illustrations
          </h2>
          <p>
            Images, photographs, plans and videos shown on this website are for
            illustration and presentation purposes only. They may include
            artist impressions, conceptual views or edited representations and
            may not show the completed project or exact final specifications.
          </p>

          <h2 className="text-xl font-bold text-gray-900">
            Prices and Availability
          </h2>
          <p>
            Prices, payment plans, offers and apartment availability are
            indicative and subject to change without notice. Taxes, statutory
            charges, registration expenses, parking, maintenance deposits and
            other applicable costs may be additional. Buyers should request and
            review the final cost sheet and agreement.
          </p>

          <h2 className="text-xl font-bold text-gray-900">
            RERA and Approvals
          </h2>
          <p>
            Buyers should independently verify RERA registration, approvals,
            building permissions and project documents with the Karnataka RERA
            authority and the developer. Website content does not confirm
            registration or approval status.
          </p>

          <h2 className="text-xl font-bold text-gray-900">
            Distances and Connectivity
          </h2>
          <p>
            Distances and travel times are approximate and may vary depending
            on the route, traffic, road conditions and source of information.
            Metro, railway and infrastructure projects described as proposed or
            under construction may change or remain subject to approvals.
          </p>

          <h2 className="text-xl font-bold text-gray-900">
            No Professional Advice
          </h2>
          <p>
            Website content is general information and does not replace legal,
            financial or investment advice. Buyers should consult appropriate
            professionals and make independent decisions based on verified
            information.
          </p>

          <h2 className="text-xl font-bold text-gray-900">
            External Information
          </h2>
          <p>
            External links and third-party information are provided for
            convenience. We do not control or guarantee the accuracy or
            availability of external websites or content.
          </p>

          <h2 className="text-xl font-bold text-gray-900">
            Limitation of Responsibility
          </h2>
          <p>
            We do not guarantee that website content is complete, current or
            error-free. We are not responsible for decisions made based solely
            on the information displayed on this website.
          </p>

          <h2 className="text-xl font-bold text-gray-900">
            Contact
          </h2>
          <p>
            For questions or to request current project information, please use
            the <Link href="/contact" className="text-blue-800">contact page</Link>.
          </p>

          <p className="text-sm">
            This disclaimer should be reviewed and updated by the website owner
            to ensure it matches the applicable business and legal arrangements.
          </p>
        </div>
      </div>
    </main>
  );
}
