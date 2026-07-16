"use client";

import { useState } from "react";
import {
    Plus,
    X,
    MessageCircle,
} from "lucide-react";

const FacebookIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
)

const InstagramIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
)

const TikTokIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M19.321 5.562a5.124 5.124 0 0 1-3.18-1.098A5.184 5.184 0 0 1 14.306 1h-3.273v13.087a2.473 2.473 0 1 1-2.472-2.473c.217 0 .428.028.631.08V8.378a5.76 5.76 0 0 0-.631-.034A5.746 5.746 0 1 0 14.307 14.09V8.242a8.4 8.4 0 0 0 5.014 1.657V6.684z" />
    </svg>
)

const YouTubeIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M23.5 6.2a2.98 2.98 0 0 0-2.1-2.1C19.6 3.5 12 3.5 12 3.5s-7.6 0-9.4.6A2.98 2.98 0 0 0 .5 6.2C0 8 0 12 0 12s0 4 .5 5.8a2.98 2.98 0 0 0 2.1 2.1c1.8.6 9.4.6 9.4.6s7.6 0 9.4-.6a2.98 2.98 0 0 0 2.1-2.1C24 16 24 12 24 12s0-4-.5-5.8ZM9.75 15.5v-7L16 12l-6.25 3.5Z" />
    </svg>
)

const LinkedinIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM0 8h5v16H0V8zm7.5 0H12v2.3h.1c.6-1.1 2.1-2.3 4.4-2.3 4.7 0 5.5 3.1 5.5 7.1V24h-5v-7.8c0-1.9 0-4.3-2.6-4.3-2.6 0-3 2-3 4.2V24h-5V8z" />
    </svg>
)

const socialLinks = [
    {
        name: "Facebook",
        icon: FacebookIcon,
        href: "#",
    },
    {
        name: "Instagram",
        icon: InstagramIcon,
        href: "#",
    },
    {
        name: "TikTok",
        icon: TikTokIcon,
        href: "#",
    },
    {
        name: "YouTube",
        icon: YouTubeIcon,
        href: "#",
    },
    {
        name: "Messenger",
        icon: MessageCircle,
        href: "#",
    },
];

export default function FloatingSocialMedia() {
    const [open, setOpen] = useState(false);

    return (
        <>
            {/* Desktop */}
            <div className="hidden lg:flex fixed right-8 bottom-8 z-50 flex-col items-end gap-4">
                {socialLinks.map((social, i) => {
                    const Icon = social.icon;
                    return (
                        <a
                            key={social.name}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`group flex items-center gap-3 rounded-full bg-white
                                    shadow-xl border border-blue-100 px-5 py-3
                                    transition-all duration-300 hover:bg-[#FEF22B]
                                    ${open
                                    ? "translate-y-0 opacity-100"
                                    : "translate-y-5 opacity-0 pointer-events-none"
                                }`}
                            style={{
                                transitionDelay: `${i * 70}ms`,
                            }}
                        >
                            <span className="text-sm font-semibold text-[#2E54A5]">
                                {social.name}
                            </span>

                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#2E54A5] text-white group-hover:bg-white group-hover:text-[#2E54A5] transition">
                                <Icon className="h-5 w-5" />
                            </div>
                        </a>
                    );
                })}

                <button
                    onClick={() => setOpen(!open)}
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-[#2E54A5] text-white shadow-2xl transition hover:scale-110 hover:bg-[#24448a]"
                >
                    {open ? (
                        <X className="h-7 w-7" />
                    ) : (
                        <Plus className="h-7 w-7" />
                    )}
                </button>
            </div>

            {/* Mobile */}
            <div className="lg:hidden fixed right-6 bottom-6 z-50">
                <div
                    className={`absolute bottom-20 right-0 flex flex-col gap-3 transition-all duration-300 ${open
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-5 pointer-events-none"
                        }`}
                >
                    {socialLinks.map((social) => {
                        const Icon = social.icon;
                        return (
                            <a
                                key={social.name}
                                href={social.href}
                                className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-lg border border-blue-100 text-[#2E54A5] hover:bg-[#FEF22B]"
                            >
                                <Icon className="h-6 w-6" />
                            </a>
                        );
                    })}
                </div>

                <button
                    onClick={() => setOpen(!open)}
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-[#2E54A5] text-white shadow-2xl"
                >
                    {open ? (
                        <X className="h-7 w-7" />
                    ) : (
                        <Plus className="h-7 w-7" />
                    )}
                </button>
            </div>
        </>
    );
}