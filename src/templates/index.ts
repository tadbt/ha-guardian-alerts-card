import { CardTemplate } from './types';
import { SecureTemplate } from './secure';
import { InfoTemplate } from './info';
import { WarningTemplate } from './warning';
import { CriticalTemplate } from './critical';
import { GlassTemplate } from './glass';
import { MinimalTemplate } from './minimal';
import { NeonTemplate } from './neon';
import { StripeTemplate } from './stripe';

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

export function getTemplate(templateName?: string): CardTemplate {
    const key = (templateName || 'INFO').toUpperCase();
    return AlertTemplates[key] || AlertTemplates.INFO;
}
