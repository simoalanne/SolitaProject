// Moved from src/frontend/src/components/PlaceHolderInput.tsx
// It will be decided later whether InputPage and OutputPage remain in pages/ or move to components/
import { useState, useEffect } from "react";
import {
  type ProjectOutput,
  type ProjectInput,
  ProjectInputSchema,
  validateInput,
  type Company,
  type ErrorCode,
  businessIdSchema,
  fieldsMetadata,
  maxFundingRequestRatioToBudget,
} from "../../shared/schema.ts";
import React from "react";
import Loader from "../components/Loader.tsx";
import PlaceHolderOutput from "./OutputPage.tsx";
import "../styles/base.css";
import "../styles/inputPage.css";
import { useTranslation } from "../i18n/useTranslation.tsx";
import { useDebouncedCallback } from "use-debounce";
import AutoCompleteInput from "../components/AutoCompleteInput.tsx";
import AdvancedFormConfiguration from "../components/AdvancedFormConfiguration.tsx";
import { Plus, Minus } from "lucide-react";
import ToggleButton from "../components/ToggleButton.tsx";
import FinancialDataInput from "../components/FinancialDataInput.tsx";

const PlaceHolderInput = () => {
  const [isFocused, setIsFocused] = useState<string | null>(null);
  const { t } = useTranslation();
  const errorMessage = (code: ErrorCode) =>
    t(`error_${code}`, { percent: maxFundingRequestRatioToBudget * 100 });

  const defaultCompany: Company = {
    businessId: "",
    budget: 0,
    requestedFunding: 0,
    projectRoleDescription: "",
    isStartupOrRDDriven: false,
  };

  const initialForm: ProjectInput = {
    consortium: [defaultCompany],
    generalDescription: "",
  };

  type Path = (string | number)[];

  // Use a single form state for all inputs. This makes it way easier to integrate validation errors
  const [form, setForm] = React.useState<ProjectInput>(initialForm);

  const [loading, setLoading] = React.useState(false);
  const [showOutput, setShowOutput] = React.useState(false);
  const [output, setOutput] = React.useState<ProjectOutput | null>(null);

  type CompanySuggestions = { businessId: string; name: string }[];
  const [companySuggestions, setCompanySuggestions] =
    React.useState<CompanySuggestions>([]);

  const [validatedBusinessIds, setValidatedBusinessIds] = React.useState<
    { businessId: string; name: string }[]
  >([]);

  const [defaults, setDefaults] = useState<ProjectInput["configuration"]>();

  useEffect(() => {
    (async () => {
      const response = await fetch("/api/config");
      if (!response.ok) return;
      const data = (await response.json()) as ProjectInput["configuration"];
      setDefaults(structuredClone(data));
      setForm((prev) => {
        return {
          ...prev,
          configuration: data,
        };
      });
    })();
  }, []);

  // DONT use directly
  const queryForCompanySuggestions = async (inputValue: string) => {
    const minLength = 3;
    const limit = 5;
    if (inputValue.length < minLength) return setCompanySuggestions([]);

    const inputIsBusinessId = !validateInput(inputValue, businessIdSchema)
      .errors;
    const base = "/api/companies";
    const fullUrl = inputIsBusinessId
      ? `${base}/by-business-id?businessId=${encodeURIComponent(inputValue)}`
      : `${base}/autocomplete?partialName=${encodeURIComponent(
          inputValue
        )}&limit=${limit}`;

    const response = await fetch(fullUrl);

    if (!response.ok) {
      console.error("Failed to fetch company suggestions");
      return setCompanySuggestions([]);
    }

    const data: CompanySuggestions = (await response.json()).companies;
    setCompanySuggestions(data);
  };

  // Wait this many ms after user stops typing before querying
  const debounceMs = 300;

  const debouncedQueryForCompanySuggestions = useDebouncedCallback(
    queryForCompanySuggestions,
    debounceMs
  );

  // key is the field path joined by '.', value is the message of the field's first error
  const errors: Record<string, string> = Object.fromEntries(
    validateInput(form, ProjectInputSchema).errors?.map((e) => [
      e.path.join("."),
      errorMessage(e.errorCodes[0]),
    ]) ?? []
  );

  const updateForm = (fieldPath: Path, value: any) => {
    setForm((prev) => {
      const updatedForm = { ...prev };
      let target: any = updatedForm;

      // Example path: ['consortium', 0, 'budget']
      for (let i = 0; i < fieldPath.length; i++) {
        const key = fieldPath[i];

        // Goes to direct parent of the target field like updatedForm['consortium'][0]
        if (i !== fieldPath.length - 1) {
          target = target[key];
          // Sets the value of the target field -> updatedForm['consortium'][0]['budget'] = value
        } else {
          target[key] = value;
        }
      }
      return updatedForm;
    });
  };

  const addCompany = () =>
    setForm((prevForm) => ({
      ...prevForm,
      consortium: [...prevForm.consortium, defaultCompany],
    }));

  const deleteCompany = (index: number) =>
    setForm((prevForm) => ({
      ...prevForm,
      // Don't allow deleting the initial company at index 0
      consortium: prevForm.consortium.filter((_, i) => i !== index && i >= 0),
    }));

  //Error function for input/textarea fields
  const hasError = (fieldPath: Path, specificErrorCode?: ErrorCode) => {
    const error = !!errors[fieldPath.join(".")];
    const specificError = specificErrorCode
      ? errors[fieldPath.join(".")] === errorMessage(specificErrorCode)
      : true;
    return error && specificError;
  };

  //Functions to help with error messages
  const fieldKey = (index: number, name: string) =>
    `consortium.${index}.${name}`;
  const getError = (index: number, name: string) =>
    errors[fieldKey(index, name) as keyof typeof errors];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    console.log("Submitting form:", form);
    const validationErrors = validateInput(form, ProjectInputSchema);

    if (validationErrors.errors && validationErrors.errors.length > 0) {
      console.error("Validation errors found:", validationErrors.errors);
      setLoading(false);
      return;
    }
    // If no validation errors, proceed to send input to backend
    console.log("Input is valid. Proceeding to send to backend...");
    setLoading(true);

    // Start the api call
    try {
      const response = await fetch("/api/assess", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });
      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }
      const data: ProjectOutput = await response.json();
      // Then set the output state with received data
      setOutput(data);
      console.log("API response data:", data);
    } catch (error) {
      console.error("Error during API call:", error);
      setLoading(false);
      return;
    }
    setLoading(false);
    setShowOutput(true);
  };

  if (loading) {
    return <Loader message={t("processing_input")} />;
  }
  if (showOutput) {
    if (output === null) {
      return <div>Error: No output data available.</div>;
    }
    return <PlaceHolderOutput output={output} />;
  }

  return (
    <div className="form-wrapper">
      <h2>{t("input_title")}</h2>
      <div className="form">
        <div className="inputs-grid">
          <div className="input-box desc-box">
            <textarea
              onChange={(e) =>
                updateForm(["generalDescription"], e.target.value)
              }
              aria-label="description box"
              id="desc-input"
              name="project-desc"
              value={form.generalDescription}
              placeholder={t("project_description_placeholder", {
                min: fieldsMetadata.generalDescription.min,
              })}
              className={
                hasError(["generalDescription"])
                  ? "desc-textarea input-error"
                  : "desc-textarea"
              }
              onFocus={() => setIsFocused("generalDescription")}
              onBlur={() => setIsFocused(null)}
            />
            {isFocused === "generalDescription" &&
              hasError(["generalDescription"]) && (
                <p className="error-text">{errors["generalDescription"]}</p>
              )}
          </div>
        </div>
        <div className="inputs-grid-copies-container">
          {form.consortium.map((c, index) => (
            <React.Fragment key={index}>
              <div className="inputs-grid">
                <div className="input-box memberID">
                  <AutoCompleteInput
                    value={c.businessId}
                    onChange={(value) => {
                      updateForm(["consortium", index, "businessId"], value);
                      debouncedQueryForCompanySuggestions(value);
                    }}
                    onSuggestionClick={(suggestionIndex) => {
                      const selectedCompany =
                        companySuggestions[suggestionIndex];
                      updateForm(
                        ["consortium", index, "businessId"],
                        selectedCompany.businessId
                      );
                      updateForm(
                        ["consortium", index, "displayName"],
                        selectedCompany.name
                      );
                      setValidatedBusinessIds((prev) => [
                        ...prev,
                        selectedCompany,
                      ]);
                      setCompanySuggestions([]);
                    }}
                    suggestions={companySuggestions.map(
                      (cs) => `${cs.businessId} - ${cs.name}`
                    )}
                    placeholder={t("business_id_or_company_name")}
                    valueValidated={validatedBusinessIds.some(
                      (v) => v.businessId === c.businessId
                    )}
                    companyNameSuffix={
                      validatedBusinessIds.find(
                        (v) => v.businessId === c.businessId
                      )?.name
                    }
                  />
                  {hasError(
                    ["consortium", index, "businessId"],
                    // this is the only useful error to show here because of the
                    // autocomplete input
                    "BUSINESS_IDS_NOT_UNIQUE"
                  ) && (
                    <p className="error-text">
                      {getError(index, "businessId")}
                    </p>
                  )}
                </div>

                <div className="input-box">
                  <input
                  aria-label="budget-input"
                    className={
                      hasError(["consortium", index, "budget"])
                        ? "input-error"
                        : ""
                    }
                    value={c.budget === 0 ? "" : c.budget}
                    onChange={(e) =>
                      updateForm(
                        ["consortium", index, "budget"],
                        Number(e.target.value)
                      )
                    }
                    //onFocus/onBlur = when user un/selects field
                    onFocus={() => setIsFocused(fieldKey(index, "budget"))}
                    onBlur={() => setIsFocused(null)}
                    type="number"
                    name="budget-id"
                    placeholder={t("project_budget_placeholder", {
                      min: fieldsMetadata.budget.min,
                    })}
                  />{" "}
                  {isFocused === fieldKey(index, "budget") &&
                    hasError(["consortium", index, "budget"]) && (
                      <p className="error-text">{getError(index, "budget")}</p>
                    )}
                </div>
                <div className="input-box">
                  <input
                  aria-label="funding-input"
                    className={
                      hasError(["consortium", index, "requestedFunding"])
                        ? "input-error"
                        : ""
                    }
                    value={c.requestedFunding === 0 ? "" : c.requestedFunding}
                    onChange={(e) =>
                      updateForm(
                        ["consortium", index, "requestedFunding"],
                        Number(e.target.value)
                      )
                    }
                    //onFocus/onBlur = when user un/selects field
                    onFocus={() =>
                      setIsFocused(fieldKey(index, "requestedFunding"))
                    }
                    onBlur={() => setIsFocused(null)}
                    type="number"
                    name="grant-id"
                    placeholder={t("requested_funding_placeholder", {
                      min: fieldsMetadata.requestedFunding.min,
                    })}
                  />
                  {isFocused === fieldKey(index, "requestedFunding") &&
                    hasError(["consortium", index, "requestedFunding"]) && (
                      <p className="error-text">
                        {getError(index, "requestedFunding")}
                      </p>
                    )}
                </div>
                <div className="input-box desc-box">
                  <textarea
                  aria-label="project-desc-input"
                    value={c.projectRoleDescription}
                    onChange={(e) =>
                      updateForm(
                        ["consortium", index, "projectRoleDescription"],
                        e.target.value
                      )
                    }
                    onFocus={() =>
                      setIsFocused(`consortium.${index}.projectRoleDescription`)
                    }
                    onBlur={() => setIsFocused(null)}
                    name="desc-id"
                    placeholder={t("description_placeholder", {
                      min: fieldsMetadata.projectRoleDescription.min,
                    })}
                    className={
                      hasError(["consortium", index, "projectRoleDescription"])
                        ? "desc-textarea input-error"
                        : "desc-textarea"
                    }
                  />
                  {isFocused === `consortium.${index}.projectRoleDescription` &&
                    hasError([
                      "consortium",
                      index,
                      "projectRoleDescription",
                    ]) && (
                      <p className="error-text">
                        {errors[`consortium.${index}.projectRoleDescription`]}
                      </p>
                    )}
                </div>
                <div className="financial-data-container">
                  <ToggleButton
                    label={t("is_startup_or_rd_driven")}
                    value={c.isStartupOrRDDriven}
                    onToggle={(value) =>
                      updateForm(
                        ["consortium", index, "isStartupOrRDDriven"],
                        value
                      )
                    }
                    readonly={false}
                  />
                  <FinancialDataInput
                    businessId={
                      validateInput(c.businessId, businessIdSchema).errors
                        ? undefined
                        : c.businessId
                    }
                    isSynced={!!c.financialData}
                    onSyncToForm={(data) =>
                      updateForm(["consortium", index, "financialData"], data)
                    }
                  />
                </div>
                <div className="kauppalehti-container">
                  {index === 0 ? null : (
                    <button
                      aria-label="del-btn"
                      id="del-btn"
                      type="button"
                      onClick={() => deleteCompany(index)}
                    >
                      <Minus size={24} />
                    </button>
                  )}
                </div>
              </div>
            </React.Fragment>
          ))}
          <button type="button" id="add-btn" onClick={addCompany} aria-label="add-btn">
            <Plus size={24} />
          </button>
        </div>
        <br />
        <AdvancedFormConfiguration
          updateForm={(path, value) =>
            updateForm(["configuration", ...path], value)
          }
          defaults={defaults}
          configuration={form.configuration}
          onResetSectionToDefaults={(sectionKey) =>
            updateForm(
              ["configuration", sectionKey],
              structuredClone(defaults?.[sectionKey])
            )
          }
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

export default PlaceHolderInput;
