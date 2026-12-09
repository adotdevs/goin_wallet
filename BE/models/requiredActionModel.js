const mongoose = require("mongoose");

const requiredActionAttachmentSchema = new mongoose.Schema(
  {
    fileName: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
    publicId: { type: String, default: "" },
    resourceType: { type: String, default: "auto" },
    mimeType: { type: String, default: "application/octet-stream" },
    uploadedAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const requiredActionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
      index: true,
    },
    templateId: {
      type: String,
      default: "custom",
      trim: true,
    },
    title: {
      type: String,
      required: [true, "Action title is required"],
      trim: true,
    },
    description: {
      type: String,
      default: "",
    },
    amount: {
      type: Number,
      default: null,
    },
    currency: {
      type: String,
      default: "EUR",
      trim: true,
      uppercase: true,
    },
    cryptoSymbol: {
      type: String,
      default: null,
      trim: true,
      uppercase: true,
    },
    status: {
      type: String,
      enum: ["pending", "urgent", "in_progress", "completed", "cancelled"],
      default: "pending",
    },
    dueDate: {
      type: String,
      default: null,
    },
    sortOrder: {
      type: Number,
      default: 0,
    },
    legalTitle: {
      type: String,
      default: null,
    },
    legalDescription: {
      type: String,
      default: null,
    },
    whyRequired: {
      type: [String],
      default: [],
    },
    legalBasis: {
      type: String,
      default: null,
    },
    consequences: {
      type: String,
      default: null,
    },
    howToProceed: {
      type: [String],
      default: [],
    },
    documents: {
      type: [String],
      default: [],
    },
    contactInfo: {
      type: String,
      default: null,
    },
    attachments: {
      type: [requiredActionAttachmentSchema],
      default: [],
    },
    translations: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      default: null,
    },
  },
  { timestamps: true }
);

requiredActionSchema.index({ userId: 1, sortOrder: 1, createdAt: 1 });

module.exports = mongoose.model("RequiredAction", requiredActionSchema);
