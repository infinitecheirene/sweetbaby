"use client";

import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const banner = [
    { image: "/pregnancy-banner.jpg" },
    { image: "/newborn-banner.jpg" },
    { image: "/toddler-banner.jpg" },
    { image: "/movingbaby-banner.jpg" },
];

type Blog = {
    title: string;
    description: string;
    image: string;
    category: "Pregnancy" | "New Born" | "Toddler" | "Moving Baby";
};

const blogs: Blog[] = [
    {
        title: "Active Dry Pants",
        description:
            "Ultra-soft pants-style diapers designed for all-day comfort, stretch, and protection.",
        image: "/blog-placeholder.jpg",
        category: "Pregnancy",
    },
];

const categories: Array<"All" | Blog["category"]> = [
    "All",
    "Pregnancy",
    "New Born",
    "Toddler",
    "Moving Baby",
];

export default function Blog() {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % banner.length);
        }, 5000);

        return () => clearInterval(timer);
    }, []);

    const [activeCategory, setActiveCategory] =
        useState<(typeof categories)[number]>("All");

    const filteredBlogs = useMemo(() => {
        if (activeCategory === "All") return blogs;
        return blogs.filter((p) => p.category === activeCategory);
    }, [activeCategory]);

    return (
        <main className="relative min-h-screen overflow-x-clip isolate font-sans">
            {/* Hero Section */}
            <section className="relative text-white overflow-hidden h-[50vh] min-h-80 sm:h-[60vh] sm:min-h-105 md:h-[70vh] md:min-h-120 lg:h-[80vh] lg:min-h-150">
                {/* Background Carousel */}
                <div className="absolute inset-0">
                    {banner.map((slide, index) => (
                        <Image
                            key={slide.image}
                            src={slide.image}
                            alt={`Hero Slide ${index + 1}`}
                            fill
                            priority={index === 0}
                            sizes="100vw"
                            className={`object-contain transition-opacity duration-1000 shadow-md ${currentSlide === index ? "opacity-100" : "opacity-0"
                                }`}
                        />
                    ))}
                    <div className="absolute inset-0" />
                </div>

                {/* Navigation Dots */}
                <div className="absolute bottom-4 right-4 sm:bottom-8 sm:right-6 lg:bottom-15 lg:right-8 z-10 flex gap-1.5 sm:gap-2">
                    {banner.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            aria-label={`Show slide ${index + 1}`}
                            className={`h-1.5 sm:h-2 rounded-full transition-all ${currentSlide === index
                                    ? "w-5 sm:w-6 bg-white"
                                    : "w-1.5 sm:w-2 bg-white/50"
                                }`}
                        />
                    ))}
                </div>
            </section>

            {/* Category Filters */}
            <section>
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

            {/* Blog Grid */}
            <section className="py-10 sm:py-14 lg:py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredBlogs.map((blog, index) => (
                            <motion.article
                                key={blog.title}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                                viewport={{ once: true }}
                                className="group flex flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                            >
                                {/* Image */}
                                <div className="relative aspect-16/10 w-full overflow-hidden">
                                    <Image
                                        src={blog.image}
                                        alt={blog.title}
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />

                                    <span className="absolute right-4 top-4 rounded-full bg-[#013E93] px-3 py-1 text-xs font-bold uppercase tracking-wide text-yellow-300">
                                        {blog.category}
                                    </span>
                                </div>

                                {/* Content */}
                                <div className="flex flex-1 flex-col p-6">
                                    <h3 className="text-2xl font-black text-[#013E93]">
                                        {blog.title}
                                    </h3>

                                    <p className="mt-3 flex-1 text-sm leading-7 text-gray-600">
                                        {blog.description}
                                    </p>
                                </div>
                            </motion.article>
                        ))}
                    </div>

                    {filteredBlogs.length === 0 && (
                        <p className="py-16 text-center text-gray-500">
                            No blog posts found in this category yet.
                        </p>
                    )}
                </div>
            </section>
        </main>
    );
}