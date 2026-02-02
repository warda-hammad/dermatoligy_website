'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/navigation';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function GalleryPreview() {
    const t = useTranslations('GalleryPreview');

    return (
        <section className="py-24 bg-white dark:bg-black overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
                    <div className="max-w-xl">
                        <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 text-slate-900 dark:text-slate-100">{t('title')}</h2>
                        <p className="text-slate-600 dark:text-slate-400 text-lg">{t('subtitle')}</p>
                    </div>
                    <Link
                        href="/gallery"
                        className="group flex items-center gap-2 text-primary font-medium hover:text-teal-600 transition-colors"
                    >
                        {t('viewAll')} <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                {/* Gallery Grid Placeholder */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[
                        { id: 1, src: '/assets/Acne_Clearing.jpg', alt: 'Acne Clearing Result' },
                        { id: 2, src: '/assets/Dermal_Filler.jpg', alt: 'Dermal Filler Result' }
                    ].map((item) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: item.id * 0.1 }}
                            className="relative group rounded-3xl overflow-hidden aspect-[4/3] bg-slate-100 dark:bg-slate-900 shadow-sm hover:shadow-lg transition-all"
                        >
                            <Image
                                src={item.src}
                                alt={item.alt}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                                quality={100}
                                unoptimized
                            />
                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
