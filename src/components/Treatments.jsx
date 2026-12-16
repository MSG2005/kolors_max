import React from "react";
import DiagonalGallery from "./DiagonalGallery";

const treatments = [
  {
    id: "hair-restoration",
    icon: "hair",
    title: "Hair Restoration",
    description: "Personalised hair restoration options based on your individual needs and clinical suitability.",
    points: [
      "Hair loss assessment",
      "Hair transplantation consultations",
      "Hairline assessment",
      "Non-surgical hair restoration options",
    ],
    precaution: "Hair transplantation requires assessment of donor hair and medical suitability. Non-surgical options require separate assessment. Healing, growth and follow-up vary; results develop over time.",
    image: "/assets/12e153422833.webp",
    alt: "Illustrative hair restoration portrait",
    href: "https://kolorsluxe.com/hair-care",
  },

  {
    id: "weight-management",
    icon: "body",
    title: "Non-Invasive Weight Loss",
    description: "Personalised non-surgical weight loss programmes based on individual assessment and clinical suitability.",
    points: [
      "Individual weight management assessment",
      "Nutrition and lifestyle guidance",
      "Body contouring consultations",
    ],
    precaution: "Body contouring is not a substitute for weight loss or obesity treatment. Discuss health history, suitability and procedure-specific risks before treatment.",
    image: "/assets/bf3834fb75a8.webp",
    alt: "Illustrative body contouring portrait",
    href: "https://kolorsluxe.com/body-glow",
  },
  
  {
    id: "skin-treatments",
    icon: "skin",
    title: "Skin Treatments",
    description: "Personalised skin treatments based on your skin concerns and clinical assessment.",
    points: [
      "Acne and scar concerns",
      "Pigmentation concerns",
      "Skin ageing and texture",
      "Skin rejuvenation options",
    ],
    precaution: "Skin condition, previous treatments and medications may affect suitability. Discuss possible reactions, recovery and expected outcomes with your clinician.",
    image: "/assets/2ec8b9607cc1.webp",
    alt: "Illustrative skin rejuvenation portrait",
    href: "https://kolorsluxe.com/glow-hub",
  },
  
];

export default function Treatments() {
  return <DiagonalGallery id="treatments" eyebrow="Our treatments" title={<>Care for your goals. <em>Made personal.</em></>} intro="Explore personalised options based on your individual needs and clinical suitability." items={treatments} ctaHref="#contact" ctaLabel="Book a consultation" skipHref="#packages" hint="Scroll to explore treatments" />;
}
