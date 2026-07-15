import React from "react";

const PRODUCT_1 =
    "https://media.base44.com/images/public/6a56dba8ca1157077b095a29/e20960f0c_generated_a2823612.png";
const PRODUCT_2 =
    "https://media.base44.com/images/public/6a56dba8ca1157077b095a29/992c9648f_generated_883b27a1.png";

export default function PhilosophySection() {
    return (
        <section
            id="philosophy"
            className="relative min-h-screen grid grid-cols-1 lg:grid-cols-12 gap-12 px-6 md:px-12 py-20 md:py-24 border-t border-espresso/10 bg-cream"
        >
            <div className="lg:col-span-4 lg:sticky lg:top-32 lg:h-[calc(100vh-16rem)] flex flex-col justify-between">
                <div>
                    <p className="font-sans text-[0.65rem] tracking-[0.2em] uppercase text-terracotta font-bold mb-4">
                        02 / The Philosophy
                    </p>
                    <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-tight leading-none text-espresso mb-8">
                        The Purest
                        <br />
                        Ingredients
                        <br />
                        on Earth.
                    </h2>
                    <p className="font-sans text-sm md:text-base text-espresso/60 leading-relaxed max-w-[28ch] mb-8">
                        We strip away the noise, the synthetics, and the colors. What remains
                        is nature's absolute best, woven into daily essentials.
                    </p>
                </div>

                <div className="hidden lg:grid grid-cols-2 gap-4 border-t border-espresso/10 pt-8">
                    <div>
                        <span className="block font-serif text-2xl text-terracotta">100%</span>
                        <span className="block font-sans text-[0.6rem] tracking-wider uppercase text-espresso/60">
                            GOTS Organic Cotton
                        </span>
                    </div>
                    <div>
                        <span className="block font-serif text-2xl text-terracotta">0%</span>
                        <span className="block font-sans text-[0.6rem] tracking-wider uppercase text-espresso/60">
                            Dyes or Chlorine
                        </span>
                    </div>
                </div>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-20 md:gap-40">
                <article className="group relative">
                    <div className="aspect-[3/4] md:aspect-[4/5] w-full overflow-hidden rounded-sm bg-sage mb-6">
                        <img
                            src={PRODUCT_1}
                            alt="The Pure Diaper Collection - Architectural Packshot"
                            className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                        />
                    </div>
                    <div className="flex justify-between items-baseline">
                        <div>
                            <h3 className="font-serif text-2xl text-espresso">The Pure Diaper</h3>
                            <p className="font-sans text-[0.7rem] tracking-wider uppercase text-espresso/50 mt-1">
                                Sustainably harvested wood pulp, zero latex
                            </p>
                        </div>
                        <span className="font-serif text-xl text-terracotta">$24.00</span>
                    </div>
                </article>

                <article className="group relative md:ml-[15%] md:w-[85%]">
                    <div className="aspect-[4/3] md:aspect-[16/10] w-full overflow-hidden rounded-sm bg-oat mb-6">
                        <img
                            src={PRODUCT_2}
                            alt="The Cocoon Swaddle - Organic Muslin Cotton"
                            className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                        />
                    </div>
                    <div className="flex justify-between items-baseline">
                        <div>
                            <h3 className="font-serif text-2xl text-espresso">The Cocoon Swaddle</h3>
                            <p className="font-sans text-[0.7rem] tracking-wider uppercase text-espresso/50 mt-1">
                                Double-layered organic muslin, natural oats hue
                            </p>
                        </div>
                        <span className="font-serif text-xl text-terracotta">$38.00</span>
                    </div>
                </article>
            </div>
        </section>
    );
}