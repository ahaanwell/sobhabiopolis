import BlogSection from "@/components/BlogsSection";
import { IMAGES, JsonLd, buildMetadata, pageSchema } from "@/lib/seo";
import FloorPlanPage from "./FloorPlanPage";

const PATH = "/floor-plans";
const TITLE = "Sobha Biopolis Floor Plans, Sizes and Prices – 1 to 4 BHK";
const DESCRIPTION =
  "Explore Sobha Biopolis floor plans, apartment sizes and prices in Mullur, Sarjapur Road. Compare 1, 2, 3 and 4 BHK layouts and starting costs.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "Sobha Biopolis floor plans",
    "Sobha Biopolis floor plan and apartment sizes",
    "Sobha Biopolis 1 BHK floor plan",
    "Sobha Biopolis 2 BHK floor plan",
    "Sobha Biopolis 3 BHK floor plan",
    "Sobha Biopolis 4 BHK floor plan",
    "Sobha Biopolis 2 BHK size",
    "Sobha Biopolis 3 BHK size",
    "Sobha Biopolis 4 BHK size",
    "Sobha Biopolis apartment layout Mullur",
    "Sobha Biopolis wing floor plan",
  ],
  images: [{ ...IMAGES.banner, alt: "Sobha Biopolis apartment floor plans, Mullur, Bangalore" }],
});

const FAQS = [
  [
    "What apartment configurations are available?",
    "The supplied apartment information includes 1, 2, 3, and 4 BHK configurations.",
  ],
  [
    "What is the size of the 2 BHK apartment?",
    "The listed 2 BHK super built-up areas are 1,536 and 1,714 sq. ft.",
  ],
  [
    "How many buildings and wings are there?",
    "The supplied project information lists 3 buildings and 11 wings.",
  ],
  [
    "How many apartments are there?",
    "The supplied project information lists 2,285 apartments.",
  ],
  [
    "What is the apartment size range?",
    "The supplied super built-up areas range from 1,071 to 3,429 sq. ft.",
  ],
  [
    "Where can buyers obtain detailed floor plans?",
    "Buyers should request official apartment drawings, carpet area statements, tower schedules, and configuration-wise availability from the developer.",
  ],
];

const schema = pageSchema({
  path: PATH,
  name: "Floor Plan",
  title: TITLE,
  description: DESCRIPTION,
  image: IMAGES.banner.url,
  faqs: FAQS,
});

export default function page() {
  return (
    <>
      <JsonLd data={schema} />
      <FloorPlanPage />
      <BlogSection/>
    </>
  );
}
