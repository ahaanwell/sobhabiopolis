import BlogSection from "@/components/BlogsSection";
import { IMAGES, JsonLd, buildMetadata, pageSchema } from "@/lib/seo";
import MasterPlanPage from "./MasterPlanPage";

const PATH = "/master-plan";
const TITLE = "Sobha Biopolis Master Plan | 27.64-Acre Layout";
const DESCRIPTION =
  "Explore the supplied Sobha Biopolis project details: 27.64 acres, 3 buildings, 11 wings and 2,285 apartments.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "Sobha Biopolis master plan",
    "Sobha Biopolis site layout",
    "Sobha Biopolis 27.64 acre master plan",
    "Sobha Biopolis residential buildings",
    "Sobha Biopolis 3 buildings",
    "Sobha Biopolis 11 wings",
    "Sobha Biopolis clubhouse area",
    "Sobha Biopolis apartment master plan",
    "Sobha Biopolis Ambalipura–Sarjapur Road",
    "Mullur township master plan",
  ],
  images: [{ ...IMAGES.masterPlan, alt: "Proposed master plan of Sobha Biopolis, Mullur, Bangalore" }],
});

const FAQS = [
  [
    "What is the total land area of Sobha Biopolis?",
    "The supplied land area is 27.64 acres.",
  ],
  [
    "How many buildings and wings are included?",
    "The supplied project information lists 3 buildings and 11 wings.",
  ],
  [
    "What is the completion schedule?",
    "The supplied completion date is June 2030.",
  ],
  [
    "What senior living is described?",
    "Parking details should be confirmed from the developer's current official project information.",
  ],
  [
    "How many apartments are planned?",
    "The supplied project information lists 2,285 apartments.",
  ],
  [
    "What is the possession date?",
    "The supplied possession date is 30 June 2030.",
  ],
];

const schema = pageSchema({ path: PATH, name: "Master Plan", title: TITLE, description: DESCRIPTION, image: IMAGES.masterPlan.url, faqs: FAQS });

export default function page() {
  return (
    <>
      <JsonLd data={schema} />
      <MasterPlanPage />
      <BlogSection/>
    </>
  );
}
