import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";

import Container from "../ui/Container";
import Button from "../ui/Button";

function Hero() {
    return (
        <section
            id="home"
            className="relative flex min-h-[calc(100vh-80px)] items-center overflow-hidden py-24"
        >
            <Container>
                <div className="grid items-center gap-16 lg:grid-cols-2">

                    {/* Left: Hero content */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-2xl"
                    >
                        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#1473E6]/15 bg-white px-4 py-2">
                            <span className="h-2 w-2 rounded-full bg-[#1473E6]" />
                            <span className="text-xs font-medium tracking-wide text-[#1473E6]">
                                A Rwandan Technology Company
                            </span>
                        </div>

                        <h1 className="text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                            Technology that moves{" "}
                            <span className="text-[#1473E6]">business</span>{" "}
                            forward.
                        </h1>

                        <p className="mt-8 max-w-xl text-lg leading-8 text-[#6E6E73]">
                            We build innovative software products that help
                            businesses drive sales, improve operations, and
                            unlock new opportunities for growth.
                        </p>

                        <div className="mt-10 flex flex-wrap items-center gap-5">
                            <Button href="#products">
                                Explore our products
                            </Button>

                            <a
                                href="#about"
                                className="inline-flex items-center gap-2 text-sm font-medium text-[#1D1D1F] transition-colors hover:text-[#1473E6]"
                            >
                                Discover SYNCOM
                                <ArrowRight size={16} />
                            </a>
                        </div>

                        <div className="mt-20 flex items-center gap-3 text-sm text-[#86868B]">
                            <ArrowDown size={16} />
                            <span>Scroll to explore</span>
                        </div>
                    </motion.div>

                    {/* Right: Brand visual */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="relative flex min-h-[420px] items-center justify-center"
                    >
                        <div className="absolute h-[340px] w-[340px] rounded-full bg-[#1473E6]/[0.07] blur-3xl" />

                        <div className="relative flex h-[360px] w-full max-w-[460px] flex-col justify-between overflow-hidden rounded-[32px] border border-white bg-white p-8 shadow-[0_30px_100px_rgba(0,0,0,0.06)]">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-semibold tracking-tight">
                                    SYNCOM
                                </span>

                                <span className="rounded-full bg-[#F5F5F7] px-3 py-1.5 text-xs text-[#6E6E73]">
                                    Innovation
                                </span>
                            </div>

                            <div className="flex flex-col items-center">
                                <div className="flex h-36 w-36 items-center justify-center rounded-full bg-[#1473E6]/[0.07]">
                                    <div className="flex h-24 w-24 items-center justify-center rounded-full  shadow-xl shadow-blue-500/20">
                                        <img
                                            src="/images/syncom-Logo.webp"
                                            alt="SYNCOM Ltd logo"
                                            className="h-32 w-32 object-contain"
                                        />
                                    </div>
                                </div>

                                <h2 className="mt-7 text-2xl font-semibold tracking-tight">
                                    Ideas into impact.
                                </h2>

                                <p className="mt-2 text-center text-sm text-[#86868B]">
                                    Building products for a better business future.
                                </p>
                            </div>

                            <div className="flex items-center justify-between border-t border-gray-100 pt-5">
                                <span className="text-xs text-[#86868B]">
                                    Technology · Innovation · Growth
                                </span>

                                <ArrowRight size={18} className="text-[#1473E6]" />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </Container>
        </section>
    );
}

export default Hero;