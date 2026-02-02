'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/navigation';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

import Image from 'next/image';

export default function Hero() {
    const t = useTranslations('HomePage');

    return (
        <section className="relative pt-12 pb-24 lg:pt-32 lg:pb-40 overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex-1 text-center lg:text-start"
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 text-sm font-semibold mb-6">
                            {t('subtitle')}
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold font-heading mb-6 leading-tight text-slate-900 dark:text-slate-100">
                            {t('title')}
                        </h1>
                        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                            {t('description')}
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                            <Link
                                href="/contact"
                                className="bg-primary text-white text-lg font-medium px-8 py-4 rounded-full hover:bg-teal-600 transition-all flex items-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-1"
                            >
                                {t('cta')}
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                            <Link
                                href="/services"
                                className="text-slate-700 dark:text-slate-300 font-medium px-8 py-4 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                            >
                                {t('learnMore')}
                            </Link>
                        </div>
                    </motion.div>

                    {/* Image side */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="flex-1 relative w-full max-w-lg lg:max-w-xl"
                    >
                        <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-slate-200 dark:bg-slate-800 relative shadow-2xl border-8 border-white dark:border-zinc-800">
                            <Image
                                src="/assets/Doctor_Image.avif"
                                alt="Dr. Sarah John"
                                fill
                                className="object-cover"
                                priority
                                quality={100}
                                unoptimized
                            />
                        </div>
                        {/* Decorative Elements */}
                        <div className="absolute -z-10 top-10 -right-10 w-64 h-64 bg-teal-100 dark:bg-teal-900/30 rounded-full blur-3xl opacity-50" />
                        <div className="absolute -z-10 -bottom-10 -left-10 w-64 h-64 bg-amber-100 dark:bg-amber-900/30 rounded-full blur-3xl opacity-50" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
