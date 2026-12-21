import BlogSection from "@/components/BlogsSection";
import { IMAGES, JsonLd, buildMetadata, pageSchema } from "@/lib/seo";
import PricePage from "./PricePage";

const PATH = "/price";
const TITLE = "Sobha Biopolis Price – 1, 2, 3 & 4 BHK Apartment Cost";
const DESCRIPTION =
  "Explore Sobha Biopolis price details, apartment configurations, cost sheet, payment plan and buying expenses at Mullur, Sarjapur Road, Bangalore.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "Sobha Biopolis price list",
    "Sobha Biopolis apartment price",
    "Sobha Biopolis unit price",
    "Sobha Biopolis 1 BHK price",
    "Sobha Biopolis 2 BHK price",
    "Sobha Biopolis 3 BHK price",
    "Sobha Biopolis 4 BHK price",
    "Sobha Biopolis apartment sizes",
    "Sobha Biopolis price Ambalipura–Sarjapur Road",
    "Mullur apartment prices",
  ],
  images: [{ ...IMAGES.costSheet, alt: "Sobha Biopolis indicative price and cost sheet, Mullur, Bangalore" }],
});

const FAQS = [
  [
    "What is the current price of Sobha Biopolis?",
    "The starting price is ₹1.27 Cr onwards for the 1,071 sq. ft. 1 BHK.",
  ],
  [
    "What is the price of a 2 BHK apartment in Sobha Biopolis?",
    "The supplied 2 BHK starting prices are ₹1.83 Cr onwards for 1,536 sq. ft. and ₹2.04 Cr onwards for 1,714 sq. ft.",
  ],
  [
    "What is the price of a 3 BHK apartment?",
    "The supplied 3 BHK starting prices are ₹2.64 Cr onwards for 2,214 sq. ft. and ₹3.06 Cr onwards for 2,571 sq. ft.",
  ],
  [
    "What is the price of a 4 BHK apartment?",
    "The supplied 4 BHK starting prices are ₹3.66 Cr onwards for 3,071 sq. ft. and ₹4.08 Cr onwards for 3,429 sq. ft.",
  ],
  [
    "Does Sobha Biopolis Price include registration and taxes?",
    "Current pricing and charges should be confirmed from the latest official cost sheet.",
  ],
  [
    "How can buyers confirm the latest apartment prices?",
    "Prospective buyers should contact the developer or authorised sales representative for the latest availability, apartment-specific quotation, payment schedule, and complete cost breakdown.",
  ],
];

const schema = pageSchema({ path: PATH, name: "Price", title: TITLE, description: DESCRIPTION, image: IMAGES.costSheet.url, faqs: FAQS });

export default function Page() {
  return (
    <>
      <JsonLd data={schema} />
      <PricePage />
      <BlogSection/>
    </>
  );
}
