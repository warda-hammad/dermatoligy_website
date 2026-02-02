'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/navigation';
import { Calendar } from 'lucide-react';

export default function ContactCTA() {
    const t = useTranslations('ContactCTA');

    return (
        <section className="py-24 bg-primary text-white">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6">{t('title')}</h2>
                <p className="text-primary-foreground/90 text-lg md:text-xl max-w-2xl mx-auto mb-10">
                    {t('subtitle')}
                </p>
                <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-zinc-100 transition-colors shadow-lg"
                >
                    <Calendar className="w-5 h-5" />
                    {t('button')}
                </Link>
            </div>
        </section>
    );
}
