/* eslint-disable react/no-unescaped-entities */

import Image from "next/image";

export default function MullurSection() {
  return (
    <section
      id="mullur"
      aria-labelledby="mullur-heading"
      className="w-full bg-white px-4 pt-8 md:px-0"
    >
      <div className="max-w-5xl mx-auto">
        <h2
          id="mullur-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          About Mullur
        </h2>

        <div className="w-full h-px bg-gray-200 mb-6" />
        <div className="space-y-6 text-gray-800">
            <Image
                src="/images/mullur.webp"
                width={1000}
                height={664}
                className="w-full lg:w-1/2 m-auto mb-6"
                alt="Mullur"
                title="Mullur"
                loading="lazy"
              />
  <p>
    <b><a href="https://en.wikipedia.org/wiki/Mullur" target="_blank" rel="noopener noreferrer" className="text-blue-800">Mullur</a></b> is a developing residential locality in Southeast Bengaluru, situated off <strong>Ambalipura–Sarjapur Road near Kodathi</strong>. The area is gaining attention because of its proximity to established IT and business destinations, educational institutions, healthcare facilities and everyday conveniences. Its location provides access to the wider Sarjapur Road and Outer Ring Road employment corridors.
  </p>

  <p>
    <strong>Sobha Biopolis</strong> is located opposite Wipro SEZ in Mullur, making it particularly convenient for professionals working in the nearby technology and commercial hubs. <strong>Chikka Bellandur Lake</strong> lies just north of the project site, while Devara Kere is approximately 2.3 km away and Kodathi Kere is around 3.0 km away.
  </p>

  <p>
    Mullur also benefits from its proximity to several employment destinations. Wipro SEZ at Kodathi is approximately 1.6 km away, IndiQube The Fore is around 1.7 km, MJR Tech Park is about 2.3 km, RGA Tech Park is approximately 3.0 km and Prestige Tech Habitat is around 5.1 km from the project. MJR Tech Park is currently under construction, so its development and operational status should be checked for the latest updates.
  </p>

  <p>
    The locality has access to a growing educational network, with 13 schools within an 8 km road radius. St Patrick's Academy is approximately 1.1 km away, while New Baldwin International School is around 1.8 km from Sobha Biopolis. This makes the area suitable for families looking for residential options close to schools and other essential facilities.
  </p>

  <p>
    Healthcare and daily shopping facilities are also available in the surrounding neighbourhoods. Apollo Hospitals, approximately 2.4 km away, is under construction, while Sahasra Hospital is around 5.3 km from the project. For everyday shopping, DMart is approximately 2.9 km away and CSK Mall is around 4.1 km away. Manthra Convention Centre is another nearby destination, located approximately 1.6 km from the site.
  </p>

  <p>
    With its proximity to Wipro SEZ, technology parks, schools, healthcare facilities, shopping destinations and nearby lakes, Mullur offers a convenient residential setting within Southeast Bengaluru. Sobha Biopolis benefits from this location through its access to employment and social infrastructure along the Sarjapur Road corridor.
  </p>
</div>
      </div>
    </section>
  );
}