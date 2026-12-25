
import { motion } from "framer-motion";
import { Compass, Eye } from "lucide-react";
import Container from "../ui/Container";
import { company } from "../../data/company";

function MissionVision() {
  return (
    <section className="bg-[#F5F5F7] py-28 md:py-36">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1473E6]">
            Our Purpose
          </span>

          <h2 className="mt-6 text-4xl font-semibold tracking-[-0.05em] md:text-6xl">
            Guided by purpose.
            <br />
            Driven by impact.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-[#6E6E73]">
            Our direction is shaped by a commitment to building
            meaningful technology and creating lasting value.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">

          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[32px] bg-white p-9 md:p-12"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1473E6]/10 text-[#1473E6]">
              <Compass size={27} />
            </div>

            <span className="mt-9 block text-sm font-semibold uppercase tracking-widest text-[#1473E6]">
              Our Mission
            </span>

            <h3 className="mt-4 text-3xl font-semibold tracking-tight">
              Why we exist.
            </h3>

            <p className="mt-6 text-lg leading-8 text-[#6E6E73]">
              {company.mission}
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="rounded-[32px] bg-[#1473E6] p-9 text-white md:p-12"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white">
              <Eye size={27} />
            </div>

            <span className="mt-9 block text-sm font-semibold uppercase tracking-widest text-white/75">
              Our Vision
            </span>

            <h3 className="mt-4 text-3xl font-semibold tracking-tight">
              Where we're going.
            </h3>

            <p className="mt-6 text-lg leading-8 text-white/85">
              {company.vision}
            </p>
          </motion.div>

        </div>
      </Container>
    </section>
  );
}

export default MissionVision;
