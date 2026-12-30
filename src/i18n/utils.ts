import { ui } from './ui';
import { i18n } from 'astro:config/server';

export function useTranslations(locale: keyof typeof ui) {
	const localizedUI: Record<string, string> = ui[locale];
	const fallbackUI: Record<string, string> =
		ui[i18n!.defaultLocale as keyof typeof ui];

	return function t(key: keyof (typeof ui)['en']) {
		return localizedUI[key] ?? fallbackUI[key] ?? ui.en[key];
	};
}
