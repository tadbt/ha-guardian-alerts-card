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
      background: var(--base-surface);
      border: 1px solid var(--divider-color, rgba(128, 128, 128, 0.2));
      border-left: 4px solid var(--template-accent-color);
      box-shadow: none;
      padding: 12px 16px;
    }

    .template-minimal::before {
      display: none;
    }

    .template-minimal .bottom-ribbon {
      display: none;
    }

    .template-minimal .icon-wrap {
      background: color-mix(in srgb, var(--template-accent-color) 12%, transparent);
      box-shadow: none;
    }
  `,
};

