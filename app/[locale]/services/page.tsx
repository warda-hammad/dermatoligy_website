'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Stethoscope, Sparkles, Zap, ShieldCheck } from 'lucide-react';
import Image from 'next/image';

export default function ServicesPage() {
    const t = useTranslations('ServicesPage');

    const categories = [
        {
            id: 'dermatology',
            icon: Stethoscope,
            items: ['acne', 'eczema', 'psoriasis', 'hairLoss'],
            image: '/assets/Clinical_Dermatology.jpg'
        },
        {
            id: 'aesthetics',
            icon: Sparkles,
            items: ['botox', 'fillers', 'peels', 'rejuvenation'],
            image: '/assets/Aesthetic_Procedures.jpg'
        },
        {
            id: 'laser',
            icon: Zap,
            items: ['hairRemoval', 'scars', 'pigmentation', 'tightening'],
            image: '/assets/Laser_Advanced_Tech.jpg'
        }
    ];

    return (
        <div className="bg-white dark:bg-black min-h-screen">
            {/* Header */}
            <section className="bg-slate-50 dark:bg-slate-900/50 py-20 px-4">
                <div className="container mx-auto text-center max-w-3xl">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-bold font-heading mb-6 text-slate-900 dark:text-slate-100"
                    >
                        {t('title')}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-lg md:text-xl text-slate-600 dark:text-slate-400"
                    >
                        {t('description')}
                    </motion.p>
                </div>
            </section>

            {/* Categories */}
            <section className="py-24 px-4">
                <div className="container mx-auto flex flex-col gap-24">
                    {categories.map((cat, index) => {
                        const Icon = cat.icon;
                        return (
                            <motion.div
                                key={cat.id}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                id={cat.id}
                                className={`flex flex-col lg:flex-row gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
                            >
                                <div className="flex-1">
                                    <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                                        <Icon className="w-8 h-8" />
                                    </div>
                                    <h2 className="text-3xl font-bold font-heading mb-6 text-slate-900 dark:text-slate-100">
                                        {t(`categories.${cat.id}.title`)}
                                    </h2>
                                    <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                                        {t(`categories.${cat.id}.description`)}
                                    </p>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {cat.items.map((item) => (
                                            <div key={item} className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 flex items-center gap-3">
                                                <ShieldCheck className="w-5 h-5 text-primary shrink-0" />
                                                <span className="font-medium">{t(`items.${item}`)}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex-1 w-full max-w-xl aspect-[4/3] rounded-3xl bg-slate-200 dark:bg-slate-800 relative overflow-hidden shadow-xl">
                                    <Image
                                        src={cat.image}
                                        alt={t(`categories.${cat.id}.title`)}
                                        fill
                                        className="object-cover"
                                        quality={100}
                                        unoptimized
                                    />
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </section>
        </div>
    );
}
