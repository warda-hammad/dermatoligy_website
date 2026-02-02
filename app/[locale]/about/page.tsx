'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function AboutPage() {
    const t = useTranslations('AboutPage');

    return (
        <div className="bg-white dark:bg-black min-h-screen py-24 px-4">
            <div className="container mx-auto">
                <div className="flex flex-col lg:flex-row gap-16 items-start">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex-1"
                    >
                        <div className="aspect-[3/4] rounded-3xl overflow-hidden bg-slate-100 dark:bg-slate-900 border-8 border-slate-50 dark:border-zinc-800 relative">
                            <Image
                                src="/assets/Doctor_Profile.jpg"
                                alt="Dr. Sarah John Portrait"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        className="flex-[1.5]"
                    >
                        <span className="text-primary font-bold tracking-widest uppercase mb-4 block">
                            {t('subtitle')}
                        </span>
                        <h1 className="text-4xl md:text-6xl font-bold font-heading mb-8 text-slate-900 dark:text-slate-100">
                            {t('title')}
                        </h1>

                        <div className="prose prose-slate dark:prose-invert max-w-none text-lg text-slate-600 dark:text-slate-400 leading-relaxed space-y-6">
                            <p>{t('bio1')}</p>
                            <p>{t('bio2')}</p>
                        </div>

                        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <h3 className="text-xl font-bold mb-4">{t('educationTitle')}</h3>
                                <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                                    <li>{t('edu1')}</li>
                                    <li>{t('edu2')}</li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-4">{t('experienceTitle')}</h3>
                                <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                                    <li>{t('exp1')}</li>
                                    <li>{t('exp2')}</li>
                                </ul>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
