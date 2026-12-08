import { css } from 'lit';
import { CardTemplate } from './types';

export const NeonTemplate: CardTemplate = {
    name: 'NEON',
    defaultIcon: 'mdi:lightning-bolt',
    styles: css`
    .template-neon {
      --template-accent-color: var(
        --accent-color,
        var(--primary-color, #a855f7)
      );
      --surface-tint: 16%;
      --facet-alpha-strong: 24%;
      --facet-alpha-soft: 14%;
      border: 1px solid color-mix(in srgb, var(--template-accent-color) 65%, transparent);
      box-shadow:
        0 0 14px color-mix(in srgb, var(--template-accent-color) 28%, transparent),
        inset 0 0 18px color-mix(in srgb, var(--template-accent-color) 16%, transparent);
    }

    .template-neon .icon-wrap {
      box-shadow: 0 0 12px color-mix(in srgb, var(--template-accent-color) 40%, transparent);
      animation: neon-icon-glow 2.8s infinite ease-in-out;
    }

    .template-neon .bottom-ribbon {
      background: linear-gradient(
        90deg,
        var(--template-accent-color),
        color-mix(in srgb, var(--template-accent-color) 55%, #ffffff),
        var(--template-accent-color)
      );
      box-shadow: 0 0 10px var(--template-accent-color);
    }

    @keyframes neon-icon-glow {
      0%, 100% {
        box-shadow: 0 0 8px color-mix(in srgb, var(--template-accent-color) 32%, transparent);
      }
      50% {
        box-shadow: 0 0 16px color-mix(in srgb, var(--template-accent-color) 60%, transparent);
      }
    }
  `,
};

