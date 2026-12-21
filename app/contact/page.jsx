import Link from "next/link";
import LeadForm from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import { buildMetadata } from "@/lib/seo";

const PATH = "/contact";
const TITLE = "Contact Sobha Biopolis | Enquire About Price and Site Visit";
const DESCRIPTION =
  "Contact Sobha Biopolis for apartment prices, floor plans, project details and site visit information at Mullur, Sarjapur Road, Bangalore.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "Contact Sobha Biopolis",
    "Sobha Biopolis enquiry",
    "Sobha Biopolis site visit",
    "Sobha Biopolis price enquiry",
    "Sobha Biopolis Mullur",
  ],
});

export default function ContactPage() {
  return (
    <main className="w-full bg-white">
      <PageHero title="Contact" />

      <div className="max-w-5xl mx-auto px-4 md:px-0 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center">
          Contact Sobha Biopolis
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-8 items-start">
          <div className="space-y-5 text-gray-700">
            <p>
              Contact us for information about <strong><Link href="/" className="text-blue-800">Sobha Biopolis</Link></strong>,
              <strong><Link href="/price" className="text-blue-800"> apartment prices</Link></strong>,
              available configurations, <strong><Link href="/floor-plans" className="text-blue-800">floor plans</Link></strong>
              and site visits. The project is planned on <strong><Link href="/location" className="text-blue-800">Ambalipura–Sarjapur Road, Mullur, Bangalore</Link></strong>.
            </p>

            <p>
              Share your preferred <strong>1, 2, 3 or 4 BHK apartment</strong> type and your contact details.
              Our sales team can help you with project information, the latest
              price list and the next available site visit.
            </p>

            <h2 className="text-xl font-bold text-gray-900">
              Project Enquiries
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Apartment price and cost sheet details</li>
              <li>Floor plans and available configurations</li>
              <li>Project location and nearby facilities</li>
              <li>Site visit scheduling</li>
              <li>Booking process and payment information</li>
            </ul>

            <h2 className="text-xl font-bold text-gray-900">
              Project Location
            </h2>
            <p>
              Ambalipura–Sarjapur Road, near Kodathi, opposite Wipro SEZ,
              Mullur, Bengaluru, Karnataka 560035.
            </p>

            <p className="text-sm">
              Project details, prices and availability are indicative and may
              change. Please confirm the latest information with the developer
              or authorised sales team before booking.
            </p>
          </div>

          <div className="flex justify-center lg:justify-end">
            <LeadForm />
          </div>
        </div>
      </div>
    </main>
  );
}
