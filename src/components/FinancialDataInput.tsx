import { useState } from "react";
import {
  type FinancialData,
  FinancialDataSchema,
  validateInput,
} from "../../shared/schema.ts";
import { useTranslation } from "../i18n/useTranslation.tsx";
import parseKauppalehtiData from "../utils/kauppalehtiParser.ts";
import ToastMessage from "./ToastMessage.tsx";
import "../styles/financialDataInput.css";

type Props = {
  onSyncToForm: (data?: FinancialData) => void;
  isSynced: boolean;
  businessId?: string;
};

// Inputs start out empty instead of zero
type Draft = Record<keyof FinancialData, (number | "")[]>;
const emptyDraft: Draft = { revenues: Array(5).fill(""), profits: Array(5).fill("") };

const FinancialDataInput = ({ onSyncToForm, isSynced, businessId }: Props) => {
  const { t } = useTranslation();
  const [tab, setTab] = useState<"manual" | "paste">("manual");
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [toast, setToast] = useState<{ message: string; id: string }>();

  const validDraft = validateInput(draft, FinancialDataSchema).input;

  const clear = () => {
    setDraft(emptyDraft);
    onSyncToForm(undefined);
  };

  const paste = (text: string) => {
    const parsed = parseKauppalehtiData(text);
    if (!parsed) {
      setToast({ message: t("parsing_failed_financial_data"), id: crypto.randomUUID() });
      return;
    }
    setDraft(parsed);
    onSyncToForm(parsed);
    setTab("manual");
  };

  const row = (field: keyof FinancialData) =>
    draft[field].map((value, i) => (
      <input
        key={i}
        value={value}
        type="number"
        aria-label="fdi-input"
        className="fdi-input"
        onChange={(e) =>
          setDraft((d) => ({ ...d, [field]: d[field].with(i, Number(e.target.value)) }))
        }
      />
    ));

  return (
    <div className="fdi-container">
      <div className="fdi-tabs">
        <button
          className={tab === "manual" ? "fdi-tab-btn active" : "fdi-tab-btn"}
          onClick={() => setTab("manual")}
        >
          {t("add_data_manually")}
        </button>
        <button
          className={tab === "paste" ? "fdi-tab-btn active" : "fdi-tab-btn"}
          onClick={() => setTab("paste")}
        >
          {t("paste_from_kauppalehti")}
        </button>

        {validDraft && isSynced && (
          <span className="fdi-valid-synced">{t("financial_data_synced")}</span>
        )}
      </div>

      {tab === "manual" && (
        <div>
          <div className="fdi-grid">
            <div>{t("revenues")}</div>
            {row("revenues")}
            <div>{t("profits")}</div>
            {row("profits")}
          </div>

          <button
            onClick={isSynced ? clear : () => validDraft && onSyncToForm(validDraft)}
            className="fdi-save-btn"
          >
            {isSynced ? t("clear_financial_data") : t("save_financial_data")}
          </button>
        </div>
      )}

      {tab === "paste" && (
        <div className="fdi-paste-container">
          {businessId && (
            <a
              href={`https://www.kauppalehti.fi/yritykset/yritys/${businessId.replace("-", "")}#taloustiedot`}
              target="_blank"
              rel="noreferrer"
              className="fdi-link"
            >
              {t("open_kauppalehti")}
            </a>
          )}
          <textarea
            value=""
            className="fdi-textarea"
            onChange={(e) => paste(e.target.value)}
            placeholder={t("paste_financial_data")}
          />
        </div>
      )}

      {toast && <ToastMessage key={toast.id} message={toast.message} />}
    </div>
  );
};

export default FinancialDataInput;
