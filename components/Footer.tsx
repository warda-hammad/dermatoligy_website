'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/navigation';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
    const t = useTranslations('Footer');
    const nav = useTranslations('Navigation');

    return (
        <footer className="bg-zinc-50 dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="text-2xl font-bold font-heading text-primary mb-4 block">
                            Dr. Sarah John
                        </Link>
                        <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                            Premium dermatology and aesthetic services tailored to your unique beauty needs.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-bold text-lg mb-4">{nav('home')}</h3> {/* Using Home generic title or just Links? specific keys better. */}
                        <ul className="space-y-2">
                            <li><Link href="/services" className="text-zinc-600 dark:text-zinc-400 hover:text-primary transition-colors">{nav('services')}</Link></li>
                            <li><Link href="/gallery" className="text-zinc-600 dark:text-zinc-400 hover:text-primary transition-colors">{nav('gallery')}</Link></li>
                            <li><Link href="/about" className="text-zinc-600 dark:text-zinc-400 hover:text-primary transition-colors">{nav('about')}</Link></li>
                            <li><Link href="/contact" className="text-zinc-600 dark:text-zinc-400 hover:text-primary transition-colors">{nav('contact')}</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-bold text-lg mb-4">{t('contactInfo')}</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-zinc-600 dark:text-zinc-400">
                                <MapPin className="w-5 h-5 text-primary shrink-0" />
                                <span>123 Medical Center Dr,<br />Suite 400, Dubai, UAE</span>
                            </li>
                            <li className="flex items-center gap-3 text-zinc-600 dark:text-zinc-400">
                                <Phone className="w-5 h-5 text-primary shrink-0" />
                                <span dir="ltr">+971 4 123 4567</span>
                            </li>
                            <li className="flex items-center gap-3 text-zinc-600 dark:text-zinc-400">
                                <Mail className="w-5 h-5 text-primary shrink-0" />
                                <span>contact@drsarah.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div>
                        <h3 className="font-bold text-lg mb-4">{t('followUs')}</h3>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white dark:bg-black border flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white dark:bg-black border flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white dark:bg-black border flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-zinc-200 dark:border-zinc-800 pt-8 text-center text-sm text-zinc-500">
                    <p>© {new Date().getFullYear()} Dr. Sarah John. {t('rights')}.</p>
                </div>
            </div>
        </footer>
    );
}
