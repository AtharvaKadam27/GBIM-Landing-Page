import { useState } from "react";
import { IconCheck, IconMailSolid } from "./ui";

const SERVICE_OPTIONS = [
  "SEO Services",
  "AI SEO, AEO & GEO",
  "LLM Optimisation Services",
  "SEM / PPC Services",
  "Performance Marketing",
];

const BUDGET_OPTIONS = [
  "Under ₹50,000 / month",
  "₹50,000 – ₹1,50,000 / month",
  "₹1,50,000 – ₹3,00,000 / month",
  "₹3,00,000+ / month",
];

const REFERRAL_OPTIONS = [
  "Google Search",
  "AI Search / ChatGPT",
  "LinkedIn",
  "Client Referral",
  "DM Cockpit",
  "Other",
];

function ContactInfoIcon({ type }) {
  if (type === "office") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2.5a6.2 6.2 0 0 0-6.2 6.2c0 4.3 4.9 9.7 5.8 10.6.2.2.6.2.8 0 .9-.9 5.8-6.3 5.8-10.6A6.2 6.2 0 0 0 12 2.5Zm0 8.5a2.3 2.3 0 1 1 0-4.6 2.3 2.3 0 0 1 0 4.6Z" />
        <rect x="7" y="19.5" width="10" height="1.8" rx="0.9" opacity="0.65" />
      </svg>
    );
  }
  if (type === "phone") {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
      </svg>
    );
  }
  if (type === "hours") {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19Zm.8 10.1-3.9 2.2a.9.9 0 1 1-.9-1.56l3.1-1.76V7a.85.85 0 1 1 1.7 0v5.6Z" />
      </svg>
    );
  }
  return <IconMailSolid size={15} />;
}

const INFO_CARDS = [
  { type: "office", title: "Office", value: "309, Rupa Solitaire, MBP" },
  { type: "phone", title: "Phone", value: "+91 2368712973" },
  { type: "hours", title: "Working hours", value: "Mon - Fri , 9:30 am to 6:30 pm" },
  { type: "email", title: "Email", value: "sales@gbim.com" },
];

export default function Contact() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    website: "",
    service: "",
    budget: "",
    source: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const updateField = (field) => (e) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!values.name.trim()) next.name = "Please enter your name";
    if (!values.email.trim()) {
      next.email = "Please enter your email";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = "Enter a valid email address";
    }
    setErrors(next);
    if (Object.keys(next).length === 0) setSent(true);
  };

  return (
    <section id="contact" className="contact-band">
      <div className="contact-dark-bg" aria-hidden="true">
        <div className="contact-crimson-glow" />
      </div>

      <div className="container">
        <div className="contact-grid">
          <div className="contact-left reveal">
            <h2>
              Ready to Grow
              <br />
              Your Brand?
            </h2>
            <p className="contact-subtitle">
              Partner with GBIM – your trusted healthcare
              <br />
              marketing agency.
              <br />
              Let&apos;s Connect. Let&apos;s Grow.
            </p>

            <div className="contact-info-grid">
              {INFO_CARDS.map((card) => (
                <div className="contact-info-card" key={card.type}>
                  <span className="contact-info-circle" aria-hidden="true">
                    <ContactInfoIcon type={card.type} />
                  </span>
                  <div className="contact-info-text">
                    <strong>{card.title}</strong>
                    <span>{card.value}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="contact-social-bar">
              <span>Social media :</span>
              <div className="contact-social-icons">
                <a
                  href="#contact"
                  className="contact-social-btn is-filled"
                  aria-label="GBIM on Facebook"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5V11H8.5v3H11v7h2.5Z" />
                  </svg>
                </a>
                <a
                  href="#contact"
                  className="contact-social-btn"
                  aria-label="GBIM on Instagram"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="4" y="4" width="16" height="16" rx="4.5" stroke="currentColor" strokeWidth="1.7" />
                    <circle cx="12" cy="12" r="3.4" stroke="currentColor" strokeWidth="1.7" />
                    <circle cx="16.8" cy="7.2" r="1" fill="currentColor" />
                  </svg>
                </a>
                <a
                  href="#contact"
                  className="contact-social-btn"
                  aria-label="GBIM on YouTube"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M20.4 8.2a2.3 2.3 0 0 0-1.6-1.6C17.3 6.2 12 6.2 12 6.2s-5.3 0-6.8.4a2.3 2.3 0 0 0-1.6 1.6c-.4 1.5-.4 3.8-.4 3.8s0 2.3.4 3.8a2.3 2.3 0 0 0 1.6 1.6c1.5.4 6.8.4 6.8.4s5.3 0 6.8-.4a2.3 2.3 0 0 0 1.6-1.6c.4-1.5.4-3.8.4-3.8s0-2.3-.4-3.8ZM10.3 14.7V9.3L15.1 12l-4.8 2.7Z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="form-card reveal">
            <h3>Leave us a message</h3>
            {sent ? (
              <div className="form-success">
                <div className="ok-icon">
                  <IconCheck size={28} />
                </div>
                <h4>Message sent — thank you!</h4>
                <p>
                  Our team will get back to you within one business day with a tailored SEO growth plan.
                </p>
                <button
                  type="button"
                  className="contact-submit-btn"
                  style={{ marginTop: 22 }}
                  onClick={() => {
                    setSent(false);
                    setValues({
                      name: "",
                      email: "",
                      phone: "",
                      website: "",
                      service: "",
                      budget: "",
                      source: "",
                      message: "",
                    });
                  }}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="contact-name">Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      value={values.name}
                      onChange={updateField("name")}
                    />
                    {errors.name && <span className="error">{errors.name}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-email">Email</label>
                    <input
                      id="contact-email"
                      type="email"
                      value={values.email}
                      onChange={updateField("email")}
                    />
                    {errors.email && <span className="error">{errors.email}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-phone">Phone number</label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={values.phone}
                      onChange={updateField("phone")}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      type="url"
                      value={values.website}
                      onChange={updateField("website")}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-service">Service</label>
                    <select
                      id="contact-service"
                      value={values.service}
                      onChange={updateField("service")}
                      className={values.service ? "has-val" : ""}
                    >
                      <option value="">select</option>
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-budget">Marketing budget</label>
                    <select
                      id="contact-budget"
                      value={values.budget}
                      onChange={updateField("budget")}
                      className={values.budget ? "has-val" : ""}
                    >
                      <option value="">select</option>
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field full">
                    <label htmlFor="contact-source">How did you hear about us?</label>
                    <select
                      id="contact-source"
                      value={values.source}
                      onChange={updateField("source")}
                      className={values.source ? "has-val" : ""}
                    >
                      <option value="">select</option>
                      {REFERRAL_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field full">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      placeholder="Tell us more about your project"
                      value={values.message}
                      onChange={updateField("message")}
                    />
                  </div>
                </div>

                <button type="submit" className="contact-submit-btn">
                  Submit
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
