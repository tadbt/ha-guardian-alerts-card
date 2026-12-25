import { css } from 'lit';
import { CardTemplate } from './types';

export const StripeTemplate: CardTemplate = {
    name: 'STRIPE',
    defaultIcon: 'mdi:alert-rhombus-outline',
    styles: css`
    .template-stripe {
      --template-accent-color: var(
        --warning-color,
        var(--state-active-color, #f59e0b)
      );
    }

    .theme-stripe,
    .template-stripe {
      --surface-tint: 12%;
      --facet-alpha-strong: 18%;
      --facet-alpha-soft: 8%;
    }

    .theme-stripe::before,
    .template-stripe::before {
      background: repeating-linear-gradient(
        -45deg,
        transparent,
        transparent 12px,
        color-mix(in srgb, var(--template-accent-color, #f59e0b) 8%, transparent) 12px,
        color-mix(in srgb, var(--template-accent-color, #f59e0b) 8%, transparent) 24px
      );
    }

    .theme-stripe .bottom-ribbon,
    .template-stripe .bottom-ribbon {
      height: 7px;
      background: repeating-linear-gradient(
        -45deg,
        var(--template-accent-color, #f59e0b),
        var(--template-accent-color, #f59e0b) 10px,
        color-mix(in srgb, var(--template-accent-color, #f59e0b) 40%, var(--base-surface)) 10px,
        color-mix(in srgb, var(--template-accent-color, #f59e0b) 40%, var(--base-surface)) 20px
      );
    }
  `,
};

