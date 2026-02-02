'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/navigation';
import { Sparkles, Stethoscope, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Services() {
    const t = useTranslations('Services');

    const services = [
        {
            key: 'dermatology',
            icon: Stethoscope,
            href: '/services#dermatology',
            image: '/assets/Clinical_Dermatology.jpg'
        },
        {
            key: 'aesthetics',
            icon: Sparkles,
            href: '/services#aesthetics',
            image: '/assets/Aesthetic_Procedures.jpg'
        },
        {
            key: 'laser',
            icon: Zap,
            href: '/services#laser',
            image: '/assets/Laser_Advanced_Tech.jpg'
        }
    ];

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 text-slate-900 dark:text-slate-100">{t('title')}</h2>
                    <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">{t('subtitle')}</p>
                </div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    {services.map((service) => {
                        const Icon = service.icon;
                        return (
                            <motion.div key={service.key} variants={item}>
                                <Link
                                    href={service.href}
                                    className="group block rounded-2xl bg-white dark:bg-slate-800 shadow-sm hover:shadow-md transition-all border border-slate-100 dark:border-slate-700/50 overflow-hidden"
                                >
                                    <div className="aspect-video relative overflow-hidden">
                                        <Image
                                            src={service.image}
                                            alt={t(`items.${service.key}.title`)}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                                            quality={100}
                                            unoptimized
                                        />
                                        <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors" />
                                    </div>
                                    <div className="p-8">
                                        <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                                            <Icon className="w-7 h-7" />
                                        </div>
                                        <h3 className="text-xl font-bold font-heading mb-3 text-slate-900 dark:text-slate-100 group-hover:text-primary transition-colors">
                                            {t(`items.${service.key}.title`)}
                                        </h3>
                                        <p className="text-slate-600 dark:text-slate-400 mb-4 leading-relaxed line-clamp-2">
                                            {t(`items.${service.key}.description`)}
                                        </p>
                                        <span className="text-primary font-medium text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                                            {t('learnMore')} <span aria-hidden="true">&rarr;</span>
                                        </span>
                                    </div>
                                </Link>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
