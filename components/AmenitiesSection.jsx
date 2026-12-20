/* eslint-disable react/no-unescaped-entities */
import { IntLink, ExtLink } from "./SeoLinks";
import Link from "next/link";

export const amenitiesData = [
  { id: 1,  name: "Gymnasium",           image: "/images/amenities/gym.svg" },
  { id: 2,  name: "Swimming Pool",       image: "/images/amenities/swm.svg" },
  { id: 3,  name: "Yoga Pavilion",       image: "/images/amenities/yoga.svg" },
  { id: 4,  name: "Video Door Phone",    image: "/images/amenities/videos.svg" },
  { id: 5,  name: "Kids Activity Zone",  image: "/images/amenities/kids.svg" },
  { id: 6,  name: "Mini Theater",        image: "/images/amenities/mine.svg" },
  { id: 7,  name: "Aerobics Room",       image: "/images/amenities/tennis.svg" },
  { id: 8,  name: "Indoor Games Room",   image: "/images/amenities/chess.svg" },
  { id: 9,  name: "Club House",          image: "/images/amenities/disco-ball.svg" },
  { id: 10, name: "Dance/Music",         image: "/images/amenities/dance.svg" },
  { id: 11, name: "24/7 CCTV Monitoring",image: "/images/amenities/cctv.svg" },
  { id: 12, name: "Jogging Track",       image: "/images/amenities/jog.svg" },
  { id: 13, name: "Tennis Court",        image: "/images/amenities/tennis-court.svg" },
  { id: 14, name: "Amphitheatre",        image: "/images/amenities/amphitheatre.svg" },
  { id: 15, name: "EV Charging Points",  image: "/images/amenities/ev-charging.svg" },
];

export default function AmenitiesSection() {
  return (
    <section
      id="amenities"
      aria-labelledby="amenities-heading"
      className="w-full bg-white pt-14 px-4 md:px-0"
    >
      <div className="max-w-5xl mx-auto">
        <h2
          id="amenities-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          Amenities
        </h2>

        <div className="w-full h-px bg-gray-200 mb-6" />
        <div className="space-y-6 text-gray-800 mb-6">
  <p>
    <strong><a href="https://www.sobhabiopolis.co.in/amenities" className="text-blue-800">Sobha Biopolis Amenities</a></strong> are planned as part of a 27.64-acre residential community in Mullur, East Bangalore. The development includes a dedicated clubhouse building, four additional activity blocks and approximately 11.7 acres of planned green space. These facilities are intended to create a balanced residential environment with opportunities for recreation, fitness, relaxation and community interaction.
  </p>

  <p>
    With 2,285 apartments across three residential buildings and 11 wings, Sobha Biopolis combines residential spaces with dedicated recreational infrastructure. The clubhouse and activity blocks form important components of the overall master plan, offering spaces for residents to enjoy community activities and leisure.
  </p>

  <h3 className="text-xl font-bold">The Clubhouse: A Dedicated Lifestyle Hub</h3>

  <p>
    The clubhouse building is a separate component of the Sobha Biopolis master plan, planned to provide residents with dedicated indoor recreational and social spaces.
  </p>

  <ul className="list-disc space-y-2 pl-6">
    <li>
      <strong>Dedicated Clubhouse Building</strong> – A separate facility planned for community gatherings, recreation and resident activities.
    </li>
    <li>
      <strong>Fitness and Wellness</strong> – Indoor spaces intended to support fitness, exercise and wellness activities.
    </li>
    <li>
      <strong>Indoor Recreation</strong> – Spaces planned for indoor games and leisure activities.
    </li>
    <li>
      <strong>Community Spaces</strong> – Areas designed to encourage interaction among residents and families.
    </li>
    <li>
      <strong>Social Activities</strong> – Facilities intended to support celebrations, gatherings and community events.
    </li>
  </ul>

  <h3 className="text-xl font-bold">Lifestyle Experiences with Dedicated Activity Blocks</h3>

  <p>
    Sobha Biopolis incorporates four additional activity blocks within its 27.64-acre development. These blocks complement the clubhouse and provide dedicated spaces for recreational and community-oriented activities.
  </p>

  <ul className="list-disc space-y-2 pl-6">
    <li>
      <strong>Active Lifestyle</strong> – Planned activity spaces for fitness, exercise and recreational pursuits.
    </li>
    <li>
      <strong>Relaxation Areas</strong> – Landscaped surroundings and green spaces designed for outdoor relaxation.
    </li>
    <li>
      <strong>Family Recreation</strong> – Spaces intended to accommodate leisure activities for different age groups.
    </li>
    <li>
      <strong>Community Interaction</strong> – Dedicated areas that can support social gatherings and shared resident experiences.
    </li>
  </ul>

  <h3 className="text-xl font-bold">Green Spaces and Outdoor Recreation</h3>

  <p>
    One of the notable features of the Sobha Biopolis master plan is its proposed green belt of approximately 4.73 hectares, equivalent to around 11.7 acres. These landscaped areas contribute to the overall residential environment and provide opportunities for outdoor recreation.
  </p>

  <ul className="list-disc space-y-2 pl-6">
    <li>
      <strong>Extensive Green Belt</strong> – Approximately 11.7 acres of planned green space within the development.
    </li>
    <li>
      <strong>Landscaped Surroundings</strong> – Green areas designed to complement the residential buildings and common facilities.
    </li>
    <li>
      <strong>Outdoor Leisure</strong> – Open spaces intended for relaxation and outdoor activities.
    </li>
    <li>
      <strong>Natural Surroundings</strong> – Chikka Bellandur Lake is located just north of the project site, adding a natural landmark to the locality.
    </li>
  </ul>

  <h3 className="text-xl font-bold">Shops and Daily Needs</h3>

  <p>
    Everyday convenience is an important consideration in residential community planning. Sobha Biopolis is located opposite Wipro SEZ, near Kodathi, with access to established commercial and residential neighbourhoods along Ambalipura–Sarjapur Road.
  </p>

  <ul className="list-disc space-y-2 pl-6">
    <li>
      <strong>Nearby Shopping</strong> – Access to shopping destinations and retail establishments in the surrounding Sarjapur Road neighbourhood.
    </li>
    <li>
      <strong>Dining Options</strong> – Restaurants, cafes and food outlets available across nearby residential and commercial areas.
    </li>
    <li>
      <strong>Daily Essentials</strong> – Grocery stores, pharmacies and other everyday services accessible in the surrounding locality.
    </li>
    <li>
      <strong>Employment Connectivity</strong> – Proximity to Wipro SEZ offers convenient access to an important employment destination.
    </li>
  </ul>

  <h3 className="text-xl font-bold">Safe and Comfortable Living</h3>

  <p>
    The residential planning at Sobha Biopolis incorporates supporting infrastructure intended to provide convenience and functionality within the gated community.
  </p>

  <ul className="list-disc space-y-2 pl-6">
    <li>
      <strong>Basement Parking</strong> – Two basement levels are planned in each residential building for vehicle parking.
    </li>
    <li>
      <strong>Integrated Development</strong> – Three residential buildings, a clubhouse building and four activity blocks form part of the overall master plan.
    </li>
    <li>
      <strong>Residential Infrastructure</strong> – Dedicated building facilities and supporting common areas are incorporated into the development.
    </li>
    <li>
      <strong>Green Planning</strong> – Approximately 11.7 acres of planned green space contribute to the landscaped residential environment.
    </li>
    <li>
      <strong>Controlled Community Access</strong> – Entry and security arrangements should be referred to in the final approved project specifications.
    </li>
  </ul>

  <p>
    In short, <strong>Sobha Biopolis</strong> brings together residential towers, a dedicated clubhouse, four activity blocks and extensive planned green spaces across 27.64 acres. Its proposed recreational infrastructure and location opposite Wipro SEZ make it an upcoming residential destination for homebuyers looking at Mullur and the Ambalipura–Sarjapur Road corridor.
  </p>
</div>
        <ul
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 lg:gap-4"
          aria-label="Sobha Biopolis amenities"
        >
          {amenitiesData.map((item) => (
            <li
              key={item.id}
              className="flex flex-col items-center justify-between w-full h-[150px] lg:h-[180px] shadow-[0_4px_10px_rgba(0,0,0,0.15)] p-3 rounded-xl hover:border hover:border-gray-300 hover:shadow-md transition-all duration-300 bg-white"
            >
              <div className="w-full flex-1 flex items-center justify-center p-3 h-[60%]">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-[90%] object-contain"
                  loading="lazy"
                 
                />
              </div>

              <p className="text-center text-sm text-gray-700 font-light leading-tight pb-1">
                {item.name}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}