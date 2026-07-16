"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useMemo, useState } from "react";

type Product = {
    name: string;
    description: string;
    image: string;
    link: string;
    category: "Diapers" | "Pants" | "Wipes";
};

const products: Product[] = [
    {
        name: "Active Dry Pants",
        description:
            "Ultra-soft pants-style diapers designed for all-day comfort, stretch, and protection.",
        image: "/dry-pants.jpg",
        link: "",
        category: "Pants",
    },
    {
        name: "Cloth-Like",
        description:
            "Gentle, cloth-like taped diapers with a breathable outer layer, kind to sensitive skin.",
        image: "/cloth-like.jpg",
        link: "",
        category: "Diapers",
    },
    {
        name: "Pants",
        description:
            "Easy-to-wear pull-up pants built for active toddlers on the move.",
        image: "/pants.jpg",
        link: "",
        category: "Pants",
    },
    {
        name: "Disposable Diapers Dry",
        description:
            "Fast-absorbing core that pulls moisture away, keeping little ones dry through the night.",
        image: "/disposable-diapers-dry.jpg",
        link: "",
        category: "Diapers",
    },
    {
        name: "Disposable Diapers Plus",
        description:
            "Extra absorbency and a snug fit for babies who need longer-lasting protection.",
        image: "/disposable-diapers-plus.jpg",
        link: "",
        category: "Diapers",
    },
    {
        name: "Premium Wipes",
        description:
            "Thick, soft, and extra-wet wipes made for gentle everyday cleaning.",
        image: "/premium-wipes.jpg",
        link: "",
        category: "Wipes",
    },
];

const categories: Array<"All" | Product["category"]> = [
    "All",
    "Diapers",
    "Pants",
    "Wipes",
];

export default function Products() {
    const [activeCategory, setActiveCategory] =
        useState<(typeof categories)[number]>("All");

    const filteredProducts = useMemo(() => {
        if (activeCategory === "All") return products;
        return products.filter((p) => p.category === activeCategory);
    }, [activeCategory]);

    return (
        <main className="relative min-h-screen overflow-x-clip isolate font-sans">
            {/* Hero Section */}
            <section className="bg-amber-50 border border-b border-yellow-600 shadow-md">
                <div className="flex flex-col items-center px-4 py-16 text-center sm:py-20 lg:py-28">
                    <h1 className="mt-8 max-w-4xl text-5xl font-black leading-tight text-[#013E93]">
                        Everything Your Little One Needs,
                        <span className="block text-yellow-300 text-shadow-xs">Made with Love</span>
                    </h1>

                    <p className="mt-5 max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-base md:text-lg">
                        Discover our complete range of premium diapers, training pants,
                        and baby wipes—designed to keep your baby comfortable, protected,
                        and smiling every day.
                    </p>
                </div>
            </section>

            {/* Category Filters */}
            <section className="py-5 sm:py-6">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2 sm:gap-3 px-4 sm:px-6 lg:px-8">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`rounded-full px-4 sm:px-5 py-2 text-sm sm:text-base font-semibold transition ${activeCategory === category
                                ? "bg-[#2E54A5] text-white shadow-md"
                                : "bg-white text-[#013E93] border border-gray-200 hover:bg-amber-50"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </section>

            {/* Product Grid */}
            <section className="py-10 sm:py-14 lg:py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredProducts.map((product, index) => (
                            <motion.article
                                key={product.name}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                                viewport={{ once: true }}
                                className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                            >
                                {/* Image */}
                                <a
                                    href={product.link || "#"}
                                    className="relative block aspect-16/10 bg-gray-50"
                                >
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        sizes="(max-width:640px)100vw,(max-width:1024px)50vw,33vw"
                                        className="object-cover transition-transform duration-500 group-hover:scale-105 bg-amber-50"
                                    />

                                    <span className="absolute right-4 top-4 rounded-full bg-[#013E93] px-3 py-1 text-xs font-bold uppercase tracking-wide text-yellow-300">
                                        {product.category}
                                    </span>
                                </a>

                                {/* Content */}
                                <div className="flex flex-1 flex-col p-6">
                                    <h3 className="text-2xl font-black text-[#013E93]">
                                        {product.name}
                                    </h3>

                                    <p className="mt-3 flex-1 text-sm leading-7 text-gray-600">
                                        {product.description}
                                    </p>

                                    <a
                                        href={product.link || "#"}
                                        className="mt-6 inline-flex items-center gap-2 font-bold text-[#013E93] transition-colors hover:text-[#2E54A5]"
                                    >
                                        View Product
                                        <span className="transition-transform group-hover:translate-x-1">
                                            →
                                        </span>
                                    </a>
                                </div>
                            </motion.article>
                        ))}
                    </div>

                    {filteredProducts.length === 0 && (
                        <p className="py-16 text-center text-gray-500">
                            No products found in this category yet.
                        </p>
                    )}
                </div>
            </section>

            {/* CTA */}
            <section className="py-8 sm:py-10">
                <div className="mx-auto max-w-7xl px-4 sm:px-6">
                    <div className="relative overflow-hidden rounded-4xl sm:rounded-[3rem] bg-[#2E54A5] px-5 sm:px-8 py-8 sm:py-10 text-center md:px-20 shadow-2xl">
                        <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-yellow-300/50 blur-3xl" />
                        <div className="absolute -bottom-32 -right-20 h-72 w-72 rounded-full bg-yellow-300/50 blur-3xl" />

                        <div className="relative z-10">
                            <h2 className="mx-auto max-w-3xl text-2xl sm:text-3xl md:text-4xl font-bold leading-tight italic text-white lg:text-6xl">
                                Not sure which fit is right for your baby?
                            </h2>
                            <p className="mx-auto mt-4 sm:mt-6 max-w-2xl text-sm sm:text-md lg:text-lg leading-relaxed text-blue-100">
                                Reach out and we'll help you find the perfect diaper, pants,
                                or wipes for your little one's stage.
                            </p>

                            <div className="mt-8 sm:mt-10 flex flex-col items-center justify-center gap-3 sm:gap-4 sm:flex-row">
                                <a
                                    href="/contact"
                                    className="w-full sm:w-auto rounded-full bg-[#FEF22B] px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-semibold text-[#2E54A5] transition hover:scale-105 hover:bg-yellow-300 shadow-md"
                                >
                                    Contact Us
                                </a>
                                <a
                                    href="/blog"
                                    className="w-full sm:w-auto rounded-full border border-white/30 px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-semibold text-white transition hover:bg-white/10"
                                >
                                    Read the Blogs
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}