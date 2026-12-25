
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ShieldCheck,
  CreditCard,
  Laptop,
  Smartphone,
  LockKeyhole,
  RefreshCw,
} from "lucide-react";

import Container from "../ui/Container";
import { products } from "../../data/products";

const fidoraColors = {
  teal: "#105456",
  orange: "#F2A834",
};

const featureIcons = [
  ShieldCheck,
  CreditCard,
  RefreshCw,
  LockKeyhole,
  Laptop,
];

export default function Products() {
  const fidora = products.find((product) => product.id === "fidora");

  if (!fidora) return null;

  return (
    <section id="products" className="bg-[#F5F5F7] py-24 md:py-32">
      <Container>
        <div className="mb-12 max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#105456]">
            Our Products
          </p>

          <h2 className="text-4xl font-semibold tracking-tight text-[#1D1D1F] md:text-5xl">
            Technology built around real business needs.
          </h2>

          <p className="mt-5 text-lg leading-relaxed text-[#6E6E73]">
            We develop practical software products that address real
            challenges and create new opportunities for businesses.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65 }}
          className="overflow-hidden rounded-[2rem] bg-white shadow-sm"
        >
          <div className="grid lg:grid-cols-2">
            {/* Product information */}
            <div className="flex flex-col justify-center p-8 md:p-12 lg:p-14">
              <div className="mb-8 flex items-center gap-3">
                <span
                  className="rounded-full px-4 py-2 text-xs font-semibold"
                  style={{
                    backgroundColor: "#FFF4DD",
                    color: fidoraColors.teal,
                  }}
                >
                  {fidora.category}
                </span>

                <span className="rounded-full bg-[#FFF4DD] px-3 py-2 text-xs font-medium text-[#9A6510]">
                  {fidora.status}
                </span>
              </div>

              <div className="mb-7 flex items-center gap-4">
                <img
                  src="/images/products/fidora/fidora-logo.jpeg"
                  alt="Fidora logo"
                  className="h-20 w-20 rounded-2xl object-contain"
                />

                <div>
                  <h3
                    className="text-3xl font-bold tracking-tight"
                    style={{ color: fidoraColors.teal }}
                  >
                    Fidora
                  </h3>
                  <p className="text-sm text-[#6E6E73]">
                    A SYNCOM product
                  </p>
                </div>
              </div>

              <h4 className="text-3xl font-semibold leading-tight tracking-tight text-[#1D1D1F] md:text-4xl">
                {fidora.tagline}
              </h4>

              <p className="mt-6 leading-relaxed text-[#6E6E73]">
                {fidora.description}
              </p>

              <div className="mt-9">
                <h5 className="mb-5 text-sm font-semibold uppercase tracking-wider text-[#1D1D1F]">
                  Core capabilities
                </h5>

                <div className="space-y-4">
                  {fidora.features.map((feature, index) => {
                    const Icon =
                      featureIcons[index] || ShieldCheck;

                    return (
                      <div
                        key={feature}
                        className="flex items-center gap-3"
                      >
                        <div
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                          style={{
                            backgroundColor: "#EAF2F1",
                            color: fidoraColors.teal,
                          }}
                        >
                          <Icon size={18} />
                        </div>

                        <span className="text-sm text-[#424245]">
                          {feature}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-10">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                  style={{ backgroundColor: fidoraColors.teal }}
                >
                  Enquire about Fidora
                  <ArrowUpRight size={17} />
                </a>
              </div>
            </div>

            {/* Fidora brand visual */}
            <div
              className="relative flex min-h-[480px] items-center justify-center overflow-hidden p-8 md:p-12"
              style={{
                background:
                  "linear-gradient(145deg, #105456 0%, #0B4143 100%)",
              }}
            >
              {/* Decorative circles */}
              <div
                className="absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-10"
                style={{ backgroundColor: fidoraColors.orange }}
              />

              <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full border border-white/10" />

              {/* Product card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="relative z-10 w-full max-w-md rounded-[2rem] p-8 shadow-2xl md:p-10"
                style={{ backgroundColor: "#F6F6F4" }}
              >
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#6E6E73]">
                    Introducing
                  </span>

                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: fidoraColors.orange }}
                  />
                </div>

                <div className="flex justify-center">
                  <img
                    src="/images/products/fidora/fidora-logo.jpeg"
                    alt="Fidora brand mark"
                    className="h-44 w-44 rounded-3xl object-contain"
                  />
                </div>

                <div className="mt-8 text-center">
                  <h4
                    className="text-3xl font-bold tracking-tight"
                    style={{ color: fidoraColors.teal }}
                  >
                    Fidora
                  </h4>

                  <p className="mt-2 text-sm text-[#6E6E73]">
                    Making device ownership more accessible.
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-3 gap-3">
                  {[
                    { icon: CreditCard, label: "Financing" },
                    { icon: ShieldCheck, label: "Risk control" },
                    { icon: Smartphone, label: "Devices" },
                  ].map(({ icon: Icon, label }) => (
                    <div
                      key={label}
                      className="rounded-2xl bg-white p-3 text-center"
                    >
                      <Icon
                        size={21}
                        className="mx-auto"
                        color={fidoraColors.teal}
                      />
                      <p className="mt-2 text-[11px] font-medium text-[#6E6E73]">
                        {label}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>

              <div className="absolute bottom-6 right-8 text-xs font-medium tracking-wide text-white/50">
                A product by SYNCOM Ltd
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
