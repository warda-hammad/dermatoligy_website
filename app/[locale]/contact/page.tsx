'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';

export default function ContactPage() {
    const t = useTranslations('ContactPage');

    return (
        <div className="bg-white dark:bg-black min-h-screen py-24 px-4">
            <div className="container mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6 text-slate-900 dark:text-slate-100">
                        {t('title')}
                    </h1>
                    <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        {t('description')}
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Info Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-8"
                    >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                                <Phone className="w-8 h-8 text-primary mb-4" />
                                <h3 className="font-bold mb-2">{t('phone')}</h3>
                                <p className="text-slate-600 dark:text-slate-400" dir="ltr">+971 4 123 4567</p>
                            </div>
                            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                                <Mail className="w-8 h-8 text-primary mb-4" />
                                <h3 className="font-bold mb-2">{t('email')}</h3>
                                <p className="text-slate-600 dark:text-slate-400">info@drsarah.com</p>
                            </div>
                            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 sm:col-span-2">
                                <MapPin className="w-8 h-8 text-primary mb-4" />
                                <h3 className="font-bold mb-2">{t('addressTitle')}</h3>
                                <p className="text-slate-600 dark:text-slate-400">123 Health City, Building 4, Suite 500, Dubai, UAE</p>
                            </div>
                        </div>

                        <div className="p-8 rounded-2xl bg-primary/5 border border-primary/10">
                            <h3 className="font-bold text-xl mb-6 flex items-center gap-3">
                                <Clock className="w-6 h-6 text-primary" />
                                {t('hoursTitle')}
                            </h3>
                            <ul className="space-y-3">
                                <li className="flex justify-between text-slate-600 dark:text-slate-400">
                                    <span>Mon - Fri</span>
                                    <span className="font-bold">9:00 AM - 8:00 PM</span>
                                </li>
                                <li className="flex justify-between text-slate-600 dark:text-slate-400">
                                    <span>Sat</span>
                                    <span className="font-bold">10:00 AM - 4:00 PM</span>
                                </li>
                                <li className="flex justify-between text-slate-400 italic">
                                    <span>Sun</span>
                                    <span>Closed</span>
                                </li>
                            </ul>
                        </div>
                    </motion.div>

                    {/* Form Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-slate-50 dark:bg-slate-900 p-8 md:p-12 rounded-3xl border border-slate-100 dark:border-slate-800"
                    >
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300">{t('form.name')}</label>
                                    <input type="text" className="w-full p-4 rounded-xl bg-white dark:bg-black border border-slate-200 dark:border-slate-800 focus:ring-2 focus:ring-primary outline-none transition-all" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300">{t('form.email')}</label>
                                    <input type="email" className="w-full p-4 rounded-xl bg-white dark:bg-black border border-slate-200 dark:border-slate-800 focus:ring-2 focus:ring-primary outline-none transition-all" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">{t('form.subject')}</label>
                                <select className="w-full p-4 rounded-xl bg-white dark:bg-black border border-slate-200 dark:border-slate-800 focus:ring-2 focus:ring-primary outline-none transition-all">
                                    <option>{t('form.opt1')}</option>
                                    <option>{t('form.opt2')}</option>
                                    <option>{t('form.opt3')}</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">{t('form.message')}</label>
                                <textarea rows={5} className="w-full p-4 rounded-xl bg-white dark:bg-black border border-slate-200 dark:border-slate-800 focus:ring-2 focus:ring-primary outline-none transition-all"></textarea>
                            </div>
                            <button className="w-full py-4 bg-primary text-white font-bold rounded-xl hover:bg-teal-600 transition-all shadow-lg flex items-center justify-center gap-2">
                                <Send className="w-5 h-5" />
                                {t('form.submit')}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
