import { css } from 'lit';
import { CardTemplate } from './types';

export const MinimalTemplate: CardTemplate = {
    name: 'MINIMAL',
    defaultIcon: 'mdi:bell-outline',
    styles: css`
    .template-minimal {
      --template-accent-color: var(
        --primary-color,
        var(--secondary-text-color, #64748b)
      );
    }

    .theme-minimal,
    .template-minimal {
      background: var(--base-surface);
      border: 1px solid var(--divider-color, rgba(128, 128, 128, 0.2));
      border-left: 4px solid var(--template-accent-color, #64748b);
      box-shadow: none;
      padding: 12px 16px;
    }

    .theme-minimal::before,
    .template-minimal::before {
      display: none;
    }

    .theme-minimal .bottom-ribbon,
    .template-minimal .bottom-ribbon {
      display: none;
    }

    .theme-minimal .icon-wrap,
    .template-minimal .icon-wrap {
      background: color-mix(in srgb, var(--template-accent-color, #64748b) 12%, transparent);
      box-shadow: none;
    }
  `,
};

