import { HOME_DESCRIPTION, HOME_TITLE, SITE_URL, JsonLd, buildMetadata, pageSchema } from "@/lib/seo";
import AmenitiesSection from "@/components/AmenitiesSection";
import BlogSection from "@/components/BlogsSection";
import EMICalculator from "@/components/Emicalculator";
import FaqSection from "@/components/FaqSection";
import FloorPlanSection from "@/components/FloorPlanSection";
import GallerySection from "@/components/GallerySection";
import HeroSection from "@/components/HeroSection";
import LocationSection from "@/components/LocationSection";
import MasterPlanSection from "@/components/MasterPlanSection";
import PriceListSection from "@/components/PriceListSection";
import ProjectHighlights from "@/components/ProjectHighlights";
import MullurSection from "@/components/MullurSection";
import BangaloreSection from "@/components/BangaloreSection";
import ReraSection from "@/components/ReraSection";
import InvestmentSection from "@/components/InvestmentSection";
import SobhaLimited from "@/components/SobhaLimited";
const KEYWORDS = [
  "Sobha Biopolis",
  "Sobha Biopolis Mullur",
  "Sobha Biopolis Ambalipura–Sarjapur Road",
  "Sobha Biopolis 1 BHK",
  "Sobha Biopolis 2 BHK",
  "Sobha Biopolis 3 BHK",
  "Sobha Biopolis 4 BHK",
  "Sobha Biopolis price",
  "Sobha Biopolis 27.64 acres",
  "Sobha Biopolis 2285 apartments",
  "SOBHA Limited Mullur Bangalore",
];

export const metadata = buildMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
  keywords: KEYWORDS,
});

const FAQS = [
  {
    "@type": "Question",
    name: "Where is Sobha Biopolis located?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Sobha Biopolis is located on Ambalipura–Sarjapur Road near Kodathi, opposite Wipro SEZ, in Mullur, Southeast Bangalore.",
    },
  },
  {
    "@type": "Question",
    name: "Who is the developer of Sobha Biopolis?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Sobha Biopolis is a residential project planned by SOBHA Limited, a real estate developer with a presence across India.",
    },
  },
  {
    "@type": "Question",
    name: "What is the total land area of Sobha Biopolis?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Sobha Biopolis is planned across approximately 27.64 acres, with 3 residential buildings and 11 wings.",
    },
  },
  {
    "@type": "Question",
    name: "How many apartments are planned in Sobha Biopolis?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "The development is planned to include approximately 2,285 apartments across its residential buildings.",
    },
  },
  {
    "@type": "Question",
    name: "What apartment configurations are available at Sobha Biopolis?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Sobha Biopolis is planned with 1, 2, 3 and 4 BHK apartments, with saleable areas ranging from 1,071 to 3,429 sq. ft.",
    },
  },
  {
    "@type": "Question",
    name: "What is the starting price of Sobha Biopolis?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "The indicative starting price is ₹1.27 crore onwards for a 1 BHK apartment. Prices vary by configuration and unit type.",
    },
  },
  {
    "@type": "Question",
    name: "What is the current status of Sobha Biopolis?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Sobha Biopolis is currently in the pre-launch stage. Its proposed launch is scheduled for Q1 2027.",
    },
  },
  {
    "@type": "Question",
    name: "What is the expected possession date of Sobha Biopolis?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "The stated possession date is 30 June 2030. Buyers should verify the registered completion timeline and applicable commitments before booking.",
    },
  },
  {
    "@type": "Question",
    name: "Is Sobha Biopolis RERA approved?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "The RERA registration details have not been confirmed in the information currently available. Buyers should check the Karnataka RERA portal for the registration number and project approvals before making any payment.",
    },
  },
  {
    "@type": "Question",
    name: "What are the nearby IT parks to Sobha Biopolis?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Nearby employment destinations include Wipro SEZ, IndiQube The Fore, RGA Tech Park, MJR Tech Park and Prestige Tech Habitat.",
    },
  },
  {
    "@type": "Question",
    name: "Does Sobha Biopolis have green open spaces?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "The project plan indicates an approximate green belt of 4.73 hectares (11.7 acres). Final landscaping and open-space details should be verified in the approved plans.",
    },
  },
  {
    "@type": "Question",
    name: "Is Sobha Biopolis a good option for homebuyers?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Sobha Biopolis may interest buyers looking for apartments near Sarjapur Road and the surrounding IT corridor. Before deciding, compare the apartment layout, total cost, construction progress, RERA status and possession commitments.",
    },
  },
];

const FAQ_SCHEMA = {
  "@type": "FAQPage",
  "@id": `${SITE_URL}/#faq`,
  mainEntity: FAQS,
};

const homeSchema = pageSchema({
  path: "/",
  name: "Home",
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  extra: [FAQ_SCHEMA],
});

export default function Home() {
  return (
    <>
    <JsonLd data={homeSchema} />
    <HeroSection/>
    <ProjectHighlights/>
    <PriceListSection/>
    <EMICalculator/>
    <FloorPlanSection/>
    <MasterPlanSection/>
    <AmenitiesSection/>
    <GallerySection/>
    <LocationSection/>
    <MullurSection/>
    <BangaloreSection/>
    <ReraSection/>
    <InvestmentSection/>
    <SobhaLimited/>
    <FaqSection/>
    <BlogSection/>
    </>
  );
}
