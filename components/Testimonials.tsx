'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
    const t = useTranslations('Testimonials');

    const reviews = [
        { key: 'review1', rating: 5 },
        { key: 'review2', rating: 5 },
        { key: 'review3', rating: 5 },
    ];

    return (
        <section className="py-24 bg-slate-50 dark:bg-slate-900/30">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 text-slate-900 dark:text-slate-100">
                        {t('title')}
                    </h2>
                    <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        {t('subtitle')}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviews.map((review, index) => (
                        <motion.div
                            key={review.key}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 relative"
                        >
                            <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/10" />
                            <div className="flex gap-1 mb-4">
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                                ))}
                            </div>
                            <p className="text-slate-700 dark:text-slate-300 mb-6 italic leading-relaxed">
                                "{t(`items.${review.key}.text`)}"
                            </p>
                            <div>
                                <div className="font-bold text-slate-900 dark:text-slate-100">{t(`items.${review.key}.author`)}</div>
                                <div className="text-sm text-slate-500 dark:text-slate-400">{t(`items.${review.key}.service`)}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
