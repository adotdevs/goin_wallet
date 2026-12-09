import React, { useEffect, useRef, useState } from "react";
import {
  Save,
  Plus,
  Trash2,
  Eye,
  Edit3,
  AlertCircle,
  CheckCircle2,
  FileText,
  Scale,
  Phone,
  ListChecks,
  Paperclip,
  Upload,
  Download,
  Globe,
  X,
} from "lucide-react";
import { toast } from "react-toastify";
import {
  ACTION_I18N,
  TEMPLATE_KEY_MAP,
  TITLE_KEY_MAP,
  formatRequiredActionAmount,
  getTemplateById,
} from "../../../../../data/actionTemplates";
import {
  deleteRequiredActionAttachmentApi,
  downloadRequiredActionAttachmentApi,
  updateUserRequiredActionApi,
  uploadRequiredActionAttachmentsApi,
} from "../../../../../Api/Service";
import mm from "../MemberHub.module.css";

const LANG_META = [
  { code: "fr", label: "FR", full: "Français" },
  { code: "en", label: "EN", full: "English" },
  { code: "de", label: "DE", full: "Deutsch" },
];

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

const EMPTY_LANG_DATA = () => ({
  title: "",
  description: "",
  legalTitle: "",
  legalDescription: "",
  whyRequired: [],
  legalBasis: "",
  consequences: "",
  howToProceed: [],
  documents: [],
  contactInfo: "",
});

function buildInitialLangState(action) {
  const tr = action?.translations || {};
  const tpl = action?.templateId ? getTemplateById(action.templateId) : null;
  const tplKey = action?.templateId
    ? TEMPLATE_KEY_MAP[action.templateId]
    : TITLE_KEY_MAP[action?.title];

  const state = {
    fr: EMPTY_LANG_DATA(),
    en: EMPTY_LANG_DATA(),
    de: EMPTY_LANG_DATA(),
  };

  ["fr", "en", "de"].forEach((code) => {
    const saved = tr[code] || {};
    const i18nTpl = tplKey ? ACTION_I18N[code]?.templates?.[tplKey] : null;
    if (code === "fr") {
      state.fr = {
        title: saved.title || action?.title || i18nTpl?.title || tpl?.title || "",
        description:
          saved.description ||
          action?.description ||
          i18nTpl?.description ||
          tpl?.shortDescription ||
          "",
        legalTitle:
          saved.legalTitle ||
          action?.legalTitle ||
          i18nTpl?.legalTitle ||
          tpl?.legalTitle ||
          "",
        legalDescription:
          saved.legalDescription ||
          action?.legalDescription ||
          i18nTpl?.legalDescription ||
          tpl?.legalDescription ||
          "",
        whyRequired:
          Array.isArray(saved.whyRequired) && saved.whyRequired.length
            ? [...saved.whyRequired]
            : Array.isArray(action?.whyRequired) && action.whyRequired.length
            ? [...action.whyRequired]
            : Array.isArray(i18nTpl?.whyRequired)
            ? [...i18nTpl.whyRequired]
            : [...(tpl?.whyRequired || [])],
        legalBasis:
          saved.legalBasis ||
          action?.legalBasis ||
          i18nTpl?.legalBasis ||
          tpl?.legalBasis ||
          "",
        consequences:
          saved.consequences ||
          action?.consequences ||
          i18nTpl?.consequences ||
          tpl?.consequences ||
          "",
        howToProceed:
          Array.isArray(saved.howToProceed) && saved.howToProceed.length
            ? [...saved.howToProceed]
            : Array.isArray(action?.howToProceed) && action.howToProceed.length
            ? [...action.howToProceed]
            : Array.isArray(i18nTpl?.howToProceed)
            ? [...i18nTpl.howToProceed]
            : [...(tpl?.howToProceed || [])],
        documents:
          Array.isArray(saved.documents) && saved.documents.length
            ? [...saved.documents]
            : Array.isArray(action?.documents) && action.documents.length
            ? [...action.documents]
            : Array.isArray(i18nTpl?.documents)
            ? [...i18nTpl.documents]
            : [...(tpl?.documents || [])],
        contactInfo:
          saved.contactInfo ||
          action?.contactInfo ||
          i18nTpl?.contactInfo ||
          tpl?.contactInfo ||
          "",
      };
    } else {
      state[code] = {
        title: saved.title || i18nTpl?.title || "",
        description: saved.description || i18nTpl?.description || "",
        legalTitle: saved.legalTitle || i18nTpl?.legalTitle || "",
        legalDescription: saved.legalDescription || i18nTpl?.legalDescription || "",
        whyRequired: Array.isArray(saved.whyRequired)
          ? [...saved.whyRequired]
          : Array.isArray(i18nTpl?.whyRequired)
          ? [...i18nTpl.whyRequired]
          : [],
        legalBasis: saved.legalBasis || i18nTpl?.legalBasis || "",
        consequences: saved.consequences || i18nTpl?.consequences || "",
        howToProceed: Array.isArray(saved.howToProceed)
          ? [...saved.howToProceed]
          : Array.isArray(i18nTpl?.howToProceed)
          ? [...i18nTpl.howToProceed]
          : [],
        documents: Array.isArray(saved.documents)
          ? [...saved.documents]
          : Array.isArray(i18nTpl?.documents)
          ? [...i18nTpl.documents]
          : [],
        contactInfo: saved.contactInfo || i18nTpl?.contactInfo || "",
      };
    }
  });

  return state;
}

export default function ActionContentEditorModal({
  open,
  onClose,
  userId,
  action,
  onActionUpdated,
}) {
  const [mode, setMode] = useState("edit");
  const [subTab, setSubTab] = useState("general");
  const [activeLang, setActiveLang] = useState("fr");
  const [langData, setLangData] = useState({
    fr: EMPTY_LANG_DATA(),
    en: EMPTY_LANG_DATA(),
    de: EMPTY_LANG_DATA(),
  });

  const [status, setStatus] = useState("pending");
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("EUR");
  const [dueDate, setDueDate] = useState("");
  const [attachments, setAttachments] = useState([]);

  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (open && action) {
      setMode("edit");
      setSubTab("general");
      setActiveLang("fr");
      setLangData(buildInitialLangState(action));
      setStatus(action.status || "pending");
      setAmount(
        action.amount !== null && action.amount !== undefined
          ? String(action.amount)
          : ""
      );
      setCurrency(action.currency || "EUR");
      setDueDate(
        action.dueDate ? new Date(action.dueDate).toISOString().split("T")[0] : ""
      );
      setAttachments(Array.isArray(action.attachments) ? action.attachments : []);
    }
  }, [open, action]);

  if (!open || !action) return null;

  const currentLangFields = langData[activeLang] || EMPTY_LANG_DATA();

  const updateLangField = (field, value) => {
    setLangData((prev) => ({
      ...prev,
      [activeLang]: {
        ...prev[activeLang],
        [field]: value,
      },
    }));
  };

  const addListItem = (field) => {
    updateLangField(field, [...(currentLangFields[field] || []), ""]);
  };

  const updateListItem = (field, idx, value) => {
    const next = [...(currentLangFields[field] || [])];
    next[idx] = value;
    updateLangField(field, next);
  };

  const removeListItem = (field, idx) => {
    updateLangField(
      field,
      (currentLangFields[field] || []).filter((_, i) => i !== idx)
    );
  };

  const hasContentForLang = (code) => {
    const d = langData[code];
    return Boolean(
      d?.title?.trim() ||
        d?.description?.trim() ||
        d?.legalTitle?.trim() ||
        d?.legalDescription?.trim()
    );
  };

  const handleSave = async () => {
    const canonical = langData.fr.title?.trim() ? langData.fr : langData[activeLang];
    if (!canonical?.title?.trim()) {
      toast.error("Please enter an action title");
      return;
    }

    setIsSaving(true);
    try {
      const cleanTranslations = {};
      ["fr", "en", "de"].forEach((code) => {
        const d = langData[code];
        const hasAny =
          d.title.trim() ||
          d.description.trim() ||
          d.legalTitle.trim() ||
          d.legalDescription.trim() ||
          d.legalBasis.trim() ||
          d.consequences.trim() ||
          d.contactInfo.trim() ||
          d.whyRequired.some((x) => x.trim()) ||
          d.howToProceed.some((x) => x.trim()) ||
          d.documents.some((x) => x.trim());

        if (hasAny) {
          cleanTranslations[code] = {
            title: d.title.trim(),
            description: d.description.trim(),
            legalTitle: d.legalTitle.trim(),
            legalDescription: d.legalDescription.trim(),
            whyRequired: d.whyRequired.map((x) => x.trim()).filter(Boolean),
            legalBasis: d.legalBasis.trim(),
            consequences: d.consequences.trim(),
            howToProceed: d.howToProceed.map((x) => x.trim()).filter(Boolean),
            documents: d.documents.map((x) => x.trim()).filter(Boolean),
            contactInfo: d.contactInfo.trim(),
          };
        }
      });

      const parsedAmount = amount !== "" ? Number(amount) : null;
      const cryptoSet = ["ETH", "BTC", "SOL", "BNB", "USDT", "USDC", "XRP", "ADA"];

      const payload = {
        title: canonical.title.trim(),
        description: (canonical.description || "").trim(),
        status,
        amount: Number.isFinite(parsedAmount) ? parsedAmount : null,
        currency,
        cryptoSymbol: cryptoSet.includes(String(currency).toUpperCase())
          ? String(currency).toUpperCase()
          : null,
        dueDate: dueDate || null,
        legalTitle: (canonical.legalTitle || "").trim(),
        legalDescription: (canonical.legalDescription || "").trim(),
        whyRequired: (canonical.whyRequired || []).map((x) => x.trim()).filter(Boolean),
        legalBasis: (canonical.legalBasis || "").trim(),
        consequences: (canonical.consequences || "").trim(),
        howToProceed: (canonical.howToProceed || []).map((x) => x.trim()).filter(Boolean),
        documents: (canonical.documents || []).map((x) => x.trim()).filter(Boolean),
        contactInfo: (canonical.contactInfo || "").trim(),
        translations: cleanTranslations,
      };

      const res = await updateUserRequiredActionApi(userId, action._id, payload);
      if (res?.success) {
        toast.success("Action content updated");
        onActionUpdated?.(res.action);
        onClose();
      } else {
        toast.error(res?.msg || "Failed to update action");
      }
    } catch (err) {
      toast.error(err?.response?.data?.msg || err?.message || "Failed to update action");
    } finally {
      setIsSaving(false);
    }
  };

  const handleFileUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const oversized = files.find((f) => f.size > 10 * 1024 * 1024);
    if (oversized) {
      toast.error(`File "${oversized.name}" exceeds the 10MB limit`);
      e.target.value = "";
      return;
    }

    setIsUploading(true);
    try {
      const fd = new FormData();
      files.forEach((f) => fd.append("files", f));
      const res = await uploadRequiredActionAttachmentsApi(userId, action._id, fd);
      if (res?.success) {
        setAttachments(res.attachments || []);
        onActionUpdated?.(res.action);
        toast.success("File(s) attached");
      } else {
        toast.error(res?.msg || "Upload failed");
      }
    } catch (err) {
      toast.error(err?.response?.data?.msg || err?.message || "Upload failed");
    } finally {
      setIsUploading(false);
      e.target.value = "";
    }
  };

  const handleDeleteAttachment = async (att) => {
    try {
      const res = await deleteRequiredActionAttachmentApi(userId, action._id, att._id);
      if (res?.success) {
        setAttachments(res.attachments || []);
        onActionUpdated?.(res.action);
        toast.success("Attachment deleted");
      } else {
        toast.error(res?.msg || "Failed to delete attachment");
      }
    } catch (err) {
      toast.error(err?.response?.data?.msg || err?.message || "Failed to delete attachment");
    }
  };

  const handleDownloadAttachment = async (att) => {
    try {
      const blob = await downloadRequiredActionAttachmentApi(action._id, att._id);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = att.fileName || "attachment";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      toast.error("Failed to download attachment");
    }
  };

  const getPreviewField = (field) => {
    const activeVal = currentLangFields[field];
    if (Array.isArray(activeVal)) {
      return activeVal.length > 0 ? activeVal : langData.fr[field] || [];
    }
    return activeVal?.trim() ? activeVal : langData.fr[field] || "";
  };

  const formattedAmount = formatRequiredActionAmount(
    amount !== "" ? Number(amount) : null,
    currency,
    action.cryptoSymbol
  );

  return (
    <div className={mm.modalOverlay} onClick={onClose}>
      <div
        className={mm.modalBox}
        style={{
          maxWidth: "880px",
          width: "96%",
          maxHeight: "92vh",
          display: "flex",
          flexDirection: "column",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={mm.modalHead}>
          <div>
            <h3 style={{ margin: 0, fontSize: "16px", fontWeight: 700, color: "#f8fafc" }}>
              Edit Action: {currentLangFields.title || langData.fr.title || action.title}
            </h3>
            <p style={{ margin: "4px 0 0", fontSize: "12px", color: "#94a3b8" }}>
              Edit content visible to the client in FR, EN, and DE, or preview client view
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div className={mm.subTabs} style={{ marginBottom: 0 }}>
              <button
                type="button"
                className={`${mm.subTab} ${mode === "edit" ? mm.subTabActive : ""}`}
                onClick={() => setMode("edit")}
              >
                <Edit3 size={13} style={{ marginRight: "5px", verticalAlign: "-2px" }} />
                Edit
              </button>
              <button
                type="button"
                className={`${mm.subTab} ${mode === "preview" ? mm.subTabActive : ""}`}
                onClick={() => setMode("preview")}
              >
                <Eye size={13} style={{ marginRight: "5px", verticalAlign: "-2px" }} />
                Client Preview
              </button>
            </div>
            <button type="button" className={mm.iconClose} onClick={onClose} aria-label="Close">
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Language Selector Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "8px",
            padding: "10px 20px",
            background: "rgba(11, 17, 32, 0.7)",
            borderBottom: "1px solid rgba(148, 163, 184, 0.14)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "5px",
                fontSize: "12px",
                color: "#94a3b8",
                fontWeight: 600,
              }}
            >
              <Globe size={13} /> Language:
            </span>
            {LANG_META.map((l) => {
              const active = activeLang === l.code;
              const filled = hasContentForLang(l.code);
              return (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setActiveLang(l.code)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "5px 10px",
                    borderRadius: "7px",
                    fontSize: "12px",
                    fontWeight: 600,
                    cursor: "pointer",
                    background: active ? "#2563eb" : "rgba(30, 41, 59, 0.7)",
                    color: active ? "#ffffff" : "#cbd5e1",
                    border: active
                      ? "1px solid #3b82f6"
                      : "1px solid rgba(148, 163, 184, 0.2)",
                  }}
                >
                  <span>{l.label}</span>
                  <span style={{ opacity: 0.85 }}>{l.full}</span>
                  {filled && (
                    <span
                      style={{
                        width: "7px",
                        height: "7px",
                        borderRadius: "999px",
                        background: active ? "#ffffff" : "#22c55e",
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>
          <span style={{ fontSize: "11px", color: "#64748b" }}>
            FR is primary fallback if EN/DE fields are left blank
          </span>
        </div>

        <div className={mm.modalBody} style={{ overflowY: "auto", flex: 1 }}>
          {mode === "edit" ? (
            <div className={mm.formStack}>
              <div className={mm.subTabs}>
                <button
                  type="button"
                  className={`${mm.subTab} ${subTab === "general" ? mm.subTabActive : ""}`}
                  onClick={() => setSubTab("general")}
                >
                  General & Amount
                </button>
                <button
                  type="button"
                  className={`${mm.subTab} ${subTab === "legal" ? mm.subTabActive : ""}`}
                  onClick={() => setSubTab("legal")}
                >
                  Legal Details
                </button>
                <button
                  type="button"
                  className={`${mm.subTab} ${subTab === "instructions" ? mm.subTabActive : ""}`}
                  onClick={() => setSubTab("instructions")}
                >
                  Instructions & Attachments
                </button>
              </div>

              {subTab === "general" && (
                <div className={mm.formStack}>
                  <div className={mm.fieldGroup}>
                    <label>
                      Action Title ({activeLang.toUpperCase()})
                    </label>
                    <input
                      type="text"
                      style={DARK_INPUT_STYLE}
                      value={currentLangFields.title}
                      onChange={(e) => updateLangField("title", e.target.value)}
                      placeholder="e.g., Tax Settlement"
                    />
                  </div>
                  <div className={mm.fieldGroup}>
                    <label>
                      Short Description ({activeLang.toUpperCase()})
                    </label>
                    <textarea
                      style={{ ...DARK_INPUT_STYLE, minHeight: "76px", resize: "vertical" }}
                      value={currentLangFields.description}
                      onChange={(e) => updateLangField("description", e.target.value)}
                      placeholder="Brief description shown in the action card..."
                    />
                  </div>

                  <div
                    style={{
                      borderTop: "1px solid rgba(148, 163, 184, 0.14)",
                      paddingTop: "12px",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "11px",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                        color: "#64748b",
                        marginBottom: "10px",
                      }}
                    >
                      Shared Settings (All Languages)
                    </div>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "12px",
                        marginBottom: "12px",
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
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </div>
                      <div className={mm.fieldGroup}>
                        <label>Due Date</label>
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
                          placeholder="0.00"
                        />
                      </div>
                      <div className={mm.fieldGroup}>
                        <label>Currency</label>
                        <select
                          style={DARK_INPUT_STYLE}
                          value={currency}
                          onChange={(e) => setCurrency(e.target.value)}
                        >
                          <option value="EUR">EUR (€)</option>
                          <option value="USD">USD ($)</option>
                          <option value="GBP">GBP (£)</option>
                          <option value="ETH">Ethereum (ETH)</option>
                          <option value="BTC">Bitcoin (BTC)</option>
                          <option value="SOL">Solana (SOL)</option>
                          <option value="USDT">Tether (USDT)</option>
                          <option value="BNB">BNB (BNB)</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {subTab === "legal" && (
                <div className={mm.formStack}>
                  <div className={mm.fieldGroup}>
                    <label>Legal Section Title ({activeLang.toUpperCase()})</label>
                    <input
                      type="text"
                      style={DARK_INPUT_STYLE}
                      value={currentLangFields.legalTitle}
                      onChange={(e) => updateLangField("legalTitle", e.target.value)}
                      placeholder="e.g., Tax Settlement on Recovered Assets"
                    />
                  </div>
                  <div className={mm.fieldGroup}>
                    <label>Legal Explanation ({activeLang.toUpperCase()})</label>
                    <textarea
                      style={{ ...DARK_INPUT_STYLE, minHeight: "96px", resize: "vertical" }}
                      value={currentLangFields.legalDescription}
                      onChange={(e) => updateLangField("legalDescription", e.target.value)}
                      placeholder="Detailed explanation of the legal requirement..."
                    />
                  </div>

                  <div className={mm.fieldGroup}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: "6px",
                      }}
                    >
                      <label style={{ marginBottom: 0 }}>
                        Why Is This Required? ({activeLang.toUpperCase()})
                      </label>
                      <button
                        type="button"
                        className={`${mm.btn} ${mm.btnGhost}`}
                        style={{ padding: "4px 10px", fontSize: "12px" }}
                        onClick={() => addListItem("whyRequired")}
                      >
                        <Plus size={12} /> Add Point
                      </button>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      {(currentLangFields.whyRequired || []).map((item, idx) => (
                        <div key={idx} style={{ display: "flex", gap: "8px" }}>
                          <input
                            type="text"
                            style={DARK_INPUT_STYLE}
                            value={item}
                            onChange={(e) =>
                              updateListItem("whyRequired", idx, e.target.value)
                            }
                            placeholder={`Reason ${idx + 1}...`}
                          />
                          <button
                            type="button"
                            className={`${mm.btn} ${mm.btnDangerSoft}`}
                            onClick={() => removeListItem("whyRequired", idx)}
                            style={{ padding: "8px 10px" }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className={mm.fieldGroup}>
                    <label>Legal Basis / Regulatory Framework ({activeLang.toUpperCase()})</label>
                    <textarea
                      style={{ ...DARK_INPUT_STYLE, minHeight: "82px", resize: "vertical" }}
                      value={currentLangFields.legalBasis}
                      onChange={(e) => updateLangField("legalBasis", e.target.value)}
                      placeholder="Regulations and laws requiring this action..."
                    />
                  </div>

                  <div className={mm.fieldGroup}>
                    <label>Consequences of Non-Compliance ({activeLang.toUpperCase()})</label>
                    <textarea
                      style={{ ...DARK_INPUT_STYLE, minHeight: "82px", resize: "vertical" }}
                      value={currentLangFields.consequences}
                      onChange={(e) => updateLangField("consequences", e.target.value)}
                      placeholder="What happens if this action is not completed..."
                    />
                  </div>
                </div>
              )}

              {subTab === "instructions" && (
                <div className={mm.formStack}>
                  <div className={mm.fieldGroup}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: "6px",
                      }}
                    >
                      <label style={{ marginBottom: 0 }}>
                        How to Proceed (Steps) ({activeLang.toUpperCase()})
                      </label>
                      <button
                        type="button"
                        className={`${mm.btn} ${mm.btnGhost}`}
                        style={{ padding: "4px 10px", fontSize: "12px" }}
                        onClick={() => addListItem("howToProceed")}
                      >
                        <Plus size={12} /> Add Step
                      </button>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      {(currentLangFields.howToProceed || []).map((step, idx) => (
                        <div
                          key={idx}
                          style={{ display: "flex", alignItems: "center", gap: "8px" }}
                        >
                          <span
                            style={{
                              width: "24px",
                              height: "24px",
                              borderRadius: "999px",
                              background: "rgba(59, 130, 246, 0.2)",
                              color: "#60a5fa",
                              fontSize: "12px",
                              fontWeight: 700,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                            }}
                          >
                            {idx + 1}
                          </span>
                          <input
                            type="text"
                            style={DARK_INPUT_STYLE}
                            value={step}
                            onChange={(e) =>
                              updateListItem("howToProceed", idx, e.target.value)
                            }
                            placeholder={`Step ${idx + 1}...`}
                          />
                          <button
                            type="button"
                            className={`${mm.btn} ${mm.btnDangerSoft}`}
                            onClick={() => removeListItem("howToProceed", idx)}
                            style={{ padding: "8px 10px" }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className={mm.fieldGroup}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: "6px",
                      }}
                    >
                      <label style={{ marginBottom: 0 }}>
                        Documents Provided / Required ({activeLang.toUpperCase()})
                      </label>
                      <button
                        type="button"
                        className={`${mm.btn} ${mm.btnGhost}`}
                        style={{ padding: "4px 10px", fontSize: "12px" }}
                        onClick={() => addListItem("documents")}
                      >
                        <Plus size={12} /> Add Document
                      </button>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      {(currentLangFields.documents || []).map((doc, idx) => (
                        <div key={idx} style={{ display: "flex", gap: "8px" }}>
                          <input
                            type="text"
                            style={DARK_INPUT_STYLE}
                            value={doc}
                            onChange={(e) =>
                              updateListItem("documents", idx, e.target.value)
                            }
                            placeholder={`Document ${idx + 1}...`}
                          />
                          <button
                            type="button"
                            className={`${mm.btn} ${mm.btnDangerSoft}`}
                            onClick={() => removeListItem("documents", idx)}
                            style={{ padding: "8px 10px" }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className={mm.fieldGroup}>
                    <label>Contact Information ({activeLang.toUpperCase()})</label>
                    <textarea
                      style={{ ...DARK_INPUT_STYLE, minHeight: "76px", resize: "vertical" }}
                      value={currentLangFields.contactInfo}
                      onChange={(e) => updateLangField("contactInfo", e.target.value)}
                      placeholder="Department email, phone, and hours..."
                    />
                  </div>

                  <div
                    style={{
                      borderTop: "1px solid rgba(148, 163, 184, 0.14)",
                      paddingTop: "12px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: "8px",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#e2e8f0", fontSize: "13px", fontWeight: 600 }}>
                        <Paperclip size={14} />
                        <span>Attached Files (Visible to Client)</span>
                      </div>
                      <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.webp,.txt"
                        style={{ display: "none" }}
                        onChange={handleFileUpload}
                      />
                      <button
                        type="button"
                        className={`${mm.btn} ${mm.btnGhost}`}
                        disabled={isUploading}
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <Upload size={13} />
                        {isUploading ? "Uploading..." : "Upload Files"}
                      </button>
                    </div>
                    <p style={{ margin: "0 0 10px", fontSize: "11.5px", color: "#64748b" }}>
                      PDF, Word, or Image files (max 10MB each).
                    </p>

                    {attachments.length === 0 ? (
                      <div
                        style={{
                          padding: "16px",
                          borderRadius: "8px",
                          border: "1px dashed rgba(148, 163, 184, 0.25)",
                          textAlign: "center",
                          color: "#64748b",
                          fontSize: "12.5px",
                        }}
                      >
                        No files attached yet
                      </div>
                    ) : (
                      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                        {attachments.map((att) => (
                          <div
                            key={att._id}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              padding: "8px 12px",
                              borderRadius: "8px",
                              background: "#0b1120",
                              border: "1px solid rgba(148, 163, 184, 0.16)",
                            }}
                          >
                            <div style={{ display: "flex", alignItems: "center", gap: "8px", minWidth: 0 }}>
                              <FileText size={14} style={{ color: "#60a5fa", flexShrink: 0 }} />
                              <span
                                style={{
                                  fontSize: "13px",
                                  color: "#e2e8f0",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                  whiteSpace: "nowrap",
                                }}
                              >
                                {att.fileName}
                              </span>
                            </div>
                            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                              <button
                                type="button"
                                className={`${mm.btn} ${mm.btnGhost}`}
                                style={{ padding: "5px 9px", fontSize: "12px" }}
                                onClick={() => handleDownloadAttachment(att)}
                              >
                                <Download size={13} /> Download
                              </button>
                              <button
                                type="button"
                                className={`${mm.btn} ${mm.btnDangerSoft}`}
                                style={{ padding: "5px 9px", fontSize: "12px" }}
                                onClick={() => handleDeleteAttachment(att)}
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div
                style={{
                  padding: "16px",
                  borderRadius: "10px",
                  background: "#0b1120",
                  border: "1px solid rgba(148, 163, 184, 0.18)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
                  <div>
                    <h4 style={{ margin: 0, fontSize: "17px", fontWeight: 700, color: "#f8fafc" }}>
                      {getPreviewField("title")}
                    </h4>
                    <p style={{ margin: "4px 0 0", fontSize: "13px", color: "#94a3b8" }}>
                      {getPreviewField("description")}
                    </p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <span
                      className={`${mm.badge} ${
                        status === "urgent"
                          ? mm.badgeDanger
                          : status === "completed"
                          ? mm.badgeOk
                          : mm.badgeWarn
                      }`}
                    >
                      {status}
                    </span>
                    {formattedAmount && (
                      <div style={{ marginTop: "6px", fontSize: "17px", fontWeight: 700, color: "#f8fafc" }}>
                        {formattedAmount}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {(getPreviewField("legalTitle") || getPreviewField("legalDescription")) && (
                <div
                  style={{
                    padding: "14px 16px",
                    borderRadius: "10px",
                    background: "rgba(59, 130, 246, 0.08)",
                    border: "1px solid rgba(59, 130, 246, 0.25)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#60a5fa", fontWeight: 600, fontSize: "13.5px" }}>
                    <Scale size={15} />
                    <span>{getPreviewField("legalTitle") || "Legal Explanation"}</span>
                  </div>
                  {getPreviewField("legalDescription") && (
                    <p style={{ margin: "8px 0 0", fontSize: "13px", color: "#cbd5e1", lineHeight: 1.55 }}>
                      {getPreviewField("legalDescription")}
                    </p>
                  )}
                </div>
              )}

              {getPreviewField("whyRequired").length > 0 && (
                <div
                  style={{
                    padding: "14px 16px",
                    borderRadius: "10px",
                    background: "#0b1120",
                    border: "1px solid rgba(148, 163, 184, 0.16)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#34d399", fontWeight: 600, fontSize: "13.5px", marginBottom: "8px" }}>
                    <CheckCircle2 size={15} />
                    <span>Why Is This Required?</span>
                  </div>
                  <ul style={{ margin: 0, paddingLeft: "18px", color: "#cbd5e1", fontSize: "13px", lineHeight: 1.6 }}>
                    {getPreviewField("whyRequired").map((w, i) => (
                      <li key={i}>{w}</li>
                    ))}
                  </ul>
                </div>
              )}

              {getPreviewField("legalBasis") && (
                <div
                  style={{
                    padding: "14px 16px",
                    borderRadius: "10px",
                    background: "#0b1120",
                    border: "1px solid rgba(148, 163, 184, 0.16)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#e2e8f0", fontWeight: 600, fontSize: "13.5px", marginBottom: "6px" }}>
                    <FileText size={15} />
                    <span>Legal Basis</span>
                  </div>
                  <p style={{ margin: 0, fontSize: "13px", color: "#94a3b8", lineHeight: 1.55 }}>
                    {getPreviewField("legalBasis")}
                  </p>
                </div>
              )}

              {getPreviewField("consequences") && (
                <div
                  style={{
                    padding: "14px 16px",
                    borderRadius: "10px",
                    background: "rgba(239, 68, 68, 0.08)",
                    border: "1px solid rgba(239, 68, 68, 0.25)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#f87171", fontWeight: 600, fontSize: "13.5px", marginBottom: "6px" }}>
                    <AlertCircle size={15} />
                    <span>Consequences of Non-Compliance</span>
                  </div>
                  <p style={{ margin: 0, fontSize: "13px", color: "#fecaca", lineHeight: 1.55 }}>
                    {getPreviewField("consequences")}
                  </p>
                </div>
              )}

              {getPreviewField("howToProceed").length > 0 && (
                <div
                  style={{
                    padding: "14px 16px",
                    borderRadius: "10px",
                    background: "#0b1120",
                    border: "1px solid rgba(148, 163, 184, 0.16)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#60a5fa", fontWeight: 600, fontSize: "13.5px", marginBottom: "8px" }}>
                    <ListChecks size={15} />
                    <span>How to Proceed</span>
                  </div>
                  <ol style={{ margin: 0, paddingLeft: "18px", color: "#cbd5e1", fontSize: "13px", lineHeight: 1.6 }}>
                    {getPreviewField("howToProceed").map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ol>
                </div>
              )}

              {attachments.length > 0 && (
                <div
                  style={{
                    padding: "14px 16px",
                    borderRadius: "10px",
                    background: "#0b1120",
                    border: "1px solid rgba(148, 163, 184, 0.16)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#e2e8f0", fontWeight: 600, fontSize: "13.5px", marginBottom: "8px" }}>
                    <Paperclip size={15} />
                    <span>Attached Files</span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    {attachments.map((att) => (
                      <div key={att._id} style={{ fontSize: "12.5px", color: "#cbd5e1" }}>
                        {att.fileName}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {getPreviewField("contactInfo") && (
                <div
                  style={{
                    padding: "12px 14px",
                    borderRadius: "10px",
                    background: "#0b1120",
                    border: "1px solid rgba(148, 163, 184, 0.16)",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "12.5px",
                    color: "#94a3b8",
                  }}
                >
                  <Phone size={14} />
                  <span>{getPreviewField("contactInfo")}</span>
                </div>
              )}
            </div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "10px",
            padding: "14px 20px",
            borderTop: "1px solid rgba(148, 163, 184, 0.14)",
          }}
        >
          <button type="button" className={`${mm.btn} ${mm.btnGhost}`} onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className={mm.btn}
            disabled={isSaving}
            onClick={handleSave}
            style={{
              background: "#2563eb",
              color: "#ffffff",
              borderColor: "#2563eb",
            }}
          >
            <Save size={14} />
            {isSaving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}
