/* eslint-disable react/no-unescaped-entities */
import { IntLink, ExtLink } from "./SeoLinks";
import DownloadCostSheetActions from "./DownloadCostSheetActions";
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

export default function PriceListSection() {

  return (
    <section
      id="price-table"
      aria-labelledby="price-list-heading"
      className="w-full bg-white pt-14"
    >
      <div className="max-w-5xl mx-auto">

        <h2
          id="price-list-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          Price
        </h2>
        <div className="w-full h-px bg-gray-200 mb-6" />
        <div className="space-y-6 text-gray-800 mb-6">
  <p>
    The <strong><a href="https://www.sobhabiopolis.co.in/price" className="text-blue-800">Sobha Biopolis Price</a></strong> ranges from <strong>₹1.27 Crores to ₹4.08 Crores</strong> across seven apartment configurations. The starting price for a 1 BHK apartment is ₹1.27 Cr, while 2 BHK Luxe and Grande apartments start at ₹1.83 Cr and ₹2.04 Cr, respectively. The 3 BHK Luxe starts at ₹2.64 Cr, and the 3 BHK Grande starts at ₹3.06 Cr. The 4 BHK Luxe and Grande apartments are priced from ₹3.66 Cr and ₹4.08 Cr onwards. The final apartment cost depends on the selected configuration, floor level, applicable charges and other project-specific factors.
  </p>

  <p>
    The starting prices work out to approximately ₹11,850 per sq. ft. across the listed configurations. Below is the indicative price breakdown for Sobha Biopolis.
  </p>
</div>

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

        <div className="space-y-6 text-gray-800 mt-6">
  <h3 className="text-xl font-bold">Rate per Sq.Ft by Home Type</h3>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300 text-left">
      <thead>
        <tr className="bg-gray-100">
          <th className="border border-gray-300 p-3">Home Type</th>
          <th className="border border-gray-300 p-3">Starting Price</th>
          <th className="border border-gray-300 p-3">Size (sq.ft.)</th>
          <th className="border border-gray-300 p-3">Approx. Rate per sq.ft.</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="border border-gray-300 p-3">1 BHK</td>
          <td className="border border-gray-300 p-3">₹1.27 Cr</td>
          <td className="border border-gray-300 p-3">1,071</td>
          <td className="border border-gray-300 p-3">₹11,858</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">2 BHK Luxe</td>
          <td className="border border-gray-300 p-3">₹1.83 Cr</td>
          <td className="border border-gray-300 p-3">1,536</td>
          <td className="border border-gray-300 p-3">₹11,914</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">2 BHK Grande</td>
          <td className="border border-gray-300 p-3">₹2.04 Cr</td>
          <td className="border border-gray-300 p-3">1,714</td>
          <td className="border border-gray-300 p-3">₹11,901</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">3 BHK Luxe</td>
          <td className="border border-gray-300 p-3">₹2.64 Cr</td>
          <td className="border border-gray-300 p-3">2,214</td>
          <td className="border border-gray-300 p-3">₹11,924</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">3 BHK Grande</td>
          <td className="border border-gray-300 p-3">₹3.06 Cr</td>
          <td className="border border-gray-300 p-3">2,571</td>
          <td className="border border-gray-300 p-3">₹11,902</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">4 BHK Luxe</td>
          <td className="border border-gray-300 p-3">₹3.66 Cr</td>
          <td className="border border-gray-300 p-3">3,071</td>
          <td className="border border-gray-300 p-3">₹11,918</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">4 BHK Grande</td>
          <td className="border border-gray-300 p-3">₹4.08 Cr</td>
          <td className="border border-gray-300 p-3">3,429</td>
          <td className="border border-gray-300 p-3">₹11,900</td>
        </tr>
      </tbody>
    </table>
  </div>

  <p>
    Calculated using the starting price divided by the super built-up area (SBA). Rates are approximate and indicative only.
  </p>

  <h3 className="text-xl font-bold">Approximate Carpet Area</h3>

  <p>
    The apartment sizes at Sobha Biopolis are currently provided in super built-up area (SBA). The corresponding RERA carpet areas for the seven configurations should be confirmed through the approved floor plans and official project documents.
  </p>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300 text-left">
      <thead>
        <tr className="bg-gray-100">
          <th className="border border-gray-300 p-3">Home Type</th>
          <th className="border border-gray-300 p-3">Super Built-up Area</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="border border-gray-300 p-3">1 BHK</td>
          <td className="border border-gray-300 p-3">1,071 sq.ft.</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">2 BHK Luxe</td>
          <td className="border border-gray-300 p-3">1,536 sq.ft.</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">2 BHK Grande</td>
          <td className="border border-gray-300 p-3">1,714 sq.ft.</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">3 BHK Luxe</td>
          <td className="border border-gray-300 p-3">2,214 sq.ft.</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">3 BHK Grande</td>
          <td className="border border-gray-300 p-3">2,571 sq.ft.</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">4 BHK Luxe</td>
          <td className="border border-gray-300 p-3">3,071 sq.ft.</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">4 BHK Grande</td>
          <td className="border border-gray-300 p-3">3,429 sq.ft.</td>
        </tr>
      </tbody>
    </table>
  </div>

  <p>
    Buyers should obtain the exact carpet area of their selected apartment in writing before booking.
  </p>

  <h3 className="text-xl font-bold">Complete Costing Details</h3>

  <p>
    The complete Sobha Biopolis costing details will provide a breakdown of the apartment's base price and additional charges applicable during the purchase. These may include floor-rise charges, preferential location charges (PLC), parking, clubhouse, utility charges, applicable taxes and other statutory fees.
  </p>

  <p>
    <em>Note: The listed prices are indicative starting prices. Actual costs may vary depending on the apartment selection, floor level, tower location, applicable charges and taxes. The final payable amount should be verified through the official cost sheet at the time of allotment.</em>
  </p>

  <h3 className="text-xl font-bold">Payment Plan, Maintenance Charges and Cost Sheet Details</h3>

  <p>
    The <strong>Sobha Biopolis Payment Plan</strong> follows a construction-linked payment structure. Buyers can pay in stages based on the booking process, sale agreement, construction progress and possession. The proposed payment schedule is divided into four major payment stages, with 70% of the apartment cost distributed across 15 construction-linked milestones.
  </p>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300 text-left">
      <thead>
        <tr className="bg-gray-100">
          <th className="border border-gray-300 p-3">Payment Stage</th>
          <th className="border border-gray-300 p-3">Percentage to Be Paid</th>
          <th className="border border-gray-300 p-3">Payment Details</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="border border-gray-300 p-3">Installment 1</td>
          <td className="border border-gray-300 p-3">10%</td>
          <td className="border border-gray-300 p-3">At the time of booking</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">Installment 2</td>
          <td className="border border-gray-300 p-3">10%</td>
          <td className="border border-gray-300 p-3">Upon signing the Sale Agreement</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">Installment 3</td>
          <td className="border border-gray-300 p-3">70%</td>
          <td className="border border-gray-300 p-3">Split across 15 construction-linked milestones</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">Installment 4</td>
          <td className="border border-gray-300 p-3">10%</td>
          <td className="border border-gray-300 p-3">At the time of possession</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3"><strong>Total Payment</strong></td>
          <td className="border border-gray-300 p-3"><strong>100%</strong></td>
          <td className="border border-gray-300 p-3"><strong>Completion and possession</strong></td>
        </tr>
      </tbody>
    </table>
  </div>

  <h3 className="text-xl font-bold">Payment Amounts on Starting Prices</h3>

  <p>
    The following table illustrates the approximate payment amounts for each apartment configuration based on the announced starting prices.
  </p>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300 text-left">
      <thead>
        <tr className="bg-gray-100">
          <th className="border border-gray-300 p-3">Home Type</th>
          <th className="border border-gray-300 p-3">Booking (10%)</th>
          <th className="border border-gray-300 p-3">Agreement (10%)</th>
          <th className="border border-gray-300 p-3">Construction (70%)</th>
          <th className="border border-gray-300 p-3">Possession (10%)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="border border-gray-300 p-3">1 BHK</td>
          <td className="border border-gray-300 p-3">₹12.7 lakh</td>
          <td className="border border-gray-300 p-3">₹12.7 lakh</td>
          <td className="border border-gray-300 p-3">₹88.9 lakh</td>
          <td className="border border-gray-300 p-3">₹12.7 lakh</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">2 BHK Luxe</td>
          <td className="border border-gray-300 p-3">₹18.3 lakh</td>
          <td className="border border-gray-300 p-3">₹18.3 lakh</td>
          <td className="border border-gray-300 p-3">₹1.281 Cr</td>
          <td className="border border-gray-300 p-3">₹18.3 lakh</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">2 BHK Grande</td>
          <td className="border border-gray-300 p-3">₹20.4 lakh</td>
          <td className="border border-gray-300 p-3">₹20.4 lakh</td>
          <td className="border border-gray-300 p-3">₹1.428 Cr</td>
          <td className="border border-gray-300 p-3">₹20.4 lakh</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">3 BHK Luxe</td>
          <td className="border border-gray-300 p-3">₹26.4 lakh</td>
          <td className="border border-gray-300 p-3">₹26.4 lakh</td>
          <td className="border border-gray-300 p-3">₹1.848 Cr</td>
          <td className="border border-gray-300 p-3">₹26.4 lakh</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">3 BHK Grande</td>
          <td className="border border-gray-300 p-3">₹30.6 lakh</td>
          <td className="border border-gray-300 p-3">₹30.6 lakh</td>
          <td className="border border-gray-300 p-3">₹2.142 Cr</td>
          <td className="border border-gray-300 p-3">₹30.6 lakh</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">4 BHK Luxe</td>
          <td className="border border-gray-300 p-3">₹36.6 lakh</td>
          <td className="border border-gray-300 p-3">₹36.6 lakh</td>
          <td className="border border-gray-300 p-3">₹2.562 Cr</td>
          <td className="border border-gray-300 p-3">₹36.6 lakh</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">4 BHK Grande</td>
          <td className="border border-gray-300 p-3">₹40.8 lakh</td>
          <td className="border border-gray-300 p-3">₹40.8 lakh</td>
          <td className="border border-gray-300 p-3">₹2.856 Cr</td>
          <td className="border border-gray-300 p-3">₹40.8 lakh</td>
        </tr>
      </tbody>
    </table>
  </div>

  <p>
    <em>Approximate calculations based on starting prices, before applicable taxes and additional charges. The construction-linked 70% payment is divided across 15 milestones as per the applicable payment schedule.</em>
  </p>

  <p>
    The <strong>Sobha Biopolis Cost Sheet</strong> will provide buyers with a detailed calculation of the total apartment purchase price, including the base price, applicable taxes, parking, utilities, clubhouse charges and other costs wherever applicable.
  </p>

  <h3 className="text-xl font-bold">Sobha Biopolis Maintenance Charges</h3>

  <p>
    The <strong>Sobha Biopolis Maintenance Charges</strong> will cover the ongoing expenses involved in managing and maintaining the residential community after handover. These charges generally contribute towards the upkeep of common facilities, landscaped areas, security arrangements, lifts, utilities and shared infrastructure.
  </p>

  <p>
    The final maintenance rate, advance maintenance amount and collection period have not yet been confirmed. Buyers should refer to the official cost sheet and sale agreement for the applicable maintenance charges.
  </p>

  <h3 className="text-xl font-bold">What Do the Maintenance Fees Cover?</h3>

  <p>
    The maintenance fund is generally used to manage and preserve shared facilities and services throughout the residential community.
  </p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Amenities:</strong> Regular cleaning and upkeep of the clubhouse, recreational facilities, landscaped gardens and activity areas.</li>
    <li><strong>Security:</strong> Security personnel, surveillance systems and monitoring of common access points.</li>
    <li><strong>Common Services:</strong> Maintenance of lifts, common-area lighting, water systems and power backup infrastructure.</li>
    <li><strong>Landscaping:</strong> Upkeep of gardens, green spaces, internal pathways and other shared outdoor areas.</li>
    <li><strong>Building Maintenance:</strong> Routine servicing and repairs of common building infrastructure and shared facilities.</li>
  </ul>

  <h3 className="text-xl font-bold">Taxes & Charges</h3>

  <p>
    Apart from the apartment's base price, buyers should account for applicable government taxes and statutory charges when purchasing a home at Sobha Biopolis. These costs are separate from the advertised starting price and should be checked in the final cost sheet.
  </p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>GST:</strong> Applicable GST may be charged on under-construction residential apartments as per prevailing government regulations. It generally does not apply to completed apartments sold after the applicable Occupancy Certificate.</li>
    <li><strong>Stamp Duty:</strong> Payable to the Karnataka government during property registration. The amount depends on the applicable stamp duty rate and property valuation.</li>
    <li><strong>Registration Fee:</strong> Paid during registration of the Sale Deed at the jurisdictional sub-registrar office.</li>
    <li><strong>Property Tax:</strong> Annual tax payable to the relevant local authority after the property is assessed and the applicable ownership records are updated.</li>
    <li><strong>Other Charges:</strong> Parking, utility connections, maintenance deposits and other applicable project-related charges may be included in the final purchase calculation.</li>
  </ul>

  <p>
    Buyers should verify the prevailing Karnataka stamp duty, registration fee and GST requirements before completing the purchase.
  </p>

  <h3 className="text-xl font-bold">Approximate All-in Cost</h3>

  <p>
    The total purchase cost of a Sobha Biopolis apartment will be higher than its advertised base price after adding applicable taxes and statutory charges. The following table provides the base prices for each configuration; a reliable all-in estimate requires the final cost sheet and confirmation of the applicable charges.
  </p>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300 text-left">
      <thead>
        <tr className="bg-gray-100">
          <th className="border border-gray-300 p-3">Home Type</th>
          <th className="border border-gray-300 p-3">Base Starting Price</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="border border-gray-300 p-3">1 BHK</td>
          <td className="border border-gray-300 p-3">₹1.27 Cr</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">2 BHK Luxe</td>
          <td className="border border-gray-300 p-3">₹1.83 Cr</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">2 BHK Grande</td>
          <td className="border border-gray-300 p-3">₹2.04 Cr</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">3 BHK Luxe</td>
          <td className="border border-gray-300 p-3">₹2.64 Cr</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">3 BHK Grande</td>
          <td className="border border-gray-300 p-3">₹3.06 Cr</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">4 BHK Luxe</td>
          <td className="border border-gray-300 p-3">₹3.66 Cr</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">4 BHK Grande</td>
          <td className="border border-gray-300 p-3">₹4.08 Cr</td>
        </tr>
      </tbody>
    </table>
  </div>

  <p>
    <em>Note: These are indicative base prices, not final all-inclusive costs. GST, stamp duty, registration, maintenance, parking, floor-rise and other applicable charges may increase the total amount payable. Obtain the latest unit-specific cost sheet from the authorised sales team before booking.</em>
  </p>
</div>

      </div>
    </section>
  );
}