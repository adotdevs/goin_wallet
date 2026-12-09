import React, { useEffect, useState } from "react";
import {
  RefreshCw,
  Receipt,
  Shield,
  Scale,
  Building2,
  History,
  FilePlus,
  X,
  ArrowLeft,
  Plus,
} from "lucide-react";
import { toast } from "react-toastify";
import {
  ACTION_I18N,
  ACTION_TEMPLATES,
  CRYPTO_ACTION_OPTIONS,
  TEMPLATE_KEY_MAP,
} from "../../../../../data/actionTemplates";
import { createUserRequiredActionApi } from "../../../../../Api/Service";
import mm from "../MemberHub.module.css";

const ICON_MAP = {
  RefreshCw,
  Receipt,
  Shield,
  Scale,
  Building2,
  History,
  FilePlus,
};

const DARK_INPUT_STYLE = {
  position: "relative",
  width: "100%",
  padding: "9px 12px",
  borderRadius: "8px",
  border: "1px solid rgba(148, 163, 184, 0.25)",
  background: "#0b1120",
  color: "#f8fafc",
  colorScheme: "dark",
  fontSize: "13px",
  outline: "none",
};

export default function ActionTemplateSelectorModal({
  open,
  onClose,
  userId,
  existingActionsCount = 0,
  onActionCreated,
}) {
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("EUR");
  const [cryptoSymbol, setCryptoSymbol] = useState("ETH");
  const [status, setStatus] = useState("pending");
  const [dueDate, setDueDate] = useState("");
  const [customTitle, setCustomTitle] = useState("");
  const [customDescription, setCustomDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!open) {
      setSelectedTemplate(null);
      setAmount("");
      setCurrency("EUR");
      setCryptoSymbol("ETH");
      setStatus("pending");
      setDueDate("");
      setCustomTitle("");
      setCustomDescription("");
      setIsSubmitting(false);
    }
  }, [open]);

  if (!open) return null;

  const handleSelectTemplate = (template) => {
    setSelectedTemplate(template);
    const defaultCurr = template.defaultCurrency || "EUR";
    setCurrency(defaultCurr);
    setCryptoSymbol(template.defaultCryptoSymbol || "ETH");
    setStatus(template.defaultStatus || "pending");
    if (template.id === "account_synchronization") {
      setAmount("1");
    } else {
      setAmount("");
    }
    setCustomTitle("");
    setCustomDescription("");
  };

  const buildTemplateTranslations = (template) => {
    const tplKey = TEMPLATE_KEY_MAP[template.id];
    if (!tplKey) return {};
    const out = {};
    ["fr", "en", "de"].forEach((code) => {
      const t = ACTION_I18N[code]?.templates?.[tplKey];
      if (t) {
        out[code] = {
          title: t.title || template.title,
          description: t.description || template.shortDescription,
          legalTitle: t.legalTitle || template.legalTitle || "",
          legalDescription: t.legalDescription || template.legalDescription || "",
          whyRequired: Array.isArray(t.whyRequired) ? t.whyRequired : template.whyRequired || [],
          legalBasis: t.legalBasis || template.legalBasis || "",
          consequences: t.consequences || template.consequences || "",
          howToProceed: Array.isArray(t.howToProceed)
            ? t.howToProceed
            : template.howToProceed || [],
          documents: Array.isArray(t.documents) ? t.documents : template.documents || [],
          contactInfo: t.contactInfo || template.contactInfo || "",
        };
      }
    });
    return out;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedTemplate || !userId) return;

    const isCustom = selectedTemplate.id === "custom";
    const title = isCustom ? customTitle.trim() : selectedTemplate.title;
    const description = isCustom
      ? customDescription.trim()
      : selectedTemplate.shortDescription;

    if (!title) {
      toast.error("Please enter a title for the custom action");
      return;
    }

    setIsSubmitting(true);
    try {
      const parsedAmount = amount !== "" ? Number(amount) : null;
      const effectiveCurrency = currency === "CRYPTO" ? cryptoSymbol : currency;
      const tplTranslations = isCustom ? {} : buildTemplateTranslations(selectedTemplate);

      const payload = {
        templateId: selectedTemplate.id,
        title,
        description: description || "",
        amount: Number.isFinite(parsedAmount) ? parsedAmount : null,
        currency: effectiveCurrency || "EUR",
        cryptoSymbol: currency === "CRYPTO" ? cryptoSymbol : null,
        status,
        dueDate: dueDate || null,
        sortOrder: existingActionsCount + 1,
        legalTitle: isCustom ? title : selectedTemplate.legalTitle || "",
        legalDescription: isCustom
          ? description
          : selectedTemplate.legalDescription || "",
        whyRequired: isCustom ? [] : selectedTemplate.whyRequired || [],
        legalBasis: isCustom ? "" : selectedTemplate.legalBasis || "",
        consequences: isCustom ? "" : selectedTemplate.consequences || "",
        howToProceed: isCustom ? [] : selectedTemplate.howToProceed || [],
        documents: isCustom ? [] : selectedTemplate.documents || [],
        contactInfo: isCustom
          ? "Contact support for assistance."
          : selectedTemplate.contactInfo || "",
        translations: tplTranslations,
      };

      const res = await createUserRequiredActionApi(userId, payload);
      if (res?.success) {
        toast.success(`Required action "${title}" added`);
        onActionCreated?.(res.action);
        onClose();
      } else {
        toast.error(res?.msg || "Failed to add required action");
      }
    } catch (err) {
      toast.error(err?.response?.data?.msg || err?.message || "Failed to add required action");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={mm.modalOverlay} onClick={onClose}>
      <div
        className={mm.modalBox}
        style={{ maxWidth: "680px", width: "95%", maxHeight: "90vh", display: "flex", flexDirection: "column" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={mm.modalHead}>
          <div>
            <h3 style={{ margin: 0, fontSize: "16px", fontWeight: 700, color: "#f8fafc" }}>
              Add Required Action
            </h3>
            <p style={{ margin: "4px 0 0", fontSize: "12px", color: "#94a3b8" }}>
              {selectedTemplate
                ? `Configure "${selectedTemplate.title}"`
                : "Select an action template to assign to this client"}
            </p>
          </div>
          <button type="button" className={mm.iconClose} onClick={onClose} aria-label="Close modal">
            <X size={16} />
          </button>
        </div>

        <div className={mm.modalBody} style={{ overflowY: "auto" }}>
          {!selectedTemplate ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {ACTION_TEMPLATES.map((template) => {
                const IconComponent = ICON_MAP[template.icon] || FilePlus;
                const isCustom = template.id === "custom";
                const isFirstStep = template.id === "account_synchronization";

                return (
                  <button
                    key={template.id}
                    type="button"
                    onClick={() => handleSelectTemplate(template)}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "12px",
                      padding: "12px 14px",
                      borderRadius: "10px",
                      textAlign: "left",
                      cursor: "pointer",
                      width: "100%",
                      background: isCustom ? "rgba(15, 23, 42, 0.5)" : "#0b1120",
                      border: isCustom
                        ? "1px dashed rgba(148, 163, 184, 0.35)"
                        : isFirstStep
                        ? "1px solid rgba(59, 130, 246, 0.55)"
                        : "1px solid rgba(148, 163, 184, 0.18)",
                      color: "#f8fafc",
                      transition: "border-color 0.15s ease, background 0.15s ease",
                    }}
                  >
                    <div
                      style={{
                        width: "38px",
                        height: "38px",
                        borderRadius: "8px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        background: isCustom
                          ? "rgba(148, 163, 184, 0.14)"
                          : "rgba(59, 130, 246, 0.15)",
                        color: isCustom ? "#94a3b8" : "#60a5fa",
                      }}
                    >
                      <IconComponent size={18} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                        <span style={{ fontSize: "14px", fontWeight: 600, color: "#f8fafc" }}>
                          {template.title}
                        </span>
                        {isFirstStep && (
                          <span className={`${mm.badge} ${mm.badgeInfo}`}>
                            Default First Step
                          </span>
                        )}
                      </div>
                      <p style={{ margin: "3px 0 0", fontSize: "12.5px", color: "#94a3b8" }}>
                        {template.shortDescription}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={mm.formStack}>
              <div>
                <button
                  type="button"
                  className={`${mm.btn} ${mm.btnGhost}`}
                  onClick={() => setSelectedTemplate(null)}
                  style={{ padding: "6px 10px", fontSize: "12px" }}
                >
                  <ArrowLeft size={14} />
                  Back to templates
                </button>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px",
                  borderRadius: "10px",
                  background: "#0b1120",
                  border: "1px solid rgba(148, 163, 184, 0.18)",
                }}
              >
                {(() => {
                  const IconComponent = ICON_MAP[selectedTemplate.icon] || FilePlus;
                  return (
                    <div
                      style={{
                        width: "38px",
                        height: "38px",
                        borderRadius: "8px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        background: "rgba(59, 130, 246, 0.15)",
                        color: "#60a5fa",
                      }}
                    >
                      <IconComponent size={18} />
                    </div>
                  );
                })()}
                <div>
                  <div style={{ fontSize: "14px", fontWeight: 600, color: "#f8fafc" }}>
                    {selectedTemplate.title}
                  </div>
                  <div style={{ fontSize: "12px", color: "#94a3b8" }}>
                    {selectedTemplate.shortDescription}
                  </div>
                </div>
              </div>

              {selectedTemplate.id === "custom" && (
                <>
                  <div className={mm.fieldGroup}>
                    <label>Action Title *</label>
                    <input
                      type="text"
                      style={DARK_INPUT_STYLE}
                      value={customTitle}
                      onChange={(e) => setCustomTitle(e.target.value)}
                      placeholder="e.g., Additional Verification Fee"
                      required
                    />
                  </div>
                  <div className={mm.fieldGroup}>
                    <label>Short Description</label>
                    <textarea
                      style={{ ...DARK_INPUT_STYLE, minHeight: "76px", resize: "vertical" }}
                      value={customDescription}
                      onChange={(e) => setCustomDescription(e.target.value)}
                      placeholder="Describe what the client needs to do..."
                    />
                  </div>
                </>
              )}

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "12px",
                }}
              >
                <div className={mm.fieldGroup}>
                  <label>Amount Required</label>
                  <input
                    type="number"
                    step="any"
                    min="0"
                    style={DARK_INPUT_STYLE}
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder={currency === "CRYPTO" ? "1.0" : "0.00"}
                  />
                </div>
                <div className={mm.fieldGroup}>
                  <label>Currency / Type</label>
                  <select
                    style={DARK_INPUT_STYLE}
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                  >
                    <option value="EUR">EUR (Euro €)</option>
                    <option value="USD">USD (US Dollar $)</option>
                    <option value="GBP">GBP (British Pound £)</option>
                    <option value="CRYPTO">Cryptocurrency</option>
                  </select>
                </div>
              </div>

              {currency === "CRYPTO" && (
                <div className={mm.fieldGroup}>
                  <label>Cryptocurrency</label>
                  <select
                    style={DARK_INPUT_STYLE}
                    value={cryptoSymbol}
                    onChange={(e) => setCryptoSymbol(e.target.value)}
                  >
                    {CRYPTO_ACTION_OPTIONS.map((c) => (
                      <option key={c.symbol} value={c.symbol}>
                        {c.name} ({c.symbol})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "12px",
                }}
              >
                <div className={mm.fieldGroup}>
                  <label>Status</label>
                  <select
                    style={DARK_INPUT_STYLE}
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    <option value="pending">Pending</option>
                    <option value="urgent">Urgent (Action Required)</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
                <div className={mm.fieldGroup}>
                  <label>Due Date (Optional)</label>
                  <input
                    type="date"
                    style={DARK_INPUT_STYLE}
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                  />
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "10px",
                  paddingTop: "8px",
                  borderTop: "1px solid rgba(148, 163, 184, 0.14)",
                }}
              >
                <button type="button" className={`${mm.btn} ${mm.btnGhost}`} onClick={onClose}>
                  Cancel
                </button>
                <button
                  type="submit"
                  className={mm.btn}
                  disabled={isSubmitting}
                  style={{
                    background: "#2563eb",
                    color: "#ffffff",
                    borderColor: "#2563eb",
                  }}
                >
                  <Plus size={14} />
                  {isSubmitting ? "Adding..." : "Add Action"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
