/* eslint-disable react/no-unescaped-entities */
import { IntLink, ExtLink } from "./SeoLinks";
import Link from "next/link";


const MAP_EMBED_URL =
  "https://www.google.com/maps?q=Ambalipura-Sarjapur%20Road,%20Mullur,%20Bengaluru&output=embed";

export default function LocationSection() {
  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="w-full bg-white pt-14 px-3 md:px-0"
    >
      <div className="max-w-5xl mx-auto">
        <h2
          id="location-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          Location and Connectivity
        </h2>

        <div className="w-full h-px bg-gray-200 mb-6" />
        <div className="space-y-6 text-gray-800 mb-6">
  <p>
    <strong>Sobha Biopolis</strong> is located on <strong>Ambalipura–Sarjapur Road, near Kodathi, in Mullur, Southeast Bangalore</strong>. The residential development by SOBHA Limited is positioned opposite <strong>Wipro SEZ</strong>, placing it close to established IT and business destinations along the Sarjapur Road and Outer Ring Road corridors.
  </p>

  <p>
    Spread across 27.64 acres, Sobha Biopolis is planned in a location that connects residents to employment hubs, educational institutions, healthcare facilities and everyday conveniences in Southeast Bangalore. Its proximity to Sarjapur Road, Kodathi and the surrounding technology corridor makes the location relevant for both homebuyers and professionals working in the area.
  </p>
</div>
        <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm mb-8">
          <div className="w-full h-95 md:h-115">
            <iframe
              src={MAP_EMBED_URL}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Sobha Biopolis location map — Sarjapur, Bangalore"
              aria-label="Google Maps showing Sobha Biopolis location in Sarjapur, Bangalore"
            />
          </div>

          <Link
            href="/location"
            aria-label="Know more about Sobha Biopolis location in Sarjapur, Bangalore"
            className="block w-full bg-primary hover:bg-primary-dark text-white text-center font-semibold text-lg py-4 transition-colors duration-200"
          >
            Know More About Location
          </Link>
        </div>

        <div className="space-y-6 text-gray-800 mb-6">
  <h3 className="text-xl font-bold">Sobha Biopolis Address</h3>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Project:</strong> Sobha Biopolis</li>
    <li><strong>Area:</strong> Ambalipura–Sarjapur Road, near Kodathi, Mullur</li>
    <li><strong>City:</strong> Bengaluru</li>
    <li><strong>State:</strong> Karnataka</li>
    <li><strong>Country:</strong> India</li>
    <li><strong>PIN Code:</strong> 560035</li>
    <li><strong>Landmark:</strong> Opposite Wipro SEZ</li>
  </ul>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Micro-market –</strong> Mullur – Kodathi – Sarjapur Road, a growing residential and employment corridor in Southeast Bangalore.</li>
    <li><strong>Employment Hubs –</strong> Close to Wipro SEZ and other IT and commercial destinations along Sarjapur Road and the Outer Ring Road.</li>
    <li><strong>Key Roads –</strong> Access to the Sarjapur Road network and connecting routes towards HSR Layout, Bellandur, Marathahalli and Whitefield.</li>
    <li><strong>Residential Catchment –</strong> Near established and developing neighbourhoods such as Kodathi, Gunjur, Varthur and Sarjapur.</li>
  </ul>

  <h3 className="text-xl font-bold">Address &amp; Landmark</h3>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Landmark:</strong> Opposite Wipro SEZ, near Kodathi.</li>
    <li><strong>Nearby Areas:</strong> Mullur, Kodathi, Gunjur, Varthur, Bellandur and Sarjapur.</li>
    <li><strong>Location:</strong> Ambalipura–Sarjapur Road, Bengaluru – 560035.</li>
    <li><strong>Coordinates:</strong> Exact project-site coordinates to be confirmed from the official location map.</li>
    <li><strong>Plus Code:</strong> To be confirmed.</li>
  </ul>

  <h3 className="text-xl font-bold">Map and Directions</h3>

  <p>
    The project is located opposite Wipro SEZ near Kodathi on the Ambalipura–Sarjapur Road stretch. Buyers can use the project’s confirmed Google Maps location pin for accurate navigation and directions. The exact map link should be added once the official project-site coordinates are available.
  </p>

  <h3 className="text-xl font-bold">Location Advantages of Sobha Biopolis</h3>

  <p>
    Sobha Biopolis is positioned in Southeast Bangalore, close to the Sarjapur Road technology corridor. Its location opposite Wipro SEZ provides convenient access to a major employment destination, while nearby residential neighbourhoods offer access to schools, hospitals, shopping and daily services.
  </p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Opposite Wipro SEZ:</strong> Located close to a major IT and commercial employment destination.</li>
    <li><strong>Sarjapur Road Connectivity:</strong> Access to the wider road network connecting Southeast Bangalore with Bellandur, HSR Layout and other business districts.</li>
    <li><strong>Established Neighbourhoods:</strong> Near Kodathi, Gunjur, Varthur and Sarjapur.</li>
    <li><strong>Educational Access:</strong> The project location is within reach of several schools; the supplied project information identifies 13 schools within an 8 km road distance.</li>
    <li><strong>Lake-Side Surroundings:</strong> Chikka Bellandur Lake is located to the north of the project site.</li>
  </ul>

  <h3 className="text-xl font-bold">Connectivity Snapshot</h3>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300 text-left">
      <thead className="bg-gray-100">
        <tr>
          <th className="border border-gray-300 p-3">Key Infrastructure</th>
          <th className="border border-gray-300 p-3">Distance / Travel Time</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="border border-gray-300 p-3">Wipro SEZ</td>
          <td className="border border-gray-300 p-3">Opposite the project</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">Kodathi</td>
          <td className="border border-gray-300 p-3">Nearby</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">Sarjapur Road</td>
          <td className="border border-gray-300 p-3">Location corridor</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">Bellandur</td>
          <td className="border border-gray-300 p-3">Distance to be verified</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">Outer Ring Road (ORR)</td>
          <td className="border border-gray-300 p-3">Distance to be verified</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">Whitefield / ITPL</td>
          <td className="border border-gray-300 p-3">Distance to be verified</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">Kempegowda International Airport</td>
          <td className="border border-gray-300 p-3">Distance to be verified</td>
        </tr>
      </tbody>
    </table>
  </div>

  <p>
    <em>Distances and travel times should be confirmed using the final project entrance location and current road conditions. Exact figures have not been supplied.</em>
  </p>

  <h3 className="text-xl font-bold">Public Transport Options</h3>

  <p>
    Public transport access around Sobha Biopolis is supported by the wider Sarjapur Road and Southeast Bangalore network. The nearest bus stops, operating routes and metro connections should be checked against current transport information before publishing specific route numbers or travel times.
  </p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>BMTC Buses –</strong> BMTC services operate across Sarjapur Road and nearby residential and commercial areas. The nearest stop and routes serving the project entrance should be confirmed.</li>
    <li><strong>Railway Connectivity –</strong> Nearby railway options can be assessed through the wider Bengaluru suburban and city railway network. The most convenient station and distance should be verified.</li>
    <li><strong>Namma Metro –</strong> Metro connectivity can be accessed through the wider Bengaluru network, subject to the nearest operational station and available connecting transport. Confirm the current station and route before publishing a distance or travel time.</li>
  </ul>

  <h3 className="text-xl font-bold">Connectivity to Sobha Biopolis</h3>

  <p>
    Sobha Biopolis benefits from its position on the Ambalipura–Sarjapur Road corridor. The location provides road access towards major residential and commercial areas in Southeast Bangalore, including Bellandur, HSR Layout, Gunjur and Varthur. Its position opposite Wipro SEZ is particularly relevant for professionals working in the nearby technology corridor.
  </p>

  <h3 className="text-xl font-bold">Airport Connectivity</h3>

  <p>
    <b><a href="https://en.wikipedia.org/wiki/Kempegowda_International_Airport" target="_blank" rel="noopener noreferrer" className="text-blue-800">Kempegowda International Airport</a></b> is accessible from the project through Bangalore's road network. The actual journey time depends on the selected route, traffic conditions and time of travel.
  </p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Airport:</strong> Kempegowda International Airport, Bengaluru.</li>
    <li><strong>Distance:</strong> To be confirmed from the project entrance.</li>
    <li><strong>Public Travel:</strong> Airport taxis and app-based cab services are available across Bangalore. The nearest airport bus connection should be checked before publishing specific route details.</li>
  </ul>

  <h3 className="text-xl font-bold">Road Connectivity</h3>

  <p>
    The project is situated along the Ambalipura–Sarjapur Road corridor, which connects several important residential and employment areas in Southeast Bangalore. Residents can use the surrounding road network to travel towards Sarjapur, Bellandur, HSR Layout, Gunjur and Varthur.
  </p>

  <h3 className="text-xl font-bold">Highway Access</h3>

  <p>
    Sobha Biopolis has access to the wider road network through Sarjapur Road and its connecting arterial routes. These roads link the locality with major employment centres and residential areas across Bangalore.
  </p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Sarjapur Road:</strong> Provides connectivity towards Sarjapur, HSR Layout, Bellandur and other parts of Southeast Bangalore.</li>
    <li><strong>Outer Ring Road:</strong> Offers access to important IT and commercial destinations along the eastern and southeastern business corridor.</li>
    <li><strong>Connecting Road Network:</strong> Routes towards Varthur, Gunjur and Whitefield support travel to nearby residential and commercial locations.</li>
  </ul>

  <p>
    <em>Specific highway distances, proposed road projects and travel-time estimates should be added only after checking the latest approved infrastructure plans and route information.</em>
  </p>

  <h3 className="text-xl font-bold">Market Comparison – Sarjapur Road vs Whitefield</h3>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300 text-left">
      <thead className="bg-gray-100">
        <tr>
          <th className="border border-gray-300 p-3">Market Comparison</th>
          <th className="border border-gray-300 p-3">Sarjapur Road</th>
          <th className="border border-gray-300 p-3">Whitefield</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="border border-gray-300 p-3">Market Phase</td>
          <td className="border border-gray-300 p-3">Established and expanding residential corridor</td>
          <td className="border border-gray-300 p-3">Mature residential and IT market</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">Employment Access</td>
          <td className="border border-gray-300 p-3">Wipro SEZ and nearby IT corridors</td>
          <td className="border border-gray-300 p-3">ITPL and established technology parks</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">Residential Development</td>
          <td className="border border-gray-300 p-3">Mix of established communities and new projects</td>
          <td className="border border-gray-300 p-3">Established apartments and large residential townships</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">Connectivity</td>
          <td className="border border-gray-300 p-3">Sarjapur Road and connecting routes to ORR</td>
          <td className="border border-gray-300 p-3">Whitefield Main Road, Varthur Road and metro connectivity</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">Best Suited For</td>
          <td className="border border-gray-300 p-3">Buyers seeking access to Southeast Bangalore employment hubs</td>
          <td className="border border-gray-300 p-3">Buyers seeking established residential and commercial infrastructure</td>
        </tr>
      </tbody>
    </table>
  </div>

  <p>
    Sobha Biopolis offers a residential option in the Sarjapur Road growth corridor, with its location opposite Wipro SEZ and near Kodathi. Its position is relevant for buyers who want access to Southeast Bangalore's employment destinations and established neighbourhoods. Property investment potential should be assessed using current transaction prices, rental evidence, infrastructure progress and the project's final approvals rather than assumed appreciation.
  </p>

  <h3 className="text-xl font-bold">Top 6 Reasons to Choose Mullur / Sarjapur Road for Investment</h3>

  <h3 className="text-xl font-bold">1. The Southeast Bangalore Technology Corridor</h3>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Wipro SEZ:</strong> Sobha Biopolis is located directly opposite Wipro SEZ, providing proximity to a major employment destination.</li>
    <li><strong>IT Employment Catchment:</strong> The surrounding Sarjapur Road and ORR corridors connect several technology and business districts.</li>
    <li><strong>Residential Demand:</strong> The presence of employment hubs supports housing demand from professionals working in the surrounding areas.</li>
    <li><strong>Growing Neighbourhoods:</strong> Mullur, Kodathi, Gunjur and Varthur form part of the developing residential belt in Southeast Bangalore.</li>
  </ul>

  <h3 className="text-xl font-bold">2. Access to Established Residential Markets</h3>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Sarjapur Road:</strong> Connects the project with established and developing residential communities.</li>
    <li><strong>Bellandur:</strong> Provides access to a major residential and commercial area along the ORR corridor.</li>
    <li><strong>Gunjur and Varthur:</strong> Nearby neighbourhoods with residential developments and everyday services.</li>
    <li><strong>Whitefield:</strong> Accessible through connecting roads, subject to route and traffic conditions.</li>
  </ul>

  <h3 className="text-xl font-bold">3. Employment Accessibility</h3>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Wipro SEZ:</strong> Located opposite the project.</li>
    <li><strong>Sarjapur Road IT Corridor:</strong> Provides access to several technology offices and business establishments.</li>
    <li><strong>Outer Ring Road:</strong> Connects Southeast Bangalore with major employment centres.</li>
    <li><strong>Whitefield:</strong> An established IT and commercial destination within the broader East Bangalore employment network.</li>
  </ul>

  <h3 className="text-xl font-bold">4. Strategic Road Connectivity</h3>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Sarjapur Road:</strong> The primary road corridor serving the project location.</li>
    <li><strong>Bellandur and ORR:</strong> Connected through the surrounding arterial road network.</li>
    <li><strong>HSR Layout:</strong> Accessible through connecting roads from the Sarjapur Road corridor.</li>
    <li><strong>Whitefield and Varthur:</strong> Reachable through the wider Southeast and East Bangalore road network.</li>
  </ul>

  <h3 className="text-xl font-bold">5. Access to Social Infrastructure</h3>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Schools:</strong> The project information identifies 13 schools within an 8 km road distance.</li>
    <li><strong>Healthcare:</strong> Hospitals and medical facilities are available across the wider Sarjapur Road, Bellandur and nearby residential areas.</li>
    <li><strong>Shopping:</strong> Residents can access retail and shopping destinations in the surrounding neighbourhoods.</li>
    <li><strong>Daily Convenience:</strong> Local markets, restaurants and essential services serve the nearby residential catchment.</li>
  </ul>

  <h3 className="text-xl font-bold">6. Large-Scale Residential Development</h3>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>27.64-Acre Site:</strong> Sobha Biopolis is planned across a sizeable residential land parcel.</li>
    <li><strong>Three Buildings:</strong> The development comprises three residential buildings with 11 wings.</li>
    <li><strong>2,285 Apartments:</strong> The project is planned with a range of 1, 2, 3 and 4 BHK homes.</li>
    <li><strong>Green Belt:</strong> The development plan includes an approximately 4.73-hectare green belt, subject to the final approved layout.</li>
  </ul>

  <h3 className="text-xl font-bold">Educational Hub: Schools Near Sobha Biopolis</h3>

  <p>
    The area around Sobha Biopolis is served by educational institutions across Sarjapur Road, Kodathi, Gunjur, Bellandur and nearby neighbourhoods. The project information indicates that 13 schools are located within an 8 km road distance. Individual school names, distances and curricula should be verified using the latest school locations and actual driving routes before publication.
  </p>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300 text-left">
      <thead className="bg-gray-100">
        <tr>
          <th className="border border-gray-300 p-3">Educational Infrastructure</th>
          <th className="border border-gray-300 p-3">Details</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="border border-gray-300 p-3">Schools within the surrounding area</td>
          <td className="border border-gray-300 p-3">13 schools identified within an 8 km road distance, as per supplied project information</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">Nearby Education Catchment</td>
          <td className="border border-gray-300 p-3">Kodathi, Gunjur, Sarjapur Road and surrounding neighbourhoods</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">School Names and Curricula</td>
          <td className="border border-gray-300 p-3">To be confirmed against current school information</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">Travel Distances</td>
          <td className="border border-gray-300 p-3">To be verified from the project entrance</td>
        </tr>
      </tbody>
    </table>
  </div>

  <h3 className="text-xl font-bold">Healthcare Infrastructure Near Sobha Biopolis</h3>

  <p>
    Residents can access healthcare facilities across the wider Sarjapur Road, Bellandur, HSR Layout and Southeast Bangalore areas. The nearest hospitals, their specialties and driving distances should be checked against current hospital locations before adding specific names or travel estimates.
  </p>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300 text-left">
      <thead className="bg-gray-100">
        <tr>
          <th className="border border-gray-300 p-3">Healthcare Infrastructure</th>
          <th className="border border-gray-300 p-3">Details</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="border border-gray-300 p-3">Nearby Healthcare Areas</td>
          <td className="border border-gray-300 p-3">Sarjapur Road, Bellandur and surrounding neighbourhoods</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">Hospital Names</td>
          <td className="border border-gray-300 p-3">To be verified</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">Specialties</td>
          <td className="border border-gray-300 p-3">To be confirmed for each facility</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">Distance / Travel Time</td>
          <td className="border border-gray-300 p-3">To be verified from the project entrance</td>
        </tr>
      </tbody>
    </table>
  </div>

  <h3 className="text-xl font-bold">Major Employment Hubs Near Sobha Biopolis</h3>

  <p>
    Sobha Biopolis is positioned opposite Wipro SEZ, giving it direct proximity to an established employment destination. The wider location also connects with the Sarjapur Road and Outer Ring Road technology corridors.
  </p>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300 text-left">
      <thead className="bg-gray-100">
        <tr>
          <th className="border border-gray-300 p-3">Business Hub</th>
          <th className="border border-gray-300 p-3">Location / Connectivity</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="border border-gray-300 p-3">Wipro SEZ</td>
          <td className="border border-gray-300 p-3">Opposite the project</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">Sarjapur Road Employment Corridor</td>
          <td className="border border-gray-300 p-3">Accessible through the surrounding road network</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">Bellandur IT Corridor</td>
          <td className="border border-gray-300 p-3">Connected through routes towards Bellandur and ORR</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">Outer Ring Road Business Districts</td>
          <td className="border border-gray-300 p-3">Accessible through the wider arterial road network</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">Whitefield IT Hubs</td>
          <td className="border border-gray-300 p-3">Connected through routes towards Varthur and Whitefield</td>
        </tr>
      </tbody>
    </table>
  </div>

  <p>
    <em>Exact distances and travel times for individual business parks should be verified before publication.</em>
  </p>

  <h3 className="text-xl font-bold">Lifestyle &amp; Entertainment Near Sobha Biopolis</h3>

  <p>
    The surrounding neighbourhoods of Sarjapur Road, Bellandur, Gunjur and Varthur provide access to shopping, dining, entertainment and everyday retail destinations. The final list of nearby malls and leisure venues should be checked against current locations and road distances.
  </p>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300 text-left">
      <thead className="bg-gray-100">
        <tr>
          <th className="border border-gray-300 p-3">Lifestyle Destination</th>
          <th className="border border-gray-300 p-3">Location / Connectivity</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="border border-gray-300 p-3">Shopping and Retail</td>
          <td className="border border-gray-300 p-3">Available across Sarjapur Road and nearby residential areas</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">Restaurants and Cafes</td>
          <td className="border border-gray-300 p-3">Located throughout the Sarjapur Road and Bellandur corridors</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">Malls and Entertainment</td>
          <td className="border border-gray-300 p-3">Accessible through the wider Southeast Bangalore road network</td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3">Daily Convenience</td>
          <td className="border border-gray-300 p-3">Local shops, supermarkets and essential services in nearby neighbourhoods</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>
      </div>
    </section>
  );
}
