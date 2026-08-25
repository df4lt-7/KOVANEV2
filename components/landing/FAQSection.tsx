"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export function FAQSection() {
    const faqs = [
        {
            q: "How does KOVANE sync my trades?",
            a: "Direct, read-only API integration. Connect cTrader, MT4, or MT5 in under 60 seconds. Orders and fills route straight to your dashboard in under 100ms. Zero manual logging."
        },
        {
            q: "Are my account credentials or trade data secure?",
            a: "100%. KOVANE uses strict read-only keys. We read execution data to generate analytics, but can never place, modify, or close trades. Your capital stays untouchable."
        },
        {
            q: "Do I need a credit card to become a Founding Father?",
            a: "No. You get 14 days of unrestricted access to the entire engine before billing starts. Plug in your accounts, run your numbers, and see the value before spending a dime."
        },
        {
            q: "How does KOVANE grade my trades?",
            a: "Outcome is a vanity metric; execution is where money is made. KOVANE takes your exact trading plan parameters—risk limits, setup rules, stop discipline—and cross-references them against your trade's narrative summary to give you a cold, objective grade based on adherence to your edge."
        },
        {
            q: "How does the engine get the narrative summary for a trade?",
            a: "You supply it via our seamless Speech-to-Text engine. Just speak into your microphone for 30 seconds at the end of a session. KOVANE instantly transcribes, parses, and pairs it with execution data. Minimal effort, maximum clarity."
        }
    ];

    return (
        <section className="min-h-screen flex flex-col justify-center py-24 bg-[#050505]">
            <div className="container mx-auto px-6 max-w-3xl">
                <div className="mb-20">
                    <div className="text-[10px] font-mono text-[#3fd6e0]/80 uppercase tracking-[0.3em] mb-6">
                        FAQ
                    </div>
                    <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-white/90">
                        Frequently Asked Questions
                    </h2>
                </div>

                <div className="space-y-1">
                    {faqs.map((faq, index) => (
                        <FAQItem key={index} faq={faq} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function FAQItem({ faq, index }: { faq: { q: string; a: string }, index: number }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ delay: index * 0.1, duration: 1, ease: "easeOut" }}
            className="border-b border-white/[0.05]"
        >
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between py-8 text-left focus:outline-none group"
            >
                <span className="text-base font-medium text-white/80 tracking-wide group-hover:text-white transition-colors">{faq.q}</span>
                <span className="text-[#3fd6e0]/50 group-hover:text-[#3fd6e0] transition-colors">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </span>
            </button>
            <motion.div
                initial={false}
                animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                className="overflow-hidden"
            >
                <div className="pb-8 text-white/50 text-sm font-light leading-relaxed tracking-wide">
                    {faq.a}
                </div>
            </motion.div>
        </motion.div>
    );
}
