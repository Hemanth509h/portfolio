import "./css/contact.css";
import { useForm } from "react-hook-form";
import { Mail, MapPin, Github, Linkedin, Instagram, Send } from "lucide-react";
import { Reveal } from "../Reveal";
import { withInstant } from "../../useReveal";
import { SectionTitle } from "../SectionTitle";
import { motion as Motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import { useState } from "react";

const EMAIL = "phemanthkumar509@gmail.com";

const fadeUp = withInstant({
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
});

// Panels slide in from their own side, then their contents follow one by one
const slideFrom = (x) => withInstant({
  hidden: { opacity: 0, x },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delayChildren: 0.2, staggerChildren: 0.12 },
  },
});
const slideFromLeft = slideFrom(-70);
const slideFromRight = slideFrom(70);

const popIn = withInstant({
  hidden: { opacity: 0, scale: 0 },
  show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 260, damping: 14 } },
});

function Field({ id, label, error, children }) {
  const errorId = `${id}-error`;
  return (
    <Motion.div className="form-field" variants={fadeUp}>
      <label htmlFor={id}>{label}</label>
      {children({
        id,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? errorId : undefined,
      })}
      <AnimatePresence>
        {error && (
          <Motion.p
            id={errorId}
            className="error"
            initial={{ opacity: 0, height: 0, y: -5 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -5 }}
            transition={{ duration: 0.2 }}
          >
            {error.message}
          </Motion.p>
        )}
      </AnimatePresence>
    </Motion.div>
  );
}

export function ContactSection() {
  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const { errors } = form.formState;
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  async function onSubmit(data) {
    setLoading(true);
    setStatus(null);

    try {
      await emailjs.send(
        "service_v573mxk",
        "template_4xehrtb",
        {
          from_name: data.name,
          from_email: data.email,
          message: data.message,
        },
        "u7T_9mDN6lzVcXe5E" // EmailJS public key, safe to ship to the browser
      );
      form.reset();
      setStatus({ type: "success", text: "Message sent. Thanks for getting in touch!" });
    } catch {
      setStatus({ type: "error", text: `Your message couldn't be sent. Please email me at ${EMAIL} instead.` });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="section" id="contact">
      <div>

        {/* HEADING */}
        <div className="contact-heading">
          <SectionTitle>Get In Touch</SectionTitle>
          <Reveal as="p" className="section-subtitle" delay={0.15}>
            Looking for a developer to join your team or build your next project?
            Let's talk.
          </Reveal>
        </div>

        <div className="contact-grid">

          {/* LEFT SIDE */}
          <Reveal className="contact-info surface" amount={0.35} variants={slideFromLeft}>
            <div>
              <h3>Contact Information</h3>

              <Motion.div className="info-item" variants={fadeUp}>
                <Mail />
                <div>
                  <p className="info-label">Email</p>
                  <a className="info-value" href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </div>
              </Motion.div>

              <Motion.div className="info-item" variants={fadeUp}>
                <MapPin />
                <div>
                  <p className="info-label">Location</p>
                  <p className="info-value">Kukatpally, Hyderabad</p>
                </div>
              </Motion.div>
            </div>

            <div className="social">
              <Motion.p variants={fadeUp}>Follow Me</Motion.p>
              <div className="social-icons">
                <Motion.a variants={popIn} href="https://github.com/Hemanth509h" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <Github />
                </Motion.a>
                <Motion.a variants={popIn} href="https://www.linkedin.com/in/peddaboinahemanthkumar/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Linkedin />
                </Motion.a>
                <Motion.a variants={popIn} href="https://www.instagram.com/hemanth_kumar_509/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <Instagram />
                </Motion.a>
              </div>
            </div>
          </Reveal>

          {/* RIGHT SIDE */}
          <Reveal className="contact-form surface" amount={0.35} variants={slideFromRight}>

            <form onSubmit={form.handleSubmit(onSubmit)} noValidate>

              <div className="form-row">
                <Field id="contact-name" label="Name" error={errors.name}>
                  {(field) => (
                    <input
                      {...field}
                      {...form.register("name", { required: "Name is required" })}
                      autoComplete="name"
                      placeholder="John Doe"
                    />
                  )}
                </Field>

                <Field id="contact-email" label="Email" error={errors.email}>
                  {(field) => (
                    <input
                      {...field}
                      type="email"
                      {...form.register("email", {
                        required: "Email is required",
                        pattern: { value: /^\S+@\S+$/i, message: "Invalid email" },
                      })}
                      autoComplete="email"
                      placeholder="john@example.com"
                    />
                  )}
                </Field>
              </div>

              <Field id="contact-message" label="Message" error={errors.message}>
                {(field) => (
                  <textarea
                    {...field}
                    {...form.register("message", { required: "Message is required" })}
                    placeholder="How can I help you?"
                  />
                )}
              </Field>

              {/* BUTTON */}
              <Motion.div variants={fadeUp}>
              <Motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                layout
                style={{ display: "flex", justifyContent: "center", alignItems: "center" }}
              >
                <AnimatePresence mode="wait">
                  {loading ? (
                    <Motion.span
                      key="loading"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.2 }}
                      style={{ display: "flex", alignItems: "center", gap: "8px" }}
                    >
                      <Motion.span
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                        style={{
                          width: "14px",
                          height: "14px",
                          border: "2px solid currentColor",
                          borderTopColor: "transparent",
                          borderRadius: "50%",
                          display: "inline-block"
                        }}
                      />
                      Sending...
                    </Motion.span>
                  ) : (
                    <Motion.span
                      key="send"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.2 }}
                      style={{ display: "flex", alignItems: "center", gap: "8px" }}
                    >
                      <Send size={16} />
                      Send Message
                    </Motion.span>
                  )}
                </AnimatePresence>
              </Motion.button>
              </Motion.div>

              <p role="status" className={`form-status ${status?.type ?? ""}`}>
                {status?.text}
              </p>

            </form>

          </Reveal>

        </div>
      </div>
    </section>
  );
}
