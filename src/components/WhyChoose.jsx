
import React from "react";

export default function WhyChoose() {
  return (
    <section className="section why" id="why">
      <div className="wrap">

        {/* Section Heading */}
        <div className="center">
          <div className="eyeline">
            Personalised Clinical Care
          </div>

          <h2>
            Why Choose <em>Kolors Luxe?</em>
          </h2>

          <p>
            Confirm your clinician, treatment facility, suitability and care plan before booking your visit to India.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="bento">

          {/* Card 1 — Personalised Care */}
          <article className="tile first">
            <img
              alt="Illustrative clinician consultation"
              src="/assets/option4-clinician.webp"
            />

            <div className="tc">
              <div className="eyeline">
                Understand your clinician and facility
              </div>

              <h3>Clinicians &amp; Facilities</h3>

              <p>
                Confirm your treating clinician, clinic location and procedure-specific requirements before proceeding.
              </p>
            </div>
          </article>

          {/* Card 2 — Advanced Treatments */}
          <article className="tile wide">
            <img
              alt="Illustrative treatment room"
              src="/assets/Dermatology_Skin_Analysis.png"
            />

            <div className="tc">
              <div className="eyeline">
                Understand your treatment options
              </div>

              <h3>Individual Treatment Assessment</h3>

              <p>
                Explore treatment options based on your concerns, medical history and individual goals.
              </p>
            </div>
          </article>

          {/* Card 3 — Before You Travel */}
          <article className="tile bronze">
            <div className="tc">
              <div className="eyeline">
                Plan your treatment before travelling
              </div>

              <h3>Personalised Care Planning</h3>

              <p>
                Discuss your treatment requirements and proposed travel schedule before confirming your appointment.
              </p>
            </div>
          </article>

          {/* Card 4 — International Patients */}
          <article className="tile travel">
            <img
              alt="Charminar travel illustration"
              src="/assets/Healthcare_Consultation.png"
            />

            <div className="tc">
              <div className="eyeline">
                Designed for global visitors
              </div>

              <h3>Aftercare Planning</h3>

              <p>
                Confirm recovery instructions, follow-up schedule, secure contact channels and clinician-advised return travel before departure.
              </p>
            </div>
          </article>

        </div>

        {/* External CTA — Outside the Bento Grid */}
        <div className="why-cta">
          <a
            href="#packages"
            className="why-cta-btn"
          >
            Plan your visit

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
        </div>

      </div>
    </section>
  );
}
