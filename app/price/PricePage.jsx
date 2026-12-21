/* eslint-disable react/no-unescaped-entities */
import DownloadActions from "@/components/DownloadActions";
import DownloadCostSheetActions from "@/components/DownloadCostSheetActions";
import PageHero from "@/components/PageHero";
import { ExtLink, IntLink } from "@/components/SeoLinks";
import Link from "next/link";
const priceData = [
  { type: "1 BHK", size: "1,071 Sq.ft", price: "₹1.27 Cr onwards" },
  { type: "2 BHK Luxe", size: "1,536 Sq.ft", price: "₹1.83 Cr onwards" },
  { type: "2 BHK Grande", size: "1,714 Sq.ft", price: "₹2.04 Cr onwards" },
  { type: "3 BHK Luxe", size: "2,214 Sq.ft", price: "₹2.64 Cr onwards" },
  { type: "3 BHK Grande", size: "2,571 Sq.ft", price: "₹3.06 Cr onwards" },
  { type: "4 BHK Luxe", size: "3,071 Sq.ft", price: "₹3.66 Cr onwards" },
  { type: "4 BHK Grande", size: "3,429 Sq.ft", price: "₹4.08 Cr onwards" },
];
function PricePage() {
  return (
    <>
      <main className="w-full bg-white px-4 md:px-0">
        <div>
          <PageHero title={"Price"} />
        </div>
        <div className="max-w-5xl mx-auto py-10">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center">
            Sobha Biopolis Price
          </h1>
          <DownloadActions/>
          <div className="space-y-6 text-gray-800 mt-6">
  <p><strong><a href="https://www.sobhabiopolis.co.in" className="text-blue-800">Sobha Biopolis</a></strong> is a premium residential apartment project located at <strong><a href="https://www.sobhabiopolis.co.in/location" className="text-blue-800">Mullur on Sarjapur Road, Bangalore</a></strong>. The project is planned across <strong><a href="https://www.sobhabiopolis.co.in/master-plan" className="text-blue-800">27.64 acres</a></strong> and offers <strong>1, 2, 3 and 4 BHK apartments</strong>. Developed by <strong>Sobha Limited</strong>, the project is expected to have approximately <strong>2,285 residential units</strong>.</p>

  <p>The apartment prices at <strong>Sobha Biopolis</strong> vary according to the configuration and apartment size. The listed starting prices range from <strong>₹1.27 Crore</strong> for a <strong><a href="https://www.sobhabiopolis.co.in/floor-plans" className="text-blue-800">1 BHK apartment</a></strong> to <strong>₹4.08 Crore</strong> for a <strong>4 BHK Grande apartment</strong>. Buyers can compare the available <strong>home options and sizes</strong> and approximate rates before reviewing the complete cost details.</p>

  <h2 className="text-2xl font-bold">Sobha Biopolis – Unit-Wise Price Details</h2>

  <p><strong>Sobha Biopolis</strong> offers different <strong>apartment configurations</strong> to meet the needs of individuals, couples and families. The available options include <strong>1 BHK, 2 BHK Luxe and Grande, 3 BHK Luxe and Grande, and 4 BHK Luxe and Grande apartments</strong>.</p>

  <p>The following table provides the starting price and approximate size of each home type.</p>

  <div className="flex flex-col lg:flex-row gap-0">

          <div className="flex-1 overflow-x-auto">
            <table
              className="w-full text-sm md:text-base"
              role="table"
              aria-label="Apartment types and pricing"
            >
              <thead>
                <tr className="border bg-primary text-white border-gray-200">
                  <th className="py-1 px-2 font-bold text-center w-1/4">Unit Type</th>
                  <th className="py-1 px-2 font-bold text-center w-1/3">Size</th>
                  <th className="py-1 px-2 font-bold text-center w-1/3">Price</th>
                </tr>
              </thead>
              <tbody>
                {priceData.map((row, i) => (
                  <tr
                    key={i}
                    className="border-b border-gray-300 hover:bg-gray-50 transition"
                  >
                    <td className="py-2 px-2 text-center text-black">{row.type}</td>
                    <td className="py-2 px-2 text-center text-black">{row.size}</td>
                    <td className="py-2 px-2 text-center font-medium text-primary">
                      {row.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-4 md:px-0">
            <img
              className="w-full"
              loading="lazy"
              src="/images/costing-details.webp" alt="Sobha Biopolis price list and cost sheet, Mullur, Bangalore" />
            <DownloadCostSheetActions />
          </div>

        </div>

  <p>The listed prices are starting figures. The final apartment cost may vary depending on the selected unit, floor, tower, location and applicable additional charges. Buyers should check the latest cost sheet before booking.</p>

  <p className="font-bold">Rate per Sq. Ft. by Home Type</p>

  <p>The approximate rate per square foot helps buyers compare the listed apartment options based on their size and starting price. At Sobha Biopolis, the rates provided range from approximately ₹11,858 to ₹11,924 per sq. ft.</p>

  <p>The 1 BHK apartment has an approximate rate of ₹11,858 per sq. ft., while the 2, 3 and 4 BHK options have rates close to ₹11,900 per sq. ft. These figures are indicative and should be checked against the final developer cost sheet.</p>

  <h2 className="text-2xl font-bold">Complete Costing Details</h2>

  <p>The base price is only one part of the total apartment cost. Buyers should also consider applicable taxes, registration expenses, parking charges, maintenance deposits and other charges mentioned in the final cost sheet.</p>

  <p>The actual payable amount may vary based on the selected apartment and the payment terms offered by the developer.</p>

  <h2 className="text-2xl font-bold">Latest Sobha Biopolis Price Update</h2>

  <p><strong>Sobha Biopolis</strong> is a residential development by <strong>Sobha Limited</strong>, planned at <strong>Mullur on Sarjapur Road, Bangalore</strong>. The project covers <strong>27.64 acres</strong> and is planned with <strong>1, 2, 3 and 4 BHK apartments</strong>.</p>

  <p>The listed apartment prices start at <strong>₹1.27 Crore</strong> and go up to <strong>₹4.08 Crore</strong> for the configurations provided. The proposed possession timeline is <strong>December 2032</strong>. Buyers interested in the project should check the latest developer announcement for confirmed launch status, apartment prices and booking details.</p>

  <h2 className="text-2xl font-bold">Important Price Notes</h2>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Base Price:</strong> The base price depends on the apartment configuration, size and applicable rate per square foot.</li>
    <li><strong>Floor Rise Charges:</strong> Additional charges may apply to apartments on selected higher floors, depending on the developer's pricing policy.</li>
    <li><strong>Location Charges:</strong> Apartments with preferred views, corner locations or other special positions may have additional charges.</li>
    <li><strong>Government Charges:</strong> Applicable GST, stamp duty and registration expenses should be considered separately.</li>
    <li><strong>Parking and Amenities:</strong> Car parking, clubhouse or other applicable charges should be checked in the official cost sheet.</li>
  </ul>

  <p>Buyers should review the complete Sobha Biopolis cost sheet to understand the total amount payable before booking an apartment.</p>

  <p className="font-bold">What Affects the Price?</p>

  <p>The final apartment price at Sobha Biopolis may depend on several factors:</p>

  <ol className="list-decimal space-y-2 pl-6">
    <li><strong>Apartment Configuration:</strong> The cost varies between 1, 2, 3 and 4 BHK apartments.</li>
    <li><strong>Apartment Size:</strong> Larger homes generally have a higher total price.</li>
    <li><strong>Floor Level:</strong> The selected floor may affect the final cost if floor-rise charges apply.</li>
    <li><strong>Tower and View:</strong> The apartment's position and view may influence its pricing.</li>
    <li><strong>Additional Charges:</strong> Taxes, registration, parking and maintenance-related expenses can increase the total purchase cost.</li>
  </ol>

  <p className="font-bold">Sobha Biopolis Costing Breakdown</p>

  <p>A detailed cost sheet helps buyers understand the different expenses involved in purchasing an apartment. The final cost may include the following components:</p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Base Price:</strong> The main apartment cost, calculated according to the applicable pricing and area.</li>
    <li><strong>Floor Rise Charges:</strong> Additional charges, if applicable, based on the selected floor.</li>
    <li><strong>Preferential Location Charges:</strong> Charges that may apply to selected apartment locations or views.</li>
    <li><strong>Car Parking:</strong> Parking charges, depending on the allocation and developer's pricing terms.</li>
    <li><strong>Maintenance Deposit:</strong> An advance amount collected towards the maintenance of common areas and facilities, as applicable.</li>
    <li><strong>Legal and Government Charges:</strong> Applicable GST, stamp duty and registration expenses.</li>
  </ul>

  <p>The exact amounts and payment conditions should be confirmed through the official cost sheet.</p>

  <p className="font-bold">Payment Milestone Schedule</p>

  <p>The payment plan explains when buyers need to pay different instalments during the purchase process. Developers may offer a construction-linked payment plan or another schedule depending on the project stage and booking terms.</p>

  <p>The confirmed Sobha Biopolis payment schedule has not been provided. Buyers should check the official payment plan for the booking amount, agreement payment, construction-linked instalments and final payment before possession.</p>

  <p className="font-bold">Home Loan and EMI Planning</p>

  <p>Buyers planning to purchase an apartment at Sobha Biopolis through a home loan should calculate their down payment, loan amount and monthly EMI before booking.</p>

  <p>The EMI will depend on the apartment's final cost, the loan amount, interest rate and repayment period. Banks also consider the applicant's income, credit history and existing financial commitments when reviewing loan eligibility.</p>

  <p>Before selecting an apartment, buyers can compare home loan offers from different banks and check the total interest payable over the loan period.</p>

  <p className="font-bold">GST and Registration Charges</p>

  <p>GST, stamp duty and registration charges are additional expenses that buyers should consider when calculating the total purchase cost.</p>

  <p>The applicable charges depend on government rules, property value and the project's legal status at the time of purchase. Buyers should confirm the current rates and applicable conditions before making the payment.</p>

  <h2 className="text-2xl font-bold">Investment Value at Mullur, Sarjapur Road</h2>

  <p><strong>Mullur</strong> is located along the <strong>Sarjapur Road corridor</strong> in East Bangalore. The area has access to <strong>employment centres, residential neighbourhoods, schools, hospitals</strong> and other daily facilities.</p>

  <p><strong>Sobha Biopolis</strong> is planned across <strong>27.64 acres</strong>, with different <strong>apartment configurations</strong> for homebuyers. Its location may be relevant to people working around <strong>Sarjapur Road, Bellandur, Whitefield</strong> and nearby employment areas.</p>

  <p>The proposed possession date is December 2032. Buyers considering the project for long-term ownership should assess the location, connectivity, total purchase cost and expected holding period before making a decision.</p>

  <p className="font-bold">Location Factors That Buyers Can Consider</p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Employment Centres:</strong> The Sarjapur Road corridor provides access to several IT and business areas in East Bangalore.</li>
    <li><strong>Road Connectivity:</strong> Buyers can assess road access to Sarjapur, Bellandur, Whitefield and the Outer Ring Road.</li>
    <li><strong>Social Infrastructure:</strong> Schools, hospitals, shopping areas and other daily facilities are important when choosing a home.</li>
    <li><strong>Residential Development:</strong> The growth of residential communities in and around Sarjapur Road may influence future housing demand.</li>
  </ul>

  <p className="font-bold">Why Buyers Should Compare Sobha Biopolis Prices</p>

  <p>Comparing apartment prices helps buyers understand which configuration fits their budget and requirements. The 1 BHK option starts at ₹1.27 Crore, while the 2 BHK options start at ₹1.83 Crore and ₹2.04 Crore. The 3 BHK options start at ₹2.64 Crore and ₹3.06 Crore, and the 4 BHK options start at ₹3.66 Crore and ₹4.08 Crore.</p>

  <p>However, the lowest base price does not always mean the lowest overall purchase cost. Buyers should compare apartment sizes, layouts, floor levels, additional charges and payment terms before choosing a unit.</p>

  <p className="font-bold">How Sobha Biopolis Price Compares with Nearby Projects</p>

  <p>Sobha Biopolis is located in the Mullur–Sarjapur Road area, where buyers can find different residential developments. When comparing projects, it is important to consider more than the advertised starting price.</p>

  <p>Buyers should compare the location, apartment configuration, usable space, project facilities, construction progress, possession timeline and total cost. The comparison should use current and confirmed price details from each developer.</p>

  <h2 className="text-2xl font-bold">Apartment Prices in Sarjapur Road, Bangalore</h2>

  <p>Sarjapur Road is an established residential corridor in East Bangalore. It connects several residential areas and provides access to employment centres, educational institutions, healthcare facilities and shopping destinations.</p>

  <p>Apartment prices in this corridor vary according to the project location, developer, construction stage, apartment size and available facilities. Premium developments may have different pricing from projects in developing parts of the area.</p>

  <p>Buyers considering Sobha Biopolis can compare its listed starting prices and apartment sizes with other projects in and around Sarjapur Road.</p>

  <h2 className="text-2xl font-bold">Bangalore Real Estate Trends</h2>

  <p>Bangalore has residential demand across different price ranges, from compact apartments to larger premium homes. Employment opportunities, road connectivity, social infrastructure and new residential developments influence buyer interest across the city.</p>

  <p>Property prices vary between locations and projects. Buyers should review recent transactions, current project prices and rental demand in the relevant area instead of relying only on general market estimates.</p>

  <p>For a long-term purchase, it is also important to consider the possession timeline, construction progress and the total cost of ownership.</p>
</div>
<div className="space-y-6 text-gray-800 mt-6">
  <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>

  <h3 className="text-xl font-bold">1. What is the starting price of Sobha Biopolis apartments?</h3>
  <p>The listed starting price of Sobha Biopolis is ₹1.27 Crore for a 1 BHK apartment. The 2 BHK options start at ₹1.83 Crore, 3 BHK options at ₹2.64 Crore and 4 BHK options at ₹3.66 Crore.</p>

  <h3 className="text-xl font-bold">2. What is the price of a 2 BHK apartment at Sobha Biopolis?</h3>
  <p>The 2 BHK Luxe apartment starts at ₹1.83 Crore for approximately 1,536 sq. ft., while the 2 BHK Grande apartment starts at ₹2.04 Crore for approximately 1,714 sq. ft.</p>

  <h3 className="text-xl font-bold">3. What is the price of a 3 BHK apartment at Sobha Biopolis?</h3>
  <p>The 3 BHK Luxe apartment starts at ₹2.64 Crore for approximately 2,214 sq. ft. The 3 BHK Grande apartment starts at ₹3.06 Crore for approximately 2,571 sq. ft.</p>

  <h3 className="text-xl font-bold">4. What is the price of a 4 BHK apartment at Sobha Biopolis?</h3>
  <p>The 4 BHK Luxe apartment starts at ₹3.66 Crore for approximately 3,071 sq. ft., while the 4 BHK Grande apartment starts at ₹4.08 Crore for approximately 3,429 sq. ft.</p>

  <h3 className="text-xl font-bold">5. What is the approximate rate per sq. ft. at Sobha Biopolis?</h3>
  <p>The supplied approximate rates range from ₹11,858 to ₹11,924 per sq. ft., depending on the apartment configuration.</p>

  <h3 className="text-xl font-bold">6. What apartment configurations are available at Sobha Biopolis?</h3>
  <p>Sobha Biopolis is planned to offer 1, 2, 3 and 4 BHK apartments, including Luxe and Grande options in the 2, 3 and 4 BHK categories.</p>

  <h3 className="text-xl font-bold">7. What is the total land area of Sobha Biopolis?</h3>
  <p>Sobha Biopolis is planned across 27.64 acres at Mullur on Sarjapur Road, Bangalore.</p>

  <h3 className="text-xl font-bold">8. How many apartments are planned at Sobha Biopolis?</h3>
  <p>The project is expected to have approximately 2,285 residential units. This figure is tentative and should be checked against the latest official project information.</p>

  <h3 className="text-xl font-bold">9. Does the Sobha Biopolis price include GST and registration?</h3>
  <p>The final cost sheet will clarify which charges are included in the quoted apartment price. Buyers should check applicable GST, stamp duty and registration expenses separately before booking.</p>

  <h3 className="text-xl font-bold">10. What is the proposed possession date of Sobha Biopolis?</h3>
  <p>The proposed possession timeline for Sobha Biopolis is December 2032. Buyers should check the applicable RERA registration and official project documents for the confirmed timeline.</p>

  <h3 className="text-xl font-bold">11. What factors affect the final apartment price at Sobha Biopolis?</h3>
  <p>The final price may depend on the apartment configuration, size, floor level, tower location, view and additional charges. The official cost sheet will provide the complete payable amount.</p>

  <h3 className="text-xl font-bold">12. Is a home loan available for Sobha Biopolis?</h3>
  <p>Home loan availability will depend on the lender's project approval, the buyer's eligibility and the applicable loan terms. Buyers should confirm the latest details directly with their preferred bank.</p>

  <h3 className="text-xl font-bold">13. Where is Sobha Biopolis located?</h3>
  <p>Sobha Biopolis is located at Mullur on Sarjapur Road, Bangalore. The location provides access to residential areas and employment centres across East Bangalore.</p>

  <h3 className="text-xl font-bold">14. Who is the developer of Sobha Biopolis?</h3>
  <p>Sobha Biopolis is being developed by Sobha Limited, a real estate developer known for residential and commercial projects.</p>
</div>
        </div>
      </main>
    </>
  );
}

export default PricePage;
