import BlogSection from "@/components/BlogsSection";
import { IMAGES, JsonLd, buildMetadata, pageSchema } from "@/lib/seo";
import AmenitiesPage from "./AmenitiesPage";

const PATH = "/amenities";
const TITLE = "Sobha Biopolis Amenities – Clubhouse, Pool, Sports and Parks";
const DESCRIPTION =
  "Explore Sobha Biopolis amenities and apartment prices at Mullur, Sarjapur Road. Check 1–4 BHK costs, swimming pools, sports courts and green spaces.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "Sobha Biopolis amenities",
    "Sobha Biopolis amenities list",
    "Sobha Biopolis clubhouse",
    "Sobha Biopolis clubhouse size",
    "Sobha Biopolis 40 amenities",
    "Sobha Biopolis open space",
    "Sobha Biopolis Ambalipura–Sarjapur Road",
    "Sobha Biopolis gym swimming pool",
    "Sobha Biopolis outdoor facilities",
    "Mullur Bangalore apartment amenities",
  ],
  images: [{ ...IMAGES.amenities, alt: "Lifestyle facilities at Sobha Biopolis, Mullur, Bangalore" }],
});

const FAQS = [
  [
    "What are the approved project-scale details?",
    "The supplied project details list 27.64 acres, 3 buildings, 11 wings and 2,285 apartments.",
  ],
  [
    "How many access gates are shown?",
    "The brochure shows two access gates; confirm current approved access arrangements.",
  ],
  [
    "What is the approved tower and home count?",
    "The supplied project details list 3 buildings, 11 wings and 2,285 apartments.",
  ],
  [
    "Does the brochure confirm a gym and swimming pool?",
    "The supplied brochure does not confirm individual facilities such as a gymnasium or swimming pool. Buyers should request the latest official amenity list.",
  ],
  [
    "Are outdoor recreational facilities confirmed?",
    "The brochure confirms the dense forest boulevard and Jacaranda jogging avenue; other outdoor facilities and their locations require confirmation.",
  ],
  [
    "Where can buyers check the complete amenities list?",
    "Buyers can request the official amenity schedule, clubhouse specifications, and approved master plan from the developer or authorised sales representative.",
  ],
];

const schema = pageSchema({ path: PATH, name: "Amenities", title: TITLE, description: DESCRIPTION, image: IMAGES.amenities.url, faqs: FAQS });

export default function page() {
  return (
    <>
      <JsonLd data={schema} />
      <AmenitiesPage />
      <BlogSection/>
    </>
  );
}
