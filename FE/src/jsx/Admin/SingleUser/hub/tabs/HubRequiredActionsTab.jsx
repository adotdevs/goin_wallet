import React, { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Plus,
  CheckCircle2,
  Edit3,
  Trash2,
  ListChecks,
  Paperclip,
  Calendar,
  X,
} from "lucide-react";
import { toast } from "react-toastify";
import {
  deleteUserRequiredActionApi,
  getUserRequiredActionsApi,
  updateUserRequiredActionApi,
} from "../../../../../Api/Service";
import { formatRequiredActionAmount } from "../../../../../data/actionTemplates";
import ActionTemplateSelectorModal from "./ActionTemplateSelectorModal";
import ActionContentEditorModal from "./ActionContentEditorModal";
import mm from "../MemberHub.module.css";

const getStatusBadgeClass = (status) => {
  if (status === "completed") return mm.badgeOk;
  if (status === "urgent") return mm.badgeDanger;
  if (status === "cancelled") return mm.badgeMuted;
  return mm.badgeWarn;
};

export default function HubRequiredActionsTab() {
  const { id } = useParams();
  const [actions, setActions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingAction, setEditingAction] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [busyId, setBusyId] = useState(null);

  const loadActions = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    try {
      const res = await getUserRequiredActionsApi(id);
      if (res?.success) {
        setActions(Array.isArray(res.actions) ? res.actions : []);
      } else {
        toast.error(res?.msg || "Failed to load required actions");
      }
    } catch (err) {
      toast.error(err?.response?.data?.msg || err?.message || "Failed to load required actions");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadActions();
  }, [loadActions]);

  const handleCompleteAction = async (action) => {
    if (!id || !action?._id) return;
    setBusyId(action._id);
    try {
      const res = await updateUserRequiredActionApi(id, action._id, {
        status: "completed",
      });
      if (res?.success && res.action) {
        setActions((prev) =>
          prev.map((a) => (a._id === res.action._id ? res.action : a))
        );
        toast.success(`"${action.title}" marked as completed`);
      } else {
        toast.error(res?.msg || "Failed to complete action");
      }
    } catch (err) {
      toast.error(err?.response?.data?.msg || err?.message || "Failed to complete action");
    } finally {
      setBusyId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!id || !deleteTarget?._id) return;
    const targetId = deleteTarget._id;
    setBusyId(targetId);
    try {
      const res = await deleteUserRequiredActionApi(id, targetId);
      if (res?.success) {
        setActions((prev) => prev.filter((a) => a._id !== targetId));
        toast.success("Required action deleted");
        setDeleteTarget(null);
      } else {
        toast.error(res?.msg || "Failed to delete action");
      }
    } catch (err) {
      toast.error(err?.response?.data?.msg || err?.message || "Failed to delete action");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className={`${mm.card} ${mm.cardPad}`}>
      <div className={mm.cardHead}>
        <div>
          <h3 className={mm.title}>Required Actions</h3>
          <p className={mm.subtitle}>
            Steps required to unlock funds — managed exclusively by Super Admin
          </p>
        </div>
        <button
          type="button"
          className={mm.btn}
          onClick={() => setShowAddModal(true)}
          style={{
            background: "#2563eb",
            color: "#ffffff",
            borderColor: "#2563eb",
          }}
        >
          <Plus size={15} />
          Add Action
        </button>
      </div>

      {loading ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <div className={mm.skel} style={{ height: "64px" }} />
          <div className={mm.skel} style={{ height: "64px" }} />
        </div>
      ) : actions.length === 0 ? (
        <div
          className={mm.empty}
          style={{
            border: "1px dashed rgba(148, 163, 184, 0.2)",
            borderRadius: "10px",
            background: "rgba(11, 17, 32, 0.4)",
          }}
        >
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "10px",
              background: "rgba(59, 130, 246, 0.12)",
              color: "#60a5fa",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ListChecks size={22} />
          </div>
          <div style={{ fontWeight: 600, color: "#cbd5e1" }}>
            No required actions assigned to this client yet
          </div>
          <button
            type="button"
            className={`${mm.btn} ${mm.btnGhost}`}
            style={{ marginTop: "6px" }}
            onClick={() => setShowAddModal(true)}
          >
            <Plus size={14} /> Add First Action
          </button>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {actions.map((action, index) => {
            const isCompleted = action.status === "completed";
            const amountText = formatRequiredActionAmount(
              action.amount,
              action.currency,
              action.cryptoSymbol
            );
            const attachmentCount = Array.isArray(action.attachments)
              ? action.attachments.length
              : 0;

            return (
              <div
                key={action._id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "14px",
                  flexWrap: "wrap",
                  padding: "14px 16px",
                  borderRadius: "10px",
                  background: isCompleted ? "rgba(15, 23, 42, 0.55)" : "#0b1120",
                  border:
                    action.status === "urgent"
                      ? "1px solid rgba(239, 68, 68, 0.35)"
                      : "1px solid rgba(148, 163, 184, 0.16)",
                }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", gap: "12px", flex: 1, minWidth: "240px" }}>
                  <div
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "999px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "13px",
                      fontWeight: 700,
                      flexShrink: 0,
                      background: isCompleted
                        ? "rgba(16, 185, 129, 0.18)"
                        : "rgba(59, 130, 246, 0.18)",
                      color: isCompleted ? "#34d399" : "#60a5fa",
                    }}
                  >
                    {isCompleted ? <CheckCircle2 size={16} /> : index + 1}
                  </div>

                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                      <span
                        style={{
                          fontSize: "14.5px",
                          fontWeight: 600,
                          color: isCompleted ? "#94a3b8" : "#f8fafc",
                        }}
                      >
                        {action.title}
                      </span>
                      <span className={`${mm.badge} ${getStatusBadgeClass(action.status)}`}>
                        {action.status}
                      </span>
                      {action.templateId && action.templateId !== "custom" && (
                        <span className={`${mm.badge} ${mm.badgeMuted}`}>
                          Template
                        </span>
                      )}
                      {attachmentCount > 0 && (
                        <span className={`${mm.badge} ${mm.badgeInfo}`}>
                          <Paperclip size={11} style={{ marginRight: "4px" }} />
                          {attachmentCount}
                        </span>
                      )}
                    </div>

                    {action.description && (
                      <p
                        style={{
                          margin: "4px 0 0",
                          fontSize: "13px",
                          color: "#94a3b8",
                          lineHeight: 1.45,
                        }}
                      >
                        {action.description}
                      </p>
                    )}

                    {(amountText || action.dueDate) && (
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                          flexWrap: "wrap",
                          marginTop: "6px",
                          fontSize: "12.5px",
                        }}
                      >
                        {amountText && (
                          <span style={{ fontWeight: 700, color: "#f8fafc" }}>
                            Amount: {amountText}
                          </span>
                        )}
                        {action.dueDate && (
                          <span
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "4px",
                              color: "#94a3b8",
                            }}
                          >
                            <Calendar size={12} />
                            Due: {new Date(action.dueDate).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  {!isCompleted && (
                    <button
                      type="button"
                      className={`${mm.btn} ${mm.btnSuccess}`}
                      disabled={busyId === action._id}
                      onClick={() => handleCompleteAction(action)}
                    >
                      <CheckCircle2 size={14} />
                      Complete
                    </button>
                  )}
                  <button
                    type="button"
                    className={`${mm.btn} ${mm.btnGhost}`}
                    title="Edit Content & Translations"
                    onClick={() => setEditingAction(action)}
                  >
                    <Edit3 size={14} />
                    Edit
                  </button>
                  <button
                    type="button"
                    className={`${mm.btn} ${mm.btnDangerSoft}`}
                    title="Delete Action"
                    disabled={busyId === action._id}
                    onClick={() => setDeleteTarget(action)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <ActionTemplateSelectorModal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        userId={id}
        existingActionsCount={actions.length}
        onActionCreated={(created) => {
          if (created) {
            setActions((prev) => [...prev, created]);
          } else {
            loadActions();
          }
        }}
      />

      <ActionContentEditorModal
        open={Boolean(editingAction)}
        onClose={() => setEditingAction(null)}
        userId={id}
        action={editingAction}
        onActionUpdated={(updated) => {
          if (updated) {
            setActions((prev) =>
              prev.map((a) => (a._id === updated._id ? updated : a))
            );
          } else {
            loadActions();
          }
        }}
      />

      {deleteTarget && (
        <div className={mm.modalOverlay} onClick={() => setDeleteTarget(null)}>
          <div
            className={mm.modalBox}
            style={{ maxWidth: "420px", width: "92%" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={mm.modalHead}>
              <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: "#f8fafc" }}>
                Delete Required Action
              </h3>
              <button
                type="button"
                className={mm.iconClose}
                onClick={() => setDeleteTarget(null)}
              >
                <X size={16} />
              </button>
            </div>
            <div className={mm.modalBody}>
              <p style={{ margin: "0 0 16px", fontSize: "13.5px", color: "#cbd5e1", lineHeight: 1.5 }}>
                Delete <strong>{deleteTarget.title}</strong> for this client? This also removes
                any attached files.
              </p>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
                <button
                  type="button"
                  className={`${mm.btn} ${mm.btnGhost}`}
                  onClick={() => setDeleteTarget(null)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className={`${mm.btn} ${mm.btnDangerSoft}`}
                  disabled={busyId === deleteTarget._id}
                  onClick={handleConfirmDelete}
                  style={{
                    background: "#dc2626",
                    color: "#ffffff",
                    borderColor: "#dc2626",
                  }}
                >
                  {busyId === deleteTarget._id ? "Deleting..." : "Delete"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
