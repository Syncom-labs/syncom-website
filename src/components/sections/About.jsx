
import { motion } from "framer-motion";
import { ArrowUpRight, Lightbulb, Target, TrendingUp } from "lucide-react";
import Container from "../ui/Container";

const principles = [
  {
    icon: Lightbulb,
    title: "Think differently",
    description:
      "We challenge conventional approaches and explore better ways to solve business problems.",
  },
  {
    icon: Target,
    title: "Solve real problems",
    description:
      "We build technology around practical challenges that businesses encounter every day.",
  },
  {
    icon: TrendingUp,
    title: "Create lasting value",
    description:
      "We focus on products that improve business performance and unlock opportunities for growth.",
  },
];

function About() {
  return (
    <section id="about" className="bg-white py-28 md:py-36">
      <Container>
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1473E6]">
              About SYNCOM
            </span>

            <h2 className="mt-6 max-w-xl text-4xl font-semibold leading-tight tracking-[-0.045em] md:text-6xl">
              We believe technology should move businesses forward.
            </h2>

            <p className="mt-8 max-w-lg text-lg leading-8 text-[#6E6E73]">
              SYNCOM Ltd is a Rwandan technology company focused on
              building innovative software products that help
              businesses drive sales, improve operations and achieve
              sustainable growth.
            </p>

            <p className="mt-5 max-w-lg leading-8 text-[#6E6E73]">
              We believe technology should do more than digitize
              existing processes. It should create opportunities,
              remove barriers and make businesses more effective.
            </p>

            <a
              href="#products"
              className="mt-9 inline-flex items-center gap-2 font-medium text-[#1473E6] hover:gap-3 transition-all"
            >
              Discover what we're building
              <ArrowUpRight size={18} />
            </a>
          </motion.div>

          <div className="grid gap-4">
            {principles.map((principle, index) => {
              const Icon = principle.icon;

              return (
                <motion.div
                  key={principle.title}
                  initial={{ opacity: 0, x: 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="rounded-3xl bg-[#F5F5F7] p-8"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#1473E6]">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-6 text-xl font-semibold tracking-tight">
                    {principle.title}
                  </h3>

                  <p className="mt-3 max-w-md leading-7 text-[#6E6E73]">
                    {principle.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </Container>
    </section>
  );
}

export default About;
