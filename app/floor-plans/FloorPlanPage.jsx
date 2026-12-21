/* eslint-disable react/no-unescaped-entities */

import DownloadActions from "@/components/DownloadActions";
import FloorPlanClient from "@/components/FloorPlanClient";
import PageHero from "@/components/PageHero";
import { ExtLink, IntLink } from "@/components/SeoLinks";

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

function FloorPlanPage() {
  return (
    <>
      <main className="w-full bg-white px-4 md:px-0">
        <div>
          <PageHero title={"Floor Plan"} />
        </div>
        <div className="max-w-5xl mx-auto py-10">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center">
            Sobha Biopolis Floor Plans
          </h1>
          <DownloadActions/>
          <div className="space-y-6 text-gray-800 mt-6">
  <p><strong><a href="https://www.sobhabiopolis.co.in" className="text-blue-800">Sobha Biopolis</a> Floor Plans</strong> will help buyers understand the layout, room arrangement and available apartment configurations in this residential project at <strong><a href="https://www.sobhabiopolis.co.in/location" className="text-blue-800">Mullur, Sarjapur Road, East Bangalore</a></strong>. Developed by <strong>Sobha Limited</strong>, the project is planned across <strong><a href="https://www.sobhabiopolis.co.in/master-plan" className="text-blue-800">27.64 acres</a></strong> with approximately <strong>2,285 apartments</strong>.</p>

  <p>The project is planned to offer <strong>1, 2, 3 and 4 BHK apartments</strong> for individuals, couples and families with different space requirements. The floor plans will show the arrangement of <strong>bedrooms, living and dining areas, kitchen, bathrooms, balconies</strong> and other spaces inside each home.</p>

  <p>The apartment sizes range from <strong>1,071 sq. ft. to 3,429 sq. ft.</strong>, with <strong><a href="https://www.sobhabiopolis.co.in/price" className="text-blue-800">starting prices from ₹1.27 Crore</a></strong>. The proposed possession date is <strong>December 2032</strong>. Buyers can compare the floor plans, apartment sizes and prices to choose a home based on their family size, daily needs and budget.</p>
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
  <h2 className="text-2xl font-bold">Sobha Biopolis Floor Plans Overview</h2>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300 text-left">
      <thead className="bg-gray-100">
        <tr>
          <th className="border border-gray-300 p-3">Floor Plan Detail</th>
          <th className="border border-gray-300 p-3">Information</th>
        </tr>
      </thead>
      <tbody>
        <tr><td className="border border-gray-300 p-3">Project Name</td><td className="border border-gray-300 p-3"><strong>Sobha Biopolis</strong></td></tr>
        <tr><td className="border border-gray-300 p-3">Location</td><td className="border border-gray-300 p-3"><strong>Mullur, Sarjapur Road, Bangalore</strong></td></tr>
        <tr><td className="border border-gray-300 p-3">Builder</td><td className="border border-gray-300 p-3"><strong>Sobha Limited</strong></td></tr>
        <tr><td className="border border-gray-300 p-3">Total Land Area</td><td className="border border-gray-300 p-3"><strong>27.64 Acres</strong></td></tr>
        <tr><td className="border border-gray-300 p-3">Total Units</td><td className="border border-gray-300 p-3"><strong>Approx. 2,285</strong></td></tr>
        <tr><td className="border border-gray-300 p-3">Apartment Types</td><td className="border border-gray-300 p-3"><strong>1, 2, 3 and 4 BHK</strong></td></tr>
        <tr><td className="border border-gray-300 p-3">Apartment Sizes</td><td className="border border-gray-300 p-3"><strong>1,071 to 3,429 sq. ft.</strong></td></tr>
        <tr><td className="border border-gray-300 p-3">Starting Price</td><td className="border border-gray-300 p-3"><strong>₹1.27 Crore onwards</strong></td></tr>
        <tr><td className="border border-gray-300 p-3">Project Type</td><td className="border border-gray-300 p-3"><strong>Premium Residential Apartments</strong></td></tr>
        <tr><td className="border border-gray-300 p-3">Proposed Possession</td><td className="border border-gray-300 p-3"><strong>December 2032</strong></td></tr>
      </tbody>
    </table>
  </div>

  <h2 className="text-2xl font-bold">Sobha Biopolis Apartment Price and Size Details</h2>

  <p>The price of Sobha Biopolis apartments varies according to the configuration and apartment size. The project offers different layouts, including Luxe and Grande options in selected configurations.</p>

  <p>The following table provides the available starting prices, apartment sizes and approximate rates per square foot.</p>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300 text-left">
      <thead className="bg-gray-100">
        <tr>
          <th className="border border-gray-300 p-3">Home Type</th>
          <th className="border border-gray-300 p-3">Starting Price</th>
          <th className="border border-gray-300 p-3">Size (sq. ft.)</th>
          <th className="border border-gray-300 p-3">Approx. Rate per sq. ft.</th>
        </tr>
      </thead>
      <tbody>
        <tr><td className="border border-gray-300 p-3"><strong>1 BHK</strong></td><td className="border border-gray-300 p-3"><strong>₹1.27 Cr</strong></td><td className="border border-gray-300 p-3"><strong>1,071</strong></td><td className="border border-gray-300 p-3"><strong>₹11,858</strong></td></tr>
        <tr><td className="border border-gray-300 p-3"><strong>2 BHK Luxe</strong></td><td className="border border-gray-300 p-3"><strong>₹1.83 Cr</strong></td><td className="border border-gray-300 p-3"><strong>1,536</strong></td><td className="border border-gray-300 p-3"><strong>₹11,914</strong></td></tr>
        <tr><td className="border border-gray-300 p-3"><strong>2 BHK Grande</strong></td><td className="border border-gray-300 p-3"><strong>₹2.04 Cr</strong></td><td className="border border-gray-300 p-3"><strong>1,714</strong></td><td className="border border-gray-300 p-3"><strong>₹11,901</strong></td></tr>
        <tr><td className="border border-gray-300 p-3"><strong>3 BHK Luxe</strong></td><td className="border border-gray-300 p-3"><strong>₹2.64 Cr</strong></td><td className="border border-gray-300 p-3"><strong>2,214</strong></td><td className="border border-gray-300 p-3"><strong>₹11,924</strong></td></tr>
        <tr><td className="border border-gray-300 p-3"><strong>3 BHK Grande</strong></td><td className="border border-gray-300 p-3"><strong>₹3.06 Cr</strong></td><td className="border border-gray-300 p-3"><strong>2,571</strong></td><td className="border border-gray-300 p-3"><strong>₹11,902</strong></td></tr>
        <tr><td className="border border-gray-300 p-3"><strong>4 BHK Luxe</strong></td><td className="border border-gray-300 p-3"><strong>₹3.66 Cr</strong></td><td className="border border-gray-300 p-3"><strong>3,071</strong></td><td className="border border-gray-300 p-3"><strong>₹11,918</strong></td></tr>
        <tr><td className="border border-gray-300 p-3"><strong>4 BHK Grande</strong></td><td className="border border-gray-300 p-3"><strong>₹4.08 Cr</strong></td><td className="border border-gray-300 p-3"><strong>3,429</strong></td><td className="border border-gray-300 p-3"><strong>₹11,900</strong></td></tr>
      </tbody>
    </table>
  </div>

  <p>The prices and rates shown above are indicative starting figures. The final apartment cost may vary depending on the selected unit, floor, tower, location and applicable additional charges. Buyers should check the latest cost sheet before booking.</p>

  <h2 className="text-2xl font-bold">What the Sobha Biopolis Floor Plans Show</h2>

  <p>The Sobha Biopolis floor plans will provide a detailed view of each apartment's internal layout. Buyers can understand how the rooms are arranged and how the available space is used.</p>

  <p>A floor plan is useful because the number of bedrooms alone does not explain whether a home will suit a family's needs. The position of the kitchen, living room, bathrooms, balconies and storage areas also matters.</p>

  <p>Buyers can use the floor plans to check:</p>

  <ul className="list-disc space-y-2 pl-6">
    <li>Number and position of bedrooms</li>
    <li>Living and dining room arrangement</li>
    <li>Kitchen and utility space</li>
    <li>Bathroom locations</li>
    <li>Balcony size and access</li>
    <li>Bedroom privacy</li>
    <li>Natural light and ventilation</li>
    <li>Movement between different rooms</li>
  </ul>

  <p>Reviewing these details before booking can help buyers compare the available apartment options.</p>

  <h3 className="text-xl font-bold">Sobha Biopolis Apartment Layouts</h3>

  <p>Sobha Biopolis is planned with four main apartment configurations: 1, 2, 3 and 4 BHK. Each type is intended for different household sizes and space requirements.</p>

  <p>The apartment layouts will help buyers understand how the available rooms are arranged within each configuration. Buyers can also compare the apartment sizes and prices before selecting a suitable unit.</p>

  <p>The planned apartment types include:</p>

  <ul className="list-disc space-y-2 pl-6">
    <li>1 BHK Apartments</li>
    <li>2 BHK Luxe and Grande Apartments</li>
    <li>3 BHK Luxe and Grande Apartments</li>
    <li>4 BHK Luxe and Grande Apartments</li>
  </ul>

  <p>The final room dimensions and layout variations should be checked in the latest developer-issued floor plans.</p>

  <h3 className="text-xl font-bold">Sobha Biopolis 1 BHK Floor Plan</h3>

  <p>The 1 BHK apartment is a compact home option for individuals and couples. It is suitable for buyers who need a separate bedroom along with a living area, kitchen and bathroom.</p>

  <p>The listed 1 BHK apartment has an approximate size of 1,071 sq. ft. and a starting price of ₹1.27 Crore. Buyers should review the layout to understand how the living space connects with the kitchen and bedroom. They should also check the available storage space, balcony access and natural light.</p>

  <p>A 1 BHK apartment may suit:</p>

  <ul className="list-disc space-y-2 pl-6">
    <li>Single working professionals</li>
    <li>First-time homebuyers</li>
    <li>Couples with smaller space requirements</li>
    <li>Buyers looking for a compact residential property</li>
  </ul>

  <h3 className="text-xl font-bold">Sobha Biopolis 2 BHK Floor Plan</h3>

  <p>The 2 BHK apartment is planned for couples and small families who need two separate bedrooms. It offers more room flexibility compared with a 1 BHK home.</p>

  <p>Sobha Biopolis lists two 2 BHK options:</p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>2 BHK Luxe:</strong> Approximately 1,536 sq. ft., starting at ₹1.83 Crore.</li>
    <li><strong>2 BHK Grande:</strong> Approximately 1,714 sq. ft., starting at ₹2.04 Crore.</li>
  </ul>

  <p>The layout generally includes a living and dining area, two bedrooms, a kitchen, bathrooms and a balcony. The exact room arrangement may vary depending on the selected apartment plan.</p>

  <p>Before choosing a 2 BHK apartment, buyers should check:</p>

  <ul className="list-disc space-y-2 pl-6">
    <li>Size of both bedrooms</li>
    <li>Living and dining area arrangement</li>
    <li>Kitchen and utility space</li>
    <li>Number and position of bathrooms</li>
    <li>Balcony access</li>
    <li>Storage and wardrobe space</li>
  </ul>

  <p>This configuration may suit couples, young families and buyers who need an additional room for guests or work.</p>

  <h3 className="text-xl font-bold">Sobha Biopolis 3 BHK Floor Plan</h3>

  <p>The 3 BHK apartment is an option for families who need more space and separate rooms for different activities. It provides three bedrooms along with shared living areas and kitchen facilities.</p>

  <p>Two 3 BHK options are listed:</p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>3 BHK Luxe:</strong> Approximately 2,214 sq. ft., starting at ₹2.64 Crore.</li>
    <li><strong>3 BHK Grande:</strong> Approximately 2,571 sq. ft., starting at ₹3.06 Crore.</li>
  </ul>

  <p>The third bedroom can be used as a children's room, guest room or home office, depending on the family's needs.</p>

  <p>When reviewing the 3 BHK floor plan, buyers should pay attention to:</p>

  <ul className="list-disc space-y-2 pl-6">
    <li>Master bedroom size and privacy</li>
    <li>Space available in the other two bedrooms</li>
    <li>Living and dining room arrangement</li>
    <li>Kitchen and utility area</li>
    <li>Bathroom access</li>
    <li>Balcony position</li>
    <li>Movement between bedrooms and common areas</li>
  </ul>

  <p>For families planning to stay for several years, the 3 BHK layout can provide flexibility as their space requirements change.</p>

  <h3 className="text-xl font-bold">Sobha Biopolis 4 BHK Floor Plan</h3>

  <p>The 4 BHK apartment is planned for larger families who need additional bedrooms and more private space. It may also suit households where parents, children and grandparents live together.</p>

  <p>Sobha Biopolis lists two 4 BHK options:</p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>4 BHK Luxe:</strong> Approximately 3,071 sq. ft., starting at ₹3.66 Crore.</li>
    <li><strong>4 BHK Grande:</strong> Approximately 3,429 sq. ft., starting at ₹4.08 Crore.</li>
  </ul>

  <p>The floor plan should be checked carefully to understand how the four bedrooms are positioned and how the common areas connect with them.</p>

  <p>Important details to review include:</p>

  <ul className="list-disc space-y-2 pl-6">
    <li>Master bedroom arrangement</li>
    <li>Position of the other bedrooms</li>
    <li>Living and dining space</li>
    <li>Kitchen and utility area</li>
    <li>Number of bathrooms</li>
    <li>Balcony locations</li>
    <li>Privacy between bedrooms</li>
    <li>Storage space</li>
  </ul>

  <p>A 4 BHK apartment can offer more room flexibility, but buyers should compare the layout with their actual household requirements before choosing a larger home.</p>

  <h3 className="text-xl font-bold">Bedroom, Living Room and Kitchen Planning</h3>

  <p>The internal arrangement of an apartment plays an important role in everyday comfort. Even homes with the same number of bedrooms can feel different because of their room sizes, entrance position and use of available space.</p>

  <p>At Sobha Biopolis, buyers should review the detailed unit drawings to understand the following areas.</p>

  <p><strong>Bedrooms:</strong> Check the room dimensions, wardrobe space, window positions and privacy from the living area.</p>

  <p><strong>Living and Dining Area:</strong> Review the available space for seating, dining furniture and movement between the rooms.</p>

  <p><strong>Kitchen:</strong> Check the kitchen layout, storage options, working space and access to any utility area.</p>

  <p><strong>Bathrooms:</strong> Compare the number of bathrooms and their access from the bedrooms and common areas.</p>

  <p><strong>Balconies:</strong> Check their position, size and connection to the living room or bedrooms.</p>

  <p>These details help buyers understand whether a particular layout will work for their daily routine.</p>

  <h2 className="text-2xl font-bold">Choosing the Right Floor Plan at Sobha Biopolis</h2>

  <p>Selecting an apartment should depend on more than the total floor area or starting price. Buyers should consider how they plan to use each room and whether the layout will remain suitable as their family needs change.</p>

  <p>A few points to consider are:</p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Family size:</strong> Choose the number of bedrooms based on the people living in the home.</li>
    <li><strong>Budget:</strong> Compare the starting prices of Luxe and Grande options before selecting a configuration.</li>
    <li><strong>Work from home:</strong> Check whether an extra room can be used as a study or office.</li>
    <li><strong>Storage:</strong> Look for enough space for wardrobes and household items.</li>
    <li><strong>Privacy:</strong> Check the distance between bedrooms and common living areas.</li>
    <li><strong>Natural light:</strong> Review the window and balcony positions.</li>
    <li><strong>Furniture arrangement:</strong> Make sure the room dimensions suit your furniture requirements.</li>
    <li><strong>Future needs:</strong> Consider whether the layout will remain useful as your family grows.</li>
  </ul>

  <p>Comparing two or more floor plans, apartment sizes and prices before booking can help buyers make a more suitable choice.</p>

  <h2 className="text-2xl font-bold">Floor Plan, Carpet Area and Saleable Area</h2>

  <p>While comparing Sobha Biopolis floor plans, buyers should understand the difference between carpet area and saleable area.</p>

  <p><strong>Carpet Area:</strong> This is the usable floor area inside the apartment, excluding external wall areas, service shafts and other exclusions defined under RERA.</p>

  <p><strong>Saleable Area:</strong> This is the area used for marketing and pricing purposes, generally including the apartment's carpet area, wall areas and a proportionate share of common areas.</p>

  <p>The carpet area is important because it gives buyers a better understanding of the usable space inside the home.</p>

  <p>Before booking, buyers should compare the carpet area mentioned in the RERA documents with the apartment's floor plan and the area stated in the cost sheet. They should also confirm the area measurement basis used for the listed apartment sizes.</p>

  <h2 className="text-2xl font-bold">Sobha Biopolis Floor Plans PDF and Downloads</h2>

  <p>The Sobha Biopolis Floor Plans PDF will help buyers compare the available apartment configurations and understand the room arrangements before booking.</p>

  <p>Buyers should review the floor plan along with the master plan, project brochure and cost sheet. These documents provide different details about the apartment, tower location, project layout and overall purchase cost.</p>

  <p>Before finalising a unit, ask the developer or authorised sales team for the latest floor plan and check:</p>

  <ul className="list-disc space-y-2 pl-6">
    <li>Exact apartment dimensions</li>
    <li>Carpet area and saleable area</li>
    <li>Bedroom and bathroom details</li>
    <li>Kitchen and utility arrangement</li>
    <li>Balcony dimensions</li>
    <li>Tower and floor details</li>
    <li>Parking allocation</li>
    <li>Applicable additional charges</li>
    <li>Final apartment price and payment schedule</li>
  </ul>

  <p>The final apartment layout, area details and applicable prices should be confirmed through the latest developer-issued documents and Karnataka RERA registration.</p>
</div>
<div className="space-y-6 text-gray-800 mt-6">
  <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>

  <h3 className="text-xl font-bold">1. What apartment configurations are available at Sobha Biopolis?</h3>
  <p>Sobha Biopolis is planned with 1, 2, 3 and 4 BHK apartments to suit different family sizes and space requirements.</p>

  <h3 className="text-xl font-bold">2. What is the starting price of Sobha Biopolis apartments?</h3>
  <p>The listed starting price is ₹1.27 Crore for a 1 BHK apartment. Prices increase according to the apartment configuration and size.</p>

  <h3 className="text-xl font-bold">3. What is the price of a 2 BHK apartment at Sobha Biopolis?</h3>
  <p>The 2 BHK Luxe apartment starts at ₹1.83 Crore, while the 2 BHK Grande apartment starts at ₹2.04 Crore.</p>

  <h3 className="text-xl font-bold">4. What is the price of a 3 BHK apartment at Sobha Biopolis?</h3>
  <p>The 3 BHK Luxe apartment starts at ₹2.64 Crore, and the 3 BHK Grande apartment starts at ₹3.06 Crore.</p>

  <h3 className="text-xl font-bold">5. What is the price of a 4 BHK apartment at Sobha Biopolis?</h3>
  <p>The 4 BHK Luxe apartment starts at ₹3.66 Crore, while the 4 BHK Grande apartment starts at ₹4.08 Crore.</p>

  <h3 className="text-xl font-bold">6. What are the apartment sizes at Sobha Biopolis?</h3>
  <p>The listed apartment sizes range from approximately 1,071 sq. ft. for a 1 BHK to 3,429 sq. ft. for a 4 BHK Grande apartment.</p>

  <h3 className="text-xl font-bold">7. What does the Sobha Biopolis Floor Plan show?</h3>
  <p>The floor plan shows the internal apartment layout, including bedrooms, living and dining areas, kitchen, bathrooms and balconies.</p>

  <h3 className="text-xl font-bold">8. Why should buyers check the floor plan before booking?</h3>
  <p>It helps buyers understand room sizes, furniture space, bedroom privacy, kitchen arrangement, ventilation and the overall use of available space.</p>

  <h3 className="text-xl font-bold">9. What is the difference between carpet area and saleable area?</h3>
  <p>Carpet area refers to the usable floor area inside the apartment, while saleable area generally includes the carpet area, wall areas and a proportionate share of common areas.</p>

  <h3 className="text-xl font-bold">10. Where can buyers get the Sobha Biopolis Floor Plans PDF?</h3>
  <p>Buyers can request the latest floor plan PDF from the developer or authorised sales team. They should check that the document matches the approved apartment layout.</p>

  <h3 className="text-xl font-bold">11. What is the total land area of Sobha Biopolis?</h3>
  <p>Sobha Biopolis is planned across approximately 27.64 acres in Mullur, Sarjapur Road, East Bangalore.</p>

  <h3 className="text-xl font-bold">12. What is the proposed possession date of Sobha Biopolis?</h3>
  <p>The proposed possession date is December 2032, based on the project details provided. Buyers should verify the final schedule through the approved project documents and Karnataka RERA registration.</p>
</div>
        </div>
      </main>
    </>
  );
}

export default FloorPlanPage;
