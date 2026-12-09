import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuthUser } from "react-auth-kit";
import { toast } from "react-toastify";
import {
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Clock,
  FileText,
  Scale,
  Phone,
  ListChecks,
  Paperclip,
  Download,
  CreditCard,
  Shield,
  Receipt,
  RefreshCw,
  Building2,
  History,
  FilePlus,
  X,
} from "lucide-react";
import UserPortalShell from "./UserPortalShell";
import EuroBankDetailsModal from "../../components/EuroBankDetailsModal";
import { hasEuroBankAccountData } from "../../components/euroAccountUtils";
import { useAuthKycLang } from "../authentication/authKycI18n";
import {
  downloadRequiredActionAttachmentApi,
  getMyRequiredActionByIdApi,
  getsignUserApi,
} from "../../../Api/Service";
import {
  ACTION_I18N,
  TEMPLATE_KEY_MAP,
  TITLE_KEY_MAP,
  formatRequiredActionAmount,
  getActionUiCopy,
  getTemplateById,
  resolveActionLocalizedArray,
  resolveActionLocalizedText,
} from "../../../data/actionTemplates";

const ICON_MAP = {
  RefreshCw,
  Receipt,
  Shield,
  Scale,
  Building2,
  History,
  FilePlus,
};

export default function UserActionDetailPage() {
  const { actionId } = useParams();
  const navigate = useNavigate();
  const authUser = useAuthUser();
  const { lang } = useAuthKycLang();
  const copy = getActionUiCopy(lang);
  const localeTag = lang === "fr" ? "fr-FR" : lang === "de" ? "de-DE" : "en-US";

  const [action, setAction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userRecord, setUserRecord] = useState(null);
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [showFallbackInfoModal, setShowFallbackInfoModal] = useState(false);
  const [downloadingId, setDownloadingId] = useState(null);

  useEffect(() => {
    let active = true;
    const loadData = async () => {
      setLoading(true);
      try {
        const userId = authUser()?.user?._id;
        const fd = new FormData();
        if (userId) fd.append("id", userId);

        const [actionRes, userRes] = await Promise.all([
          getMyRequiredActionByIdApi(actionId),
          userId ? getsignUserApi(fd).catch(() => null) : Promise.resolve(null),
        ]);

        if (!active) return;

        if (actionRes?.success && actionRes.action) {
          setAction(actionRes.action);
        } else {
          setAction(null);
        }

        if (userRes?.success && userRes.signleUser) {
          setUserRecord(userRes.signleUser);
        }
      } catch (err) {
        if (active) setAction(null);
      } finally {
        if (active) setLoading(false);
      }
    };

    if (actionId) loadData();
    return () => {
      active = false;
    };
  }, [actionId]);

  const handleDownloadAttachment = async (att) => {
    if (!action?._id || !att?._id) return;
    setDownloadingId(att._id);
    try {
      const blob = await downloadRequiredActionAttachmentApi(action._id, att._id);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = att.fileName || "document";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch {
      toast.error(copy.downloadFailed);
    } finally {
      setDownloadingId(null);
    }
  };

  const resolveBankAccountForCurrency = () => {
    if (!userRecord) return null;
    const cur = String(action?.currency || "EUR").toUpperCase();
    if (cur === "USD" && hasEuroBankAccountData(userRecord.usdBankAccount)) {
      return { account: userRecord.usdBankAccount, title: "USD Bank Account" };
    }
    if (cur === "CHF" && hasEuroBankAccountData(userRecord.chfBankAccount)) {
      return { account: userRecord.chfBankAccount, title: "CHF Bank Account" };
    }
    if (cur === "DKK" && hasEuroBankAccountData(userRecord.dkkBankAccount)) {
      return { account: userRecord.dkkBankAccount, title: "DKK Bank Account" };
    }
    if (hasEuroBankAccountData(userRecord.euroBankAccount)) {
      return { account: userRecord.euroBankAccount, title: "Euro Bank Account" };
    }
    const fallbacks = [
      { key: "usdBankAccount", title: "USD Bank Account" },
      { key: "chfBankAccount", title: "CHF Bank Account" },
      { key: "dkkBankAccount", title: "DKK Bank Account" },
    ];
    for (const item of fallbacks) {
      if (hasEuroBankAccountData(userRecord[item.key])) {
        return { account: userRecord[item.key], title: item.title };
      }
    }
    return null;
  };

  const bankMatch = resolveBankAccountForCurrency();

  const handleProceedPayment = () => {
    if (bankMatch) {
      setShowDepositModal(true);
    } else {
      setShowFallbackInfoModal(true);
    }
  };

  const renderBody = () => {
    if (loading) {
      return (
        <div
          data-no-translate="1"
          className="bg-white rounded-2xl border border-slate-200 p-8 text-slate-500"
          style={{ textAlign: "center" }}
        >
          ...
        </div>
      );
    }

    if (!action) {
      return (
        <div
          data-no-translate="1"
          className="bg-white rounded-2xl border border-slate-200 p-8"
          style={{ textAlign: "center" }}
        >
          <p className="text-slate-500" style={{ fontSize: "15px", marginBottom: "16px" }}>
            {copy.actionNotFound}
          </p>
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 18px",
              borderRadius: "10px",
              border: "none",
              background: "#2563eb",
              color: "#ffffff",
              fontWeight: 600,
              fontSize: "14px",
              cursor: "pointer",
            }}
          >
            <ArrowLeft size={16} />
            {copy.backToDashboard}
          </button>
        </div>
      );
    }

    const template = action.templateId ? getTemplateById(action.templateId) : null;
    const tplKey = action.templateId
      ? TEMPLATE_KEY_MAP[action.templateId]
      : TITLE_KEY_MAP[action.title];
    const tplI18n = tplKey ? ACTION_I18N[lang]?.templates?.[tplKey] : null;

    const title = resolveActionLocalizedText(
      action,
      "title",
      lang,
      tplI18n?.title || template?.title || action.title
    );
    const description = resolveActionLocalizedText(
      action,
      "description",
      lang,
      tplI18n?.description || template?.shortDescription || action.description
    );
    const legalTitle = resolveActionLocalizedText(
      action,
      "legalTitle",
      lang,
      tplI18n?.legalTitle || template?.legalTitle || copy.legalExplanation
    );
    const legalDescription = resolveActionLocalizedText(
      action,
      "legalDescription",
      lang,
      tplI18n?.legalDescription || template?.legalDescription || ""
    );
    const whyRequired = resolveActionLocalizedArray(
      action,
      "whyRequired",
      lang,
      tplI18n?.whyRequired || template?.whyRequired || []
    );
    const legalBasis = resolveActionLocalizedText(
      action,
      "legalBasis",
      lang,
      tplI18n?.legalBasis || template?.legalBasis || ""
    );
    const consequences = resolveActionLocalizedText(
      action,
      "consequences",
      lang,
      tplI18n?.consequences || template?.consequences || ""
    );
    const howToProceed = resolveActionLocalizedArray(
      action,
      "howToProceed",
      lang,
      tplI18n?.howToProceed || template?.howToProceed || []
    );
    const documents = resolveActionLocalizedArray(
      action,
      "documents",
      lang,
      tplI18n?.documents || template?.documents || []
    );
    const contactInfo = resolveActionLocalizedText(
      action,
      "contactInfo",
      lang,
      tplI18n?.contactInfo || template?.contactInfo || ""
    );

    const amountText = formatRequiredActionAmount(
      action.amount,
      action.currency,
      action.cryptoSymbol
    );
    const isUrgent = action.status === "urgent";
    const isCompleted = action.status === "completed";
    const IconComponent = ICON_MAP[template?.icon] || FileText;
    const attachments = Array.isArray(action.attachments) ? action.attachments : [];

    return (
      <div data-no-translate="1" style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "920px", margin: "0 auto" }}>
        <div>
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-900 rounded-xl"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 14px",
              fontWeight: 600,
              fontSize: "13.5px",
              cursor: "pointer",
            }}
          >
            <ArrowLeft size={16} />
            {copy.backToDashboard}
          </button>
        </div>

        {/* Header Card */}
        <div
          className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6"
          style={
            isUrgent
              ? { borderColor: "rgba(239, 68, 68, 0.45)" }
              : isCompleted
              ? { borderColor: "rgba(16, 185, 129, 0.4)" }
              : undefined
          }
        >
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "16px", alignItems: "flex-start" }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: "14px", flex: 1, minWidth: "240px" }}>
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  background: isUrgent
                    ? "rgba(239, 68, 68, 0.1)"
                    : isCompleted
                    ? "rgba(16, 185, 129, 0.12)"
                    : "rgba(37, 99, 235, 0.1)",
                  color: isUrgent ? "#dc2626" : isCompleted ? "#059669" : "#2563eb",
                }}
              >
                <IconComponent size={24} />
              </div>
              <div>
                <h1
                  className="text-slate-900"
                  style={{
                    margin: 0,
                    fontSize: "20px",
                    fontWeight: 700,
                  }}
                >
                  {title}
                </h1>
                {description && (
                  <p
                    className="text-slate-600"
                    style={{
                      margin: "6px 0 0",
                      fontSize: "14px",
                      lineHeight: 1.5,
                    }}
                  >
                    {description}
                  </p>
                )}
              </div>
            </div>

            <div style={{ textAlign: "right" }}>
              {isUrgent ? (
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "5px",
                    padding: "5px 12px",
                    borderRadius: "999px",
                    fontSize: "12px",
                    fontWeight: 700,
                    background: "#dc2626",
                    color: "#ffffff",
                  }}
                >
                  <AlertTriangle size={13} />
                  {copy.actionRequired}
                </span>
              ) : isCompleted ? (
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "5px",
                    padding: "5px 12px",
                    borderRadius: "999px",
                    fontSize: "12px",
                    fontWeight: 700,
                    background: "#059669",
                    color: "#ffffff",
                  }}
                >
                  <CheckCircle2 size={13} />
                  {copy.completed}
                </span>
              ) : (
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "5px",
                    padding: "5px 12px",
                    borderRadius: "999px",
                    fontSize: "12px",
                    fontWeight: 600,
                    background: "rgba(245, 158, 11, 0.14)",
                    color: "#b45309",
                  }}
                >
                  <Clock size={13} />
                  {copy.pending}
                </span>
              )}

              {action.dueDate && (
                <div className="text-slate-500" style={{ marginTop: "6px", fontSize: "12.5px" }}>
                  {copy.dueDateLabel}: {new Date(action.dueDate).toLocaleDateString(localeTag)}
                </div>
              )}
            </div>
          </div>

          {amountText && (
            <div
              style={{
                marginTop: "20px",
                padding: "16px 18px",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "12px",
                background: isUrgent
                  ? "rgba(239, 68, 68, 0.06)"
                  : "rgba(37, 99, 235, 0.05)",
                border: isUrgent
                  ? "1px solid rgba(239, 68, 68, 0.25)"
                  : "1px solid rgba(37, 99, 235, 0.2)",
              }}
            >
              <div>
                <div className="text-slate-500" style={{ fontSize: "12.5px" }}>
                  {copy.requiredAmount}
                </div>
                <div
                  style={{
                    marginTop: "2px",
                    fontSize: "24px",
                    fontWeight: 800,
                    color: isUrgent ? "#dc2626" : "#2563eb",
                  }}
                >
                  {amountText}
                </div>
              </div>

              {!isCompleted && (
                <button
                  type="button"
                  onClick={handleProceedPayment}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "11px 20px",
                    borderRadius: "10px",
                    border: "none",
                    background: isUrgent ? "#dc2626" : "#2563eb",
                    color: "#ffffff",
                    fontWeight: 600,
                    fontSize: "14px",
                    cursor: "pointer",
                  }}
                >
                  <CreditCard size={16} />
                  {copy.proceedToPayment}
                </button>
              )}
            </div>
          )}
        </div>

        {/* Legal Explanation */}
        {(legalTitle || legalDescription) && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
              <Scale size={18} style={{ color: "#2563eb" }} />
              <h2 className="text-slate-900" style={{ margin: 0, fontSize: "16px", fontWeight: 700 }}>
                {legalTitle || copy.legalExplanation}
              </h2>
            </div>
            {legalDescription && (
              <p className="text-slate-600" style={{ margin: 0, fontSize: "14px", lineHeight: 1.65 }}>
                {legalDescription}
              </p>
            )}
          </div>
        )}

        {/* Why Is This Required? */}
        {whyRequired.length > 0 && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
              <CheckCircle2 size={18} style={{ color: "#059669" }} />
              <h2 className="text-slate-900" style={{ margin: 0, fontSize: "16px", fontWeight: 700 }}>
                {copy.whyRequired}
              </h2>
            </div>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
              {whyRequired.map((reason, idx) => (
                <li key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                  <CheckCircle2 size={16} style={{ color: "#059669", flexShrink: 0, marginTop: "3px" }} />
                  <span className="text-slate-600" style={{ fontSize: "14px", lineHeight: 1.55 }}>
                    {reason}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Legal Basis */}
        {legalBasis && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
              <FileText size={18} style={{ color: "#2563eb" }} />
              <h2 className="text-slate-900" style={{ margin: 0, fontSize: "16px", fontWeight: 700 }}>
                {copy.legalBasis}
              </h2>
            </div>
            <p className="text-slate-600" style={{ margin: 0, fontSize: "14px", lineHeight: 1.65 }}>
              {legalBasis}
            </p>
          </div>
        )}

        {/* Consequences */}
        {consequences && (
          <div
            className="bg-white rounded-2xl border p-6"
            style={{
              borderColor: "rgba(239, 68, 68, 0.35)",
              background: "rgba(239, 68, 68, 0.04)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
              <AlertTriangle size={18} style={{ color: "#dc2626" }} />
              <h2 style={{ margin: 0, fontSize: "16px", fontWeight: 700, color: "#dc2626" }}>
                {copy.consequences}
              </h2>
            </div>
            <p className="text-slate-800" style={{ margin: 0, fontSize: "14px", lineHeight: 1.65 }}>
              {consequences}
            </p>
          </div>
        )}

        {/* How to Proceed */}
        {howToProceed.length > 0 && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
              <ListChecks size={18} style={{ color: "#2563eb" }} />
              <h2 className="text-slate-900" style={{ margin: 0, fontSize: "16px", fontWeight: 700 }}>
                {copy.howToProceed}
              </h2>
            </div>
            <ol style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
              {howToProceed.map((step, idx) => (
                <li key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                  <span
                    style={{
                      width: "26px",
                      height: "26px",
                      borderRadius: "999px",
                      background: "rgba(37, 99, 235, 0.12)",
                      color: "#2563eb",
                      fontSize: "12.5px",
                      fontWeight: 700,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      marginTop: "1px",
                    }}
                  >
                    {idx + 1}
                  </span>
                  <span className="text-slate-600" style={{ fontSize: "14px", lineHeight: 1.55 }}>
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Documents & Attachments */}
        {(documents.length > 0 || attachments.length > 0) && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
              <Paperclip size={18} style={{ color: "#2563eb" }} />
              <h2 className="text-slate-900" style={{ margin: 0, fontSize: "16px", fontWeight: 700 }}>
                {copy.requiredDocuments}
              </h2>
            </div>

            {documents.length > 0 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: attachments.length > 0 ? "16px" : 0 }}>
                {documents.map((doc, idx) => (
                  <span
                    key={idx}
                    className="border border-slate-200 text-slate-800 rounded-lg"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "6px 12px",
                      fontSize: "13px",
                    }}
                  >
                    <FileText size={14} style={{ color: "#2563eb" }} />
                    {doc}
                  </span>
                ))}
              </div>
            )}

            {attachments.length > 0 && (
              <div>
                <div className="text-slate-500" style={{ fontSize: "13px", fontWeight: 600, marginBottom: "8px" }}>
                  {copy.attachedFiles}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {attachments.map((att) => (
                    <div
                      key={att._id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                        padding: "10px 14px",
                        borderRadius: "10px",
                        border: "1px solid rgba(148, 163, 184, 0.25)",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "10px", minWidth: 0 }}>
                        <FileText size={16} style={{ color: "#2563eb", flexShrink: 0 }} />
                        <span
                          className="text-slate-900"
                          style={{
                            fontSize: "13.5px",
                            fontWeight: 500,
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {att.fileName}
                        </span>
                      </div>
                      <button
                        type="button"
                        disabled={downloadingId === att._id}
                        onClick={() => handleDownloadAttachment(att)}
                        className="border border-slate-200 hover:bg-slate-50 text-slate-900 rounded-lg"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "6px",
                          padding: "7px 12px",
                          background: "transparent",
                          fontSize: "12.5px",
                          fontWeight: 600,
                          cursor: "pointer",
                          flexShrink: 0,
                        }}
                      >
                        <Download size={14} />
                        {copy.downloadFile}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Contact Card */}
        {contactInfo && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
              <Phone size={18} style={{ color: "#2563eb" }} />
              <h2 className="text-slate-900" style={{ margin: 0, fontSize: "16px", fontWeight: 700 }}>
                {copy.needAssistance}
              </h2>
            </div>
            <p className="text-slate-600" style={{ margin: 0, fontSize: "14px", lineHeight: 1.55 }}>
              {contactInfo}
            </p>
          </div>
        )}

        {/* Action Buttons */}
        {!isCompleted && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", paddingBottom: "16px" }}>
            <button
              type="button"
              onClick={handleProceedPayment}
              style={{
                flex: "1 1 220px",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                padding: "13px 20px",
                borderRadius: "12px",
                border: "none",
                background: isUrgent ? "#dc2626" : "#2563eb",
                color: "#ffffff",
                fontWeight: 700,
                fontSize: "14.5px",
                cursor: "pointer",
              }}
            >
              <CreditCard size={18} />
              {amountText ? copy.proceedToPayment : copy.completeAction}
            </button>
            <button
              type="button"
              onClick={() => navigate("/support")}
              className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-900 rounded-xl"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                padding: "13px 20px",
                fontWeight: 600,
                fontSize: "14.5px",
                cursor: "pointer",
              }}
            >
              <Phone size={17} />
              {copy.contactSupport}
            </button>
          </div>
        )}

        {/* Fiat Bank Deposit Modal when client has assigned bank details */}
        {bankMatch && (
          <EuroBankDetailsModal
            open={showDepositModal}
            onClose={() => setShowDepositModal(false)}
            account={bankMatch.account}
            title={`${bankMatch.title}${amountText ? ` (${amountText})` : ""}`}
          />
        )}

        {/* Fallback Modal when no bank account is configured */}
        {showFallbackInfoModal && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 1000,
              background: "rgba(15, 23, 42, 0.55)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "16px",
            }}
            onClick={() => setShowFallbackInfoModal(false)}
          >
            <div
              className="bg-white rounded-2xl border border-slate-200 shadow-lg p-6"
              style={{ maxWidth: "460px", width: "100%" }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                <h3 className="text-slate-900" style={{ margin: 0, fontSize: "17px", fontWeight: 700 }}>
                  {copy.depositDetailsTitle}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowFallbackInfoModal(false)}
                  style={{
                    border: "none",
                    background: "transparent",
                    cursor: "pointer",
                    color: "#64748b",
                    padding: "4px",
                  }}
                >
                  <X size={18} />
                </button>
              </div>
              <p className="text-slate-600" style={{ margin: "0 0 18px", fontSize: "14px", lineHeight: 1.55 }}>
                {copy.noDepositDetails}
              </p>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", flexWrap: "wrap" }}>
                <button
                  type="button"
                  onClick={() => {
                    setShowFallbackInfoModal(false);
                    navigate("/assets");
                  }}
                  className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-900 rounded-xl"
                  style={{
                    padding: "9px 14px",
                    fontSize: "13.5px",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Wallets & Assets
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowFallbackInfoModal(false);
                    navigate("/support");
                  }}
                  style={{
                    padding: "9px 16px",
                    borderRadius: "10px",
                    border: "none",
                    background: "#2563eb",
                    color: "#ffffff",
                    fontSize: "13.5px",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  {copy.contactSupport}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return <UserPortalShell pageTitle={copy.requiredActions}>{renderBody()}</UserPortalShell>;
}
