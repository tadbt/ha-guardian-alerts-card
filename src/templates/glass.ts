import { css } from 'lit';
import { CardTemplate } from './types';

export const GlassTemplate: CardTemplate = {
    name: 'GLASS',
    defaultIcon: 'mdi:blur',
    styles: css`
    .template-glass {
      --template-accent-color: var(
        --primary-color,
        var(--info-color, #38bdf8)
      );
      --surface-tint: 8%;
      background: color-mix(in srgb, var(--base-surface) 72%, transparent);
      backdrop-filter: blur(14px) saturate(140%);
      -webkit-backdrop-filter: blur(14px) saturate(140%);
      border: 1px solid color-mix(in srgb, var(--template-accent-color) 28%, rgba(255, 255, 255, 0.22));
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.25),
        0 8px 24px rgba(0, 0, 0, 0.14);
      padding-bottom: 14px;
    }

    .template-glass::before {
      background: linear-gradient(
        125deg,
        rgba(255, 255, 255, 0.12) 0%,
        transparent 42%
      );
    }

    .template-glass .bottom-ribbon {
      display: none;
    }

    .template-glass .icon-wrap {
      border-radius: 50%;
    }
  `,
};

