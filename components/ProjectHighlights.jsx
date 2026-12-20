/* eslint-disable react/no-unescaped-entities */

import {
  FaBuilding,
  FaRupeeSign,
  FaVectorSquare,
  FaDoorOpen,
  FaLayerGroup,
  FaCity,
  FaHelmetSafety,
  FaCertificate,
  FaCalendarDay,
} from "react-icons/fa6";
import { MdApartment } from "react-icons/md";
import { ExtLink, IntLink } from "./SeoLinks";

const highlights = [
  {
    icon: <FaBuilding className="text-3xl text-primary" />,
    label: "Project Type",
    value: "Residential Township",
  },
  {
    icon: <FaRupeeSign className="text-3xl text-primary" />,
    label: "Status",
    value: "Pre-Launch",
  },
  {
    icon: <MdApartment className="text-3xl text-primary" />,
    label: "Unit Type",
    value: "1, 2, 3 & 4 BHK",
  },
  {
    icon: <FaVectorSquare className="text-3xl text-primary" />,
    label: "Unit Sizes",
    value: "1,071 to 3,429 sq.ft",
  },
  {
    icon: <FaDoorOpen className="text-3xl text-primary" />,
    label: "Buildings",
    value: "3 Buildings",
  },
  {
    icon: <FaLayerGroup className="text-3xl text-primary" />,
    label: "Land Area",
    value: "27.64 Acres",
  },
  {
    icon: <FaCity className="text-3xl text-primary" />,
    label: "Total Homes",
    value: "2,285 Apartments",
  },
  {
    icon: <FaBuilding className="text-3xl text-primary" />,
    label: "Towers",
    value: "11 Wings",
  },
  {
    icon: <FaBuilding className="text-3xl text-primary" />,
    label: "Launch",
    value: "Q1 2027",
  },
  {
    icon: <FaBuilding className="text-3xl text-primary" />,
    label: "Completion",
    value: "June 2030",
  },
  {
    icon: <FaHelmetSafety className="text-3xl text-primary" />,
    label: "Builder",
    value: "Sobha Limited",
  },
  {
    icon: <FaCalendarDay className="text-3xl text-primary" />,
    label: "Possession",
    value: "30 June 2030",
  },
];

export default function ProjectHighlights() {
  return (
    <section
      id="project-highlights"
      aria-labelledby="highlights-heading"
      className="w-full bg-white pt-8 px-4 md:px-0"
    >
      <div className="max-w-5xl mx-auto">
          <h2
          id="highlights-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          Sobha Biopolis Overview
        </h2>
        <div className="w-full h-px bg-gray-200 mb-6" />
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          aria-label="Sobha Biopolis project highlights"
        >
          {highlights.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl px-1 sm:px-5 py-3 sm:py-5 flex items-start gap-1 sm:gap-4 hover:shadow-sm transition-shadow duration-300"
            >
              <div aria-hidden="true" className="mt-1 flex-shrink-0">
                {item.icon}
              </div>

              <div>
                <p className="text-sm text-gray-500 leading-tight mb-1">
                  {item.label}
                </p>
                <p className="text-sm font-semibold text-gray-800 leading-snug">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="space-y-6 text-gray-800 mt-6">
  <p>
    <strong><a href="https://www.sobhabiopolis.co.in" className="text-blue-800">Sobha Biopolis</a></strong> is a premium residential apartment project by <strong><a href="https://www.sobha.com" target="_blank" rel="noopener noreferrer" className="text-blue-800">SOBHA Limited</a></strong>, located on <strong>Ambalipura–Sarjapur Road</strong>, near Kodathi, opposite Wipro SEZ, Mullur, East Bangalore. The project is spread across <strong>27.64 acres</strong> and features <strong>3 residential buildings with 11 wings</strong>, offering <strong>2,285 apartments</strong> in <strong>1, 2, 3 & 4 BHK</strong> configurations. Apartment sizes range from <strong>1,071 sq. ft. to 3,429 sq. ft.</strong>, with prices starting at <strong>₹1.27 crore onwards</strong>.
  </p>

  <p>
    The exact <strong><a href="https://www.sobhabiopolis.co.in/location" className="text-blue-800">Sobha Biopolis Location</a></strong> is at Ambalipura–Sarjapur Road, near Kodathi, opposite Wipro SEZ, Mullur, Bengaluru, Karnataka 560035. The project enjoys a strategic position close to major employment hubs, including Wipro SEZ, with convenient access to Sarjapur Road, Bellandur and other important parts of East and Southeast Bangalore. Chikka Bellandur Lake is situated just north of the project site. The surrounding neighbourhood also provides access to schools, hospitals, shopping destinations and everyday conveniences, with 13 schools located within an 8 km road radius.
  </p>

  <h2 className="text-2xl font-bold">Project at a Glance</h2>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Project Type:</strong> Premium Residential Apartments by SOBHA Limited</li>
    <li><strong>Location:</strong> Ambalipura–Sarjapur Road, near Kodathi, Mullur</li>
    <li><strong>Landmark:</strong> Opposite Wipro SEZ</li>
    <li><strong>Project Stage:</strong> Pre-Launch Residential Project</li>
    <li><strong>Land Area:</strong> 27.64 acres</li>
    <li><strong>Unit Types:</strong> 1, 2, 3 & 4 BHK apartments</li>
    <li><strong>Total Homes:</strong> 2,285 apartments</li>
    <li><strong>Buildings:</strong> 3 residential buildings with 11 wings</li>
    <li><strong>Building 1 Height:</strong> 2 Basements + Ground + 29 Floors</li>
    <li><strong>Buildings 2 & 3 Height:</strong> 2 Basements + Ground + 27 Floors each</li>
    <li><strong>Tallest Building Height:</strong> 93.45 metres</li>
    <li><strong>Parking:</strong> Two basement levels planned for parking</li>
    <li><strong>Clubhouse:</strong> One dedicated clubhouse building</li>
    <li><strong>Activity Blocks:</strong> 4 additional activity blocks</li>
    <li><strong>Green Area:</strong> Approximately 4.73 hectares (11.7 acres)</li>
    <li><strong>Development Phases:</strong> Phase 1 with 1,513 homes and Phase 2 with 772 homes</li>
    <li><strong>RERA Status:</strong> To be confirmed</li>
  </ul>

  <h3 className="text-xl font-bold">Unit Sizes and Starting Prices</h3>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>1 BHK:</strong> 1,071 sq. ft. – ₹1.27 Cr onwards</li>
    <li><strong>2 BHK Luxe:</strong> 1,536 sq. ft. – ₹1.83 Cr onwards</li>
    <li><strong>2 BHK Grande:</strong> 1,714 sq. ft. – ₹2.04 Cr onwards</li>
    <li><strong>3 BHK Luxe:</strong> 2,214 sq. ft. – ₹2.64 Cr onwards</li>
    <li><strong>3 BHK Grande:</strong> 2,571 sq. ft. – ₹3.06 Cr onwards</li>
    <li><strong>4 BHK Luxe:</strong> 3,071 sq. ft. – ₹3.66 Cr onwards</li>
    <li><strong>4 BHK Grande:</strong> 3,429 sq. ft. – ₹4.08 Cr onwards</li>
  </ul>

  <h3 className="text-xl font-bold">USPs: Why Should You Buy an Apartment in Sobha Biopolis?</h3>

  <p>
    <b>Sobha Biopolis Mullur</b> is an upcoming residential development in East Bangalore, offering a large-scale apartment community along the Ambalipura–Sarjapur Road corridor. Its extensive land area, multiple residential wings, varied apartment configurations and proximity to Wipro SEZ make it an interesting option for homebuyers looking at the Sarjapur Road neighbourhood.
  </p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>27.64-acre residential development:</strong> Sobha Biopolis is planned across 27.64 acres, featuring 3 residential buildings, 11 wings and 2,285 apartments with multiple home configurations.</li>
    <li><strong>Strategic location opposite Wipro SEZ:</strong> Situated near Kodathi on Ambalipura–Sarjapur Road, the project is directly opposite Wipro SEZ, offering convenient access to a major employment destination.</li>
    <li><strong>Three residential buildings:</strong> The development comprises 3 buildings with 11 wings, featuring different floor configurations. Building 1 has 29 upper floors, while Buildings 2 and 3 have 27 upper floors each.</li>
    <li><strong>Two-phase development:</strong> Phase 1 includes Wings 1 to 7 with 1,513 apartments, while Phase 2 comprises Wings 8 to 11 with another 772 apartments.</li>
    <li><strong>Wide range of apartment choices:</strong> Buyers can choose from 1, 2, 3 and 4 BHK homes across seven unit types, with super built-up areas ranging from 1,071 sq. ft. to 3,429 sq. ft.</li>
    <li><strong>Approximately 11.7 acres of green space:</strong> The project plan includes a green belt of approximately 4.73 hectares, equivalent to around 11.7 acres, providing substantial landscaped and open areas within the development.</li>
    <li><strong>Dedicated clubhouse and activity blocks:</strong> The master plan includes a separate clubhouse building and four additional activity blocks for recreational and community activities.</li>
    <li><strong>Two basement parking levels:</strong> All three residential buildings are planned with two basement levels, providing dedicated space for vehicle parking.</li>
    <li><strong>Premium marble flooring:</strong> Marble flooring is specified for the foyer, living room, dining area, bedrooms and corridors, adding an elegant finish to the apartment interiors.</li>
    <li><strong>Lake-side surroundings:</strong> Chikka Bellandur Lake is located just north of the project site, adding a natural landmark to the surrounding neighbourhood.</li>
    <li><strong>Established educational infrastructure:</strong> The locality offers access to 13 schools within an 8 km road radius, making the surrounding area convenient for families.</li>
    <li><strong>SOBHA Limited's developer experience:</strong> Developed by SOBHA Limited, the project benefits from a developer known for its residential and commercial developments and focus on construction quality.</li>
  </ul>

  <h3 className="text-xl font-bold">Key Dates</h3>

  <p>
    The planned launch of Sobha Biopolis is scheduled for Q1 2027, with possession targeted for 30 June 2030.
  </p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Pre-Launch:</strong> November 2026</li>
    <li><strong>Launch Date:</strong> Q1 2027</li>
    <li><strong>Completion Date:</strong> June 2030</li>
    <li><strong>Possession Date:</strong> 30 June 2030</li>
  </ul>

  <h3 className="text-xl font-bold">Latest Updates – December 2026</h3>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>November 2026:</strong> Sobha Biopolis entered its pre-launch phase.</li>
    <li><strong>December 2026:</strong> The project is in the pre-launch stage, with details covering its 27.64-acre development, 3 residential buildings and 2,285 apartments.</li>
    <li><strong>Q1 2027:</strong> The official project launch is planned.</li>
    <li><strong>30 June 2030:</strong> Proposed possession date for the residential development.</li>
  </ul>

  <h3 className="text-xl font-bold">What Does Biopolis Mean?</h3>

  <p>
    The name <strong>Biopolis</strong> combines the idea of biological life and an urban community. It suggests a residential environment where modern city living can exist alongside natural surroundings and green spaces. At Sobha Biopolis, this concept is reflected in the planned 27.64-acre development, which includes a green belt of approximately 11.7 acres, residential buildings, a clubhouse and dedicated activity blocks. The project brings together apartment living, landscaped spaces and recreational facilities within one integrated residential community.
  </p>

  <h3 className="text-xl font-bold">RERA</h3>

  <p>
    The <strong>Sobha Biopolis RERA</strong> registration details are currently to be confirmed. As the project is in its pre-launch stage, buyers should verify the Karnataka RERA registration number, approved project plans, building permissions and other statutory documents before making a booking or financial commitment. The final RERA details should be checked against the Karnataka RERA website and official project documentation once available.
  </p>

  <h3 className="text-xl font-bold">Reviews</h3>

  <p>
    <strong>Sobha Biopolis Reviews</strong> will help prospective buyers understand the project's location, apartment configurations, development planning and specifications. As the project is currently in its pre-launch stage, verified resident reviews and actual occupancy experiences are not yet available. Buyers can evaluate the development based on its proposed master plan, proximity to Wipro SEZ, apartment sizes, green spaces and the developer's track record. Independent feedback and updated project information should be considered before making a purchase decision.
  </p>

  <h3 className="text-xl font-bold">Brochure</h3>

  <p>
    The <strong>Sobha Biopolis Brochure</strong> is an important resource for buyers looking for detailed information about the proposed residential development. It is expected to cover the project master plan, building layouts, apartment floor plans, specifications, amenities, location advantages and other development details. Interested buyers should refer to the latest available brochure and verify all specifications with the developer before booking.
  </p>

  <h3 className="text-xl font-bold">EOI (Expression of Interest)</h3>

  <p>
    The <strong>Sobha Biopolis EOI (Expression of Interest)</strong> allows prospective buyers to register their interest in the project ahead of the official launch. Buyers can submit a refundable EOI amount to express their preference for an apartment configuration and participate in the early booking process.
  </p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>EOI Amount:</strong> ₹5 Lakhs (Refundable, subject to applicable terms and conditions).</li>
  </ul>

  <p>
    The refund conditions, registration procedure and booking terms should be verified with the authorised sales team before submitting the EOI.
  </p>

  <h3 className="text-xl font-bold">Payment Plan</h3>

  <p>
    The <strong>Sobha Biopolis Payment Plan</strong> follows a construction-linked payment structure, allowing buyers to pay for their apartments across different stages of the development. The proposed payment schedule is divided into booking, agreement, construction and possession milestones.
  </p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>10%</strong> – At the time of booking</li>
    <li><strong>10%</strong> – Upon signing the Sale Agreement</li>
    <li><strong>70%</strong> – Split across 15 construction-linked milestones</li>
    <li><strong>10%</strong> – At the time of possession</li>
  </ul>

  <p>
    Buyers should refer to the latest official payment schedule for the detailed construction milestones, payment due dates and applicable terms and conditions.
  </p>

  <h3 className="text-xl font-bold">About the Builder</h3>

  <p>
    <strong>SOBHA Limited</strong> is an established Indian real estate developer known for its residential apartments, villas, commercial developments and contractual construction projects. Founded in 1995, the company has developed a presence across several major Indian cities, with a focus on quality construction, architectural planning and in-house execution capabilities. Its portfolio includes residential communities, luxury apartments and integrated developments.
  </p>

  <p>
    With Sobha Biopolis, the developer plans to introduce a large residential community in Mullur, East Bangalore. The proposed development spans 27.64 acres and includes 2,285 apartments across 3 residential buildings with 11 wings. The project combines multiple apartment configurations, dedicated recreational spaces and landscaped areas along the Ambalipura–Sarjapur Road corridor.
  </p>
</div>

      </div>
    </section>
  );
}
