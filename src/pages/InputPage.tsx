import { Minus, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  businessIdSchema,
  type Company,
  type CompanySuggestion,
  type Configuration,
  type ErrorCode,
  fieldsMetadata,
  maxFundingRequestRatioToBudget,
  type ProjectInput,
  ProjectInputSchema,
  type ProjectOutput,
  validateInput,
} from "../../shared/schema.ts";
import AdvancedFormConfiguration, {
  type ConfigPath,
} from "../components/AdvancedFormConfiguration.tsx";
import AutoCompleteInput from "../components/AutoCompleteInput.tsx";
import FinancialDataInput from "../components/FinancialDataInput.tsx";
import ToggleButton from "../components/ToggleButton.tsx";
import { useTranslation } from "../i18n/useTranslation.tsx";
import OutputPage from "./OutputPage.tsx";
import "../styles/base.css";
import "../styles/inputPage.css";

type Path = (string | number)[];

const newCompany = (): Company => ({
  businessId: "",
  budget: 0,
  requestedFunding: 0,
  projectRoleDescription: "",
  isStartupOrRDDriven: false,
});

/** Returns a copy of the object with the value at the path replaced. */
const setIn = <T,>(obj: T, path: Path, value: unknown): T => {
  const copy = structuredClone(obj);
  const parent = path.slice(0, -1).reduce((o: any, key) => o[key], copy);
  parent[path.at(-1)!] = value;
  return copy;
};

const isBusinessId = (value: string) => businessIdSchema.safeParse(value).success;

const InputPage = () => {
  const { t } = useTranslation();
  const [form, setForm] = useState<ProjectInput>(() => ({
    consortium: [newCompany()],
    generalDescription: "",
  }));
  const [defaults, setDefaults] = useState<Configuration>();
  const [focusedField, setFocusedField] = useState<string>();
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState<ProjectOutput>();
  const [suggestions, setSuggestions] = useState<CompanySuggestion[]>([]);
  // Companies picked from the suggestions, used to show the name next to the business ID
  const [pickedCompanies, setPickedCompanies] = useState<CompanySuggestion[]>([]);

  useEffect(() => {
    (async () => {
      const response = await fetch("/api/config");
      if (!response.ok) return;
      const config: Configuration = await response.json();
      setDefaults(config);
      setForm((prev) => ({ ...prev, configuration: config }));
    })();
  }, []);

  // Suggestions are fetched once the user has stopped typing for a moment
  const suggestionTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(suggestionTimer.current), []);

  const fetchSuggestions = (input: string) => {
    clearTimeout(suggestionTimer.current);
    suggestionTimer.current = setTimeout(async () => {
      if (input.length < 3) return setSuggestions([]);
      const response = await fetch(
        isBusinessId(input)
          ? `/api/companies/by-business-id?businessId=${encodeURIComponent(input)}`
          : `/api/companies/autocomplete?partialName=${encodeURIComponent(input)}&limit=5`,
      );
      setSuggestions(response.ok ? (await response.json()).companies : []);
    }, 300);
  };

  const errorMessage = (code: ErrorCode) =>
    t(`error_${code}`, { percent: maxFundingRequestRatioToBudget * 100 });

  // Field path joined with '.' -> message of the field's first error
  const errors: Record<string, string> = Object.fromEntries(
    validateInput(form, ProjectInputSchema).errors?.map((e) => [
      e.path.join("."),
      errorMessage(e.errorCodes[0]),
    ]) ?? [],
  );

  const updateForm = (path: Path, value: unknown) => setForm((prev) => setIn(prev, path, value));

  /** Props that make the field show its error while it's focused. */
  const fieldProps = (path: Path, className = "") => {
    const key = path.join(".");
    return {
      className: errors[key] ? `${className} input-error`.trim() : className,
      onFocus: () => setFocusedField(key),
      onBlur: () => setFocusedField(undefined),
    };
  };

  const focusedError = (path: Path) => {
    const key = path.join(".");
    return focusedField === key && errors[key] && <p className="error-text">{errors[key]}</p>;
  };

  const handleSubmit = async () => {
    if (Object.keys(errors).length > 0) return;
    setLoading(true);
    try {
      const response = await fetch("/api/assess", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error(`API error: ${response.statusText}`);
      setOutput(await response.json());
    } catch (error) {
      console.error("Assessment failed:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loader">
        <div className="spinner" />
        <p>{t("processing_input")}</p>
      </div>
    );
  }
  if (output) return <OutputPage output={output} />;

  return (
    <div className="form-wrapper">
      <h2>{t("input_title")}</h2>
      <div className="form">
        <div className="inputs-grid">
          <div className="input-box desc-box">
            <textarea
              {...fieldProps(["generalDescription"], "desc-textarea")}
              aria-label="description box"
              id="desc-input"
              value={form.generalDescription}
              onChange={(e) => updateForm(["generalDescription"], e.target.value)}
              placeholder={t("project_description_placeholder", {
                min: fieldsMetadata.generalDescription.min,
              })}
            />
            {focusedError(["generalDescription"])}
          </div>
        </div>
        <div className="inputs-grid-copies-container">
          {form.consortium.map((company, index) => {
            const path = (field: keyof Company) => ["consortium", index, field];
            const businessIdError = errors[path("businessId").join(".")];
            const pickedName = pickedCompanies.find(
              (c) => c.businessId === company.businessId,
            )?.name;

            return (
              <div className="inputs-grid" key={index}>
                <div className="input-box memberID">
                  <AutoCompleteInput
                    value={company.businessId}
                    onChange={(value) => {
                      updateForm(path("businessId"), value);
                      fetchSuggestions(value);
                    }}
                    onSuggestionClick={(suggestionIndex) => {
                      const picked = suggestions[suggestionIndex];
                      updateForm(path("businessId"), picked.businessId);
                      updateForm(path("displayName"), picked.name);
                      setPickedCompanies((prev) => [...prev, picked]);
                      setSuggestions([]);
                    }}
                    suggestions={suggestions.map((s) => `${s.businessId} - ${s.name}`)}
                    placeholder={t("business_id_or_company_name")}
                    valueValidated={pickedName !== undefined}
                    companyNameSuffix={pickedName}
                  />
                  {/* The only useful error to show here because of the autocomplete */}
                  {businessIdError === errorMessage("BUSINESS_IDS_NOT_UNIQUE") && (
                    <p className="error-text">{businessIdError}</p>
                  )}
                </div>

                <div className="input-box">
                  <input
                    {...fieldProps(path("budget"))}
                    aria-label="budget-input"
                    type="number"
                    value={company.budget || ""}
                    onChange={(e) => updateForm(path("budget"), Number(e.target.value))}
                    placeholder={t("project_budget_placeholder", {
                      min: fieldsMetadata.budget.min,
                    })}
                  />
                  {focusedError(path("budget"))}
                </div>
                <div className="input-box">
                  <input
                    {...fieldProps(path("requestedFunding"))}
                    aria-label="funding-input"
                    type="number"
                    value={company.requestedFunding || ""}
                    onChange={(e) => updateForm(path("requestedFunding"), Number(e.target.value))}
                    placeholder={t("requested_funding_placeholder", {
                      min: fieldsMetadata.requestedFunding.min,
                    })}
                  />
                  {focusedError(path("requestedFunding"))}
                </div>
                <div className="input-box desc-box">
                  <textarea
                    {...fieldProps(path("projectRoleDescription"), "desc-textarea")}
                    aria-label="project-desc-input"
                    value={company.projectRoleDescription}
                    onChange={(e) => updateForm(path("projectRoleDescription"), e.target.value)}
                    placeholder={t("description_placeholder", {
                      min: fieldsMetadata.projectRoleDescription.min,
                    })}
                  />
                  {focusedError(path("projectRoleDescription"))}
                </div>
                <div className="financial-data-container">
                  <ToggleButton
                    label={t("is_startup_or_rd_driven")}
                    value={company.isStartupOrRDDriven}
                    onToggle={(value) => updateForm(path("isStartupOrRDDriven"), value)}
                  />
                  <FinancialDataInput
                    businessId={isBusinessId(company.businessId) ? company.businessId : undefined}
                    isSynced={!!company.financialData}
                    onSyncToForm={(data) => updateForm(path("financialData"), data)}
                  />
                </div>
                <div className="kauppalehti-container">
                  {index > 0 && (
                    <button
                      aria-label="del-btn"
                      id="del-btn"
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          consortium: prev.consortium.filter((_, i) => i !== index),
                        }))
                      }
                    >
                      <Minus size={24} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
          <button
            type="button"
            id="add-btn"
            aria-label="add-btn"
            onClick={() =>
              setForm((prev) => ({ ...prev, consortium: [...prev.consortium, newCompany()] }))
            }
          >
            <Plus size={24} />
          </button>
        </div>
        <br />
        <AdvancedFormConfiguration
          configuration={form.configuration}
          defaults={defaults}
          updateConfig={(path: ConfigPath, value) => updateForm(["configuration", ...path], value)}
          onResetSection={(section) => updateForm(["configuration", section], defaults?.[section])}
        />
        <br />
      </div>
      <div className="submit-button-container">
        <button id="submit-btn" type="submit" onClick={handleSubmit} aria-label="submit-btn">
          {t("submit")}
        </button>
      </div>
    </div>
  );
};

export default InputPage;
