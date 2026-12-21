/* eslint-disable react/no-unescaped-entities */
import DownloadActions from "@/components/DownloadActions";
import PageHero from "@/components/PageHero";
import Link from "next/link";
const MAP_EMBED_URL =
  "https://www.google.com/maps?q=Ambalipura-Sarjapur%20Road,%20Mullur,%20Bengaluru&output=embed";

function LocationPage() {
  return (
    <>
      <main className="w-full bg-white px-4 md:px-0">
        <div>
          <PageHero title={"Location"} />
        </div>
        <div className="max-w-5xl mx-auto py-10">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center">
            Sobha Biopolis Location and Connectivity
          </h1>
          <DownloadActions/>
          <div className="space-y-6 text-gray-800 mt-6">
  <p>
    <strong><a href="https://www.sobhabiopolis.co.in" className="text-blue-800">Sobha Biopolis</a></strong> is located in <strong>Mullur, off Ambalipura–Sarjapur Road</strong>, near Kodathi, opposite Wipro SEZ, East Bangalore – 560035. Developed by <strong>Sobha Limited</strong>, the project is planned across approximately <strong><a href="https://www.sobhabiopolis.co.in/master-plan" className="text-blue-800">27.64 acres</a></strong>, with <strong>1, 2, 3 and 4 BHK apartments</strong> and around <strong>2,285 units</strong>.
  </p>

  <p>
    The location provides access to major employment areas such as <strong>Wipro SEZ, RGA Tech Park, Bellandur</strong> and the <strong>Outer Ring Road</strong>. <strong>Whitefield and ITPL</strong> are approximately 13 km away, while <strong>Carmelaram Railway Station</strong> is around 3.2 km from the project.
  </p>

  <h2 className="text-2xl font-bold">Sobha Biopolis Exact Location and Address</h2>

  <p>
    The address of Sobha Biopolis is Ambalipura–Sarjapur Road, near Kodathi, opposite Wipro SEZ, Mullur, Bengaluru, Karnataka 560035.
  </p>

  <p>
    The project is close to Carmelaram, Doddakannelli and Chikka Bellandur Lake. Its location also provides road access to Varthur, Bellandur and Whitefield.
  </p>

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

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300 text-left">
      <thead className="bg-gray-100">
        <tr>
          <th className="border border-gray-300 p-3">Location Detail</th>
          <th className="border border-gray-300 p-3">Information</th>
        </tr>
      </thead>
      <tbody>
        <tr><td className="border border-gray-300 p-3">Project Name</td><td className="border border-gray-300 p-3"><strong>Sobha Biopolis</strong></td></tr>
        <tr><td className="border border-gray-300 p-3">Address</td><td className="border border-gray-300 p-3"><strong>Ambalipura–Sarjapur Road, near Kodathi, Mullur</strong></td></tr>
        <tr><td className="border border-gray-300 p-3">Landmark</td><td className="border border-gray-300 p-3"><strong>Opposite Wipro SEZ</strong></td></tr>
        <tr><td className="border border-gray-300 p-3">Location</td><td className="border border-gray-300 p-3"><strong>East Bangalore</strong></td></tr>
        <tr><td className="border border-gray-300 p-3">Builder</td><td className="border border-gray-300 p-3"><strong>Sobha Limited</strong></td></tr>
        <tr><td className="border border-gray-300 p-3">Land Area</td><td className="border border-gray-300 p-3"><strong>27.64 Acres</strong></td></tr>
        <tr><td className="border border-gray-300 p-3">Total Units</td><td className="border border-gray-300 p-3"><strong>Approx. 2,285</strong></td></tr>
        <tr><td className="border border-gray-300 p-3">Configurations</td><td className="border border-gray-300 p-3"><strong>1, 2, 3 and 4 BHK</strong></td></tr>
        <tr><td className="border border-gray-300 p-3">Proposed Possession</td><td className="border border-gray-300 p-3"><strong>December 2032</strong></td></tr>
      </tbody>
    </table>
  </div>

  <h2 className="text-2xl font-bold">Sobha Biopolis Location Highlights</h2>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Wipro SEZ:</strong> Approximately 1.6 km</li>
    <li><strong>Carmelaram Junction:</strong> Around 3 km</li>
    <li><strong>Carmelaram Railway Station:</strong> Around 3.2 km</li>
    <li><strong>Doddakannelli:</strong> Around 4 km</li>
    <li><strong>Varthur:</strong> Around 6.2 km</li>
    <li><strong>Bellandur and Outer Ring Road:</strong> Around 8–9 km</li>
    <li><strong>Whitefield and ITPL:</strong> Around 13.1 km</li>
    <li><strong>Kempegowda International Airport:</strong> Around 47 km</li>
  </ul>

  <h2 className="text-2xl font-bold">Connectivity from Sobha Biopolis</h2>

  <p>
    <strong>Sobha Biopolis</strong> is connected to nearby areas through <strong>Ambalipura–Sarjapur Road</strong> and the surrounding road network. Residents can travel towards <strong>Carmelaram, Kodathi, Doddakannelli, Varthur</strong> and <strong>Bellandur</strong>.
  </p>

  <p>
    The Outer Ring Road provides access to major office locations such as Embassy TechVillage, RMZ Ecospace and Cessna Business Park. The Varthur road network connects the area towards Whitefield and ITPL.
  </p>

  <p>Major road connections include:</p>

  <ul className="list-disc space-y-2 pl-6">
    <li>Ambalipura–Sarjapur Road</li>
    <li>Carmelaram Road</li>
    <li>Doddakannelli Road</li>
    <li>Varthur Road</li>
    <li>Sarjapur Road</li>
    <li>Outer Ring Road</li>
  </ul>

  <p>
    Traffic can be heavy during office hours, so buyers should check actual travel times before making a purchase decision.
  </p>

  <h2 className="text-2xl font-bold">How to Reach Sobha Biopolis</h2>

  <p>
    The project can be reached from different parts of Bangalore through <strong>Sarjapur Road, Varthur</strong> and the <strong>Outer Ring Road</strong>.
  </p>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300 text-left">
      <thead className="bg-gray-100">
        <tr>
          <th className="border border-gray-300 p-3">Starting Point</th>
          <th className="border border-gray-300 p-3">Approx. Distance</th>
        </tr>
      </thead>
      <tbody>
        <tr><td className="border border-gray-300 p-3">Carmelaram</td><td className="border border-gray-300 p-3">3 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Doddakannelli</td><td className="border border-gray-300 p-3">4 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Dommasandra Circle</td><td className="border border-gray-300 p-3">5.9 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Varthur</td><td className="border border-gray-300 p-3">6.2 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Bellandur / RMZ Ecospace</td><td className="border border-gray-300 p-3">8.4–9 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Sarjapur Town</td><td className="border border-gray-300 p-3">11 km</td></tr>
        <tr><td className="border border-gray-300 p-3">HAL Airport</td><td className="border border-gray-300 p-3">11.8 km</td></tr>
        <tr><td className="border border-gray-300 p-3">ITPL, Whitefield</td><td className="border border-gray-300 p-3">13.1 km</td></tr>
        <tr><td className="border border-gray-300 p-3">MG Road</td><td className="border border-gray-300 p-3">19 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Kempegowda International Airport</td><td className="border border-gray-300 p-3">47 km</td></tr>
      </tbody>
    </table>
  </div>

  <p>Distances are approximate and may vary based on the selected route.</p>

  <h2 className="text-2xl font-bold">Metro, Railway and Airport Near Sobha Biopolis</h2>

  <p>
    <strong>Carmelaram Railway Station</strong> is the nearest existing railway facility, located approximately <strong>3.2 km</strong> from the project.
  </p>

  <p>
    The Blue Line metro corridor along the Outer Ring Road is under construction. Ibbaluru is a relevant planned station, around 7.2 km away. The proposed Sarjapur–Hebbal Metro corridor also includes planned stations around Ambedkar Nagar and Carmelaram. However, this corridor is awaiting further approvals and is not operational.
  </p>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300 text-left">
      <thead className="bg-gray-100">
        <tr>
          <th className="border border-gray-300 p-3">Transport Facility</th>
          <th className="border border-gray-300 p-3">Approx. Distance</th>
          <th className="border border-gray-300 p-3">Status</th>
        </tr>
      </thead>
      <tbody>
        <tr><td className="border border-gray-300 p-3">Carmelaram Railway Station</td><td className="border border-gray-300 p-3">3.2 km</td><td className="border border-gray-300 p-3">Operational</td></tr>
        <tr><td className="border border-gray-300 p-3">Ibbaluru Metro Station</td><td className="border border-gray-300 p-3">7.2 km</td><td className="border border-gray-300 p-3">Blue Line under construction</td></tr>
        <tr><td className="border border-gray-300 p-3">Proposed Ambedkar Nagar Metro Station</td><td className="border border-gray-300 p-3">1.1 km</td><td className="border border-gray-300 p-3">Proposed</td></tr>
        <tr><td className="border border-gray-300 p-3">Proposed Carmelaram Metro Station</td><td className="border border-gray-300 p-3">2.6 km</td><td className="border border-gray-300 p-3">Proposed</td></tr>
        <tr><td className="border border-gray-300 p-3">HAL Airport</td><td className="border border-gray-300 p-3">11.8 km</td><td className="border border-gray-300 p-3">Operational</td></tr>
        <tr><td className="border border-gray-300 p-3">Kempegowda International Airport</td><td className="border border-gray-300 p-3">47 km</td><td className="border border-gray-300 p-3">Operational</td></tr>
      </tbody>
    </table>
  </div>

  <h2 className="text-2xl font-bold">IT Hubs Near Sobha Biopolis</h2>

  <p>
    The project is located near the <strong>Sarjapur Road and Bellandur employment corridors</strong>. <strong>Wipro SEZ</strong> is one of the closest office locations, while several other technology parks are accessible through the surrounding roads.
  </p>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300 text-left">
      <thead className="bg-gray-100">
        <tr>
          <th className="border border-gray-300 p-3">IT Hub / Business Park</th>
          <th className="border border-gray-300 p-3">Approx. Distance</th>
        </tr>
      </thead>
      <tbody>
        <tr><td className="border border-gray-300 p-3">Wipro SEZ, Kodathi</td><td className="border border-gray-300 p-3">1.6 km</td></tr>
        <tr><td className="border border-gray-300 p-3">IndiQube The Fore</td><td className="border border-gray-300 p-3">1.7 km</td></tr>
        <tr><td className="border border-gray-300 p-3">MJR Tech Park</td><td className="border border-gray-300 p-3">2.3 km</td></tr>
        <tr><td className="border border-gray-300 p-3">RGA Tech Park</td><td className="border border-gray-300 p-3">3 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Prestige Tech Habitat</td><td className="border border-gray-300 p-3">5.1 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Wipro Corporate Office, Doddakannelli</td><td className="border border-gray-300 p-3">5.2 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Sattva Spectrum</td><td className="border border-gray-300 p-3">5.5 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Embassy TechVillage</td><td className="border border-gray-300 p-3">7.4 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Salarpuria Softzone</td><td className="border border-gray-300 p-3">7.6 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Global Technology Park</td><td className="border border-gray-300 p-3">8.1 km</td></tr>
        <tr><td className="border border-gray-300 p-3">RMZ Ecospace</td><td className="border border-gray-300 p-3">8.6 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Cessna Business Park</td><td className="border border-gray-300 p-3">8.6 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Prestige Tech Park</td><td className="border border-gray-300 p-3">9.3 km</td></tr>
        <tr><td className="border border-gray-300 p-3">ITPL, Whitefield</td><td className="border border-gray-300 p-3">13.1 km</td></tr>
      </tbody>
    </table>
  </div>

  <h2 className="text-2xl font-bold">Schools Near Sobha Biopolis</h2>

  <p>
    Families living at Sobha Biopolis can access several schools around Mullur, Kodathi, Carmelaram and Sarjapur Road.
  </p>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300 text-left">
      <thead className="bg-gray-100">
        <tr>
          <th className="border border-gray-300 p-3">School Name</th>
          <th className="border border-gray-300 p-3">Approx. Distance</th>
        </tr>
      </thead>
      <tbody>
        <tr><td className="border border-gray-300 p-3">St. Patrick's Academy</td><td className="border border-gray-300 p-3">1.1 km</td></tr>
        <tr><td className="border border-gray-300 p-3">New Baldwin International School</td><td className="border border-gray-300 p-3">1.8 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Sri Sri Ravishankar Vidya Mandir</td><td className="border border-gray-300 p-3">1.8 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Lakshya Public School</td><td className="border border-gray-300 p-3">2.4 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Harvest International School</td><td className="border border-gray-300 p-3">3.4 km</td></tr>
        <tr><td className="border border-gray-300 p-3">The Grandeur International School</td><td className="border border-gray-300 p-3">3.4 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Delhi Public School Bangalore East</td><td className="border border-gray-300 p-3">4 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Silver Oaks International School</td><td className="border border-gray-300 p-3">4.9 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Chrysalis High, Gunjur</td><td className="border border-gray-300 p-3">5 km</td></tr>
        <tr><td className="border border-gray-300 p-3">National Public School, East Sarjapur</td><td className="border border-gray-300 p-3">5.4 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Greenwood High International School</td><td className="border border-gray-300 p-3">6 km</td></tr>
        <tr><td className="border border-gray-300 p-3">The International School Bangalore</td><td className="border border-gray-300 p-3">7 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Oakridge International School</td><td className="border border-gray-300 p-3">7.6 km</td></tr>
      </tbody>
    </table>
  </div>

  <h2 className="text-2xl font-bold">Hospitals Near Sobha Biopolis</h2>

  <p>
    Residents can access hospitals and healthcare centres around Sarjapur Road, Carmelaram and Bellandur.
  </p>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300 text-left">
      <thead className="bg-gray-100">
        <tr>
          <th className="border border-gray-300 p-3">Hospital Name</th>
          <th className="border border-gray-300 p-3">Approx. Distance</th>
        </tr>
      </thead>
      <tbody>
        <tr><td className="border border-gray-300 p-3">Snehadaan Hospital</td><td className="border border-gray-300 p-3">Around 5 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Sahasra Hospital</td><td className="border border-gray-300 p-3">5.3 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Stanford Speciality Hospital</td><td className="border border-gray-300 p-3">5.7 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Manipal Hospital, Sarjapur Road</td><td className="border border-gray-300 p-3">7.1 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Motherhood Hospital</td><td className="border border-gray-300 p-3">7.8 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Cloudnine Hospital</td><td className="border border-gray-300 p-3">7.8 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Sakra World Hospital</td><td className="border border-gray-300 p-3">8.3 km</td></tr>
      </tbody>
    </table>
  </div>

  <h2 className="text-2xl font-bold">Malls and Shopping Centres Near Sobha Biopolis</h2>

  <p>
    Shopping facilities around the project include supermarkets, retail centres and malls in Sarjapur Road and Whitefield.
  </p>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300 text-left">
      <thead className="bg-gray-100">
        <tr>
          <th className="border border-gray-300 p-3">Mall / Shopping Centre</th>
          <th className="border border-gray-300 p-3">Approx. Distance</th>
        </tr>
      </thead>
      <tbody>
        <tr><td className="border border-gray-300 p-3">DMart</td><td className="border border-gray-300 p-3">2.9 km</td></tr>
        <tr><td className="border border-gray-300 p-3">CSK Mall</td><td className="border border-gray-300 p-3">4.1 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Vishal Mega Mart</td><td className="border border-gray-300 p-3">4.8 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Soul Space Spirit</td><td className="border border-gray-300 p-3">5.8 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Centro Mall</td><td className="border border-gray-300 p-3">5.8 km</td></tr>
        <tr><td className="border border-gray-300 p-3">Nexus Whitefield</td><td className="border border-gray-300 p-3">9.1 km</td></tr>
      </tbody>
    </table>
  </div>

  <h2 className="text-2xl font-bold">Nearby Places Around Sobha Biopolis</h2>

  <p>Some notable places around Mullur and the surrounding neighbourhood include:</p>

  <ul className="list-disc space-y-2 pl-6">
    <li>Chikka Bellandur Lake – Close to the project</li>
    <li>Devara Kere – Around 2.3 km</li>
    <li>Kodathi Kere – Around 3 km</li>
    <li>Carmelaram – Around 3 km</li>
    <li>Doddakannelli – Around 4 km</li>
    <li>Dommasandra Circle – Around 5.9 km</li>
    <li>Varthur – Around 6.2 km</li>
    <li>Bellandur – Around 8–9 km</li>
    <li>Sarjapur Town – Around 11 km</li>
  </ul>

  <h2 className="text-2xl font-bold">Upcoming Infrastructure Around Mullur</h2>

  <p>
    Future transport projects may improve connectivity around Sarjapur Road and Mullur. However, buyers should distinguish between operational facilities and projects that are still proposed or under construction.
  </p>

  <h3 className="text-xl font-bold">1. Sarjapur–Hebbal Metro Corridor</h3>

  <p>
    The proposed corridor is planned to connect Sarjapur with Hebbal. Planned stations around Ambedkar Nagar and Carmelaram may be relevant to the Mullur area. The project is awaiting further approvals, and its opening date is not confirmed.
  </p>

  <h3 className="text-xl font-bold">2. Blue Line Metro Corridor</h3>

  <p>
    The Blue Line is planned to connect the Silk Board area with KR Puram and Kempegowda International Airport. Its Outer Ring Road section is under construction, with Ibbaluru being a relevant planned station for the area.
  </p>

  <h3 className="text-xl font-bold">3. Carmelaram Railway Connectivity</h3>

  <p>
    Carmelaram Railway Station is already operational and provides rail access to destinations along the Bengaluru–Salem railway line.
  </p>

  <p>
    These developments may offer more travel options in the future, subject to project completion and operational timelines.
  </p>

  <h2 className="text-2xl font-bold">Is Mullur a Good Location to Buy a Home?</h2>

  <p>
    Mullur is worth considering for buyers looking for a home near Sarjapur Road, Kodathi, Bellandur and the Outer Ring Road. Its proximity to Wipro SEZ and RGA Tech Park is useful for professionals working in the nearby employment areas.
  </p>

  <p>
    The locality also has schools, hospitals, shopping centres and an existing railway connection at Carmelaram. However, buyers should check road conditions, traffic, water availability, drainage and nearby development before making a decision.
  </p>
</div>
<div className="space-y-6 text-gray-800 mt-6">
  <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>

  <h3 className="text-xl font-bold">1. Where is Sobha Biopolis located?</h3>
  <p>
    Sobha Biopolis is located on Ambalipura–Sarjapur Road, near Kodathi, opposite Wipro SEZ, Mullur, East Bangalore, Karnataka 560035.
  </p>

  <h3 className="text-xl font-bold">2. How far is Sobha Biopolis from Whitefield?</h3>
  <p>
    Whitefield and ITPL are approximately 13.1 km from the project by road.
  </p>

  <h3 className="text-xl font-bold">3. Which is the nearest railway station to Sobha Biopolis?</h3>
  <p>
    Carmelaram Railway Station is approximately 3.2 km away.
  </p>

  <h3 className="text-xl font-bold">4. Is there a metro station near Sobha Biopolis?</h3>
  <p>
    Ibbaluru is a relevant planned Blue Line metro station, around 7.2 km away. The Blue Line corridor is under construction. The proposed Sarjapur–Hebbal corridor is not operational.
  </p>

  <h3 className="text-xl font-bold">5. How far is Wipro SEZ from Sobha Biopolis?</h3>
  <p>
    Wipro SEZ is approximately 1.6 km from the project.
  </p>

  <h3 className="text-xl font-bold">6. How far is Kempegowda International Airport from Sobha Biopolis?</h3>
  <p>
    The airport is approximately 47 km away by road.
  </p>

  <h3 className="text-xl font-bold">7. What is the proposed possession date of Sobha Biopolis?</h3>
  <p>
    The proposed possession date is December 2032, based on the project details provided. Buyers should verify the final schedule through the approved project documents and RERA registration.
  </p>

  <h3 className="text-xl font-bold">8. What is the total land area of Sobha Biopolis?</h3>
  <p>
    The project is planned across approximately 27.64 acres.
  </p>

  <h3 className="text-xl font-bold">9. What apartment types are planned at Sobha Biopolis?</h3>
  <p>
    The project is planned to offer 1, 2, 3 and 4 BHK apartments.
  </p>

  <h3 className="text-xl font-bold">10. Is Mullur suitable for homebuyers?</h3>
  <p>
    Mullur may suit buyers who need access to Sarjapur Road, Kodathi, Bellandur and nearby IT parks. Buyers should assess the location, infrastructure and daily travel requirements before purchasing.
  </p>
</div>
        </div>
      </main>
    </>
  );
}

export default LocationPage;
