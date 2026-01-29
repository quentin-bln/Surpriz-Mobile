import fr from './fr';
import en from './en';

const resources: any = {
    fr,
    en,
};

const locale = process.env.EXPO_PUBLIC_APP_LOCALE || 'fr';

const getNestedValue = (obj: any, path: string): string => {
    return path.split('.').reduce((acc, part) => {
        return acc && acc[part] ? acc[part] : null;
    }, obj);
};

export const t = (key: string): string => {
    const selectLanguage = resources[locale]

    const translation = getNestedValue(selectLanguage, key);

    if (!translation) {
        console.warn(`Missing translation for the key : ${key} in language ${locale}`);
        return key;
    }

    return translation;
}