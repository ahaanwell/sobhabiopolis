import Link from "next/link";
import PageHero from "@/components/PageHero";
import { buildMetadata } from "@/lib/seo";

const PATH = "/about";
const TITLE = "About Sobha Biopolis | Project Information and Overview";
const DESCRIPTION =
  "Learn about Sobha Biopolis, its Mullur location, apartment configurations, project scale and the information available on this website.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "About Sobha Biopolis",
    "Sobha Biopolis overview",
    "Sobha Biopolis Mullur",
    "Sobha Biopolis project information",
  ],
});

export default function AboutPage() {
  return (
    <main className="w-full bg-white">
      <PageHero title="About" />

      <div className="max-w-5xl mx-auto px-4 md:px-0 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center">
          About Sobha Biopolis
        </h1>

        <div className="space-y-6 text-gray-700 mt-8">
          <p>
            <strong><Link href="/" className="text-blue-800">Sobha Biopolis</Link></strong>{" "}
            is a proposed residential project in Mullur, on
            Ambalipura–Sarjapur Road, East Bangalore. This website provides
            general project information for buyers who want to understand its
            location, apartment options, prices, floor plans, master plan and
            amenities.
          </p>

          <p>
            The project is planned across approximately{" "}
            <strong><Link href="/master-plan" className="text-blue-800">27.64 acres</Link></strong>{" "}
            with <strong>3 residential buildings and 11 wings</strong>. It is
            planned to include approximately <strong>2,285 apartments</strong>{" "}
            in <strong>1, 2, 3 and 4 BHK</strong> configurations.
          </p>

          <p>
            The proposed location is near Kodathi and opposite Wipro SEZ.
            Mullur is connected to Sarjapur Road and nearby areas of East
            Bangalore. The project location may be useful for people working in
            Wipro SEZ, RGA Tech Park, Bellandur and other nearby employment
            areas. Road, railway and metro travel details should be checked
            before planning a visit.
          </p>

          <h2 className="text-xl font-bold text-gray-900">
            Apartment and Project Information
          </h2>
          <p>
            The planned apartment choices include 1 BHK, 2 BHK, 3 BHK and
            4 BHK homes. Some 2, 3 and 4 BHK options may be available in Luxe
            and Grande layouts. Apartment sizes, room arrangements and starting
            prices can differ by configuration. Buyers should compare the
            approved floor plans and the latest cost sheet before selecting a
            unit.
          </p>

          <p>
            The master plan provides information about the residential towers,
            internal roads, open areas, parking and planned community facilities.
            Floor plans explain the layout inside each apartment. The price page
            gives an overview of starting prices and the possible components of
            the total purchase cost.
          </p>

          <h2 className="text-xl font-bold text-gray-900">
            Planned Amenities
          </h2>
          <p>
            The proposed amenity plan includes a clubhouse, gymnasium, indoor
            games, library, swimming pools, sports courts, children&apos;s play
            areas, landscaped parks and outdoor activity spaces. The exact
            amenities, locations and completion status should be confirmed
            through the latest approved plans and official project documents.
          </p>

          <h2 className="text-xl font-bold text-gray-900">
            Information Available on This Website
          </h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Project location and connectivity</li>
            <li>Indicative apartment prices</li>
            <li>Apartment floor plans and sizes</li>
            <li>Master plan and project layout</li>
            <li>Amenities and shared facilities</li>
            <li>Enquiry and site visit information</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900">
            Purpose of This Website
          </h2>
          <p>
            This website is intended to make basic project information easier
            to understand and compare. It does not replace the developer&apos;s
            brochures, RERA records or sale agreement. Images and layouts may
            be illustrative, and visitors should not rely on the website alone
            for final decisions.
          </p>

          <h2 className="text-xl font-bold text-gray-900">
            About SOBHA Limited
          </h2>
          <p>
            SOBHA Limited is identified as the developer of the proposed
            project. Buyers should review the latest official project documents,
            approvals and RERA registration to confirm current details,
            specifications, pricing and possession timelines.
          </p>

          <h2 className="text-xl font-bold text-gray-900">
            Before Booking
          </h2>
          <p>
            Project details, prices and availability shown on this website are
            indicative and may change. Confirm the latest information, total
            cost, payment schedule and project status with the developer or an
            authorised sales team before making a booking.
          </p>

          <h2 className="text-xl font-bold text-gray-900">
            Important Details to Verify
          </h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Current RERA registration and project approvals</li>
            <li>Latest apartment availability and final pricing</li>
            <li>Approved floor plans and apartment carpet areas</li>
            <li>Construction status and possession timeline</li>
            <li>Payment plan and applicable additional charges</li>
            <li>Specifications, maintenance terms and amenity status</li>
          </ul>

          <p>
            For location, price or apartment-plan questions, please visit the{" "}
            <Link href="/location" className="text-blue-800">location page</Link>,{" "}
            <Link href="/price" className="text-blue-800">price page</Link>,{" "}
            <Link href="/floor-plans" className="text-blue-800">floor plans page</Link>{" "}
            or <Link href="/contact" className="text-blue-800">contact page</Link>.
          </p>
        </div>
      </div>
    </main>
  );
}
