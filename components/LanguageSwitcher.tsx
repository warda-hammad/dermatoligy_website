'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/navigation';
import { Globe } from 'lucide-react';
import { useTransition } from 'react';

export default function LanguageSwitcher() {
    const locale = useLocale();
    const router = useRouter();
    const pathname = usePathname();
    const [isPending, startTransition] = useTransition();

    const toggleLocale = () => {
        const nextLocale = locale === 'en' ? 'ar' : 'en';
        startTransition(() => {
            router.replace(pathname, { locale: nextLocale });
        });
    };

    return (
        <button
            onClick={toggleLocale}
            disabled={isPending}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50"
            aria-label={locale === 'en' ? "Switch to Arabic" : "Switch to English"}
        >
            <Globe className="w-4 h-4" />
            <span className="uppercase">{locale === 'en' ? 'English' : 'العربية'}</span>
        </button>
    );
}
