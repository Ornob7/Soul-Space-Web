"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { inter } from './fonts/fonts';

interface FaqItem {
    question: string;
    answer: string;
}

interface FaqProps {
    faqs: FaqItem[];
}

const Faq = ({ faqs }: FaqProps) => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggleFaq = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="w-full max-w-3xl mx-auto">
            {faqs.map((faq, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="mb-4"
                >
                    <button
                        onClick={() => toggleFaq(index)}
                        className={`w-full text-left p-6 rounded-2xl transition-all duration-300 ${
                            openIndex === index
                                ? 'bg-[#2BB673] text-white shadow-lg'
                                : 'bg-white hover:bg-gray-50 text-[#023439]'
                        }`}
                    >
                        <div className="flex justify-between items-center">
                            <h3 className={`${inter.className} text-lg font-semibold pr-8`}>
                                {faq.question}
                            </h3>
                            <motion.div
                                animate={{ rotate: openIndex === index ? 180 : 0 }}
                                transition={{ duration: 0.3 }}
                                className={`flex-shrink-0 ${
                                    openIndex === index ? 'text-white' : 'text-[#2BB673]'
                                }`}
                            >
                                <ChevronDown size={24} />
                            </motion.div>
                        </div>
                        <AnimatePresence>
                            {openIndex === index && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="overflow-hidden"
                                >
                                    <p className={`${inter.className} mt-4 text-base leading-relaxed ${
                                        openIndex === index ? 'text-white/90' : 'text-gray-600'
                                    }`}>
                                        {faq.answer}
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </button>
                </motion.div>
            ))}
        </div>
    );
};

export { Faq };