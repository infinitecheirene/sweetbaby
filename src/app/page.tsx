"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

const heroSlides = [
  { image: "/slide-1.jpg" },
  { image: "/slide-2.jpg" },
  { image: "/slide-3.jpg" },
  { image: "/slide-4.jpg" },
];

const features = [
  { image: "/1_0.png" },
  { image: "/2_0.png" },
  { image: "/3_0.png" },
];

const products = [
  {
    name: "Active Dry Pants",
    description: "Ultra-soft diapers designed for all-day comfort and protection.",
    image: "/active-dry-pants.jpg",
  },
  {
    name: "Cloth-Liked Tape",
    description: "Gentle, hypoallergenic wipes suitable for sensitive skin.",
    image: "/cloth-like.jpg",
  },
  {
    name: "Pants",
    description: "Moisturizing lotion enriched with natural ingredients.",
    image: "/pants.jpg",
  },
  {
    name: "Disposable Diapers Dry",
    description: "Moisturizing lotion enriched with natural ingredients.",
    image: "/disposable-diapers-dry.jpg",
  },

  {
    name: "Disposable Diapers Plus",
    description: "Moisturizing lotion enriched with natural ingredients.",
    image: "/disposable-diapers-plus.jpg",
  },
  {
    name: "Premium Wipes",
    description: "Moisturizing lotion enriched with natural ingredients.",
    image: "/premium-wipes.jpg",
  },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip isolate">
      <Navigation />

      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <Image
          src="/background.jpg"
          alt=""
          fill
          priority
          className="object-cover"
        />
        {/* Soft wash so content stays readable over the photo */}
        <div className="absolute inset-0 bg-white/60" />
      </div>

      {/* Hero Section */}
      <section className="relative text-white overflow-hidden h-[80vh] min-h-150 bg-amber-100">
        {/* Background Carousel */}
        <div className="absolute inset-0">
          {heroSlides.map((slide, index) => (
            <Image
              key={slide.image}
              src={slide.image}
              alt={`Hero Slide ${index + 1}`}
              fill
              priority={index === 0}
              className={`object-contain transition-opacity duration-1000 ${currentSlide === index ? "opacity-100" : "opacity-0"
                }`}
            />
          ))}
          <div className="absolute inset-0" />
        </div>

        {/* Navigation Dots */}
        <div className="absolute bottom-15 right-8 z-10 flex gap-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Show slide ${index + 1}`}
              className={`h-2 rounded-full transition-all ${currentSlide === index
                ? "w-6 bg-white"
                : "w-2 bg-white/50"
                }`}
            />
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-amber-100 lg:pb-12">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="grid gap-3 md:grid-cols-1 lg:grid-cols-3">
            {features.map((feature, index) => (
              <motion.div
                key={feature.image}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="relative h-full lg:h-[30vh] w-full">
                  <Image
                    src={feature.image}
                    alt={`Feature ${index + 1}`}
                    fill
                    className="object-contain"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section
        id="products"
        className="relative min-h-[250vh] border-t border-gray-200 bg-cream py-10"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-6 md:px-8 lg:grid-cols-12 items-start">
          {/* Sticky Left */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 self-start lg:mb-35">
            <div className="flex flex-col lg:h-[calc(100vh-16rem)] lg:justify-between lg:text-left lg:items-start text-center items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">
                  Built around what parents actually check first.
                </h2>

                <p className="mt-8 text-sm md:text-xl leading-relaxed text-gray-600">
                  We strip away the noise, the synthetics, and the colors. What remains is nature's absolute best, woven into daily essentials.
                </p>

                <a
                  href="#shop"
                  className="mt-8 inline-flex rounded-full bg-[#FEF22B] text-blue-900 px-6 py-3 font-semibold transition hover:bg-yellow-500"
                >
                  View Products →
                </a>
              </div>

              <div className="flex gap-6 border-t border-gray-200 pt-8 mt-8">
                <div>
                  <span className="block text-3xl font-bold text-yellow-500">
                    100%
                  </span>
                  <span className="mt-1 block text-xs uppercase tracking-wider text-gray-500">
                    Parent Approved
                  </span>
                </div>

                <div>
                  <span className="block text-3xl font-bold text-yellow-500">
                    0%
                  </span>
                  <span className="mt-1 block text-xs uppercase tracking-wider text-gray-500">
                    Harmful Chemicals
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Products */}
          <div className="lg:col-span-8 flex flex-col">
            {products.map((product) => (
              <motion.article
                key={product.name}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="group relative md:ml-[8%] lg:ml-[15%] md:w-[85%]"
              >
                <div className="relative overflow-hidden rounded-3xl aspect-16/10">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain transition-transform duration-700 group-hover:scale-105 border rounded-md"
                  />
                </div>

                <div className="flex items-baseline justify-between">
                  <div>
                    <h3 className="text-2xl font-semibold text-gray-900">
                      {product.name}
                    </h3>

                    <p className="mt-2 text-sm uppercase tracking-wider text-gray-500">
                      {product.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="py-10">
        <div className="mx-auto max-w-7xl px-6">
          <div className="relative overflow-hidden rounded-[3rem] bg-[#2E54A5] px-8 py-10 text-center md:px-20 shadow-2xl">
            {/* Decorative Circles */}
            <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-yellow-300/50 blur-3xl" />
            <div className="absolute -bottom-32 -right-20 h-72 w-72 rounded-full bg-yellow-300/50 blur-3xl" />

            <div className="relative z-10">
              <h2 className="mx-auto max-w-3xl text-2xl font-bold leading-tight text-white md:text-6xl">
                Give your little one the gentle care they deserve.
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-blue-100">
                Discover baby essentials made with comfort, safety, and love in mind.
                From diapers to everyday care, we've got everything your growing
                family needs.
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

                <a
                  href="#products"
                  className="rounded-full bg-[#FEF22B] px-8 py-4 font-semibold text-[#2E54A5] transition hover:scale-105 hover:bg-yellow-300"
                >
                  Shop Collection
                </a>

                <a
                  href="#contact"
                  className="rounded-full border border-white/30 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
                >
                  Contact Us
                </a>

              </div>

            </div>

          </div>

        </div>
      </section>

      <Footer />
    </div >
  );
}