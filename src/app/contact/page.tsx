"use client";

import { motion } from "framer-motion";

export default function Contact() {
    return (
        <main className="relative min-h-screen overflow-x-clip isolate font-sans">
            {/* Hero Section */}
            <section className="bg-amber-50 border-b border-yellow-600 shadow-md">
                <div className="flex flex-col items-center px-4 py-16 text-center sm:py-20 lg:py-28">
                    <h1 className="mt-8 max-w-4xl text-5xl font-black leading-tight text-[#013E93]">
                        Let&apos;s Talk about the
                        <span className="block text-yellow-600">Little Things</span>
                    </h1>

                    <p className="mt-5 max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-base md:text-lg">
                        Whether you're a curious parent, a would-be partner, or a
                        stockist — we read every note, and we usually reply within a
                        day.
                    </p>
                </div>
            </section>

            <section className="py-10">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                        {/* Form */}
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            viewport={{ once: true }}
                            className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm"
                        >
                            <form className="flex flex-col gap-4 p-6 sm:p-8">
                                <h2 className="text-xl font-bold text-[#013E93] sm:text-2xl">
                                    Send us a message
                                </h2>

                                <div className="flex flex-col gap-1.5">
                                    <label
                                        htmlFor="name"
                                        className="text-sm font-semibold text-gray-700"
                                    >
                                        Name
                                    </label>
                                    <input
                                        id="name"
                                        name="name"
                                        type="text"
                                        required
                                        placeholder="Your name"
                                        className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-[#2E54A5] focus:ring-2 focus:ring-[#2E54A5]/20"
                                    />
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label
                                        htmlFor="email"
                                        className="text-sm font-semibold text-gray-700"
                                    >
                                        Email
                                    </label>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        required
                                        placeholder="you@example.com"
                                        className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-[#2E54A5] focus:ring-2 focus:ring-[#2E54A5]/20"
                                    />
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label
                                        htmlFor="message"
                                        className="text-sm font-semibold text-gray-700"
                                    >
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={5}
                                        required
                                        placeholder="Tell us what's on your mind"
                                        className="resize-none rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-[#2E54A5] focus:ring-2 focus:ring-[#2E54A5]/20"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="mt-2 inline-flex w-fit rounded-full bg-[#FEF22B] px-6 py-3 text-sm font-semibold text-[#2E54A5] shadow-md transition hover:scale-105 hover:bg-yellow-300"
                                >
                                    Send Message
                                </button>
                            </form>
                        </motion.div>

                        {/* Google Maps */}
                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            viewport={{ once: true }}
                            className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-md"
                        >
                            <div className="relative aspect-4/3 w-full sm:aspect-auto sm:h-full sm:min-h-100">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d965.2748011497495!2d121.0266601!3d14.5934226!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397c9b6f30623e5%3A0x4706688676ea25c5!2sQuanta%20Paper%20Marketing%20Inc!5e0!3m2!1sen!2sph!4v1784184865103!5m2!1sen!2sph"
                                    title="Our location on Google Maps"
                                    loading="lazy"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    className="absolute inset-0 h-full w-full border-0"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </main>
    );
}