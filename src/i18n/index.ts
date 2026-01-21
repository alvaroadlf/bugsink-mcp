import { en } from './locales/en.js';
import { es } from './locales/es.js';

type Locale = 'en' | 'es';
type Translations = typeof en;

// Helper to access nested properties safely
function getNestedValue(obj: any, path: string): string | undefined {
    return path.split('.').reduce((acc, part) => acc && acc[part], obj);
}

class I18n {
    private locale: Locale = 'en';
    private translations: Translations = en;

    constructor() {
        const envLocale = process.env.BUGSINK_LOCALE as Locale;
        if (envLocale && ['en', 'es'].includes(envLocale)) {
            this.locale = envLocale;
        }
        this.translations = this.locale === 'es' ? es : en;
    }

    t(key: string, params?: Record<string, string | number>): string {
        let value = getNestedValue(this.translations, key);

        if (!value) {
            console.warn(`Missing translation for key: ${key}`);
            return key;
        }

        if (params) {
            Object.entries(params).forEach(([k, v]) => {
                value = value!.replace(`{{${k}}}`, String(v));
            });
        }

        return value;
    }

    getLocale(): Locale {
        return this.locale;
    }
}

export const i18n = new I18n();
