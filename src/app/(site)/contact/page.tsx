import type { Metadata } from "next";
import Contact from "@/components/contactForm";

export const metadata: Metadata = {
    title: "Contact Us | Get a Free Project Quote",
    description:
        "Ready to start your next project? Contact Midnight Code in Winston-Salem, NC. Call (336) 692-6157 or send a message — we'd love to hear from you.",
    alternates: { canonical: "https://midnightcode.io/contact" },
    openGraph: {
        title: "Contact Midnight Code | Get a Free Project Quote",
        description:
            "Ready to start your next project? Contact Midnight Code in Winston-Salem, NC. Call (336) 692-6157 or send a message — we'd love to hear from you.",
        url: "https://midnightcode.io/contact",
        type: "website",
    },
};
import { PhoneIcon, EnvelopeIcon, MapPinIcon } from "@heroicons/react/16/solid";

export default function ContactPage() {
    return (
        <div className="container mx-auto max-w-3xl lg:max-w-7xl px-5 py-16 md:py-20 lg:py-28 flex flex-col items-center">
            <h1 className="font-inter font-bold text-3xl mb-8 w-full max-w-xl text-center">
                Let&#39;s chat
            </h1>

            <ul className="mb-12 flex w-full max-w-xl flex-col gap-4 rounded-xl border border-white/10 bg-black/40 p-5 font-mono text-sm text-gray-200">
                <li className="flex items-start gap-3">
                    <PhoneIcon className="mt-0.5 h-5 w-5 shrink-0 text-blue-200" />
                    <a href="tel:+13366926157" className="hover:text-white">
                        (336) 692-6157
                    </a>
                </li>
                <li className="flex items-start gap-3">
                    <EnvelopeIcon className="mt-0.5 h-5 w-5 shrink-0 text-blue-200" />
                    <a
                        href="mailto:contact@midnightcode.io"
                        className="min-w-0 break-all hover:text-white"
                    >
                        contact@midnightcode.io
                    </a>
                </li>
                <li className="flex items-start gap-3">
                    <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-blue-200" />
                    <address className="min-w-0 not-italic">
                        500 W 5th Street Suite 800,
                        <br />
                        Winston-Salem, NC, USA
                    </address>
                </li>
            </ul>

            <Contact />
        </div>
    );
}