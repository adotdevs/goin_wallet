import React from "react";
import { useNavigate } from "react-router-dom";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Clock,
  ListChecks,
} from "lucide-react";
import { useAuthKycLang } from "../../authentication/authKycI18n";
import {
  formatRequiredActionAmount,
  getActionUiCopy,
  resolveActionLocalizedText,
} from "../../../../data/actionTemplates";

export default function UserRequiredActionsCard({ actions = [] }) {
  const navigate = useNavigate();
  const { lang } = useAuthKycLang();

  if (!Array.isArray(actions) || actions.length === 0) {
    return null;
  }

  const copy = getActionUiCopy(lang);
  const completedCount = actions.filter((a) => a.status === "completed").length;
  const totalCount = actions.length;
  const progressPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const hasUrgent = actions.some((a) => a.status === "urgent");

  const localeTag = lang === "fr" ? "fr-FR" : lang === "de" ? "de-DE" : "en-US";

  return (
    <div
      data-no-translate="1"
      className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 mb-6"
      style={{ marginBottom: "24px" }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "12px",
          marginBottom: "14px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              background: hasUrgent ? "rgba(239, 68, 68, 0.1)" : "rgba(37, 99, 235, 0.1)",
              color: hasUrgent ? "#dc2626" : "#2563eb",
            }}
          >
            {hasUrgent ? <AlertTriangle size={20} /> : <ListChecks size={20} />}
          </div>
          <div>
            <h3
              className="text-slate-900"
              style={{
                margin: 0,
                fontSize: "16px",
                fontWeight: 700,
              }}
            >
              {copy.requiredActions}
            </h3>
            <p
              className="text-slate-500"
              style={{
                margin: "2px 0 0",
                fontSize: "13px",
              }}
            >
              {String(copy.stepsCompleted || "")
                .replace("{{completed}}", String(completedCount))
                .replace("{{total}}", String(totalCount))}
            </p>
          </div>
        </div>

        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            padding: "4px 12px",
            borderRadius: "999px",
            fontSize: "12px",
            fontWeight: 600,
            background:
              completedCount === totalCount
                ? "rgba(16, 185, 129, 0.12)"
                : hasUrgent
                ? "rgba(239, 68, 68, 0.12)"
                : "rgba(37, 99, 235, 0.1)",
            color:
              completedCount === totalCount
                ? "#059669"
                : hasUrgent
                ? "#dc2626"
                : "#2563eb",
          }}
        >
          {completedCount}/{totalCount} {copy.completedLabel}
        </span>
      </div>

      {/* Progress bar */}
      <div
        style={{
          width: "100%",
          height: "8px",
          borderRadius: "999px",
          background: "rgba(148, 163, 184, 0.22)",
          overflow: "hidden",
          marginBottom: "16px",
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: "100%",
            borderRadius: "999px",
            background: completedCount === totalCount ? "#10b981" : "#2563eb",
            transition: "width 0.3s ease",
          }}
        />
      </div>

      {/* Action rows */}
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {actions.map((action, index) => {
          const isCompleted = action.status === "completed";
          const isUrgent = action.status === "urgent";
          const title = resolveActionLocalizedText(action, "title", lang, action.title);
          const description = resolveActionLocalizedText(
            action,
            "description",
            lang,
            action.description
          );
          const amountText = formatRequiredActionAmount(
            action.amount,
            action.currency,
            action.cryptoSymbol
          );

          return (
            <button
              key={action._id}
              type="button"
              onClick={() => navigate(`/dashboard/action/${action._id}`)}
              className="bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl"
              style={{
                width: "100%",
                textAlign: "left",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                padding: "14px 16px",
                cursor: "pointer",
                borderColor: isUrgent
                  ? "rgba(239, 68, 68, 0.45)"
                  : isCompleted
                  ? "rgba(16, 185, 129, 0.35)"
                  : undefined,
                transition: "border-color 0.15s ease, background-color 0.15s ease",
              }}
            >
              <div style={{ display: "flex", alignItems: "flex-start", gap: "12px", flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    width: "30px",
                    height: "30px",
                    borderRadius: "999px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    fontSize: "13px",
                    fontWeight: 700,
                    background: isCompleted
                      ? "rgba(16, 185, 129, 0.16)"
                      : isUrgent
                      ? "rgba(239, 68, 68, 0.14)"
                      : "rgba(37, 99, 235, 0.12)",
                    color: isCompleted ? "#059669" : isUrgent ? "#dc2626" : "#2563eb",
                  }}
                >
                  {isCompleted ? <CheckCircle2 size={16} /> : index + 1}
                </div>

                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                    <span
                      className="text-slate-900"
                      style={{
                        fontSize: "14.5px",
                        fontWeight: 600,
                      }}
                    >
                      {title}
                    </span>

                    {isUrgent && (
                      <span
                        style={{
                          padding: "2px 8px",
                          borderRadius: "999px",
                          fontSize: "11px",
                          fontWeight: 700,
                          background: "#dc2626",
                          color: "#ffffff",
                        }}
                      >
                        {copy.actionRequired}
                      </span>
                    )}

                    {!isUrgent && !isCompleted && (
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "4px",
                          padding: "2px 8px",
                          borderRadius: "999px",
                          fontSize: "11px",
                          fontWeight: 600,
                          background: "rgba(245, 158, 11, 0.14)",
                          color: "#b45309",
                        }}
                      >
                        <Clock size={11} />
                        {copy.pending}
                      </span>
                    )}

                    {isCompleted && (
                      <span
                        style={{
                          padding: "2px 8px",
                          borderRadius: "999px",
                          fontSize: "11px",
                          fontWeight: 600,
                          background: "rgba(16, 185, 129, 0.15)",
                          color: "#059669",
                        }}
                      >
                        {copy.completed}
                      </span>
                    )}
                  </div>

                  {description && (
                    <p
                      className="text-slate-500"
                      style={{
                        margin: "4px 0 0",
                        fontSize: "13px",
                        lineHeight: 1.45,
                      }}
                    >
                      {description}
                    </p>
                  )}

                  {action.dueDate && (
                    <p
                      className="text-slate-400"
                      style={{
                        margin: "4px 0 0",
                        fontSize: "12px",
                      }}
                    >
                      {copy.dueDateLabel}:{" "}
                      {new Date(action.dueDate).toLocaleDateString(localeTag)}
                    </p>
                  )}
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "10px", flexShrink: 0 }}>
                {amountText && (
                  <span
                    className={!isUrgent && !isCompleted ? "text-slate-900" : ""}
                    style={{
                      fontSize: "14px",
                      fontWeight: 700,
                      color: isUrgent
                        ? "#dc2626"
                        : isCompleted
                        ? "#059669"
                        : undefined,
                    }}
                  >
                    {amountText}
                  </span>
                )}
                <ChevronRight size={18} style={{ color: "#94a3b8" }} />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
