import { type AnalysisExplanations } from "../utils/fundingAndFinancialRiskExplanations.ts";
import { useTranslation } from "../i18n/useTranslation.tsx";
import { CheckCircle, XCircle, MinusCircle } from "lucide-react";
import "../styles/analysisList.css";

type AnalysisListProps = {
  explanations: AnalysisExplanations;
};

const AnalysisList = ({ explanations }: AnalysisListProps) => {
  const { t } = useTranslation();

  const BoldNumericPartsFromString = ({ text }: { text: string }) => {
    // Match numbers with optional dots between digits, optionally followed by optional space and € or %
    const parts = text.split(/(\d+(?:\.\d+)*(?: ?[€%])?)/g);
    return (
      <>
        {parts.map((part, index) =>
          /^\d+(?:\.\d+)*[€%]?$/.test(part) ? <strong key={index}>{part}</strong> : part,
        )}
      </>
    );
  };

  const getOutcomeIcon = (outcome: string) =>
    ({
      favorable: <CheckCircle className="analysis-icon favorable" />,
      unfavorable: <XCircle className="analysis-icon unfavorable" />,
      "n/a": <MinusCircle className="analysis-icon na" />,
    })[outcome];

  return (
    <ul className="analysis-list">
      {explanations.map((e) => (
        <li key={e.key} className={`analysis-item ${e.outcome === "n/a" ? "na" : e.outcome}`}>
          {getOutcomeIcon(e.outcome)}
          <span className="analysis-text">
            <BoldNumericPartsFromString text={t(e.key, e.params)} />
          </span>
        </li>
      ))}
    </ul>
  );
};

export default AnalysisList;
