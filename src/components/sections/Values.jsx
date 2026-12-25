
import { motion } from "framer-motion";
import {
  Lightbulb,
  ShieldCheck,
  Award,
  HeartHandshake,
  Globe,
} from "lucide-react";
import Container from "../ui/Container";

const values = [
  {
    number: "01",
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We challenge conventional thinking and explore new possibilities through technology.",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Integrity",
    description:
      "We build trust through transparency, responsibility and honest business practices.",
  },
  {
    number: "03",
    icon: Award,
    title: "Excellence",
    description:
      "We pursue quality, reliability and continuous improvement in everything we build.",
  },
  {
    number: "04",
    icon: HeartHandshake,
    title: "Practicality",
    description:
      "We focus on solving genuine problems with solutions that deliver measurable value.",
  },
  {
    number: "05",
    icon: Globe,
    title: "Impact",
    description:
      "We aim to create opportunities and contribute to sustainable business growth.",
  },
];

function Values() {
  return (
    <section id="values" className="bg-white py-28 md:py-36">
      <Container>
        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1473E6]">
            What Guides Us
          </span>

          <h2 className="mt-6 text-4xl font-semibold tracking-[-0.05em] md:text-6xl">
            Principles behind every product.
          </h2>

          <p className="mt-6 text-lg leading-8 text-[#6E6E73]">
            The way we build matters just as much as what we build.
            These principles shape our decisions, our products
            and our relationships.
          </p>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value, index) => {
            const Icon = value.icon;

            return (
              <motion.div
                key={value.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-3xl bg-[#F5F5F7] p-8"
              >
                <div className="flex items-center justify-between">
                  <Icon size={26} className="text-[#1473E6]" />
                  <span className="text-sm text-[#AEAEB2]">
                    {value.number}
                  </span>
                </div>

                <h3 className="mt-10 text-xl font-semibold">
                  {value.title}
                </h3>

                <p className="mt-3 leading-7 text-[#6E6E73]">
                  {value.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default Values;
