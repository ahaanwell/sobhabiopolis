import BlogSection from "@/components/BlogsSection";
import { IMAGES, JsonLd, buildMetadata, pageSchema } from "@/lib/seo";
import LocationPage from "./LocationPage";

const PATH = "/location";
const TITLE = "Sobha Biopolis Location – Address, Connectivity & Nearby Places";
const DESCRIPTION =
  "Explore Sobha Biopolis location in Mullur, Sarjapur Road, with its address, road connectivity, nearby IT parks, schools, hospitals, malls and metro access.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "Sobha Biopolis location",
    "Sobha Biopolis Ambalipura–Sarjapur Road",
    "Sobha Biopolis Mullur location",
    "Sobha Biopolis connectivity",
    "Sobha Biopolis airport connectivity",
    "Sobha Biopolis metro connectivity",
    "Kodathi Bangalore location",
    "Wipro SEZ Bangalore",
    "Mullur Bangalore",
    "Sarjapur Road Bangalore connectivity",
  ],
  images: [{ ...IMAGES.map, alt: "Sobha Biopolis, Ambalipura–Sarjapur Road, Mullur, Bengaluru" }],
});

const FAQS = [
  [
    "Where is Sobha Biopolis located?",
    "The project is located on Ambalipura–Sarjapur Road, near Kodathi, opposite Wipro SEZ, Mullur, Bengaluru – 560035.",
  ],
  [
    "How is Sobha Biopolis connected to the airport?",
    "Airport travel from Mullur is road-dependent and may use routes via Sarjapur Road and the broader Bengaluru road network. Travel time should be checked for the journey date and route conditions.",
  ],
  [
    "Is metro connectivity available near Sobha Biopolis?",
    "Buyers should verify the nearest planned or operational metro station and its practical travel access with current Namma Metro and project-location maps.",
  ],
  [
    "Which IT parks are accessible from Mullur?",
    "Nearby employment destinations include Wipro SEZ, IndiQube The Fore, RGA Tech Park, MJR Tech Park and Prestige Tech Habitat.",
  ],
  [
    "Are schools and hospitals available near the project?",
    "The surrounding Mullur and Sarjapur Road area provides access to schools and healthcare facilities. Buyers should confirm specific institutions, current services and travel times for their requirements.",
  ],
  [
    "Is Mullur suitable for residential investment?",
    "Buyers can evaluate Mullur based on employment access, Sarjapur Road connectivity, apartment layouts, total project cost, approvals and possession commitments. Investment suitability and appreciation should be assessed independently.",
  ],
];

const schema = pageSchema({ path: PATH, name: "Location", title: TITLE, description: DESCRIPTION, image: IMAGES.banner.url, faqs: FAQS });

export default function page() {
  return (
    <>
      <JsonLd data={schema} />
      <LocationPage />
      <BlogSection/>
    </>
  );
}
