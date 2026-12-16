
import React from "react";

const phone = "+91 97015 01188";
const email = "marketing@kolorsluxe.com";

/* =========================================
   QUICK LINKS
   ========================================= */

const links = [
  ["Home", "#home"],
  ["Weight loss", "https://kolorsluxe.com/kolors-body-glow/"],
  ["Skin treatments", "https://kolorsluxe.com/kolors-glow-hub/"],
  ["Hair restoration", "https://kolorsluxe.com/kolors-hair-care/"],
  ["Travel information", "https://kolorsluxe.com/kolors-travel/"],
];

/* =========================================
   SOCIAL MEDIA LINKS
   ========================================= */

const socialLinks = [
  {
    name: "Instagram",
    icon: "instagram",
    url: "https://www.instagram.com/kolorshealthcare/",
    className: "social-instagram",
  },
  {
    name: "YouTube",
    icon: "youtube",
    url: "https://www.youtube.com/@KolorsHealthCareIndia",
    className: "social-youtube",
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    url: "https://www.linkedin.com/company/kolorsluxe/",
    className: "social-linkedin",
  },
  {
    name: "WhatsApp",
    icon: "whatsapp",
    url: "https://wa.me/919701501188",
    className: "social-whatsapp",
  },
];

/* =========================================
   STANDARD SVG ICONS
   ========================================= */

const paths = {
  arrow: (
    <path d="M7 17 17 7M7 7h10v10" />
  ),

  chevron: (
    <path d="m9 6 6 6-6 6" />
  ),

  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18M8 14h2m4 0h2m-8 3h2m4 0h2" />
    </>
  ),

  phone: (
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.7 3a2 2 0 0 1-.5 2.1L8 10.1a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5l3 .7a2 2 0 0 1 1.6 1.9z" />
  ),

  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),

  chat: (
    <>
      <path d="M21 11.5a9 9 0 0 1-9 9 10 10 0 0 1-4-.9L3 21l1.4-4.7A9 9 0 1 1 21 11.5Z" />
      <path
        d="M8 12h.01M12 12h.01M16 12h.01"
        strokeWidth="3"
      />
    </>
  ),
};

function Icon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

/* =========================================
   SOCIAL MEDIA SVG BRAND ICONS
   ========================================= */

function SocialIcon({ name }) {
  switch (name) {
    case "instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="5"
          />

          <circle cx="12" cy="12" r="4" />

          <circle
            cx="17.5"
            cy="6.5"
            r="1"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      );

    case "facebook":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M14 8h3V4h-3c-3.3 0-5 2-5 5v2H6v4h3v9h4v-9h3l1-4h-4V9c0-.7.3-1 1-1z" />
        </svg>
      );

    case "youtube":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
        </svg>
      );

    case "linkedin":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05a3.75 3.75 0 0 1 3.37-1.85c3.6 0 4.26 2.37 4.26 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zm1.78 13.02H3.56V9h3.56zM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0z" />
        </svg>
      );

    case "whatsapp":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M17.47 14.38c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.47-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5s1.07 2.9 1.22 3.1c.15.2 2.11 3.22 5.11 4.52.71.31 1.27.49 1.71.63.72.23 1.37.2 1.88.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35zM12.04 21.5h-.01a9.49 9.49 0 0 1-4.84-1.33l-.35-.21-3.6.95.96-3.51-.23-.36a9.48 9.48 0 1 1 8.07 4.46zM20.1 3.9A11.4 11.4 0 0 0 12.03.55 11.42 11.42 0 0 0 2.14 17.68L.53 23.55l6-1.57a11.43 11.43 0 0 0 5.49 1.4h.01A11.42 11.42 0 0 0 20.1 3.9z" />
        </svg>
      );

    default:
      return null;
  }
}

/* =========================================
   FOOTER COMPONENT
   ========================================= */

export default function Footer(){
  function submit(e){e.preventDefault();const f=new FormData(e.currentTarget);const message=['International consultation enquiry',...Array.from(f.entries()).map(([k,v])=>`${k}: ${v}`)].join('\n');window.location.href='https://wa.me/919701501188?text='+encodeURIComponent(message);}
  return (<div id="contact" className="luxe-end"><section className="consultation" aria-labelledby="le-heading"><div className="shell consult-grid"><div className="consult-copy"><div className="eyebrow">Plan your visit</div><h2 id="le-heading">Discuss Your Treatment <em>Before You Travel</em></h2><p>Explore hair restoration, skin treatments and weight management with Kolors Luxe before arranging your visit to India. Discuss consultation availability, treatment suitability and travel requirements with our coordination team before booking.</p><a className="button outline dark-outline" href="https://wa.me/919701501188" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a><div className="le-contacts"><a href="tel:+919701501188">{phone}</a><a href={`mailto:${email}`}>{email}</a></div><a className="text-link" href="https://kolorsluxe.com/#booking">Book international consultation ↗</a></div><form className="consult-form" onSubmit={submit}><div className="form-grid"><label>Full name<input name="Full name" autoComplete="name" placeholder="Full name" required/></label><label>Country of residence<input name="Country of residence" autoComplete="country-name" placeholder="Country of residence" required/></label><label>WhatsApp number<input type="tel" name="WhatsApp number" autoComplete="tel" placeholder="+ country code" required/></label><label>Email<input type="email" name="Email" autoComplete="email" placeholder="Email" required/></label><label>Treatment interest<select name="Treatment interest" required defaultValue=""><option value="" disabled>Select treatment</option><option>Hair Restoration</option><option>Skin Treatments</option><option>Weight Management &amp; Body Contouring</option></select></label><label>Travel timeline<select name="Travel timeline" defaultValue="" required><option value="" disabled>Select timeline</option><option>Within 1 month</option><option>1–3 months</option><option>3–6 months</option><option>Not yet decided</option></select></label></div><div className="form-end"><div><p>Please leave medical details out of this form.</p><p>Your details will be opened in WhatsApp; review and send the message there.</p><a href="https://kolorsluxe.com/">Website &amp; legal information</a></div><button className="button" type="submit">Request consultation ↗</button></div></form></div></section>
      <footer className="le-footer">

        <div className="le-grid">

          {/* COLUMN 1 — BRAND & SOCIAL MEDIA */}

          <div className="le-brand">

            <a
              className="le-logo"
              href="#home"
              aria-label="Kolors Luxe home"
            >
              <img className="brand-logo" src="/assets/option4-logo.png" alt="Kolors Luxe"/>
            </a>

            <p>
              Explore Kolors Luxe hair, skin and weight
              management consultations, with travel
              coordination for international and NRI
              patients.
            </p>

            {/* Social Media Icons */}

            <div
              className="footer-socials"
              role="group"
              aria-label="Social media links"
            >
              {socialLinks.map(
                ({ name, icon, url, className }) => (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={className}
                    aria-label={`Visit ${name}`}
                    title={name}
                  >
                    <SocialIcon name={icon} />
                  </a>
                )
              )}
            </div>

          </div>

          {/* COLUMN 2 — QUICK LINKS */}

          <div className="le-column">

            <h3>Quick links</h3>

            {links.map(([label, url]) => (
              <a
                key={label}
                href={url}
              >
                <Icon name="chevron" />
                {label}
              </a>
            ))}

          </div>

          {/* COLUMN 3 — TREATMENT AREAS */}

          <div className="le-column">

            <h3>Treatment areas</h3>

            {[
              links[3],
              links[2],
              links[1],
            ].map(([label, url]) => (
              <a
                key={label}
                href={url}
              >
                <Icon name="chevron" />

                {label === "Weight loss"
                  ? "Weight management"
                  : label}
              </a>
            ))}

            <a href="#treatments">
              <Icon name="chevron" />
              Explore treatments
            </a>

          </div>

          {/* COLUMN 4 — CONTACT INFORMATION */}

          <div className="le-column">

            <h3>Contact us</h3>

            <a href="tel:+919701501188">
              <Icon name="phone" />
              {phone}
            </a>

            <a href={`mailto:${email}`}>
              <Icon name="mail" />
              {email}
            </a>

            <a href="#faq">
              <Icon name="chat" />
              FAQs
            </a>

          </div>

          {/* COLUMN 5 — STAY IN TOUCH */}

          <div className="le-column le-stay">

            <h3>Stay in touch</h3>

            <p>
              Connect with our care team for treatment
              information and travel guidance.
            </p>

            <a
              className="le-outline"
              href={`mailto:${email}`}
            >
              Email our care team

              <Icon name="arrow" />
            </a>

          </div>

        </div>

        {/* =====================================
            COPYRIGHT AND LEGAL INFORMATION
            ===================================== */}

        <div className="le-legal">

          <span>
            © 2026 Kolors Healthcare — All rights reserved |
            Catalyzed by Digital Catalyst
          </span>

          <a href="https://kolorsluxe.com/">
            Website &amp; legal information

            <Icon name="arrow" />
          </a>

        </div>

      </footer>
    </div>
  );
}
