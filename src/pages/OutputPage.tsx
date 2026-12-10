import type { ProjectOutput, TrafficLight as Light } from "../../shared/schema.ts";
import AnalysisList from "../components/AnalysisList.tsx";
import Collapsible from "../components/Collapsible.tsx";
import { useTranslation } from "../i18n/useTranslation.tsx";
import { getExplanations } from "../utils/fundingAndFinancialRiskExplanations.ts";
import "../styles/base.css";
import "../styles/outputPage.css";

type TrafficLightProps = {
  label?: string;
  outcome?: Light;
  scale?: number;
};

const TrafficLight = ({ label, outcome, scale = 1 }: TrafficLightProps) => (
  <div className="trafficlight-items">
    {label && (
      <p>
        <strong>{label}</strong>
      </p>
    )}
    <div style={{ scale }} className="trafficlights">
      {(["red", "yellow", "green"] as const).map((color) => (
        <span
          key={color}
          className={`dot ${color} ${outcome === color ? "active" : ""}`}
          style={{ scale }}
        />
      ))}
    </div>
  </div>
);

const OutputPage = ({ output }: { output: ProjectOutput }) => {
  const { t, language } = useTranslation();
  const config = output.metadata.usedConfiguration;

  return (
    <div className="form-wrapper">
      <h2>{t("project_assessment_results")}</h2>
      <div className="form output-form">
        <div className="trafficlights-container">
          <div className="trafficlight-items">
            <TrafficLight
              outcome={output.llmProjectAssessment?.innovationTrafficLight}
              label={t("innovation") + ":"}
            />
          </div>
          <div style={{ scale: "1.1", fontSize: "0.9em" }} className="trafficlight-items">
            <TrafficLight
              outcome={output.overallTrafficLight}
              label={t("overall_assessment") + ":"}
            />
          </div>
          <div className="trafficlight-items">
            <TrafficLight
              outcome={output.llmProjectAssessment?.strategicFitTrafficLight}
              label={t("strategic_fit") + ":"}
            />
          </div>
        </div>
        <div className="result-container">
          <div className="eval-container">
            <h3>{t("company_evaluations")}</h3>
            <div className="company-evaluations">
              {output.companyEvaluations.map((evaluation) => (
                <div key={evaluation.businessId} className="company-eval-item">
                  <Collapsible
                    label={
                      evaluation.displayName
                        ? `${evaluation.displayName} (${evaluation.businessId})`
                        : evaluation.businessId
                    }
                    defaultOpen
                    rightElement={<TrafficLight scale={0.9} outcome={evaluation.trafficLight} />}
                  >
                    <Collapsible
                      label={`${t("financialRisk")} - ${t(evaluation.financialRisk.result)}`}
                    >
                      <AnalysisList
                        explanations={getExplanations(
                          evaluation.financialRisk.rules,
                          config.financialRisk,
                          "fre",
                        )}
                      />
                    </Collapsible>

                    <Collapsible
                      label={`${t("fundingHistory")} - ${t(evaluation.fundingHistory.result)}`}
                    >
                      <AnalysisList
                        explanations={getExplanations(
                          evaluation.fundingHistory.rules,
                          config.fundingHistory,
                          "fhe",
                        )}
                      />
                    </Collapsible>

                    <Collapsible label={t("llm_role_feedback")}>
                      <p className="llm-role-feedback">
                        {evaluation.llmRoleAssessment?.feedback[language] ??
                          t("no_feedback_available")}
                      </p>
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "1fr 1fr",
                          marginBottom: "1.0rem",
                          marginLeft: "5.0rem",
                        }}
                      >
                        <TrafficLight
                          outcome={evaluation.llmRoleAssessment?.clarity}
                          label={t("clarity") + ":"}
                        />
                        <TrafficLight
                          outcome={evaluation.llmRoleAssessment?.relevancy}
                          label={t("relevancy") + ":"}
                        />
                      </div>
                    </Collapsible>
                  </Collapsible>
                </div>
              ))}
            </div>
          </div>
          <div className="feedback-container">
            <h3>{t("llm_feedback")}</h3>
            <p>{output.llmProjectAssessment?.feedback[language] ?? t("no_feedback_available")}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OutputPage;
