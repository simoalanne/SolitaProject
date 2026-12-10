import type { Configuration } from "../../shared/schema.ts";
import type { TranslationKey } from "../i18n/translations.ts";
import { useTranslation } from "../i18n/useTranslation.tsx";
import Collapsible from "./Collapsible.tsx";
import Slider from "./Slider.tsx";
import ToggleButton from "./ToggleButton.tsx";

export type ConfigPath = (string | number)[];
export type ResettableSection = "financialRisk" | "fundingHistory" | "weights";

type SharedProps = {
  defaults?: Configuration;
  updateConfig: (path: ConfigPath, value: unknown) => void;
};

type ConfigSliderProps = SharedProps & {
  path: ConfigPath;
  labelKey: string;
  value: number;
  min: number;
  max: number;
  step: number;
  type: "decimal" | "integer";
  readonly?: boolean;
};

const ConfigSlider = ({
  path,
  labelKey,
  defaults,
  updateConfig,
  readonly = false,
  ...slider
}: ConfigSliderProps) => {
  const { t } = useTranslation();
  const tooltipKey = `${labelKey}.tooltip`;
  const tooltip = t(tooltipKey as TranslationKey);
  const defaultValue = path.reduce((obj: any, key) => obj?.[key], defaults);

  return (
    <Slider
      {...slider}
      label={t(labelKey as TranslationKey)}
      tooltip={tooltip === tooltipKey ? undefined : tooltip}
      defaultValue={typeof defaultValue === "number" ? defaultValue : undefined}
      onChange={(value) => updateConfig(path, value)}
      readonly={readonly}
    />
  );
};

type RuleGroupProps = SharedProps & {
  section: "financialRisk" | "fundingHistory";
  configuration: Configuration;
};

const RuleGroup = ({ section, configuration, ...shared }: RuleGroupProps) => {
  const { t } = useTranslation();

  return Object.entries(configuration[section]).map(([ruleKey, rule]) => {
    const path = [section, ruleKey];
    const isReadonly = (field: NonNullable<typeof rule.readonlyFields>[number]) =>
      rule.readonlyFields?.includes(field) ?? false;

    return (
      <div className="config-rule" key={ruleKey}>
        <div className="rule-header">
          <h4 className="rule-title">{t(path.join(".") as TranslationKey)}</h4>
          {!isReadonly("perform") && (
            <div className="rule-toggle">
              <span className="rule-toggle-label">{t("in_use_question")}</span>
              <ToggleButton
                value={rule.perform}
                onToggle={(value) => shared.updateConfig([...path, "perform"], value)}
              />
            </div>
          )}
        </div>

        {rule.perform && (
          <div className="rule-params">
            {Object.entries(rule.params ?? {}).map(([paramKey, param], index) => (
              <ConfigSlider
                key={paramKey}
                {...shared}
                {...param.slider}
                path={[...path, "params", paramKey, "value"]}
                labelKey={[...path, paramKey].join(".")}
                value={param.value}
                type={param.type}
                readonly={isReadonly(`params.${index}` as "params.0")}
              />
            ))}
            {!isReadonly("weight") && (
              <ConfigSlider
                {...shared}
                {...configuration.shared.weightSlider}
                path={[...path, "weight"]}
                labelKey="weight"
                value={rule.weight}
                type="integer"
              />
            )}
          </div>
        )}
      </div>
    );
  });
};

type WeightsGroupProps = SharedProps & {
  group: "company" | "project";
  configuration: Configuration;
};

const WeightsGroup = ({ group, configuration, ...shared }: WeightsGroupProps) => {
  const { t } = useTranslation();

  return (
    <div className="weights-group">
      <h4>{t(`${group}_related_weights`)}</h4>
      {Object.entries(configuration.weights[group]).map(([key, value]) => (
        <ConfigSlider
          key={key}
          {...shared}
          {...configuration.shared.weightSlider}
          path={["weights", group, key]}
          labelKey={["weights", group, key].join(".")}
          value={value}
          type="integer"
        />
      ))}
    </div>
  );
};

type Props = SharedProps & {
  configuration?: Configuration;
  onResetSection: (section: ResettableSection) => void;
};

const AdvancedFormConfiguration = ({ configuration, onResetSection, ...shared }: Props) => {
  const { t } = useTranslation();

  // Config is loaded async so wait till it's available
  if (!configuration) return null;

  const resetButton = (section: ResettableSection) => (
    <button type="button" onClick={() => onResetSection(section)} style={{ marginBottom: 20 }}>
      {t("reset_to_defaults")}
    </button>
  );

  return (
    <div className="advanced-form-configuration">
      <Collapsible label={t("show_advanced_configuration")}>
        <Collapsible label={t("financial_risk_analysis")}>
          <br />
          {resetButton("financialRisk")}
          <RuleGroup section="financialRisk" configuration={configuration} {...shared} />
          <br />
        </Collapsible>

        <Collapsible label={t("funding_history_analysis")}>
          <br />
          {resetButton("fundingHistory")}
          <RuleGroup section="fundingHistory" configuration={configuration} {...shared} />
          <br />
        </Collapsible>

        <Collapsible label={t("weights_configuration")}>
          <br />
          {resetButton("weights")}
          <WeightsGroup group="company" configuration={configuration} {...shared} />
          <WeightsGroup group="project" configuration={configuration} {...shared} />
        </Collapsible>
        <br />
      </Collapsible>
    </div>
  );
};

export default AdvancedFormConfiguration;
