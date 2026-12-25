import { CardTemplate } from './types';
import { SecureTemplate } from './secure';
import { InfoTemplate } from './info';
import { WarningTemplate } from './warning';
import { CriticalTemplate } from './critical';
import { GlassTemplate } from './glass';
import { MinimalTemplate } from './minimal';
import { NeonTemplate } from './neon';
import { StripeTemplate } from './stripe';
import { CardTheme } from '../types';

export * from './types';
export * from './base';

export const AlertTemplates: Record<string, CardTemplate> = {
    SECURE: SecureTemplate,
    INFO: InfoTemplate,
    WARNING: WarningTemplate,
    CRITICAL: CriticalTemplate,
    GLASS: GlassTemplate,
    MINIMAL: MinimalTemplate,
    NEON: NeonTemplate,
    STRIPE: StripeTemplate,
};

export const SEVERITY_TEMPLATES: Record<string, CardTemplate> = {
    SECURE: SecureTemplate,
    INFO: InfoTemplate,
    WARNING: WarningTemplate,
    CRITICAL: CriticalTemplate,
};

const VALID_THEMES = new Set<string>(['ORIGAMI', 'GLASS', 'MINIMAL', 'NEON', 'STRIPE']);

export function normalizeCardTheme(theme?: string): CardTheme {
    const key = (theme || 'ORIGAMI').toUpperCase();
    return (VALID_THEMES.has(key) ? key : 'ORIGAMI') as CardTheme;
}

export function resolveThemeAndSeverity(
    cardTheme?: string,
    ruleTemplate?: string
): { theme: CardTheme; severity: CardTemplate } {
    const rawRule = (ruleTemplate || 'INFO').toUpperCase();
    const isLegacyThemeRule = rawRule === 'GLASS' || rawRule === 'MINIMAL' || rawRule === 'NEON' || rawRule === 'STRIPE';

    if (cardTheme && VALID_THEMES.has(cardTheme.toUpperCase())) {
        const theme = cardTheme.toUpperCase() as CardTheme;
        const severityKey = isLegacyThemeRule ? (rawRule === 'STRIPE' ? 'WARNING' : 'INFO') : rawRule;
        return {
            theme,
            severity: SEVERITY_TEMPLATES[severityKey] || InfoTemplate,
        };
    }

    if (isLegacyThemeRule) {
        return {
            theme: rawRule as CardTheme,
            severity: rawRule === 'STRIPE' ? WarningTemplate : InfoTemplate,
        };
    }

    return {
        theme: 'ORIGAMI',
        severity: SEVERITY_TEMPLATES[rawRule] || InfoTemplate,
    };
}

export function getTemplate(templateName?: string): CardTemplate {
    const key = (templateName || 'INFO').toUpperCase();
    return AlertTemplates[key] || AlertTemplates.INFO;
}
