const mongoose = require("mongoose");
const catchAsyncErrors = require("../middlewares/catchAsyncErrors");
const ErrorHandler = require("../utils/errorHandler");
const RequiredAction = require("../models/requiredActionModel");
const User = require("../models/userModel");
const {
  uploadBufferToCloudinary,
  deleteFromCloudinary,
  fetchCloudinaryAssetBuffer,
} = require("../utils/kycPortalCloudinary");

const ALLOWED_STATUSES = new Set([
  "pending",
  "urgent",
  "in_progress",
  "completed",
  "cancelled",
]);

const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024;

const normalizeStringArray = (val) => {
  if (!Array.isArray(val)) return [];
  return val
    .map((item) => String(item ?? "").trim())
    .filter(Boolean);
};

const sanitizeAmount = (val) => {
  if (val === null || val === undefined || val === "") return null;
  const num = Number(val);
  return Number.isFinite(num) && num >= 0 ? num : null;
};

const sanitizeTranslations = (raw) => {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const out = {};
  for (const lang of ["fr", "en", "de"]) {
    const bag = raw[lang];
    if (!bag || typeof bag !== "object" || Array.isArray(bag)) continue;
    const cleaned = {};
    for (const key of [
      "title",
      "description",
      "legalTitle",
      "legalDescription",
      "legalBasis",
      "consequences",
      "contactInfo",
    ]) {
      if (typeof bag[key] === "string" && bag[key].trim()) {
        cleaned[key] = bag[key].trim();
      }
    }
    for (const arrKey of ["whyRequired", "howToProceed", "documents"]) {
      if (Array.isArray(bag[arrKey])) {
        const items = normalizeStringArray(bag[arrKey]);
        if (items.length > 0) cleaned[arrKey] = items;
      }
    }
    if (Object.keys(cleaned).length > 0) {
      out[lang] = cleaned;
    }
  }
  return out;
};

exports.getClientRequiredActions = catchAsyncErrors(async (req, res, next) => {
  const { userId } = req.params;
  if (!mongoose.Types.ObjectId.isValid(userId)) {
    return next(new ErrorHandler("Invalid client ID", 400));
  }

  const actions = await RequiredAction.find({ userId })
    .sort({ sortOrder: 1, createdAt: 1 })
    .lean();

  res.status(200).json({
    success: true,
    actions,
  });
});

exports.createRequiredAction = catchAsyncErrors(async (req, res, next) => {
  const { userId } = req.params;
  if (!mongoose.Types.ObjectId.isValid(userId)) {
    return next(new ErrorHandler("Invalid client ID", 400));
  }

  const targetUser = await User.findById(userId).select("_id role").lean();
  if (!targetUser) {
    return next(new ErrorHandler("Client not found", 404));
  }

  const body = req.body || {};
  const title = String(body.title || "").trim();
  if (!title) {
    return next(new ErrorHandler("Action title is required", 400));
  }

  const status = ALLOWED_STATUSES.has(body.status) ? body.status : "pending";
  const currency = String(body.currency || "EUR").trim().toUpperCase();
  const cryptoSymbol =
    currency === "CRYPTO" && body.cryptoSymbol
      ? String(body.cryptoSymbol).trim().toUpperCase()
      : null;

  const existingCount = await RequiredAction.countDocuments({ userId });

  const action = await RequiredAction.create({
    userId,
    templateId: String(body.templateId || "custom").trim(),
    title,
    description: String(body.description || "").trim(),
    amount: sanitizeAmount(body.amount),
    currency,
    cryptoSymbol,
    status,
    dueDate: body.dueDate ? String(body.dueDate).trim() : null,
    sortOrder:
      Number.isFinite(Number(body.sortOrder))
        ? Number(body.sortOrder)
        : existingCount,
    legalTitle: body.legalTitle ? String(body.legalTitle).trim() : null,
    legalDescription: body.legalDescription
      ? String(body.legalDescription).trim()
      : null,
    whyRequired: normalizeStringArray(body.whyRequired),
    legalBasis: body.legalBasis ? String(body.legalBasis).trim() : null,
    consequences: body.consequences ? String(body.consequences).trim() : null,
    howToProceed: normalizeStringArray(body.howToProceed),
    documents: normalizeStringArray(body.documents),
    contactInfo: body.contactInfo ? String(body.contactInfo).trim() : null,
    translations: sanitizeTranslations(body.translations),
    createdBy: req.user._id,
  });

  res.status(201).json({
    success: true,
    msg: "Required action added",
    action,
  });
});

exports.updateRequiredAction = catchAsyncErrors(async (req, res, next) => {
  const { userId, actionId } = req.params;
  if (
    !mongoose.Types.ObjectId.isValid(userId) ||
    !mongoose.Types.ObjectId.isValid(actionId)
  ) {
    return next(new ErrorHandler("Invalid ID", 400));
  }

  const action = await RequiredAction.findOne({ _id: actionId, userId });
  if (!action) {
    return next(new ErrorHandler("Required action not found", 404));
  }

  const body = req.body || {};

  if (body.title !== undefined) {
    const title = String(body.title).trim();
    if (!title) {
      return next(new ErrorHandler("Action title is required", 400));
    }
    action.title = title;
  }
  if (body.description !== undefined) {
    action.description = String(body.description || "").trim();
  }
  if (body.amount !== undefined) {
    action.amount = sanitizeAmount(body.amount);
  }
  if (body.currency !== undefined) {
    action.currency = String(body.currency || "EUR").trim().toUpperCase();
  }
  if (body.cryptoSymbol !== undefined || body.currency !== undefined) {
    action.cryptoSymbol =
      action.currency === "CRYPTO" && body.cryptoSymbol
        ? String(body.cryptoSymbol).trim().toUpperCase()
        : action.currency === "CRYPTO"
          ? action.cryptoSymbol
          : null;
  }
  if (body.status !== undefined) {
    if (!ALLOWED_STATUSES.has(body.status)) {
      return next(new ErrorHandler("Invalid status", 400));
    }
    action.status = body.status;
  }
  if (body.dueDate !== undefined) {
    action.dueDate = body.dueDate ? String(body.dueDate).trim() : null;
  }
  if (body.sortOrder !== undefined && Number.isFinite(Number(body.sortOrder))) {
    action.sortOrder = Number(body.sortOrder);
  }
  if (body.legalTitle !== undefined) {
    action.legalTitle = body.legalTitle ? String(body.legalTitle).trim() : null;
  }
  if (body.legalDescription !== undefined) {
    action.legalDescription = body.legalDescription
      ? String(body.legalDescription).trim()
      : null;
  }
  if (body.whyRequired !== undefined) {
    action.whyRequired = normalizeStringArray(body.whyRequired);
  }
  if (body.legalBasis !== undefined) {
    action.legalBasis = body.legalBasis ? String(body.legalBasis).trim() : null;
  }
  if (body.consequences !== undefined) {
    action.consequences = body.consequences
      ? String(body.consequences).trim()
      : null;
  }
  if (body.howToProceed !== undefined) {
    action.howToProceed = normalizeStringArray(body.howToProceed);
  }
  if (body.documents !== undefined) {
    action.documents = normalizeStringArray(body.documents);
  }
  if (body.contactInfo !== undefined) {
    action.contactInfo = body.contactInfo ? String(body.contactInfo).trim() : null;
  }
  if (body.translations !== undefined) {
    action.translations = sanitizeTranslations(body.translations);
  }

  await action.save();

  res.status(200).json({
    success: true,
    msg: "Required action updated",
    action,
  });
});

exports.deleteRequiredAction = catchAsyncErrors(async (req, res, next) => {
  const { userId, actionId } = req.params;
  if (
    !mongoose.Types.ObjectId.isValid(userId) ||
    !mongoose.Types.ObjectId.isValid(actionId)
  ) {
    return next(new ErrorHandler("Invalid ID", 400));
  }

  const action = await RequiredAction.findOne({ _id: actionId, userId });
  if (!action) {
    return next(new ErrorHandler("Required action not found", 404));
  }

  if (Array.isArray(action.attachments) && action.attachments.length > 0) {
    await Promise.all(
      action.attachments.map((att) =>
        deleteFromCloudinary(att.publicId || att.url, att.resourceType || "image").catch(
          () => {}
        )
      )
    );
  }

  await action.deleteOne();

  res.status(200).json({
    success: true,
    msg: "Required action deleted",
  });
});

exports.uploadRequiredActionAttachments = catchAsyncErrors(async (req, res, next) => {
  const { userId, actionId } = req.params;
  if (
    !mongoose.Types.ObjectId.isValid(userId) ||
    !mongoose.Types.ObjectId.isValid(actionId)
  ) {
    return next(new ErrorHandler("Invalid ID", 400));
  }

  const action = await RequiredAction.findOne({ _id: actionId, userId });
  if (!action) {
    return next(new ErrorHandler("Required action not found", 404));
  }

  const files = Array.isArray(req.files) ? req.files : [];
  if (files.length === 0) {
    return next(new ErrorHandler("Please select at least one file to upload", 400));
  }

  for (const file of files) {
    if (file.size > MAX_ATTACHMENT_BYTES) {
      return next(
        new ErrorHandler(`${file.originalname} exceeds 10MB limit`, 400)
      );
    }
  }

  const uploaded = [];
  for (const file of files) {
    const resCloud = await uploadBufferToCloudinary(file.buffer, {
      folder: `required_actions/${userId}/${actionId}`,
      fileName: file.originalname,
      mimeType: file.mimetype,
    });
    uploaded.push({
      fileName: file.originalname || "attachment",
      url: resCloud.secure_url,
      publicId: resCloud.public_id,
      resourceType: resCloud.resource_type || "auto",
      mimeType: file.mimetype || "application/octet-stream",
    });
  }

  action.attachments.push(...uploaded);
  await action.save();

  res.status(200).json({
    success: true,
    msg: "Files uploaded",
    attachments: action.attachments,
    action,
  });
});

exports.deleteRequiredActionAttachment = catchAsyncErrors(async (req, res, next) => {
  const { userId, actionId, attachmentId } = req.params;
  if (
    !mongoose.Types.ObjectId.isValid(userId) ||
    !mongoose.Types.ObjectId.isValid(actionId) ||
    !mongoose.Types.ObjectId.isValid(attachmentId)
  ) {
    return next(new ErrorHandler("Invalid ID", 400));
  }

  const action = await RequiredAction.findOne({ _id: actionId, userId });
  if (!action) {
    return next(new ErrorHandler("Required action not found", 404));
  }

  const att = action.attachments.id(attachmentId);
  if (!att) {
    return next(new ErrorHandler("Attachment not found", 404));
  }

  await deleteFromCloudinary(
    att.publicId || att.url,
    att.resourceType || "image"
  ).catch(() => {});

  att.deleteOne();
  await action.save();

  res.status(200).json({
    success: true,
    msg: "File removed",
    attachments: action.attachments,
    action,
  });
});

exports.getMyRequiredActions = catchAsyncErrors(async (req, res) => {
  const actions = await RequiredAction.find({ userId: req.user._id })
    .sort({ sortOrder: 1, createdAt: 1 })
    .lean();

  res.status(200).json({
    success: true,
    actions,
  });
});

exports.getMyRequiredActionById = catchAsyncErrors(async (req, res, next) => {
  const { actionId } = req.params;
  if (!mongoose.Types.ObjectId.isValid(actionId)) {
    return next(new ErrorHandler("Invalid action ID", 400));
  }

  const action = await RequiredAction.findOne({
    _id: actionId,
    userId: req.user._id,
  }).lean();

  if (!action) {
    return next(new ErrorHandler("Required action not found", 404));
  }

  res.status(200).json({
    success: true,
    action,
  });
});

exports.downloadRequiredActionAttachment = catchAsyncErrors(async (req, res, next) => {
  const { actionId, attachmentId } = req.params;
  if (
    !mongoose.Types.ObjectId.isValid(actionId) ||
    !mongoose.Types.ObjectId.isValid(attachmentId)
  ) {
    return next(new ErrorHandler("Invalid ID", 400));
  }

  const action = await RequiredAction.findById(actionId);
  if (!action) {
    return next(new ErrorHandler("Required action not found", 404));
  }

  const isOwner = String(action.userId) === String(req.user._id);
  const isSuper = req.user.role === "superadmin";
  if (!isOwner && !isSuper) {
    return next(new ErrorHandler("Access denied", 403));
  }

  const att = action.attachments.id(attachmentId);
  if (!att) {
    return next(new ErrorHandler("Attachment not found", 404));
  }

  const fetched = await fetchCloudinaryAssetBuffer(att.url, att.publicId);
  if (!fetched || !fetched.buffer) {
    return next(new ErrorHandler("Unable to download attachment", 404));
  }

  const safeName = String(att.fileName || "attachment").replace(/["\r\n]/g, "_");
  res.setHeader("Content-Type", att.mimeType || fetched.contentType || "application/octet-stream");
  res.setHeader("Content-Disposition", `attachment; filename="${safeName}"`);
  res.send(fetched.buffer);
});
