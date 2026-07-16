"use client";

import Image from "next/image";
import Link from "next/link";

export default function Footer() {

    const quickLinks = [
        { href: '/about', label: 'About Us' },
        { href: '/products', label: 'Products' },
        { href: '/contact', label: 'Contact Us' },
    ];

    const products = [
        { href: '/products', label: 'Active Dry' },
        { href: '/products', label: 'Disposable Diapers' },
        { href: '/products', label: 'Pants' },
        { href: '/products', label: 'Plus' },
        { href: '/products', label: 'Premium Wipes' },
    ];

    return (
        <footer className="relative overflow-hidden border-t border-blue-100">
            {/* Background */}
            <div className="absolute inset-0 -z-10">
                <Image
                    src="/footer.jpg"
                    alt=""
                    fill
                    className="object-cover"
                />
                <div className="absolute inset-0" />
            </div>

            <div className="mx-auto max-w-7xl px-6 py-20">
                <div className="grid gap-16 lg:grid-cols-12">

                    {/* Brand */}
                    <div className="lg:col-span-5">
                        <Image
                            src="/sweetbaby_logo.png"
                            alt="Sweet Baby"
                            width={170}
                            height={70}
                            className="h-auto"
                        />
                        <p className="mt-8 max-w-md text-md leading-relaxed text-gray-600">
                            Thoughtfully crafted baby essentials designed to keep every little
                            moment soft, safe, and full of love.
                        </p>
                    </div>

                    {/* Links */}
                    <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-10">
                        <div>
                            <h4 className="mb-6 text-lg font-bold uppercase tracking-[0.2em] text-blue-900">
                                Shop
                            </h4>
                            <ul className="space-y-4">
                                {products.map((product, index) => (
                                    <li key={index}>
                                        <Link
                                            href={product.href}
                                            className="text-gray-600 transition hover:text-blue-900"
                                        >
                                            {product.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h4 className="mb-6 text-lg font-bold uppercase tracking-[0.2em] text-blue-900">
                                Company
                            </h4>
                            <ul className="space-y-4">
                                {quickLinks.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="text-gray-600 transition hover:text-blue-900"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h4 className="mb-6 text-lg font-bold uppercase tracking-[0.2em] text-blue-900">
                                Connect
                            </h4>
                            <div className="space-y-3 text-gray-600">
                                <p>Facebook</p>
                                <p>Instagram</p>
                                <p>TikTok</p>
                                <p>Email Us</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="my-12 h-px bg-linear-to-r from-transparent via-blue-200 to-transparent" />

                {/* Bottom */}
                <div className="flex flex-col items-center justify-between gap-4 text-sm text-gray-500 md:flex-row">
                    <p>
                        © {new Date().getFullYear()} <strong>Sweet Baby Philippines</strong>. All
                        rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        {/* <Link href="/privacy" className="hover:text-blue-900">
                            Privacy Policy
                        </Link>
                        <Link href="/terms" className="hover:text-blue-900">
                            Terms
                        </Link> */}

                        <span>
                            Powered by{" "}
                            <a
                                href="https://www.infinitechphil.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-medium text-blue-900 hover:text-yellow-500"
                            >
                                Infinitech Advertising Corporation
                            </a>
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}