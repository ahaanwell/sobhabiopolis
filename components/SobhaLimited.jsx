/* eslint-disable react/no-unescaped-entities */

import Image from "next/image";

export default function SobhaLimited() {
  return (
    <section
      id="sobha-limited"
      aria-labelledby="sobha-limited-heading"
      className="w-full bg-white px-4 pt-10 md:px-0"
    >
      <div className="max-w-5xl mx-auto">
        <h2
          id="sobha-limited-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          Sobha Limited
        </h2>
        <div className="w-full h-px bg-gray-200 mb-6" />
        <div className="space-y-6 text-gray-800">
            <Image
                                        src="/images/sobha-limited.webp"
                                        width={1000}
                                        height={664}
                                        className="w-full lg:w-1/2 m-auto mb-6"
                                        alt="Sobha Limited"
                                        title="Sobha Limited"
                                        loading="lazy"
                                      />
  <p>
    <strong><a href="https://www.sobha.com/" target="_blank" rel="noopener noreferrer" className="text-blue-800">SOBHA Limited</a></strong> is the developer of <strong>Sobha Biopolis</strong>, a planned residential community on Ambalipura–Sarjapur Road near Kodathi, Mullur, in Southeast Bangalore. The company has a presence in the Indian real estate market, with developments across residential, commercial and contractual construction segments.
  </p>

  <p>
    SOBHA is known for its focus on in-house construction capabilities, architectural planning, quality standards and attention to detail. Its development portfolio includes apartments, villas, row houses and commercial spaces designed for different homebuyer requirements.
  </p>

  <p>
    The developer also has an established presence around the Sarjapur Road neighbourhood. <strong>Sobha Altair</strong> and <strong>Sobha Royal Pavilion</strong>, located approximately 3 km from Sobha Biopolis, are two other residential developments in the surrounding area.
  </p>

  <p>
    With Sobha Biopolis, the company plans to add another large residential development to its Bangalore portfolio. The project is proposed across 27.64 acres, with 3 residential buildings, 11 wings and 2,285 apartments in 1, 2, 3 and 4 BHK configurations. Its pre-launch status, proposed launch timeline and final project approvals should be checked against the latest official disclosures before making a purchase decision.
  </p>
</div>
      </div>
    </section>
  );
}