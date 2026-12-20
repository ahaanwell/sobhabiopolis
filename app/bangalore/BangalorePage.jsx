import DownloadActions from "@/components/DownloadActions";
import PageHero from "@/components/PageHero";
import { ExtLink, IntLink } from "@/components/SeoLinks";
import Link from "next/link";

const projects = [
  {
    name: "SOBHA OneWorld",
    location: "Greater Whitefield, along Old Madras Road, Bengaluru",
    type: "Integrated residential, retail, commercial and cultural community",
    sourceUrl: "https://sobhaoneworlds.in",
    details: [
      ["Location", "Greater Whitefield, Old Madras Road"],
      ["Home types", "1-bed residences and 2, 3 and 4-bed luxury residences"],
      ["Listed area range", "1,063–2,415 sq. ft."],
      ["Project scale", "48 acres and 15.32 guntas; 3,484 residences"],
      ["Completion", "Phase-wise dates from July 2032 to September 2033, as published by SOBHA"],
    ],
  },
  {
    name: "SOBHA Altair",
    location: "Hadosiddapura, off Sarjapur Main Road, Bengaluru",
    type: "Luxury 3 and 4-bedroom residences",
    sourceUrl: "#",
    details: [
      ["Location", "Hadosiddapura, off Sarjapur Main Road"],
      ["Home types", "3 and 4-bedroom residences"],
      ["Listed area range", "1,894–2,570 sq. ft."],
      ["Project scale", "3.308 acres; 207 residences"],
      ["Completion", "May 2031, as published by SOBHA"],
    ],
  },
  {
    name: "SOBHA Townpark",
    location: "Near Electronic City, Hosur Road, Bengaluru",
    type: "New York-themed residential community",
    sourceUrl: "#",
    details: [
      ["Location", "Near Electronic City, on Hosur Road"],
      ["Home types", "2, 3 and 4-bedroom residences"],
      ["Listed area range", "1,240–2,846 sq. ft."],
      ["Community", "SOBHA Madison Heights and SOBHA Hamptons"],
      ["Completion", "Phase and wing dates published from December 2030 to June 2033"],
    ],
  },
  {
    name: "SOBHA Neopolis",
    location: "Panathur, off Marathahalli–ORR, Bengaluru",
    type: "Greek-themed residential township",
    sourceUrl: "#",
    details: [
      ["Location", "Panathur, off Marathahalli–ORR"],
      ["Home types", "3 and 4-bedroom residences"],
      ["Listed area range", "1,611–2,481 sq. ft."],
      ["Project scale", "25 acres and 35.9 guntas; 1,875 residences across 19 towers"],
      ["Completion", "Phase-wise dates published from December 2028 to December 2031"],
    ],
  },
  {
    name: "SOBHA Ayana",
    location: "Panathur Main Road, Balagere, East Bengaluru",
    type: "Modern tropical 3-bedroom residences",
    sourceUrl: "#",
    details: [
      ["Location", "Panathur Main Road, Balagere, East Bengaluru"],
      ["Home types", "3-bedroom residences"],
      ["Listed area range", "1,553–1,789 sq. ft."],
      ["Project scale", "6.28 acres; 683 apartments"],
      ["Completion", "December 2031, as published by SOBHA"],
    ],
  },
];

function ProjectCard({ project, index }) {
  return (
    <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-wide text-primary">
        Featured project {index + 1}
      </p>
      <h3 className="mt-1 text-xl font-bold text-gray-900">{project.name}</h3>
      <p className="mt-2 text-gray-700">{project.type}</p>
      <p className="mt-1 text-sm text-gray-600">
        <strong>Location:</strong> {project.location}
      </p>
      <dl className="mt-4 grid gap-3 sm:grid-cols-2">
        {project.details.map(([label, value]) => (
          <div key={label} className="rounded-lg bg-gray-50 p-3">
            <dt className="text-sm font-semibold text-gray-800">{label}</dt>
            <dd className="mt-1 text-sm leading-6 text-gray-700">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-sm">
        <ExtLink href={project.sourceUrl}>View project details on the SOBHA website</ExtLink>
      </p>
    </article>
  );
}

function BangalorePage({ faqs = [] }) {
  return (
    <main className="w-full bg-white px-4 md:px-0">
      <PageHero title="Bangalore" />
      <div className="mx-auto max-w-5xl py-10">
        <h1 className="text-center text-2xl font-bold text-gray-800 md:text-3xl">
          Bengaluru City Guide and 5 SOBHA Projects to Compare
        </h1>
        <p className="mt-6 leading-7 text-gray-800">
          Bengaluru (also widely called Bangalore) is Karnataka’s capital and a major centre for technology, business, education and research. This guide starts with the city’s neighbourhoods, employment corridors, transport and day-to-day considerations, then compares five SOBHA residential projects currently featured for Bengaluru. The projects are a shortlist for research, not a ranking or investment recommendation.
        </p>

        <img width={1000} height={664}
              className="w-full lg:w-1/2 m-auto mt-6"
              src="/images/bangalore.webp"
              alt="Bengaluru city landmark and gardens"
              loading="lazy"
            />
      </div>
    </main>
  );
}

export default BangalorePage;
