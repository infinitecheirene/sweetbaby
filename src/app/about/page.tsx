"use client";

import Image from "next/image"
import { motion } from "framer-motion";
import {
    Eye,
    Earth,
    Heart,
    ShieldCheck,
    Leaf,
    Users,
    Sparkles,
    HandHeart,
    Factory,
    Calendar,
    MapPin,
    BadgeCheck,
} from "lucide-react";

const coreValues = [
    {
        icon: Sparkles,
        title: "Passion for Excellence",
        description:
            "We aim for continuous improvement, believing that there are always better ways of doing things. We constantly strive for excellence and create value in everything we do. For us, \u201Cgood enough\u201D is not good enough.",
    },
    {
        icon: ShieldCheck,
        title: "Integrity",
        description:
            "We constantly strive for excellence and create value in everything we do.",
    },
    {
        icon: Heart,
        title: "Care for Others",
        description:
            "We nurture and support one another, always looking after each one's well-being. We acknowledge our differences and treat each other with respect. We build each other up, to become the best version of ourselves.",
    },
    {
        icon: HandHeart,
        title: "Customer Focus",
        description:
            "We are the customer's preferred choice above others. We fulfill and exceed their expectations with the product and services that we offer. Our customers are our reason for being, their welfare our priority.",
    },
    {
        icon: Users,
        title: "Teamwork",
        description:
            "Over a thousand hands work together every day to Learn, Grow, and Contribute as One.",
    },
    {
        icon: Leaf,
        title: "Sustainability",
        description:
            "We care for the environment, we re-use and we recycle. We take an active stand in the preservation of nature and value the gifts that it offers. We believe that by sustaining Mother Earth, she will sustain us in return.",
    },
    {
        icon: Earth,
        title: "Resourcefulness",
        description:
            "We inspire creativity in our people and encourage an ingenious mindset. We believe that with less, there could be more - more opportunities for innovation. We are flexible and highly adaptable, making us resilient even in difficult situations.",
    },
];

const certifications = [
    {
        name: "ISO 9001",
        image: "/iso_logo.png",
        description: "Quality management systems audited and certified.",
    },
    {
        name: "Green Choice Philippines",
        image: "/greenchoice_logo.png",
        description: "Committed to environmental management best practices.",
    },
    {
        name: "HALAL",
        image: "/jalal_logo.png",
        description: "Manufactured under strict local health regulations.",
    },
];

export default function About() {

    return (
        <main className="relative min-h-screen overflow-x-clip isolate font-sans">
            {/* Hero Section */}
            <section className="relative text-white overflow-hidden h-[40vh] min-h-65 sm:h-[55vh] sm:min-h-90 md:h-[70vh] md:min-h-105 lg:h-[80vh] lg:min-h-120">
                {/* Background Image */}
                <div className="absolute inset-0">
                    <Image
                        src="/about-us-banner.jpg"
                        alt="About Us"
                        fill
                        priority
                        sizes="100vw"
                        className="object-contain"
                    />
                    <div className="absolute inset-0" />
                </div>
            </section>

            {/* Our Story */}
            <section className="bg-amber-50 -mt-10 py-10 border border-b border-yellow-600 shadow-md">
                <div className="mx-auto max-w-5xl px-4 sm:px-6">
                    <div className="grid items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight text-[#013E93]">
                                Our Story
                            </h2>

                            <div className="mt-6 sm:mt-8 space-y-5 sm:space-y-6 text-base sm:text-lg leading-7 sm:leading-8 text-gray-700 text-justify">
                                <p>
                                    Established in <span className="text-[#013E93] font-black">November 2003</span>, Quanta Paper
                                    Corporation began with only four paper-making machines and four
                                    converting machines utilizing post-consumer fiber to produce
                                    environmentally friendly paper products.
                                </p>

                                <p>
                                    As demand for premium-quality products continued to grow, the
                                    company expanded its production by introducing tissue paper made
                                    from responsibly sourced virgin pulp obtained from
                                    <span className="text-[#013E93] font-black"> Forest Stewardship Council (FSC)</span>-certified
                                    man-made forests.
                                </p>

                                <p>
                                    Guided by a commitment to sustainability, Quanta has grown into one
                                    of the country's trusted manufacturers, operating on a
                                    <span className="text-[#013E93] font-black"> 70-hectare facility</span> in Mabalacat, Pampanga with
                                    over <span className="text-[#013E93] font-black">1,000 employees</span>, five paper-making machines,
                                    and more than thirty converting machines.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="py-8 sm:py-10">
                <div className="mx-auto max-w-7xl px-4 sm:px-6">
                    <div className="grid gap-6 sm:gap-8 lg:grid-cols-2">
                        {/* Vision */}
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            viewport={{ once: true }}
                            className="group relative overflow-hidden rounded-3xl sm:rounded-4xl border border-[#2E54A5]/10 bg-white p-6 sm:p-8 lg:p-10 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
                        >
                            <div className="relative text-justify">
                                <div className="flex items-start gap-4 sm:gap-5">
                                    <div className="flex h-12 w-12 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-3xl bg-[#2E54A5]">
                                        <Eye className="h-6 w-6 sm:h-8 sm:w-8 text-yellow-300" />
                                    </div>

                                    <div>
                                        <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-[#013E93]">
                                            Our Vision
                                        </span>

                                        <h3 className="mt-2 text-xl sm:text-2xl lg:text-3xl font-black italic text-[#013E93]">
                                            A Future Built on Care
                                        </h3>
                                    </div>
                                </div>

                                <p className="mt-6 sm:mt-8 text-base sm:text-lg leading-7 sm:leading-8 text-gray-700">
                                    To become a trusted brand recognized for providing
                                    <span className="text-[#013E93] font-black"> high-quality, affordable, hygienic, and environmentally friendly </span>
                                    baby products with <span className="text-[#013E93] font-black">Concern, Care, and Love</span> that
                                    families can rely on every day.
                                </p>
                            </div>
                        </motion.div>

                        {/* Mission */}
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="group relative overflow-hidden rounded-3xl sm:rounded-4xl bg-[#013E93] p-6 sm:p-8 lg:p-10 text-white shadow-xl transition-all duration-500 hover:-translate-y-2"
                        >
                            <div className="relative text-justify">
                                <div className="flex items-start gap-4 sm:gap-5">
                                    <div className="flex h-12 w-12 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-3xl bg-yellow-300">
                                        <Earth className="h-6 w-6 sm:h-8 sm:w-8 text-[#013E93]" />
                                    </div>

                                    <div>
                                        <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-[#FFF300]">
                                            Our Mission
                                        </span>

                                        <h3 className="mt-2 text-xl sm:text-2xl lg:text-3xl font-black italic text-[#FFF300]">
                                            Caring Beyond Products
                                        </h3>
                                    </div>
                                </div>

                                <p className="mt-6 sm:mt-8 text-base sm:text-lg leading-7 sm:leading-8 text-white">
                                    We build a market-centric and highly competent organization by
                                    delivering innovative and caring solutions for our customers,
                                    partners, and stakeholders—because we
                                    <span className="text-[#FFF300] font-black">
                                        {" "}Learn, Grow, and Contribute Together as One.
                                    </span>
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-10 sm:py-14 lg:py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6">
                    <div className="mx-auto max-w-3xl text-center">
                        <h2 className="mt-2 sm:mt-3 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black leading-tight text-[#013E93]">
                            Our Core Values
                        </h2>
                        <p className="mx-auto mt-3 sm:mt-4 text-xl text-gray-600">
                            The principles that guide every product we make and every family we serve.
                        </p>
                    </div>

                    <div className="mt-8 sm:mt-10 lg:mt-12 grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3 text-justify">
                        {coreValues.map((value, index) => {
                            const Icon = value.icon;
                            return (
                                <motion.div
                                    key={value.title}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.08 }}
                                    viewport={{ once: true }}
                                    className="rounded-2xl sm:rounded-3xl bg-white p-6 sm:p-8 shadow-sm border border-gray-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-[#013E93]">
                                            <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-yellow-300" />
                                        </div>

                                        <h3 className="text-xl font-black italic text-[#013E93]">
                                            {value.title}
                                        </h3>
                                    </div>
                                    <p className="mt-2 text-md leading-6 sm:leading-7 text-gray-700">
                                        {value.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Brand Promise */}
            <section className="py-14">
                <div className="mx-auto max-w-7xl px-4 sm:px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="relative overflow-hidden rounded-4xl sm:rounded-[3rem] bg-[#2E54A5] px-5 sm:px-10 py-10 sm:py-14 lg:py-16 text-center shadow-2xl"
                    >
                        <div className="absolute -left-20 -top-20 h-56 w-56 sm:h-64 sm:w-64 rounded-full bg-yellow-300/50 blur-3xl" />
                        <div className="absolute -bottom-24 -right-16 h-60 w-60 sm:h-72 sm:w-72 rounded-full bg-yellow-300/50 blur-3xl" />

                        <div className="relative z-10 mx-auto max-w-3xl">
                            <span className="text-md font-semibold uppercase tracking-[0.25em] text-[#FFF300]">
                                Our Brand Promises
                            </span>
                            <h2 className="mx-auto max-w-3xl text-2xl sm:text-3xl md:text-4xl font-bold leading-tight italic text-white lg:text-6xl">
                                Safe, gentle, and dependable — every product, every time
                            </h2>
                            <p className="mx-auto mt-4 sm:mt-6 max-w-4xl text-sm sm:text-md lg:text-lg leading-relaxed text-blue-100">
                                We promise to never cut corners on quality, to keep our products
                                affordable without compromising safety, and to keep listening to the
                                families who trust us with their little ones.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Certification */}
            <section className="py-10 sm:py-14 lg:py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6">
                    <div className="mx-auto max-w-4xl text-center">
                        <h2 className="mt-2 sm:mt-3 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black leading-tight text-[#013E93]">
                            Certifications You Can Count On
                        </h2>
                    </div>

                    <div className="mt-8 sm:mt-10 lg:mt-12 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
                        {certifications.map((cert, index) => (
                            <motion.div
                                key={cert.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.08 }}
                                viewport={{ once: true }}
                                className="flex flex-col items-center text-center rounded-3xl bg-amber-50 p-6 sm:p-8 shadow-sm border border-[#013E93]/10"
                            >
                                <div className="relative h-16 w-full sm:h-20">
                                    <Image
                                        src={cert.image}
                                        alt={cert.name}
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        className="object-contain"
                                    />
                                </div>
                                <h3 className="mt-4 text-2xl font-black text-[#013E93]">
                                    {cert.name}
                                </h3>
                                <p className="mt-2 text-md leading-6 text-gray-700">
                                    {cert.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </main >
    );
}