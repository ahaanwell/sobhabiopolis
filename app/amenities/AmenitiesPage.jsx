/* eslint-disable react/no-unescaped-entities */
import AmenitiesGrid from "@/components/AmenitiesGrid";
import DownloadActions from "@/components/DownloadActions";
import PageHero from "@/components/PageHero";
import { ExtLink, IntLink } from "@/components/SeoLinks";
import Link from "next/link";

function AmenitiesPage() {

  return (
    <>
      <main className="w-full bg-white px-4 md:px-0">
        <div>
          <PageHero title={"Amenities"} />
        </div>
        <div className="max-w-5xl mx-auto py-10">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center">
            Sobha Biopolis Amenities
          </h1>
          <DownloadActions/>
          <div className="space-y-6 text-gray-800 mt-6">
  <p><strong><a href="https://www.sobhabiopolis.co.in" className="text-blue-800">Sobha Biopolis</a> amenities</strong> are planned to support the daily needs of residents of different age groups. Located at <strong><a href="https://www.sobhabiopolis.co.in/location" className="text-blue-800">Mullur on Sarjapur Road, Bangalore</a></strong>, the project is spread across <strong><a href="https://www.sobhabiopolis.co.in/master-plan" className="text-blue-800">27.64 acres</a></strong> and offers <strong>1, 2, 3 and 4 BHK apartments</strong>. Developed by <strong>Sobha Limited</strong>, the project is expected to have approximately <strong>2,285 residential units</strong>.</p>

  <p>The amenity plan includes a <strong>clubhouse, gymnasium, indoor games, library, four swimming pools, sports courts, children's play area, landscaped parks</strong> and <strong>outdoor activity spaces</strong>. It also includes facilities such as a <strong>pet running enclosure, retail spaces, school bus and cab bay, buggy shuttle</strong> and <strong>24/7 security with CCTV</strong>.</p>

  <p>These facilities are planned to give residents access to fitness, recreation, outdoor activities and social spaces within the residential community.</p>

  <h2 className="text-2xl font-bold">Sobha Biopolis Apartment Price Details</h2>

  <p>Sobha Biopolis offers different <strong><a href="https://www.sobhabiopolis.co.in/floor-plans" className="text-blue-800">apartment configurations</a></strong> to suit individuals and families with varying space requirements. The project has <strong>1, 2, 3 and 4 BHK apartments</strong>, with different layouts available in selected configurations.</p>

  <p>The <strong><a href="https://www.sobhabiopolis.co.in/price" className="text-blue-800">starting price</a></strong> ranges from <strong>₹1.27 Cr</strong> for a <strong>1 BHK apartment</strong> to <strong>₹4.08 Cr</strong> for a <strong>4 BHK Grande apartment</strong>. The approximate rate per sq. ft. is around <strong>₹11,858 to ₹11,924</strong>, depending on the apartment type.</p>
  <AmenitiesGrid/>
  <h3 className="text-xl font-bold">Sobha Biopolis Unit-Wise Price List</h3>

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
        <tr>
          <td className="border border-gray-300 p-3"><strong>1 BHK</strong></td>
          <td className="border border-gray-300 p-3"><strong>₹1.27 Cr</strong></td>
          <td className="border border-gray-300 p-3"><strong>1,071</strong></td>
          <td className="border border-gray-300 p-3"><strong>₹11,858</strong></td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3"><strong>2 BHK Luxe</strong></td>
          <td className="border border-gray-300 p-3"><strong>₹1.83 Cr</strong></td>
          <td className="border border-gray-300 p-3"><strong>1,536</strong></td>
          <td className="border border-gray-300 p-3"><strong>₹11,914</strong></td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3"><strong>2 BHK Grande</strong></td>
          <td className="border border-gray-300 p-3"><strong>₹2.04 Cr</strong></td>
          <td className="border border-gray-300 p-3"><strong>1,714</strong></td>
          <td className="border border-gray-300 p-3"><strong>₹11,901</strong></td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3"><strong>3 BHK Luxe</strong></td>
          <td className="border border-gray-300 p-3"><strong>₹2.64 Cr</strong></td>
          <td className="border border-gray-300 p-3"><strong>2,214</strong></td>
          <td className="border border-gray-300 p-3"><strong>₹11,924</strong></td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3"><strong>3 BHK Grande</strong></td>
          <td className="border border-gray-300 p-3"><strong>₹3.06 Cr</strong></td>
          <td className="border border-gray-300 p-3"><strong>2,571</strong></td>
          <td className="border border-gray-300 p-3"><strong>₹11,902</strong></td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3"><strong>4 BHK Luxe</strong></td>
          <td className="border border-gray-300 p-3"><strong>₹3.66 Cr</strong></td>
          <td className="border border-gray-300 p-3"><strong>3,071</strong></td>
          <td className="border border-gray-300 p-3"><strong>₹11,918</strong></td>
        </tr>
        <tr>
          <td className="border border-gray-300 p-3"><strong>4 BHK Grande</strong></td>
          <td className="border border-gray-300 p-3"><strong>₹4.08 Cr</strong></td>
          <td className="border border-gray-300 p-3"><strong>3,429</strong></td>
          <td className="border border-gray-300 p-3"><strong>₹11,900</strong></td>
        </tr>
      </tbody>
    </table>
  </div>

  <p>The prices and rates are indicative and may vary based on the selected apartment, floor, tower, view and applicable charges. Buyers should check the latest cost sheet for the final payable amount.</p>

  <h3 className="text-xl font-bold">What Affects the Sobha Biopolis Apartment Price?</h3>

  <p>The final apartment cost may depend on the configuration, size, floor level, tower location and other applicable charges. Buyers should also consider GST, stamp duty, registration, parking and maintenance-related expenses when calculating the total purchase cost.</p>

  <h2 className="text-2xl font-bold">Sobha Biopolis Amenities List</h2>

  <p>Sobha Biopolis has different amenity zones for fitness, sports, indoor activities, children, senior residents and family gatherings. The facilities are planned across the clubhouse building, outdoor areas and separate activity blocks within the project.</p>

  <p>The clubhouse provides indoor facilities, while the swimming pools and sports courts support regular physical activities. Parks, lawns, the nature trail and Ecology Deck offer outdoor spaces for walking and relaxation.</p>

  <h2 className="text-2xl font-bold">Sobha Biopolis Amenities by Category</h2>

  <p>The amenities at Sobha Biopolis are grouped into different categories to support everyday activities. Residents can use the indoor facilities for exercise and recreation, enjoy swimming and sports, or spend time in the landscaped outdoor areas.</p>

  <p>The main amenity groups include clubhouse and indoor facilities, swimming pools, sports, fitness and outdoor spaces, children's play areas, social spaces, parks, pet facilities, convenience features and security systems.</p>

  <h2 className="text-2xl font-bold">Sobha Biopolis Lifestyle Amenities</h2>

  <p>The lifestyle facilities at Sobha Biopolis include a clubhouse, gymnasium, indoor games, library, swimming pools, activity lawns, party lawn and BBQ and picnic area. These spaces are planned for different activities throughout the day.</p>

  <p>Residents can use the indoor facilities for workouts, reading and games. Families can spend time around the pools and outdoor areas, while the lawns provide space for gatherings and celebrations.</p>
  <h2 className="text-2xl font-bold">Homes Designed for Green Living</h2>

  <p>Sobha Biopolis gives importance to outdoor spaces within its residential layout. The project has a planned green belt of about 4.73 hectares, equal to approximately 11.7 acres, within the total 27.64-acre site.</p>

  <p>The green areas include parks, an Ecology Deck, a nature trail and landscaped spaces. These areas provide places for walking, outdoor activities and spending time away from indoor spaces.</p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Nexus Park:</strong> A named park within the landscaped outdoor area, providing a place for residents to spend time outside.</li>
    <li><strong>Frontier Park:</strong> Another planned park that forms part of the project's green spaces.</li>
    <li><strong>Ecology Deck:</strong> An outdoor space included in the landscape plan.</li>
    <li><strong>Nature Trail:</strong> A walking area that connects residents with the green spaces.</li>
    <li><strong>Seniors' Grove:</strong> A dedicated outdoor space planned for older residents.</li>
    <li><strong>Reflexology Walk:</strong> A walking facility designed for gentle outdoor activity.</li>
  </ul>

  <h2 className="text-2xl font-bold">The Clubhouse: An Indoor Activity Centre</h2>

  <p>The clubhouse is one of the main shared facilities at Sobha Biopolis. It brings several indoor amenities together in one building, giving residents convenient access to recreation, fitness and quieter activities.</p>

  <p>The clubhouse building is planned with two basement levels, a ground floor and four upper floors. In addition, four activity blocks are placed across the project for sports and social facilities.</p>

  <p>The main clubhouse and indoor facilities include:</p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Clubhouse:</strong> A shared space for indoor activities and community use.</li>
    <li><strong>Gymnasium:</strong> A facility for residents who want to maintain a regular workout routine.</li>
    <li><strong>Indoor Games:</strong> A space for indoor recreation and games.</li>
    <li><strong>Library:</strong> A quieter area for reading and spending time away from the outdoor activity zones.</li>
  </ul>

  <h3 className="text-xl font-bold">All Amenities at Sobha Biopolis</h3>

  <p>The project includes facilities for fitness, sports, swimming, children's activities, social gatherings and everyday convenience. The following sections explain the main amenities planned within the community.</p>

  <h3 className="text-xl font-bold">Swimming Pools at Sobha Biopolis</h3>

  <p>Sobha Biopolis has four swimming pools planned for different uses and age groups. These include:</p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>25 m Lap Pool:</strong> A pool for residents interested in regular swimming and fitness.</li>
    <li><strong>Main Leisure Pool:</strong> A shared pool for relaxation and leisure.</li>
    <li><strong>Wading Pool:</strong> A shallow pool designed for younger users.</li>
    <li><strong>Kids' Pool:</strong> A separate pool planned for children.</li>
  </ul>

  <p>Having different pool areas gives residents more options for swimming and spending time around the pool deck.</p>

  <h3 className="text-xl font-bold">Fitness and Sports at Sobha Biopolis</h3>

  <p>The project includes indoor and outdoor facilities for residents who enjoy exercise and sports. The sports amenities cover different activities, including racquet games, team sports and skating.</p>

  <p>The main facilities include:</p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Tennis Court:</strong> A dedicated court for tennis practice and games.</li>
    <li><strong>Pickleball Courts:</strong> Courts for residents interested in playing pickleball.</li>
    <li><strong>Paddle Tennis:</strong> A separate facility for paddle tennis.</li>
    <li><strong>Basketball Court:</strong> A space for basketball games and practice.</li>
    <li><strong>Badminton Court:</strong> A facility for badminton activities, as specified in the final layout.</li>
    <li><strong>Volleyball Court:</strong> A court for recreational volleyball.</li>
    <li><strong>Multi-Sport Court:</strong> A shared area for different sports activities.</li>
    <li><strong>Skating Rink:</strong> A space for skating practice and recreation.</li>
    <li><strong>Outdoor Fitness Field:</strong> An open area for outdoor exercise.</li>
    <li><strong>Open Field:</strong> A flexible outdoor space for games and activities.</li>
  </ul>

  <p>These facilities give residents several options to stay active without having to travel outside the community.</p>

  <h3 className="text-xl font-bold">Recreation and Social Spaces</h3>

  <p>Sobha Biopolis includes outdoor and indoor spaces where residents can spend time with family, friends and neighbours.</p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Activity Lawn:</strong> An open area for activities and community use.</li>
    <li><strong>Party Lawn:</strong> A space for celebrations and social gatherings.</li>
    <li><strong>BBQ and Picnic Area:</strong> An outdoor facility for family meals and group gatherings.</li>
    <li><strong>Indoor Games:</strong> A shared indoor space for recreational activities.</li>
    <li><strong>Library:</strong> A quiet place for reading and personal time.</li>
  </ul>

  <p>These spaces support different types of social activities and give residents places to meet within the project.</p>

  <h3 className="text-xl font-bold">Family and Children's Amenities</h3>

  <p>The project includes facilities for children and families. A dedicated Children's Play Area gives younger residents a place for outdoor play. The Kids' Pool provides a separate swimming space for children.</p>

  <p>Other outdoor spaces, such as the Open Field, Activity Lawn and Skating Rink, offer additional areas for play and recreation.</p>

  <p>These facilities can help families plan everyday activities within the gated community.</p>

  <h3 className="text-xl font-bold">Green Spaces and Relaxation Areas</h3>

  <p>The green belt is an important part of the Sobha Biopolis amenity plan. Around 11.7 acres of the 27.64-acre site is planned as green space.</p>

  <p>The outdoor layout includes Nexus Park, Frontier Park, the Ecology Deck, Nature Trail, Seniors' Grove and Reflexology Walk. These areas provide spaces for walking, resting and spending time outdoors.</p>

  <h3 className="text-xl font-bold">Senior Citizen and Pet Facilities</h3>

  <p>Sobha Biopolis includes specific outdoor facilities for senior residents and pet owners.</p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Seniors' Grove:</strong> A dedicated space for older residents to spend time outdoors.</li>
    <li><strong>Reflexology Walk:</strong> A walking area for gentle physical activity.</li>
    <li><strong>Pet Running Enclosure:</strong> A designated space where residents can take their pets for outdoor activity.</li>
  </ul>

  <p>These facilities add more options for residents with different daily routines and needs.</p>

  <h3 className="text-xl font-bold">Retail and Convenience Amenities</h3>

  <p>The project also includes facilities intended to make everyday activities easier for residents.</p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Retail Spaces:</strong> On-site retail areas planned for convenient access to selected daily needs.</li>
    <li><strong>School Bus and Cab Bay:</strong> A designated area for organised pick-ups and drop-offs.</li>
    <li><strong>Buggy Shuttle:</strong> An internal transport facility planned to help residents move around the large project site.</li>
  </ul>

  <h3 className="text-xl font-bold">Security and Infrastructure Amenities</h3>

  <p>Security and basic convenience features are also part of the Sobha Biopolis amenity plan.</p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>24/7 Security with CCTV:</strong> CCTV monitoring and security arrangements are planned for the residential community.</li>
    <li><strong>School Bus and Cab Bay:</strong> A designated pick-up and drop-off area.</li>
    <li><strong>Buggy Shuttle:</strong> Internal transport support for movement within the project.</li>
    <li><strong>Retail Spaces:</strong> Facilities planned for everyday convenience.</li>
  </ul>

  <p>Buyers should review the final project specifications and approved plans to understand the exact security systems, access arrangements and infrastructure provisions.</p>

  <h3 className="text-xl font-bold">RERA and Planning Standards</h3>

  <p>The amenity layout forms part of the overall planning of Sobha Biopolis. Buyers should review the approved project documents, RERA details and final amenity plans before booking an apartment.</p>

  <p>The project is planned across 27.64 acres, with approximately 2,285 residential units. The amenity layout includes the clubhouse building and four additional activity blocks.</p>

  <p>Checking the approved plans helps buyers understand the location of the facilities, outdoor spaces and shared areas within the development.</p>

  <h3 className="text-xl font-bold">Why Amenities Matter at Sobha Biopolis</h3>

  <p>Amenities can make a difference to the way residents use their homes and shared spaces. A clubhouse, gymnasium, swimming pools and sports courts provide options for exercise and recreation within the community.</p>

  <p>The outdoor facilities also give residents places for walking, playing and spending time with family. The Nature Trail, parks, lawns and Ecology Deck add more open spaces to the residential layout.</p>

  <p>For families, the Children's Play Area and Kids' Pool provide dedicated activity spaces. Senior residents have the Seniors' Grove and Reflexology Walk, while pet owners can use the Pet Running Enclosure.</p>

  <p>The combination of indoor facilities, sports areas, green spaces and convenience features is planned to support different daily needs within Sobha Biopolis.</p>

  <h3 className="text-xl font-bold">At a Glance – The Value of In-House Amenities</h3>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Fitness:</strong> Gymnasium, Outdoor Fitness Field and sports courts support regular physical activity.</li>
    <li><strong>Swimming:</strong> Four pools provide options for lap swimming, leisure and children.</li>
    <li><strong>Family Activities:</strong> Children's Play Area, Kids' Pool, lawns and picnic spaces support family time.</li>
    <li><strong>Green Living:</strong> Around 11.7 acres of planned green belt includes parks, a nature trail and an Ecology Deck.</li>
    <li><strong>Social Spaces:</strong> Clubhouse, library, activity lawn and party lawn provide places for indoor and outdoor gatherings.</li>
    <li><strong>Daily Convenience:</strong> Retail spaces, a school bus and cab bay, and buggy shuttle support everyday movement and needs.</li>
    <li><strong>Security:</strong> 24/7 security with CCTV is included in the planned facilities.</li>
  </ul>
</div>
<div className="space-y-6 text-gray-800 mt-6">
  <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>

  <h3 className="text-xl font-bold">1. What is the starting price of Sobha Biopolis apartments?</h3>
  <p>The starting price of a 1 BHK apartment is ₹1.27 Cr. Prices vary by configuration and layout, with the listed 4 BHK Grande starting at ₹4.08 Cr.</p>

  <h3 className="text-xl font-bold">2. What are the 2 BHK apartment prices at Sobha Biopolis?</h3>
  <p>The listed starting price is ₹1.83 Cr for a 2 BHK Luxe apartment and ₹2.04 Cr for a 2 BHK Grande apartment. Their respective sizes are 1,536 sq. ft. and 1,714 sq. ft.</p>

  <h3 className="text-xl font-bold">3. What are the 3 BHK apartment prices at Sobha Biopolis?</h3>
  <p>The 3 BHK Luxe starts at ₹2.64 Cr, with a size of 2,214 sq. ft. The 3 BHK Grande starts at ₹3.06 Cr, with a size of 2,571 sq. ft.</p>

  <h3 className="text-xl font-bold">4. What is the price of a 4 BHK apartment at Sobha Biopolis?</h3>
  <p>The listed starting price is ₹3.66 Cr for a 4 BHK Luxe apartment and ₹4.08 Cr for a 4 BHK Grande apartment.</p>

  <h3 className="text-xl font-bold">5. What is the approximate price per sq. ft. at Sobha Biopolis?</h3>
  <p>The approximate rate ranges from ₹11,858 to ₹11,924 per sq. ft. across the listed apartment configurations. The final rate may vary based on the selected unit and applicable charges.</p>

  <h3 className="text-xl font-bold">6. How many amenities does Sobha Biopolis offer?</h3>
  <p>The project includes a range of facilities for fitness, sports, swimming, children's activities, social life, green spaces, pets and daily convenience. Buyers can refer to the amenity plan for the complete list.</p>

  <h3 className="text-xl font-bold">7. How many swimming pools are there at Sobha Biopolis?</h3>
  <p>The project has four planned swimming pools: a 25 m Lap Pool, Main Leisure Pool, Wading Pool and Kids' Pool.</p>

  <h3 className="text-xl font-bold">8. Which sports facilities are available at Sobha Biopolis?</h3>
  <p>The sports facilities include a tennis court, pickleball courts, paddle tennis, basketball court, badminton court, volleyball court, multi-sport court and skating rink.</p>

  <h3 className="text-xl font-bold">9. Does Sobha Biopolis have a clubhouse?</h3>
  <p>Yes. Sobha Biopolis has a clubhouse building planned with two basement levels, a ground floor and four upper floors. It includes a gymnasium, indoor games and library, along with the clubhouse facilities.</p>

  <h3 className="text-xl font-bold">10. Are there amenities for children at Sobha Biopolis?</h3>
  <p>Yes. Children have a dedicated play area and a separate Kids' Pool. The Open Field, Activity Lawn and Skating Rink provide additional outdoor activity spaces.</p>

  <h3 className="text-xl font-bold">11. Does Sobha Biopolis have green spaces?</h3>
  <p>Yes. The project includes a planned green belt of approximately 4.73 hectares, or around 11.7 acres. The outdoor areas include Nexus Park, Frontier Park, Ecology Deck, Nature Trail, Seniors' Grove and Reflexology Walk.</p>

  <h3 className="text-xl font-bold">12. Are there facilities for senior citizens and pets?</h3>
  <p>Yes. The project includes a Seniors' Grove and Reflexology Walk for older residents. Pet owners can use the dedicated Pet Running Enclosure.</p>

  <h3 className="text-xl font-bold">13. What convenience facilities are available at Sobha Biopolis?</h3>
  <p>The planned convenience facilities include retail spaces, a school bus and cab bay, and a buggy shuttle for internal movement within the project.</p>

  <h3 className="text-xl font-bold">14. What is the proposed possession date of Sobha Biopolis?</h3>
  <p>The proposed possession date is December 2032. Buyers should refer to the applicable RERA registration and official project documents for the confirmed possession schedule.</p>
</div>

        </div>
      </main>
    </>
  );
}

export default AmenitiesPage;
