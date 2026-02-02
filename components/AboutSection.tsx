'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

import Image from 'next/image';

export default function AboutSection() {
    const t = useTranslations('AboutSection');

    const highlights = [
        t('highlight1'),
        t('highlight2'),
        t('highlight3'),
        t('highlight4'),
    ];

    return (
        <section className="py-24 bg-white dark:bg-black">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Image side */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex-1 relative"
                    >
                        <div className="aspect-square rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-900 border-8 border-slate-50 dark:border-zinc-800 shadow-xl relative">
                            <Image
                                src="/assets/Doctor_Profile.jpg"
                                alt="Dr. Sarah John Profile"
                                fill
                                className="object-cover"
                                quality={100}
                                unoptimized
                            />
                        </div>
                        {/* Stats Overlay */}
                        <div className="absolute -bottom-6 -right-6 md:right-10 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-700 max-w-[200px]">
                            <div className="text-3xl font-bold text-primary mb-1">10+</div>
                            <div className="text-sm text-slate-600 dark:text-slate-400 font-medium">
                                {t('yearsExperience')}
                            </div>
                        </div>
                    </motion.div>

                    {/* Content side */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="flex-1"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6 text-slate-900 dark:text-slate-100">
                            {t('title')}
                        </h2>
                        <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                            {t('description')}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                            {highlights.map((item, index) => (
                                <div key={index} className="flex items-center gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                                    <span className="text-slate-700 dark:text-slate-300 font-medium">{item}</span>
                                </div>
                            ))}
                        </div>

                        <button className="border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 rounded-full font-bold transition-all">
                            {t('readMore')}
                        </button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
