
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  ArrowUpRight,
  Send,
  CheckCircle2,
} from "lucide-react";

import Container from "../ui/Container";
import { company } from "../../data/company";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    // Temporary frontend-only behavior.
    // Connect an email service or backend before production.
    setSubmitted(true);
  }

  return (
    <section id="contact" className="bg-[#F5F5F7] py-28 md:py-36">
      <Container>
        <div className="grid gap-16 lg:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-between"
          >
            <div>
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1473E6]">
                Get in Touch
              </span>

              <h2 className="mt-6 text-5xl font-semibold leading-tight tracking-[-0.055em] md:text-7xl">
                Let's build something meaningful.
              </h2>

              <p className="mt-8 max-w-lg text-lg leading-8 text-[#6E6E73]">
                Have a business challenge, partnership opportunity
                or an idea worth exploring? We'd like to hear from you.
              </p>
            </div>

            <div className="mt-16 space-y-7">
              <a
                href={`mailto:${company.email}`}
                className="flex items-center gap-4"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#1473E6]">
                  <Mail size={21} />
                </div>

                <div>
                  <p className="text-xs text-[#86868B]">Email us</p>
                  <p className="mt-1 font-medium">{company.email}</p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#1473E6]">
                  <MapPin size={21} />
                </div>

                <div>
                  <p className="text-xs text-[#86868B]">Location</p>
                  <p className="mt-1 font-medium">Rwanda</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="rounded-[32px] bg-white p-8 shadow-[0_20px_80px_rgba(0,0,0,0.04)] md:p-10"
          >
            {submitted ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                <CheckCircle2 size={50} className="text-[#1473E6]" />

                <h3 className="mt-6 text-2xl font-semibold">
                  Thank you for reaching out.
                </h3>

                <p className="mt-3 max-w-sm leading-7 text-[#6E6E73]">
                  The form is currently a demonstration. Please email
                  us directly at {company.email}.
                </p>

                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-7 text-sm font-medium text-[#1473E6]"
                >
                  Return to form
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-semibold tracking-tight">
                  Send us a message
                </h3>

                <p className="mt-2 text-sm text-[#86868B]">
                  Tell us a little about what you have in mind.
                </p>

                <form onSubmit={handleSubmit} className="mt-9 space-y-6">
                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Full name
                    </label>

                    <input
                      required
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-gray-200 bg-[#F5F5F7] px-4 py-4 text-sm outline-none transition focus:border-[#1473E6] focus:ring-2 focus:ring-[#1473E6]/10"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Email address
                    </label>

                    <input
                      required
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-gray-200 bg-[#F5F5F7] px-4 py-4 text-sm outline-none transition focus:border-[#1473E6] focus:ring-2 focus:ring-[#1473E6]/10"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Subject
                    </label>

                    <input
                      required
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="What is this regarding?"
                      className="w-full rounded-xl border border-gray-200 bg-[#F5F5F7] px-4 py-4 text-sm outline-none transition focus:border-[#1473E6] focus:ring-2 focus:ring-[#1473E6]/10"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Message
                    </label>

                    <textarea
                      required
                      rows="5"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your inquiry..."
                      className="w-full resize-none rounded-xl border border-gray-200 bg-[#F5F5F7] px-4 py-4 text-sm outline-none transition focus:border-[#1473E6] focus:ring-2 focus:ring-[#1473E6]/10"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-3 rounded-full bg-[#1473E6] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#0D63CC]"
                  >
                    Send message
                    <Send size={17} />
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default Contact;
