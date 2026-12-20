/* eslint-disable react/no-unescaped-entities */

import Image from "next/image";

export default function BangaloreSection() {
  return (
    <section
      id="bangalore"
      aria-labelledby="bangalore-heading"
      className="w-full bg-white px-4 pt-10 md:px-0"
    >
      <div className="max-w-5xl mx-auto">
        <h2
          id="bangalore-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          About Bangalore
        </h2>

        <div className="w-full h-px bg-gray-200 mb-6" />
        <div className="space-y-6 text-gray-800">
            <Image
                            src="/images/bangalore.webp"
                            width={1000}
                            height={664}
                            className="w-full lg:w-1/2 m-auto mb-6"
                            alt="Bangalore"
                            title="Bangalore"
                            loading="lazy"
                          />
  <p>
    Bengaluru is a major technology, business and residential hub in Karnataka. <strong>Sobha Biopolis</strong>, located in Mullur off Ambalipura–Sarjapur Road, benefits from road connectivity to several important parts of the city through Sarjapur Road and the Outer Ring Road (ORR). Its location provides access to employment centres, commercial districts, railway facilities and public transport networks across Southeast Bengaluru.
  </p>

  <p>
    From the project site, the Outer Ring Road at Bellandur is approximately 8.4 km away, while Central Silk Board Junction is around 12.2 km away. Important destinations in central Bengaluru include MG Road at approximately 19 km and Majestic (Kempegowda Bus Station) at around 21.6 km. These road connections link Mullur with key business, shopping and transport destinations across the city.
  </p>

  <p>
    Rail connectivity is available through <strong>Carmelaram Railway Station</strong>, approximately 3.2 km from Sobha Biopolis, on the Baiyappanahalli–Hosur railway line. This provides another travel option for commuters using Bengaluru's suburban and intercity rail network.
  </p>

  <p>
    Metro connectivity is also developing across the city. The <strong>Blue Line (Silk Board–KR Puram, Phase 2A)</strong> is under construction, with Ibbaluru Station approximately 7.2 km from the project. The <strong>Yellow Line (RV Road–Bommasandra)</strong> has been operational since August 2025, although its nearest access from Sobha Biopolis is more than 10 km away.
  </p>

  <p>
    With access to the ORR, Central Silk Board, Carmelaram Railway Station and the expanding Namma Metro network, Sobha Biopolis is connected to Bengaluru's wider transport infrastructure. Actual travel times will vary depending on traffic, route selection and public transport availability.
  </p>
</div>
      </div>
    </section>
  );
}