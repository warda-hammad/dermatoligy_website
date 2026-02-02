'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { useState } from 'react';
import Image from 'next/image';

export default function GalleryPage() {
    const t = useTranslations('GalleryPage');
    const [filter, setFilter] = useState('all');

    const categories = ['all', 'acne', 'aesthetic', 'laser'];
    const results = [
        { id: 1, type: 'acne', title: 'Acne Clearing', image: '/assets/Acne_Clearing.jpg' },
        { id: 2, type: 'aesthetic', title: 'Dermal Filler', image: '/assets/Dermal_Filler.jpg' },
        { id: 3, type: 'laser', title: 'Laser Rejuvenation', image: '/assets/Laser_Rejuvenation.jpg' },
        { id: 4, type: 'aesthetic', title: 'Lip Enhancement', image: '/assets/Lip_Enhancement.jpg' },
        { id: 5, type: 'acne', title: 'Scar Treatment', image: '/assets/Scar_Treatment.jpg' },
        { id: 6, type: 'laser', title: 'Pigmentation', image: '/assets/Pigmentation.jpg' },
    ];

    const filteredResults = filter === 'all' ? results : results.filter(r => r.type === filter);

    return (
        <div className="bg-white dark:bg-black min-h-screen py-24 px-4">
            <div className="container mx-auto">
                <div className="max-w-3xl mb-16">
                    <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6 text-slate-900 dark:text-slate-100">
                        {t('title')}
                    </h1>
                    <p className="text-lg text-slate-600 dark:text-slate-400">
                        {t('description')}
                    </p>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-2 mb-12">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${filter === cat
                                ? 'bg-primary text-white shadow-md'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                                }`}
                        >
                            {t(`filters.${cat}`)}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {filteredResults.map((result) => (
                        <motion.div
                            layout
                            key={result.id}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="group bg-slate-50 dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all"
                        >
                            <div className="aspect-[4/5] bg-slate-200 dark:bg-slate-800 relative overflow-hidden">
                                <Image
                                    src={result.image}
                                    alt={result.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    quality={100}
                                    unoptimized
                                />
                                <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors" />
                            </div>
                            <div className="p-6">
                                <span className="text-xs uppercase tracking-widest text-primary font-bold mb-2 block">
                                    {t(`filters.${result.type}`)}
                                </span>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                                    {result.title}
                                </h3>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
