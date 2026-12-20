/* eslint-disable react/no-unescaped-entities */
import { ExtLink, IntLink } from "./SeoLinks";

import FloorPlanClient from "./FloorPlanClient";

const floorPlans = [
  {
    id: 1,
    label: "1 BHK Floor Plan",
    image: "./images/floorplans/1bhk.webp",
    alt: "Sobha Biopolis 1 BHK floor plan",
  },
  {
    id: 2,
    label: "2 BHK Floor Plan",
    image: "./images/floorplans/2bhk.webp",
    alt: "Sobha Biopolis 2 BHK floor plan",
  },
  {
    id: 3,
    label: "3 BHK Floor Plan",
    image: "./images/floorplans/3bhk.webp",
    alt: "Sobha Biopolis 3 BHK floor plan",
  },
  {
    id: 4,
    label: "4 BHK Floor Plan",
    image: "./images/floorplans/4bhk.webp",
    alt: "Sobha Biopolis 4 BHK floor plan",
  },
];

export default function FloorPlanSection() {
  return (
    <section
      id="floor-plan"
      aria-labelledby="floor-plan-heading"
      className="w-full bg-white pt-14 px-4 md:px-0"
    >
      <div className="max-w-5xl mx-auto">

        <h2
          id="floor-plan-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          Floor Plan
        </h2>

        <div className="w-full h-px bg-gray-200 mb-6" />
        <div className="space-y-6 text-gray-800 mb-6">
  <p>
    <strong><a href="https://www.sobhabiopolis.co.in/floor-plans" className="text-blue-800">Sobha Biopolis Floor Plans</a></strong> showcase the proposed layouts of 1, 2, 3 and 4 BHK apartments, with super built-up areas ranging from <strong>1,071 sq. ft. to 3,429 sq. ft.</strong> The project offers seven apartment configurations, including 2 BHK Luxe and Grande, 3 BHK Luxe and Grande, and 4 BHK Luxe and Grande options. These homes are planned to accommodate different family sizes, with spacious living areas and practical residential layouts.
  </p>

  <p>
    The floor plans help buyers understand the room arrangements, bedroom configurations, living and dining spaces, kitchen areas and balconies. Detailed dimensions, carpet areas, balcony measurements and Vaastu orientations should be verified against the latest official floor plan.
  </p>
</div>

        <ul
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
          aria-label="Sobha Biopolis floor plans"
        >
          {floorPlans.map((plan) => (
            <li
              key={plan.id}
              className="rounded overflow-hidden border border-gray-200 shadow-sm cursor-pointer"
            >
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-gray-100">
                <img
                  src={plan.image}
                  alt={plan.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />

                <FloorPlanClient plan={plan} />
              </div>

              <div className="bg-primary text-white text-center font-semibold text-base md:text-lg py-3 px-4">
                {plan.label}
              </div>
            </li>
          ))}
        </ul>

        <div className="space-y-6 text-gray-800 mt-6">
  <h3 className="text-xl font-bold">Apartment Configurations and Balcony Areas</h3>

  <p>
    The following table provides the available apartment configurations and their super built-up areas. Individual balcony dimensions and carpet areas are subject to confirmation through official floor plan documents.
  </p>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300 text-left">
      <thead className="bg-gray-100">
        <tr>
          <th className="border border-gray-300 p-3">Unit Type</th>
          <th className="border border-gray-300 p-3">Configuration</th>
          <th className="border border-gray-300 p-3">Super Built-up Area (Sq. Ft.)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="border border-gray-300 p-3">1 BHK</td>
          <td className="border border-gray-300 p-3">Standard</td>
          <td className="border border-gray-300 p-3">1,071</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">2 BHK</td>
          <td className="border border-gray-300 p-3">Luxe</td>
          <td className="border border-gray-300 p-3">1,536</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">2 BHK</td>
          <td className="border border-gray-300 p-3">Grande</td>
          <td className="border border-gray-300 p-3">1,714</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">3 BHK</td>
          <td className="border border-gray-300 p-3">Luxe</td>
          <td className="border border-gray-300 p-3">2,214</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">3 BHK</td>
          <td className="border border-gray-300 p-3">Grande</td>
          <td className="border border-gray-300 p-3">2,571</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">4 BHK</td>
          <td className="border border-gray-300 p-3">Luxe</td>
          <td className="border border-gray-300 p-3">3,071</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">4 BHK</td>
          <td className="border border-gray-300 p-3">Grande</td>
          <td className="border border-gray-300 p-3">3,429</td>
        </tr>
      </tbody>
    </table>
  </div>

  <ul className="list-disc space-y-2 pl-6">
    <li>
      <strong>1 BHK Apartments in Mullur:</strong> Compact residential layouts suitable for individuals and smaller households.
    </li>
    <li>
      <strong>2 BHK Apartments on Sarjapur Road:</strong> Two-bedroom homes available in Luxe and Grande configurations for small and growing families.
    </li>
    <li>
      <strong>3 BHK Luxury Apartments:</strong> Spacious three-bedroom options designed for families requiring additional living space.
    </li>
    <li>
      <strong>4 BHK Premium Apartments:</strong> Larger residential layouts suited to bigger families seeking more bedrooms and generous interior areas.
    </li>
  </ul>

  <p>
    Sobha Biopolis offers apartment sizes from 1,071 sq. ft. to 3,429 sq. ft., giving homebuyers several choices within one residential community. The range of configurations accommodates different space requirements, from compact 1 BHK homes to expansive 4 BHK apartments.
  </p>

  <h3 className="text-xl font-bold">1, 2, 3 and 4 BHK Apartments near Ambalipura–Sarjapur Road</h3>

  <p>
    Apartments in East Bangalore are increasingly preferred by professionals and families looking for homes close to employment centres, educational institutions and established social infrastructure. Residential developments around Sarjapur Road, Kodathi, Mullur and Bellandur offer access to several important business and residential destinations.
  </p>

  <p>
    Sobha Biopolis is located near Kodathi, opposite Wipro SEZ, along Ambalipura–Sarjapur Road. Its apartment mix includes compact one-bedroom homes, two-bedroom family apartments and larger three and four-bedroom residences. The project also incorporates a dedicated clubhouse building, four activity blocks and extensive planned green spaces within its 27.64-acre layout.
  </p>

  <h3 className="text-xl font-bold">Core Design: Space Planning and Functionality</h3>

  <p>
    The Sobha Biopolis floor plans offer seven configurations designed around different household requirements. The range of super built-up areas allows buyers to compare apartment sizes and select a layout based on their family size, preferred room arrangements and space requirements.
  </p>

  <p>
    The 1 BHK homes provide a compact residential option, while the 2 BHK Luxe and Grande configurations offer additional space for everyday family living. The 3 BHK and 4 BHK apartments provide larger accommodation options for families requiring extra bedrooms and more spacious interiors.
  </p>

  <p>
    Buyers should compare the carpet area with the super built-up area to understand the actual usable space inside each apartment. Bedroom dimensions, balcony sizes, kitchen layouts, utility areas and circulation spaces should also be checked in the approved floor plans before making a purchase decision.
  </p>

  <h3 className="text-xl font-bold">Best Units for End-Use</h3>

  <p>
    For families planning to purchase a home in Mullur, selecting the right apartment configuration is important for long-term comfort and convenience. Sobha Biopolis offers multiple layouts to accommodate different household sizes and lifestyle preferences.
  </p>

  <p>When evaluating individual apartments, buyers can consider:</p>

  <ul className="list-disc space-y-2 pl-6">
    <li>
      <strong>Floor Preference:</strong> Higher-floor apartments may offer different views of the surrounding neighbourhood, subject to the building orientation and nearby structures.
    </li>
    <li>
      <strong>Natural Lighting:</strong> Check window placement, apartment orientation and the availability of natural daylight in bedrooms and living spaces.
    </li>
    <li>
      <strong>Ventilation:</strong> Review the window arrangements and openings to understand the potential for natural airflow.
    </li>
    <li>
      <strong>Space Requirements:</strong> Compare bedroom sizes, living areas, kitchen arrangements and balcony dimensions across different configurations.
    </li>
    <li>
      <strong>Location Within the Building:</strong> Consider the apartment's position, lift access and proximity to common facilities.
    </li>
  </ul>

  <h3 className="text-xl font-bold">1 BHK Floor Plan</h3>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>SBA:</strong> 1,071 sq. ft.</li>
    <li><strong>Configuration:</strong> One-bedroom residential apartment.</li>
    <li><strong>Starting Price:</strong> ₹1.27 Cr onwards.</li>
    <li><strong>Ideal For:</strong> Individuals, couples and buyers looking for a compact apartment in East Bangalore.</li>
  </ul>

  <h3 className="text-xl font-bold">2 BHK Luxe Floor Plan</h3>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>SBA:</strong> 1,536 sq. ft.</li>
    <li><strong>Configuration:</strong> Two-bedroom Luxe apartment.</li>
    <li><strong>Starting Price:</strong> ₹1.83 Cr onwards.</li>
    <li><strong>Ideal For:</strong> Small families and homebuyers seeking a spacious two-bedroom home near Sarjapur Road.</li>
  </ul>

  <h3 className="text-xl font-bold">2 BHK Grande Floor Plan</h3>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>SBA:</strong> 1,714 sq. ft.</li>
    <li><strong>Configuration:</strong> Two-bedroom Grande apartment with a larger super built-up area than the Luxe option.</li>
    <li><strong>Starting Price:</strong> ₹2.04 Cr onwards.</li>
    <li><strong>Ideal For:</strong> Families looking for additional space within a two-bedroom configuration.</li>
  </ul>

  <h3 className="text-xl font-bold">3 BHK Luxe Floor Plan</h3>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>SBA:</strong> 2,214 sq. ft.</li>
    <li><strong>Configuration:</strong> Three-bedroom Luxe apartment.</li>
    <li><strong>Starting Price:</strong> ₹2.64 Cr onwards.</li>
    <li><strong>Ideal For:</strong> Families requiring three bedrooms and a larger residential layout for everyday comfort.</li>
  </ul>

  <h3 className="text-xl font-bold">3 BHK Grande Floor Plan</h3>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>SBA:</strong> 2,571 sq. ft.</li>
    <li><strong>Configuration:</strong> Three-bedroom Grande apartment with additional super built-up area.</li>
    <li><strong>Starting Price:</strong> ₹3.06 Cr onwards.</li>
    <li><strong>Ideal For:</strong> Larger families looking for more spacious three-bedroom accommodation.</li>
  </ul>

  <h3 className="text-xl font-bold">4 BHK Luxe Floor Plan</h3>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>SBA:</strong> 3,071 sq. ft.</li>
    <li><strong>Configuration:</strong> Four-bedroom Luxe apartment.</li>
    <li><strong>Starting Price:</strong> ₹3.66 Cr onwards.</li>
    <li><strong>Ideal For:</strong> Families who need additional bedrooms and generous residential space.</li>
  </ul>

  <h3 className="text-xl font-bold">4 BHK Grande Floor Plan</h3>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>SBA:</strong> 3,429 sq. ft.</li>
    <li><strong>Configuration:</strong> Four-bedroom Grande apartment and the largest listed configuration in the project.</li>
    <li><strong>Starting Price:</strong> ₹4.08 Cr onwards.</li>
    <li><strong>Ideal For:</strong> Large families seeking an expansive four-bedroom home with a premium living environment.</li>
  </ul>

  <h3 className="text-xl font-bold">Model Apartments: Explore Your Future Home</h3>

  <p>
    Model apartments and walkthrough experiences can help prospective buyers understand the proposed interior layouts and residential specifications of Sobha Biopolis.
  </p>

  <ul className="list-disc space-y-2 pl-6">
    <li>
      <strong>Layout Experience:</strong> Explore the available apartment configurations to understand the arrangement of bedrooms, living areas, dining spaces and kitchens.
    </li>
    <li>
      <strong>Interior Specifications:</strong> Review the proposed flooring, fittings, fixtures and other finishing materials. Marble flooring is specified for the foyer, living, dining, bedrooms and corridors.
    </li>
    <li>
      <strong>Natural Comfort:</strong> Examine window placement, balcony arrangements and ventilation provisions in the selected apartment layout.
    </li>
    <li>
      <strong>Space Assessment:</strong> Compare the different configurations to identify a home that suits your household requirements.
    </li>
  </ul>
</div>

      </div>
    </section>
  );
}