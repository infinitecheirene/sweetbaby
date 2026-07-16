"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowBigUpDash, ChevronLeft, ChevronRight } from "lucide-react";
import { Baloo_2, Fredoka } from "next/font/google";

export const baloo = Baloo_2({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-baloo",
});

export const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fredoka",
});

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
    image: "/dry-pants.jpg",
    link: ""
  },
  {
    name: "Cloth-Liked Tape",
    description: "Gentle, hypoallergenic wipes suitable for sensitive skin.",
    image: "/cloth-like.jpg",
    link: ""
  },
  {
    name: "Pants",
    description: "Moisturizing lotion enriched with natural ingredients.",
    image: "/pants.jpg",
    link: ""
  },
  {
    name: "Disposable Diapers Dry",
    description: "Moisturizing lotion enriched with natural ingredients.",
    image: "/disposable-diapers-dry.jpg",
    link: ""
  },

  {
    name: "Disposable Diapers Plus",
    description: "Moisturizing lotion enriched with natural ingredients.",
    image: "/disposable-diapers-plus.jpg",
    link: ""
  },
  {
    name: "Premium Wipes",
    description: "Moisturizing lotion enriched with natural ingredients.",
    image: "/premium-wipes.jpg",
    link: ""
  },
];

const testimonials = [
  {
    name: "Che Bacason - Ocampo",
    role: "Certified Sweet Mommy",
    quote:
      "Ngayon ko lang nasubukan si Sweetbaby Diapers. Maganda pala ito and ok naman kay Lana, mas mura din compared sa gamit namin ngayon na akala ko yun na pinakamura. Switch na kami kay SweetBaby!",
  },
  {
    name: "Jennifer B.",
    role: "Certified Sweet Mommy",
    quote:
      "Super affordable and great quality! Hindi basta-basta nag li-leak unlike other brands.",
  },
  {
    name: "Asha Q.",
    role: "Certified Sweet Mommy",
    quote:
      "The best diaper for me! I highly recommend this. No leaks, and super mura pa!",
  },
  {
    name: "Donnalyn L.",
    role: "Certified Sweet Mommy",
    quote:
      "Di talaga nakakapag-sisi bumili nang madami. Sobrang ganda ng quality ng diaper pero sa murang halaga!",
  },
  {
    name: "Anonymous",
    role: "Certified Sweet Mommy",
    quote:
      "Suki ako ng Wipes nila. Sulit kasi makapal, malambot, at super wet talaga kaya maganda panlinis kay baby.",
  },
];

const AUTOPLAY_MS = 6000;

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const go = (next: number) => {
    setDirection(next > active ? 1 : -1);
    setActive((next + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(() => go(active + 1), AUTOPLAY_MS);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const t = testimonials[active];

  return (
    <div className="relative min-h-screen overflow-x-clip isolate font-sans">
      {/* Hero Section */}
      <section className="relative text-white overflow-hidden h-[50vh] min-h-80 sm:h-[60vh] sm:min-h-105 md:h-[70vh] md:min-h-120 lg:h-[80vh] lg:min-h-150 bg-amber-100">
        {/* Background Carousel */}
        <div className="absolute inset-0">
          {heroSlides.map((slide, index) => (
            <Image
              key={slide.image}
              src={slide.image}
              alt={`Hero Slide ${index + 1}`}
              fill
              priority={index === 0}
              sizes="100vw"
              className={`object-contain transition-opacity duration-1000 ${currentSlide === index ? "opacity-100" : "opacity-0"
                }`}
            />
          ))}
          <div className="absolute inset-0" />
        </div>

        {/* Navigation Dots */}
        <div className="absolute bottom-4 right-4 sm:bottom-8 sm:right-6 lg:bottom-15 lg:right-8 z-10 flex gap-1.5 sm:gap-2">
          {heroSlides.map((_, index) => (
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

      {/* Features */}
      <section className="bg-amber-100 py-6 sm:py-8 lg:py-0 lg:pb-12">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <motion.div
                key={feature.image}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={index === 2 ? "sm:col-span-2 lg:col-span-1" : ""}
              >
                <div className="relative h-[45vw] max-h-64 sm:h-[28vw] sm:max-h-72 lg:h-[30vh] w-full">
                  <Image
                    src={feature.image}
                    alt={`Feature ${index + 1}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="relative border-t border-gray-200 bg-cream py-8 sm:py-10 lg:min-h-[250vh]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:gap-10 px-4 sm:px-6 md:px-8 lg:grid-cols-12 lg:gap-5 items-start">
          {/* Sticky Left */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 self-start lg:mb-35">
            <div className="flex flex-col lg:h-[calc(100vh-16rem)] lg:justify-between lg:text-left lg:items-start text-center items-center">
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black leading-tight text-[#013E93]">
                  Built around what parents actually check first
                </h2>

                <p className="mt-4 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed text-justify text-gray-700">
                  We strip away the noise, the synthetics, and the colors. What remains is nature's absolute best, woven into daily essentials.
                </p>

                <a
                  href="abou"
                  className="mt-6 sm:mt-8 inline-flex rounded-full bg-[#FEF22B] text-blue-900 px-6 py-3 text-sm sm:text-base font-semibold hover:bg-yellow-500 shadow-md transition-transform hover:scale-[1.03]"
                >
                  View Products →
                </a>
              </div>

              <div className="flex gap-6 border-t border-gray-200 pt-6 sm:pt-8 mt-6 sm:mt-8">
                <div>
                  <span className="block text-2xl sm:text-3xl font-bold text-yellow-500">
                    100%
                  </span>
                  <span className="mt-1 block text-xs uppercase tracking-wider text-gray-500">
                    Parent Approved
                  </span>
                </div>

                <div>
                  <span className="block text-2xl sm:text-3xl font-bold text-yellow-500">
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
          <div className="lg:col-span-8 flex flex-col gap-3">
            {products.map((product) => (
              <motion.article
                key={product.name}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="group relative md:ml-[8%] lg:ml-[15%] md:w-[85%]"
              >
                <div className="flex py-6">
                  <div>
                    <h3 className="text-3xl font-bold text-gray-900">
                      {product.name}
                    </h3>

                    <p className="mt-2 text-md uppercase tracking-wider text-gray-600">
                      {product.description}
                    </p>
                  </div>
                </div>

                <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl aspect-16/10">
                  <a href={product.link} target="self">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 85vw, 60vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105 border rounded-md"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 pointer-events-none flex items-center justify-center">
                      <span className="text-white font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">See Product</span>
                    </div>
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-8 sm:py-10 lg:py-6 bg-amber-50 border-y-2">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 md:grid-cols-2 md:gap-16">
            <div className="relative aspect-4/5 w-full overflow-hidden rounded-2xl sm:rounded-3xl bg-amber-50 md:aspect-3/4">
              <Image
                src="/mom-carrying-baby.png"
                alt="Mother carrying her baby"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col items-center text-center md:text-left md:items-start">
              <p className="mb-3 sm:mb-4 text-base sm:text-lg lg:text-xl font-semibold uppercase tracking-widest text-yellow-500">
                #LakingSweetBaby
              </p>

              <h3 className="text-5xl font-black leading-tight text-[#013E93]">
                Part of every mom&rsquo;s journey through motherhood
              </h3>

              <div className="mt-4 space-y-4 text-md leading-relaxed text-gray-800 text-justify">
                <p>
                  We are trusted by parents all around the country. As we continue to
                  grow, we will always focus on affordability and quality above all
                  else — because there&rsquo;s no sweeter moment than a mom taking
                  care of her baby.
                </p>
                <p>
                  Make moments count as we help build a better world for our babies as
                  they grow up. From toddlers to the day they start families of their
                  own, we&rsquo;re glad to be part of the moments they&rsquo;ll come
                  back to.
                </p>
              </div>

              <div className="flex flex-wrap justify-center md:justify-start gap-3 sm:gap-4">
                <a
                  href="/about"
                  className="mt-6 sm:mt-8 inline-flex rounded-full bg-[#FEF22B] px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base font-semibold text-[#013E93] transition hover:bg-yellow-200 shadow-md"
                >
                  Read our Story
                </a>
                <a
                  href="/products"
                  className="mt-6 sm:mt-8 inline-flex rounded-full border border-[#FEF22B] px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base font-semibold text-[#013E93] transition hover:bg-yellow-100"
                >
                  Explore Products
                </a>
              </div>
            </div>
          </div>
        </div>
      </section >

      {/* Testimonials */}
      <section className="py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative z-10 mx-auto max-w-4xl px-0 sm:px-8">
            <div className="mb-8 sm:mb-12 text-center">
              <h2 className="mt-2 sm:mt-3 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black leading-tight text-[#013E93]">
                Mommy Speaks
              </h2>
              <p className="mx-auto mt-3 sm:mt-4 text-xl text-gray-600">
                Real words from the parents who trust us with their little ones,
                every single day.
              </p>
            </div>

            {/* Carousel */}
            <div className="relative flex items-center gap-2 sm:gap-4">
              <button
                onClick={() => go(active - 1)}
                aria-label="Previous testimonial"
                className="hidden h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border border-gray-300 text-gray-700 transition hover:bg-black/5 sm:flex"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="relative min-h-55 sm:min-h-70 md:min-h-60 w-full overflow-hidden">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.figure
                    key={t.name}
                    custom={direction}
                    initial={{ opacity: 0, x: 40 * direction }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 * direction }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="rounded-2xl sm:rounded-3xl bg-white/95 p-5 sm:p-8 md:p-10 shadow-xl border border-gray-200"
                  >
                    <div className="font-display text-5xl leading-none text-brand-gold text-center text-[#FEF22B]">“</div>

                    <blockquote className="text-center text-xl font-semibold italic leading-relaxed text-gray-800">
                      {t.quote}
                    </blockquote>

                    <figcaption className="mt-4 sm:mt-6 flex flex-col items-center gap-1.5 sm:gap-2">
                      <p className="text-lg font-bold uppercase text-[#013E93]">
                        {t.name}
                      </p>
                      <p className="text-sm uppercase tracking-[0.2em] text-gray-500">
                        {t.role}
                      </p>
                    </figcaption>
                  </motion.figure>
                </AnimatePresence>
              </div>

              <button
                onClick={() => go(active + 1)}
                aria-label="Next testimonial"
                className="hidden h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border border-gray-300 text-gray-700 transition hover:bg-black/5 sm:flex"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Mobile arrows */}
            <div className="mt-5 sm:mt-6 flex justify-center gap-6 sm:hidden">
              <button
                onClick={() => go(active - 1)}
                aria-label="Previous testimonial"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 text-gray-700 transition hover:bg-black/5"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => go(active + 1)}
                aria-label="Next testimonial"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 text-gray-700 transition hover:bg-black/5"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Dots */}
            <div className="mt-5 sm:mt-6 flex justify-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => go(i)}
                  aria-label={`Show testimonial ${i + 1}`}
                  className={`h-1.5 sm:h-2 rounded-full transition-all ${active === i ? "w-5 sm:w-6 bg-[#FEF22B]" : "w-1.5 sm:w-2 bg-[#FEF22B]/30"
                    }`}
                />
              ))}
            </div>

            {/* Redirect to full testimonials page */}
            <div className="mt-8 sm:mt-10 text-center">
              <Link
                href="/testimonials"
                className="inline-flex rounded-full bg-[#FEF22B] px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base font-semibold text-[#2E54A5] transition hover:bg-yellow-300 shadow-md"
              >
                Read More Stories →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-4xl sm:rounded-[3rem] bg-[#2E54A5] px-5 sm:px-8 py-8 sm:py-10 text-center md:px-20 shadow-2xl">

            {/* Decorative Circles */}
            <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-yellow-300/50 blur-3xl" />
            <div className="absolute -bottom-32 -right-20 h-72 w-72 rounded-full bg-yellow-300/50 blur-3xl" />

            <div className="relative z-10">
              <h2 className="mx-auto max-w-3xl text-2xl sm:text-3xl md:text-4xl font-bold leading-tight italic text-white lg:text-6xl">
                Give your little one the gentle care they deserve.
              </h2>
              <p className="mx-auto mt-4 sm:mt-6 max-w-2xl text-sm sm:text-md lg:text-lg leading-relaxed text-blue-100">
                Discover baby essentials made with comfort, safety, and love in mind.
                From diapers to everyday care, we've got everything your growing
                family needs.
              </p>

              <div className="mt-8 sm:mt-10 flex flex-col items-center justify-center gap-3 sm:gap-4 sm:flex-row">
                <a
                  href="#products"
                  className="w-full sm:w-auto rounded-full bg-[#FEF22B] px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-semibold text-[#2E54A5] transition hover:scale-105 hover:bg-yellow-300 shadow-md"
                >
                  Shop Collection
                </a>

                <a
                  href="#contact"
                  className="w-full sm:w-auto rounded-full border border-white/30 px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-semibold text-white transition hover:bg-white/10"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div >
  );
}