import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { HomeAssistant } from 'custom-card-helpers';
import {
  AlertPriority,
  AlertRule,
  AlertSeverity,
  CardTheme,
  ChimeType,
  DefaultAlertConfig,
  DurationConfig,
  GuardianAlertsCardConfig,
  KeypadConfig,
  StateOperator,
  TriggeredAlarmConfig,
} from './types';
import { getTemplate, normalizeCardTheme, resolveThemeAndSeverity } from './templates';
import { normalizeChimeType, playChime } from './chime';

interface HaFormSchemaItem {
  name: string;
  type?: string;
  label?: string;
  helper?: string;
  required?: boolean;
  selector?: Record<string, any>;
  schema?: HaFormSchemaItem[];
}

const PRIORITY_RANK: Record<string, number> = {
  P1: 1,
  P2: 2,
  P3: 3,
  P4: 4,
};

const PRIORITY_OPTIONS = [
  { value: 'P1', label: 'P1 — Highest' },
  { value: 'P2', label: 'P2 — High' },
  { value: 'P3', label: 'P3 — Medium' },
  { value: 'P4', label: 'P4 — Low' },
];

const THEME_OPTIONS = [
  { value: 'ORIGAMI', label: 'Origami (Folded Paper)' },
  { value: 'GLASS', label: 'Glass (Frosted Blur)' },
  { value: 'MINIMAL', label: 'Minimal (Left Accent)' },
  { value: 'NEON', label: 'Neon (Glowing Cyber)' },
  { value: 'STRIPE', label: 'Stripe (Caution Stripes)' },
];

const SEVERITY_OPTIONS = [
  { value: 'CRITICAL', label: 'Critical (Red · Flash)' },
  { value: 'WARNING', label: 'Warning (Amber · Flash)' },
  { value: 'SECURE', label: 'Green (Secure · Static)' },
  { value: 'INFO', label: 'Info (Blue · Static)' },
];

const OPERATOR_OPTIONS = [
  { value: 'equals', label: 'Equals (=)' },
  { value: 'not_equals', label: 'Not Equal (≠)' },
  { value: 'contains', label: 'Contains' },
  { value: 'gt', label: 'Greater Than (>)' },
  { value: 'gte', label: 'Greater or Equal (≥)' },
  { value: 'lt', label: 'Less Than (<)' },
  { value: 'lte', label: 'Less or Equal (≤)' },
];

const CHIME_OPTIONS = [
  { value: 'none', label: 'None (Silent)' },
  { value: 'soft_chime', label: 'Soft Chime' },
  { value: 'double_beep', label: 'Double Beep' },
  { value: 'urgent_alarm', label: 'Urgent Alarm' },
];

const DOMAIN_STATE_SUGGESTIONS: Record<string, string[]> = {
  binary_sensor: ['on', 'off', 'unavailable', 'unknown'],
  switch: ['on', 'off', 'unavailable'],
  light: ['on', 'off', 'unavailable'],
  input_boolean: ['on', 'off'],
  fan: ['on', 'off', 'unavailable'],
  alarm_control_panel: [
    'disarmed',
    'armed_home',
    'armed_away',
    'armed_night',
    'armed_vacation',
    'armed_custom_bypass',
    'pending',
    'arming',
    'triggered',
    'unavailable',
  ],
  lock: ['locked', 'unlocked', 'locking', 'unlocking', 'jammed', 'open', 'opening', 'unavailable'],
  cover: ['open', 'closed', 'opening', 'closing', 'stopped', 'unavailable'],
  person: ['home', 'not_home', 'unavailable'],
  device_tracker: ['home', 'not_home', 'unavailable'],
  media_player: ['playing', 'paused', 'idle', 'standby', 'off', 'on', 'buffering', 'unavailable'],
  climate: ['off', 'heat', 'cool', 'heat_cool', 'auto', 'dry', 'fan_only', 'unavailable'],
  weather: [
    'clear-night',
    'cloudy',
    'exceptional',
    'fog',
    'hail',
    'lightning',
    'lightning-rainy',
    'partlycloudy',
    'pouring',
    'rainy',
    'snowy',
    'snowy-rainy',
    'sunny',
    'windy',
    'windy-variant',
  ],
  sun: ['above_horizon', 'below_horizon'],
  vacuum: ['cleaning', 'docked', 'idle', 'paused', 'returning', 'error', 'unavailable'],
  water_heater: ['off', 'eco', 'electric', 'performance', 'high_demand', 'heat_pump', 'gas'],
};

@customElement('guardian-alerts-card-editor')
export class GuardianAlertsCardEditor extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private config?: GuardianAlertsCardConfig;
  // Accordion state: only ONE rule can be open at a time (-2 = Triggered Alarm, -1 = Default Rule, 0..N-1 = Alert Rule, null = all collapsed)
  @state() private expandedRuleIndex: number | null = 0;
  @state() private revealPasscodes = false;

  private defaultSchemaCache = new Map<string, HaFormSchemaItem[]>();
  private triggeredSchemaCache = new Map<boolean, HaFormSchemaItem[]>();
  private ruleSchemaCache = new Map<string, HaFormSchemaItem[]>();

  public connectedCallback(): void {
    super.connectedCallback();
    void this.ensureHaComponentsLoaded();
  }

  private async ensureHaComponentsLoaded(): Promise<void> {
    if (customElements.get('ha-form') && customElements.get('ha-entity-picker')) {
      return;
    }
    try {
      const loadCardHelpers = (window as any).loadCardHelpers;
      if (typeof loadCardHelpers === 'function') {
        const helpers = await loadCardHelpers();
        const card = await helpers.createCardElement({ type: 'entities', entities: [] });
        await card?.constructor?.getConfigElement?.();
        this.requestUpdate();
      }
    } catch {
      // Ignore if running outside Home Assistant
    }
  }

  public setConfig(config: GuardianAlertsCardConfig): void {
    const rawAlerts = Array.isArray(config?.alerts) ? config.alerts.map((r) => ({ ...r })) : [];
    this.config = {
      ...config,
      theme: normalizeCardTheme(config?.theme),
      show_last_changed: config?.show_last_changed ?? true,
      show_default_alert: config?.show_default_alert ?? true,
      default_alert: {
        template: 'SECURE',
        message: 'All Secured',
        icon: 'mdi:shield-check',
        ...(config?.default_alert || {}),
      },
      alerts: rawAlerts,
    };

    if (
      this.expandedRuleIndex !== null &&
      this.expandedRuleIndex >= 0 &&
      this.expandedRuleIndex >= rawAlerts.length
    ) {
      this.expandedRuleIndex = rawAlerts.length > 0 ? 0 : null;
    }
  }

  private toggleAccordion(index: number): void {
    this.expandedRuleIndex = this.expandedRuleIndex === index ? null : index;
  }

  private sortAlertsByPriority(
    alerts: AlertRule[],
    activeIndex?: number
  ): { sorted: AlertRule[]; newActiveIndex: number | null } {
    const tagged = alerts.map((rule, idx) => ({ rule, idx }));
    tagged.sort((a, b) => {
      const rankA = PRIORITY_RANK[(a.rule.priority || 'P2').toUpperCase()] ?? 2;
      const rankB = PRIORITY_RANK[(b.rule.priority || 'P2').toUpperCase()] ?? 2;
      if (rankA !== rankB) return rankA - rankB;
      return a.idx - b.idx;
    });

    const newActiveIndex =
      activeIndex !== undefined
        ? tagged.findIndex((item) => item.idx === activeIndex)
        : this.expandedRuleIndex;

    return {
      sorted: tagged.map((item) => item.rule),
      newActiveIndex: newActiveIndex !== -1 ? newActiveIndex : this.expandedRuleIndex,
    };
  }

  private emitConfigChanged(nextConfig: GuardianAlertsCardConfig): void {
    this.config = nextConfig;
    this.dispatchEvent(
      new CustomEvent('config-changed', {
        detail: { config: nextConfig },
        bubbles: true,
        composed: true,
      })
    );
  }

  private computeLabel = (schema: HaFormSchemaItem): string => {
    return schema.label || schema.name;
  };

  private computeHelper = (schema: HaFormSchemaItem): string => {
    return schema.helper || '';
  };

  private normalizeRuleEntities(rule: AlertRule): string[] {
    if (Array.isArray(rule.entities)) {
      const fromArray = rule.entities
        .filter((e): e is string => typeof e === 'string' && e.trim() !== '')
        .map((e) => e.trim());
      if (fromArray.length > 0) {
        return Array.from(new Set(fromArray));
      }
    }
    if (typeof rule.entity === 'string' && rule.entity.trim() !== '') {
      return [rule.entity.trim()];
    }
    return [];
  }

  private normalizeRuleStates(rule: AlertRule): string[] {
    const raw: Array<string | number | boolean> = [];
    if (Array.isArray(rule.states)) {
      raw.push(...rule.states);
    }
    if (Array.isArray(rule.state)) {
      raw.push(...rule.state);
    } else if (rule.state !== undefined && rule.state !== null && String(rule.state).trim() !== '') {
      raw.push(rule.state);
    }
    return Array.from(
      new Set(
        raw
          .map((v) => String(v).trim())
          .filter((v) => v !== '')
      )
    );
  }

  private normalizeDurationObject(raw?: DurationConfig | number | string): DurationConfig {
    if (!raw) return { hours: 0, minutes: 0, seconds: 0 };
    if (typeof raw === 'number') {
      const totalSec = Math.max(0, Math.floor(raw));
      const hours = Math.floor(totalSec / 3600);
      const minutes = Math.floor((totalSec % 3600) / 60);
      const seconds = totalSec % 60;
      return { hours, minutes, seconds };
    }
    if (typeof raw === 'string') {
      const trimmed = raw.trim();
      const hmsMatch = trimmed.match(/^(\d+):(\d{1,2})(?::(\d{1,2}))?$/);
      if (hmsMatch) {
        const hasThree = hmsMatch[3] !== undefined;
        return {
          hours: hasThree ? Number(hmsMatch[1]) : 0,
          minutes: hasThree ? Number(hmsMatch[2]) : Number(hmsMatch[1]),
          seconds: hasThree ? Number(hmsMatch[3]) : Number(hmsMatch[2]),
        };
      }
      const numVal = Number(trimmed);
      if (!Number.isNaN(numVal) && numVal > 0) {
        return this.normalizeDurationObject(numVal);
      }
      return { hours: 0, minutes: 0, seconds: 0 };
    }
    return {
      hours: Number(raw.hours || 0),
      minutes: Number(raw.minutes || 0),
      seconds: Number(raw.seconds || 0),
    };
  }

  private isZeroDuration(dur?: DurationConfig): boolean {
    if (!dur) return true;
    return (
      !Number(dur.days || 0) &&
      !Number(dur.hours || 0) &&
      !Number(dur.minutes || 0) &&
      !Number(dur.seconds || 0) &&
      !Number(dur.milliseconds || 0)
    );
  }

  private getStateOptionsForEntities(
    entityIds: string[],
    selectedStates: string[]
  ): Array<{ value: string; label: string }> {
    const seen = new Set<string>();
    const options: Array<{ value: string; label: string }> = [];

    const addOption = (val: string, label?: string) => {
      const clean = String(val).trim();
      if (!clean || seen.has(clean)) return;
      seen.add(clean);
      options.push({ value: clean, label: label || clean });
    };

    for (const s of selectedStates) {
      addOption(s);
    }

    let matchedKnownDomain = false;

    for (const rawId of entityIds) {
      const cleanEntity = (rawId || '').trim();
      const stateObj = cleanEntity ? this.hass?.states?.[cleanEntity] : undefined;
      if (stateObj) {
        if (stateObj.state !== undefined && stateObj.state !== null) {
          const cur = String(stateObj.state).trim();
          addOption(cur);
        }

        const attrs = stateObj.attributes || {};
        const attrLists = [
          attrs.options,
          attrs.hvac_modes,
          attrs.preset_modes,
          attrs.operation_list,
          attrs.fan_modes,
          attrs.swing_modes,
          attrs.effect_list,
          attrs.source_list,
        ];
        for (const list of attrLists) {
          if (Array.isArray(list)) {
            for (const item of list) {
              addOption(String(item));
            }
          }
        }
      }

      const domain = cleanEntity.includes('.') ? cleanEntity.split('.')[0] : '';
      if (domain && DOMAIN_STATE_SUGGESTIONS[domain]) {
        matchedKnownDomain = true;
        for (const s of DOMAIN_STATE_SUGGESTIONS[domain]) {
          addOption(s);
        }
      }

      if ((domain === 'person' || domain === 'device_tracker') && this.hass?.states) {
        for (const [id, st] of Object.entries(this.hass.states)) {
          if (id.startsWith('zone.') && id !== 'zone.home' && st?.attributes?.friendly_name) {
            addOption(String(st.attributes.friendly_name));
          }
        }
      }
    }

    if (!matchedKnownDomain) {
      for (const common of ['on', 'off', 'triggered', 'disarmed', 'open', 'closed', 'home', 'not_home', 'unavailable']) {
        addOption(common);
      }
    }

    return options;
  }

  private overallSchema: HaFormSchemaItem[] = [
    {
      name: '',
      type: 'grid',
      schema: [
        {
          name: 'theme',
          label: 'Card Theme',
          helper: 'Visual style applied to all alert cards',
          selector: {
            select: {
              mode: 'dropdown',
              options: THEME_OPTIONS,
            },
          },
        },
        {
          name: 'show_last_changed',
          label: 'Show Last Changed Time',
          selector: { boolean: {} },
        },
      ],
    },
  ];

  private onOverallFormChanged(ev: CustomEvent): void {
    ev.stopPropagation();
    if (!this.config) return;
    const value = ev.detail?.value;
    if (!value) return;

    this.emitConfigChanged({
      ...this.config,
      type: this.config.type || 'custom:guardian-alerts-card',
      theme: normalizeCardTheme(value.theme) as CardTheme,
      show_last_changed: value.show_last_changed !== false,
    });
  }

  private getDefaultAlertSchema(showDefault: boolean, keypadEnabled: boolean): HaFormSchemaItem[] {
    const cacheKey = `${showDefault}:${keypadEnabled}`;
    const cached = this.defaultSchemaCache.get(cacheKey);
    if (cached) return cached;

    const schema: HaFormSchemaItem[] = [
      {
        name: 'show_default_alert',
        label: 'Show "All Secured" banner when no alerts are active',
        selector: { boolean: {} },
      },
    ];

    if (showDefault) {
      schema.push(
        {
          name: '',
          type: 'grid',
          schema: [
            {
              name: 'message',
              label: 'Message',
              selector: { text: {} },
            },
            {
              name: 'template',
              label: 'Color',
              selector: {
                select: {
                  mode: 'dropdown',
                  options: SEVERITY_OPTIONS,
                },
              },
            },
          ],
        },
        {
          name: '',
          type: 'grid',
          schema: [
            {
              name: 'icon',
              label: 'Icon',
              selector: {
                icon: {
                  placeholder: 'mdi:shield-check',
                },
              },
            },
            {
              name: 'keypad_enabled',
              label: 'Show Keypad Button',
              selector: { boolean: {} },
            },
          ],
        }
      );

      if (keypadEnabled) {
        schema.push(
          {
            name: '',
            type: 'grid',
            schema: [
              {
                name: 'keypad_arm_script',
                label: 'Arm Script',
                selector: { entity: { domain: 'script' } },
              },
              {
                name: 'keypad_away_script',
                label: 'Arm Away Script (Optional)',
                selector: { entity: { domain: 'script' } },
              },
            ],
          },
          {
            name: 'keypad_entity',
            label: 'Alarm Status Entity (Optional)',
            helper: 'Tracks live Disarmed / Armed status',
            selector: { entity: { domain: 'alarm_control_panel' } },
          },
          {
            name: '',
            type: 'grid',
            schema: [
              {
                name: 'keypad_chime',
                label: 'Arm / Away Chime',
                selector: {
                  select: {
                    mode: 'dropdown',
                    options: CHIME_OPTIONS,
                  },
                },
              },
              {
                name: 'keypad_arm_delay',
                label: 'Arm Delay (s)',
                selector: {
                  number: {
                    min: 0,
                    max: 300,
                    step: 1,
                    mode: 'box',
                    unit_of_measurement: 's',
                  },
                },
              },
            ],
          }
        );
      }
    }

    this.defaultSchemaCache.set(cacheKey, schema);
    return schema;
  }

  private getTriggeredAlarmSchema(enabled: boolean): HaFormSchemaItem[] {
    const cached = this.triggeredSchemaCache.get(enabled);
    if (cached) return cached;

    const schema: HaFormSchemaItem[] = [
      {
        name: 'triggered_enabled',
        label: 'Show Disarm Card when alarm is triggered',
        selector: { boolean: {} },
      },
    ];

    if (enabled) {
      schema.push(
        {
          name: '',
          type: 'grid',
          schema: [
            {
              name: 'triggered_disarm_script',
              label: 'Disarm Script',
              selector: { entity: { domain: 'script' } },
            },
            {
              name: 'triggered_entity',
              label: 'Alarm Status Entity (Optional)',
              selector: { entity: { domain: 'alarm_control_panel' } },
            },
          ],
        },
        {
          name: '',
          type: 'grid',
          schema: [
            {
              name: 'triggered_message',
              label: 'Message',
              selector: { text: {} },
            },
            {
              name: 'triggered_template',
              label: 'Color',
              selector: {
                select: {
                  mode: 'dropdown',
                  options: SEVERITY_OPTIONS,
                },
              },
            },
          ],
        },
        {
          name: '',
          type: 'grid',
          schema: [
            {
              name: 'triggered_icon',
              label: 'Icon',
              selector: {
                icon: {
                  placeholder: 'mdi:shield-alert',
                },
              },
            },
            {
              name: 'triggered_chime',
              label: 'Disarm Chime',
              selector: {
                select: {
                  mode: 'dropdown',
                  options: CHIME_OPTIONS,
                },
              },
            },
          ],
        }
      );
    }

    this.triggeredSchemaCache.set(enabled, schema);
    return schema;
  }

  private getRuleSchema(
    entityIds: string[],
    defaultIcon: string,
    selectedStates: string[],
    liveStateDisplay?: string
  ): HaFormSchemaItem[] {
    const entitiesKey = entityIds.join(',');
    const stateOptions = this.getStateOptionsForEntities(entityIds, selectedStates);
    const optionsKey = stateOptions.map((o) => o.value).join('|');
    const cacheKey = `${entitiesKey}::${defaultIcon}::${liveStateDisplay || ''}::${optionsKey}`;
    const cached = this.ruleSchemaCache.get(cacheKey);
    if (cached) return cached;

    const stateLabel = liveStateDisplay
      ? `Trigger States (Now: ${liveStateDisplay})`
      : 'Trigger States';

    const schema: HaFormSchemaItem[] = [
      {
        name: '',
        type: 'grid',
        schema: [
          {
            name: 'priority',
            label: 'Priority',
            selector: {
              select: {
                mode: 'dropdown',
                options: PRIORITY_OPTIONS,
              },
            },
          },
          {
            name: 'template',
            label: 'Color',
            selector: {
              select: {
                mode: 'dropdown',
                options: SEVERITY_OPTIONS,
              },
            },
          },
        ],
      },
      {
        name: 'entities',
        label: 'Entities to Monitor',
        required: true,
        selector: {
          entity: {
            multiple: true,
          },
        },
      },
      {
        name: '',
        type: 'grid',
        schema: [
          {
            name: 'operator',
            label: 'Condition',
            selector: {
              select: {
                mode: 'dropdown',
                options: OPERATOR_OPTIONS,
              },
            },
          },
          {
            name: 'states',
            label: stateLabel,
            required: true,
            selector: {
              select: {
                multiple: true,
                custom_value: true,
                mode: 'dropdown',
                options: stateOptions,
              },
            },
          },
        ],
      },
      {
        name: '',
        type: 'grid',
        schema: [
          {
            name: 'for',
            label: 'Delay (For)',
            selector: {
              duration: {},
            },
          },
          {
            name: 'chime',
            label: 'Chime',
            selector: {
              select: {
                mode: 'dropdown',
                options: CHIME_OPTIONS,
              },
            },
          },
        ],
      },
      {
        name: '',
        type: 'grid',
        schema: [
          {
            name: 'icon',
            label: `Icon (default: ${defaultIcon})`,
            selector: {
              icon: {
                placeholder: defaultIcon,
              },
            },
          },
          {
            name: 'message',
            label: 'Custom Message (Optional)',
            selector: { text: {} },
          },
        ],
      },
    ];

    this.ruleSchemaCache.set(cacheKey, schema);
    return schema;
  }

  private onDefaultAlertFormChanged(ev: CustomEvent): void {
    ev.stopPropagation();
    if (!this.config) return;
    const value = ev.detail?.value;
    if (!value) return;

    const showDefault = value.show_default_alert !== false;
    const prevKeypad = this.config.default_alert?.keypad || {};
    const nextKeypad: KeypadConfig = {
      ...prevKeypad,
      enabled: value.keypad_enabled !== false,
      arm_delay: Math.max(0, Math.floor(Number(value.keypad_arm_delay ?? prevKeypad.arm_delay ?? 0))),
      chime: normalizeChimeType(value.keypad_chime ?? prevKeypad.chime),
    };
    delete (nextKeypad as any).arm_value;
    delete (nextKeypad as any).away_value;
    delete (nextKeypad as any).disarm_value;

    if (value.keypad_entity && String(value.keypad_entity).trim() !== '') {
      nextKeypad.entity = String(value.keypad_entity).trim();
    } else {
      delete nextKeypad.entity;
    }

    if (value.keypad_arm_script && String(value.keypad_arm_script).trim() !== '') {
      nextKeypad.arm_script = String(value.keypad_arm_script).trim();
    } else {
      delete nextKeypad.arm_script;
    }

    if (value.keypad_away_script && String(value.keypad_away_script).trim() !== '') {
      nextKeypad.away_script = String(value.keypad_away_script).trim();
    } else {
      delete nextKeypad.away_script;
    }
    delete (nextKeypad as any).arm_automation;
    delete (nextKeypad as any).away_automation;

    const nextDefaultAlert: DefaultAlertConfig = {
      ...(this.config.default_alert || {}),
      template: (value.template || 'SECURE') as AlertSeverity,
      message: value.message ?? 'All Secured',
      icon: value.icon || 'mdi:shield-check',
      keypad: nextKeypad,
    };
    delete (nextDefaultAlert as Record<string, unknown>).entity;

    this.emitConfigChanged({
      ...this.config,
      type: this.config.type || 'custom:guardian-alerts-card',
      show_default_alert: showDefault,
      default_alert: nextDefaultAlert,
    });
  }

  private onTriggeredAlarmFormChanged(ev: CustomEvent): void {
    ev.stopPropagation();
    if (!this.config) return;
    const value = ev.detail?.value;
    if (!value) return;

    const prevTriggered = this.config.triggered_alarm || {};
    const prevChime = normalizeChimeType(prevTriggered.chime);
    const nextChime = normalizeChimeType(value.triggered_chime ?? prevChime);
    if (nextChime !== prevChime && nextChime !== 'none') {
      playChime(nextChime);
    }

    const nextTriggered: TriggeredAlarmConfig = {
      ...prevTriggered,
      enabled: value.triggered_enabled !== false,
      template: (value.triggered_template || 'CRITICAL') as AlertSeverity,
      message: value.triggered_message ?? 'Alarm Triggered',
      icon: value.triggered_icon || 'mdi:shield-alert',
      chime: nextChime,
    };

    if (value.triggered_entity && String(value.triggered_entity).trim() !== '') {
      nextTriggered.entity = String(value.triggered_entity).trim();
    } else {
      delete nextTriggered.entity;
    }

    if (value.triggered_disarm_script && String(value.triggered_disarm_script).trim() !== '') {
      nextTriggered.disarm_script = String(value.triggered_disarm_script).trim();
    } else {
      delete nextTriggered.disarm_script;
    }
    delete (nextTriggered as any).disarm_automation;

    this.emitConfigChanged({
      ...this.config,
      type: this.config.type || 'custom:guardian-alerts-card',
      triggered_alarm: nextTriggered,
    });
  }

  private updateTriggeredPasscodes(passcodes: string[]): void {
    if (!this.config) return;
    const prevTriggered = this.config.triggered_alarm || {};
    this.emitConfigChanged({
      ...this.config,
      type: this.config.type || 'custom:guardian-alerts-card',
      triggered_alarm: {
        ...prevTriggered,
        passcodes,
      },
    });
  }

  private addPasscode(): void {
    const existing = this.config?.triggered_alarm?.passcodes || [];
    this.updateTriggeredPasscodes([...existing, '']);
  }

  private updatePasscode(index: number, value: string): void {
    const sanitized = value.replace(/\D/g, '').slice(0, 4);
    const existing = [...(this.config?.triggered_alarm?.passcodes || [])];
    existing[index] = sanitized;
    this.updateTriggeredPasscodes(existing);
  }

  private removePasscode(index: number): void {
    const existing = this.config?.triggered_alarm?.passcodes || [];
    this.updateTriggeredPasscodes(existing.filter((_, i) => i !== index));
  }

  private onRuleFormChanged(index: number, ev: CustomEvent): void {
    ev.stopPropagation();
    if (!this.config) return;
    const value = ev.detail?.value;
    if (!value) return;

    const currentRule = this.config.alerts[index];
    const oldPriority = (currentRule?.priority || 'P2').toUpperCase();
    const newPriority = ((value.priority || oldPriority) as string).toUpperCase() as AlertPriority;

    const oldChime = normalizeChimeType(currentRule?.chime);
    const newChime = normalizeChimeType(value.chime);
    if (newChime !== oldChime && newChime !== 'none') {
      playChime(newChime);
    }

    const updatedAlerts = this.config.alerts.map((rule, i) => {
      if (i !== index) return rule;

      const selectedEntities: string[] = Array.isArray(value.entities)
        ? value.entities.map((e: any) => String(e).trim()).filter(Boolean)
        : typeof value.entities === 'string' && value.entities.trim() !== ''
          ? [value.entities.trim()]
          : [];

      const selectedStates: string[] = Array.isArray(value.states)
        ? value.states.map((s: any) => String(s).trim()).filter(Boolean)
        : value.states !== undefined && String(value.states).trim() !== ''
          ? [String(value.states).trim()]
          : [];

      const updated: AlertRule = {
        ...rule,
        priority: newPriority,
        operator: (value.operator || rule.operator || 'equals') as StateOperator,
        state: selectedStates.length === 1 ? selectedStates[0] : selectedStates,
        template: ((value.template || rule.template || 'INFO') as string).toUpperCase() as AlertSeverity,
        message: value.message ?? rule.message ?? '',
      };

      if (selectedEntities.length === 1) {
        updated.entity = selectedEntities[0];
        delete updated.entities;
      } else {
        updated.entities = selectedEntities;
        delete updated.entity;
      }

      delete updated.states;

      if (value.for && !this.isZeroDuration(value.for)) {
        updated.for = {
          hours: Number(value.for.hours || 0),
          minutes: Number(value.for.minutes || 0),
          seconds: Number(value.for.seconds || 0),
        };
      } else {
        delete updated.for;
        delete updated.duration;
      }

      if (newChime !== 'none') {
        updated.chime = newChime;
      } else {
        delete updated.chime;
      }

      if (value.icon && value.icon.trim() !== '') {
        updated.icon = value.icon.trim();
      } else {
        delete updated.icon;
      }

      return updated;
    });

    // If priority changed, automatically reorder the rules list based on P1..P4 and keep this rule expanded
    let finalAlerts = updatedAlerts;
    if (newPriority !== oldPriority) {
      const { sorted, newActiveIndex } = this.sortAlertsByPriority(updatedAlerts, index);
      finalAlerts = sorted;
      this.expandedRuleIndex = newActiveIndex;
    }

    this.emitConfigChanged({
      ...this.config,
      type: this.config.type || 'custom:guardian-alerts-card',
      alerts: finalAlerts,
    });
  }

  private addRule(): void {
    if (!this.config) return;
    const existing = this.config.alerts || [];
    const newRule: AlertRule = {
      priority: 'P2',
      entities: [],
      state: [],
      operator: 'equals',
      template: 'WARNING',
      chime: 'none',
      message: '',
    };

    const combined = [...existing, newRule];
    const { sorted, newActiveIndex } = this.sortAlertsByPriority(combined, combined.length - 1);
    this.expandedRuleIndex = newActiveIndex;

    this.emitConfigChanged({
      ...this.config,
      type: this.config.type || 'custom:guardian-alerts-card',
      alerts: sorted,
    });
  }

  private removeRule(index: number, ev: Event): void {
    ev.stopPropagation();
    if (!this.config) return;
    const nextAlerts = this.config.alerts.filter((_, i) => i !== index);
    if (this.expandedRuleIndex === index) {
      this.expandedRuleIndex = nextAlerts.length > 0 ? 0 : null;
    } else if (this.expandedRuleIndex !== null && this.expandedRuleIndex > index) {
      this.expandedRuleIndex -= 1;
    }
    this.emitConfigChanged({
      ...this.config,
      type: this.config.type || 'custom:guardian-alerts-card',
      alerts: nextAlerts,
    });
  }

  private renderExpansionPanel(options: {
    index: number;
    isOpen: boolean;
    icon: string;
    iconColorVar?: string;
    badge?: string;
    badgeClass?: string;
    title: string;
    subtitle?: string;
    actions?: unknown;
    content: unknown;
  }) {
    const {
      index,
      isOpen,
      icon,
      iconColorVar,
      badge,
      badgeClass,
      title,
      subtitle,
      actions,
      content,
    } = options;

    const headerContent = html`
      <div slot="header" class="panel-header">
        <ha-icon
          class="panel-icon"
          .icon=${icon}
          style=${iconColorVar ? `color: ${iconColorVar};` : ''}
        ></ha-icon>
        <div class="panel-header-text">
          <div class="panel-title-row">
            ${badge ? html`<span class="priority-badge ${badgeClass || ''}">${badge}</span>` : nothing}
            <span class="panel-title">${title}</span>
          </div>
          ${subtitle ? html`<span class="panel-subtitle">${subtitle}</span>` : nothing}
        </div>
        ${actions
          ? html`<div class="panel-actions" @click=${(ev: Event) => ev.stopPropagation()}>${actions}</div>`
          : nothing}
      </div>
    `;

    if (customElements.get('ha-expansion-panel')) {
      return html`
        <ha-expansion-panel
          outlined
          .expanded=${isOpen}
          @expanded-changed=${(ev: CustomEvent) => {
            const nextExpanded = Boolean(ev.detail?.expanded);
            if (nextExpanded && this.expandedRuleIndex !== index) {
              this.expandedRuleIndex = index;
            } else if (!nextExpanded && this.expandedRuleIndex === index) {
              this.expandedRuleIndex = null;
            }
          }}
        >
          ${headerContent}
          <div class="panel-content">${isOpen ? content : nothing}</div>
        </ha-expansion-panel>
      `;
    }

    return html`
      <div class="ha-panel ${isOpen ? 'expanded' : ''}">
        <div class="ha-panel-header" @click=${() => this.toggleAccordion(index)}>
          ${headerContent}
          <ha-icon
            class="ha-panel-chevron ${isOpen ? 'open' : ''}"
            icon="mdi:chevron-down"
          ></ha-icon>
        </div>
        ${isOpen ? html`<div class="panel-content ha-panel-body">${content}</div>` : nothing}
      </div>
    `;
  }

  private renderDeleteIconButton(title: string, onClick: (ev: Event) => void) {
    if (customElements.get('ha-icon-button')) {
      return html`
        <ha-icon-button
          class="delete-icon-btn"
          .label=${title}
          title=${title}
          @click=${onClick}
        >
          <ha-icon icon="mdi:delete-outline"></ha-icon>
        </ha-icon-button>
      `;
    }
    return html`
      <button
        type="button"
        class="ha-icon-btn delete-icon-btn"
        title=${title}
        aria-label=${title}
        @click=${onClick}
      >
        <ha-icon icon="mdi:delete-outline"></ha-icon>
      </button>
    `;
  }

  protected render() {
    if (!this.config) return nothing;

    const showDefault = this.config.show_default_alert !== false;
    const keypadCfg = this.config.default_alert?.keypad;
    const keypadEnabled = keypadCfg?.enabled !== false;
    const isDefaultOpen = this.expandedRuleIndex === -1;
    const defaultAlertData = {
      show_default_alert: showDefault,
      message: this.config.default_alert?.message ?? 'All Secured',
      template: (this.config.default_alert?.template || 'SECURE').toUpperCase(),
      icon: this.config.default_alert?.icon || 'mdi:shield-check',
      keypad_enabled: keypadEnabled,
      keypad_arm_script: keypadCfg?.arm_script || '',
      keypad_away_script: keypadCfg?.away_script || '',
      keypad_entity: keypadCfg?.entity || '',
      keypad_arm_delay: Math.max(0, Math.floor(Number(keypadCfg?.arm_delay ?? 0))),
      keypad_chime: normalizeChimeType(keypadCfg?.chime),
    };

    const triggeredCfg = this.config.triggered_alarm;
    const triggeredEnabled = triggeredCfg?.enabled !== false;
    const passcodes = triggeredCfg?.passcodes || [];
    const isTriggeredOpen = this.expandedRuleIndex === -2;
    const triggeredAlarmData = {
      triggered_enabled: triggeredEnabled,
      triggered_disarm_script: triggeredCfg?.disarm_script || '',
      triggered_entity: triggeredCfg?.entity || '',
      triggered_message: triggeredCfg?.message ?? 'Alarm Triggered',
      triggered_template: (triggeredCfg?.template || 'CRITICAL').toUpperCase(),
      triggered_icon: triggeredCfg?.icon || 'mdi:shield-alert',
      triggered_chime: normalizeChimeType(triggeredCfg?.chime),
    };

    const defaultSubtitleParts = [showDefault ? 'Enabled' : 'Disabled'];
    if (showDefault && keypadEnabled) {
      defaultSubtitleParts.push(
        keypadCfg?.arm_script ? `Arm: ${keypadCfg.arm_script}` : 'Keypad enabled'
      );
    }

    const triggeredSubtitleParts = [triggeredEnabled ? 'Enabled' : 'Disabled'];
    if (triggeredEnabled && triggeredCfg?.disarm_script) {
      triggeredSubtitleParts.push(`Disarm: ${triggeredCfg.disarm_script}`);
    }

    const overallData = {
      theme: normalizeCardTheme(this.config.theme),
      show_last_changed: this.config.show_last_changed !== false,
    };

    return html`
      <div class="editor-container">
        <!-- Overall Card Configuration -->
        <div class="section-label">Overall</div>
        <div class="overall-card">
          <ha-form
            .hass=${this.hass}
            .data=${overallData}
            .schema=${this.overallSchema}
            .computeLabel=${this.computeLabel}
            .computeHelper=${this.computeHelper}
            @value-changed=${(ev: CustomEvent) => this.onOverallFormChanged(ev)}
          ></ha-form>
        </div>

        <div class="section-label">Security &amp; Alarm</div>
        <!-- Default "All Secured" Rule Card (Collapsible) -->
        ${this.renderExpansionPanel({
          index: -1,
          isOpen: isDefaultOpen,
          icon: defaultAlertData.icon || 'mdi:shield-check',
          iconColorVar: 'var(--success-color, #22c55e)',
          badge: 'DEFAULT',
          badgeClass: 'badge-secure',
          title: defaultAlertData.message || 'All Secured',
          subtitle: defaultSubtitleParts.join(' · '),
          content: html`
            <ha-form
              .hass=${this.hass}
              .data=${defaultAlertData}
              .schema=${this.getDefaultAlertSchema(showDefault, keypadEnabled)}
              .computeLabel=${this.computeLabel}
              .computeHelper=${this.computeHelper}
              @value-changed=${(ev: CustomEvent) => this.onDefaultAlertFormChanged(ev)}
            ></ha-form>
          `,
        })}

        <!-- Triggered Alarm Disarm Card (Collapsible) -->
        ${this.renderExpansionPanel({
          index: -2,
          isOpen: isTriggeredOpen,
          icon: triggeredAlarmData.triggered_icon || 'mdi:shield-alert',
          iconColorVar: 'var(--error-color, #ef4444)',
          badge: 'TRIGGERED',
          badgeClass: 'badge-triggered',
          title: triggeredAlarmData.triggered_message || 'Alarm Triggered',
          subtitle: triggeredSubtitleParts.join(' · '),
          content: html`
            <ha-form
              .hass=${this.hass}
              .data=${triggeredAlarmData}
              .schema=${this.getTriggeredAlarmSchema(triggeredEnabled)}
              .computeLabel=${this.computeLabel}
              .computeHelper=${this.computeHelper}
              @value-changed=${(ev: CustomEvent) => this.onTriggeredAlarmFormChanged(ev)}
            ></ha-form>

            ${triggeredEnabled
              ? html`
                  <div class="passcodes-section">
                    <div class="passcodes-header">
                      <div class="passcodes-title-group">
                        <span class="passcodes-title">Disarm Passcodes</span>
                        <span class="passcodes-hint">
                          Optional local passcodes (numbers only, max 4 digits) required to disarm. Leave empty to disarm without a card passcode.
                        </span>
                      </div>
                      <div class="passcodes-header-actions">
                        <button
                          type="button"
                          class="ha-action-btn"
                          @click=${() => (this.revealPasscodes = !this.revealPasscodes)}
                        >
                          <ha-icon icon=${this.revealPasscodes ? 'mdi:eye-off' : 'mdi:eye'}></ha-icon>
                          <span>${this.revealPasscodes ? 'Hide' : 'Show'}</span>
                        </button>
                        <button
                          type="button"
                          class="ha-action-btn primary"
                          @click=${() => this.addPasscode()}
                        >
                          <ha-icon icon="mdi:plus"></ha-icon>
                          <span>Add Passcode</span>
                        </button>
                      </div>
                    </div>

                    ${passcodes.length > 0
                      ? html`
                          <div class="passcodes-list">
                            ${passcodes.map(
                              (code, idx) => html`
                                <div class="passcode-row">
                                  <input
                                    class="passcode-input"
                                    type=${this.revealPasscodes ? 'text' : 'password'}
                                    inputmode="numeric"
                                    pattern="[0-9]*"
                                    maxlength="4"
                                    placeholder="4-digit PIN #${idx + 1}"
                                    .value=${code}
                                    @input=${(ev: Event) => {
                                      const input = ev.target as HTMLInputElement;
                                      const sanitized = input.value.replace(/\D/g, '').slice(0, 4);
                                      if (input.value !== sanitized) {
                                        input.value = sanitized;
                                      }
                                      this.updatePasscode(idx, sanitized);
                                    }}
                                  />
                                  ${this.renderDeleteIconButton('Remove passcode', () => this.removePasscode(idx))}
                                </div>
                              `
                            )}
                          </div>
                        `
                      : nothing}
                  </div>
                `
              : nothing}
          `,
        })}

        <div class="section-header-row">
          <div class="section-label">Alert Rules (${this.config.alerts.length})</div>
        </div>
        <!-- Collapsible Alert Rules List (Only 1 open at a time) -->
        ${this.config.alerts.map((rule, index) => {
          const isOpen = this.expandedRuleIndex === index;
          const priority = (rule.priority || 'P2').toUpperCase();
          const { severity: tpl } = resolveThemeAndSeverity(
            this.config?.theme,
            rule.template || rule.severity
          );
          const selectedEntities = this.normalizeRuleEntities(rule);
          const selectedStates = this.normalizeRuleStates(rule);
          const chime = normalizeChimeType(rule.chime);

          const firstEntity = selectedEntities[0];
          const entityStateObj = firstEntity ? this.hass?.states?.[firstEntity] : undefined;
          const firstEntityName =
            entityStateObj?.attributes?.friendly_name || firstEntity || `Alert Rule #${index + 1}`;
          const unit = entityStateObj?.attributes?.unit_of_measurement;
          const liveStateDisplay =
            entityStateObj?.state !== undefined
              ? `${entityStateObj.state}${unit ? ` ${unit}` : ''}`
              : undefined;

          const ruleFormData = {
            priority,
            entities: selectedEntities,
            operator: rule.operator || 'equals',
            states: selectedStates,
            for: this.normalizeDurationObject(rule.for ?? rule.duration),
            template: tpl.name,
            chime,
            icon: rule.icon || '',
            message: rule.message || '',
          };

          const entitiesSummary =
            selectedEntities.length === 0
              ? 'No entity selected'
              : selectedEntities.length === 1
                ? selectedEntities[0]
                : `${selectedEntities[0]} +${selectedEntities.length - 1} more`;

          const subtitleParts = [entitiesSummary];
          if (selectedStates.length > 0) subtitleParts.push(`[${selectedStates.join(', ')}]`);
          if (chime !== 'none') subtitleParts.push(`Chime: ${chime}`);

          const severityColorVar =
            tpl.name === 'CRITICAL'
              ? 'var(--error-color, #ef4444)'
              : tpl.name === 'WARNING'
                ? 'var(--warning-color, #f59e0b)'
                : tpl.name === 'SECURE'
                  ? 'var(--success-color, #22c55e)'
                  : 'var(--info-color, #03a9f4)';

          const colorLabel = tpl.name === 'SECURE' ? 'GREEN' : tpl.name;

          return this.renderExpansionPanel({
            index,
            isOpen,
            icon: rule.icon?.trim() || tpl.defaultIcon,
            iconColorVar: severityColorVar,
            badge: priority,
            badgeClass: `priority-${priority.toLowerCase()}`,
            title: `${firstEntityName} · ${colorLabel}`,
            subtitle: subtitleParts.join(' · '),
            actions: this.renderDeleteIconButton('Remove rule', (ev: Event) => this.removeRule(index, ev)),
            content: html`
              <ha-form
                .hass=${this.hass}
                .data=${ruleFormData}
                .schema=${this.getRuleSchema(
                  selectedEntities,
                  tpl.defaultIcon,
                  selectedStates,
                  liveStateDisplay
                )}
                .computeLabel=${this.computeLabel}
                .computeHelper=${this.computeHelper}
                @value-changed=${(ev: CustomEvent) => this.onRuleFormChanged(index, ev)}
              ></ha-form>
            `,
          });
        })}

        <div class="editor-footer">
          ${customElements.get('ha-button')
            ? html`
                <ha-button appearance="filled" @click=${() => this.addRule()}>
                  <ha-icon slot="start" icon="mdi:plus"></ha-icon>
                  Add Alert Rule
                </ha-button>
              `
            : html`
                <button type="button" class="ha-btn-primary" @click=${() => this.addRule()}>
                  <ha-icon icon="mdi:plus"></ha-icon>
                  <span>Add Alert Rule</span>
                </button>
              `}
        </div>
      </div>
    `;
  }

  static styles = css`
    :host {
      display: block;
      color: var(--primary-text-color);
      font-family: var(--ha-font-family-body, var(--mdc-typography-font-family, inherit));
    }

    .editor-container {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding: 4px 0;
    }

    .section-header-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 6px;
    }

    .section-label {
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--secondary-text-color);
      padding: 4px 2px 0 2px;
    }

    .overall-card {
      padding: 12px 14px;
      border-radius: var(--ha-card-border-radius, 12px);
      border: 1px solid var(--outline-color, var(--divider-color, rgba(0, 0, 0, 0.12)));
      background: var(--ha-card-background, var(--card-background-color, transparent));
    }

    ha-expansion-panel {
      --expansion-panel-summary-padding: 0 12px;
      --expansion-panel-content-padding: 0;
      border-radius: var(--ha-card-border-radius, 12px);
      background: var(--ha-card-background, var(--card-background-color, transparent));
    }

    .ha-panel {
      background: var(--ha-card-background, var(--card-background-color, transparent));
      border: 1px solid var(--outline-color, var(--divider-color, rgba(0, 0, 0, 0.12)));
      border-radius: var(--ha-card-border-radius, 12px);
      overflow: hidden;
      transition: border-color 0.2s ease;
    }

    .ha-panel.expanded {
      border-color: var(--primary-color);
    }

    .ha-panel-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px 12px;
      cursor: pointer;
      user-select: none;
      gap: 8px;
    }

    .ha-panel-header:hover {
      background: color-mix(in srgb, var(--primary-text-color) 4%, transparent);
    }

    .ha-panel-chevron {
      color: var(--secondary-text-color);
      transition: transform 0.2s ease;
      flex-shrink: 0;
    }

    .ha-panel-chevron.open {
      transform: rotate(180deg);
    }

    .panel-header {
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 0;
      flex: 1;
      padding: 8px 0;
    }

    .panel-icon {
      color: var(--secondary-text-color);
      flex-shrink: 0;
      --mdc-icon-size: 22px;
    }

    .panel-header-text {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
      flex: 1;
    }

    .panel-title-row {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }

    .panel-title {
      font-weight: 500;
      font-size: 14px;
      line-height: 20px;
      color: var(--primary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .panel-subtitle {
      font-size: 12px;
      line-height: 16px;
      color: var(--secondary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .panel-actions {
      display: flex;
      align-items: center;
      flex-shrink: 0;
    }

    .panel-content {
      padding: 8px 16px 16px 16px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .ha-panel-body {
      border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      padding-top: 14px;
    }

    .priority-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.03em;
      flex-shrink: 0;
    }

    .priority-p1,
    .badge-triggered {
      background: color-mix(in srgb, var(--error-color, #db4437) 14%, transparent);
      color: var(--error-color, #db4437);
    }

    .priority-p2 {
      background: color-mix(in srgb, var(--warning-color, #ffa600) 16%, transparent);
      color: var(--warning-color, #d97706);
    }

    .priority-p3 {
      background: color-mix(in srgb, var(--info-color, #03a9f4) 14%, transparent);
      color: var(--info-color, #03a9f4);
    }

    .priority-p4 {
      background: color-mix(in srgb, var(--secondary-text-color) 14%, transparent);
      color: var(--secondary-text-color);
    }

    .badge-secure {
      background: color-mix(in srgb, var(--success-color, #43a047) 14%, transparent);
      color: var(--success-color, #43a047);
    }

    .delete-icon-btn {
      color: var(--secondary-text-color);
      --mdc-icon-button-size: 36px;
      --mdc-icon-size: 20px;
    }

    .delete-icon-btn:hover {
      color: var(--error-color, #db4437);
    }

    .ha-icon-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      padding: 0;
      border: none;
      border-radius: 50%;
      background: transparent;
      cursor: pointer;
      color: var(--secondary-text-color);
      transition: background-color 0.15s ease, color 0.15s ease;
    }

    .ha-icon-btn:hover {
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    }

    .editor-footer {
      display: flex;
      justify-content: flex-start;
      padding-top: 4px;
    }

    .ha-btn-primary {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      cursor: pointer;
      border: none;
      border-radius: var(--ha-button-border-radius, 20px);
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #ffffff);
      padding: 8px 16px;
      font-size: 14px;
      font-weight: 500;
      font-family: inherit;
      transition: filter 0.15s ease;
    }

    .ha-btn-primary:hover {
      filter: brightness(1.06);
    }

    .ha-btn-primary ha-icon {
      --mdc-icon-size: 18px;
    }

    .ha-action-btn {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      cursor: pointer;
      background: transparent;
      color: var(--primary-text-color);
      border: 1px solid var(--outline-color, var(--divider-color, rgba(0, 0, 0, 0.16)));
      border-radius: 16px;
      padding: 4px 10px;
      font-size: 12px;
      font-weight: 500;
      font-family: inherit;
      transition: background-color 0.15s ease;
    }

    .ha-action-btn:hover {
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }

    .ha-action-btn.primary {
      color: var(--primary-color, #03a9f4);
      border-color: color-mix(in srgb, var(--primary-color, #03a9f4) 40%, transparent);
    }

    .ha-action-btn.primary:hover {
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 10%, transparent);
    }

    .ha-action-btn ha-icon {
      --mdc-icon-size: 16px;
    }

    .passcodes-section {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding: 12px;
      border-radius: var(--ha-card-border-radius, 8px);
      background: var(--secondary-background-color, color-mix(in srgb, var(--primary-text-color) 4%, transparent));
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    }

    .passcodes-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
    }

    .passcodes-title-group {
      display: flex;
      flex-direction: column;
      gap: 2px;
      flex: 1;
      min-width: 180px;
    }

    .passcodes-title {
      font-size: 14px;
      font-weight: 500;
      color: var(--primary-text-color);
    }

    .passcodes-hint {
      font-size: 12px;
      color: var(--secondary-text-color);
    }

    .passcodes-header-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .passcodes-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .passcode-row {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .passcode-input {
      flex: 1;
      padding: 8px 12px;
      border-radius: 4px;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
      background: var(--card-background-color, var(--primary-background-color, transparent));
      color: var(--primary-text-color);
      font-size: 14px;
      font-family: inherit;
    }

    .passcode-input:focus {
      outline: none;
      border-color: var(--primary-color, #03a9f4);
    }
  `;
}
