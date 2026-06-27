import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    phoneNumber: {
      type: String,
      required: true,
      trim: true,
    },
    interestedProperty: {
      type: String,
      required: true,
      trim: true,
    },
    unitType: {
      type: String,
      required: true,
      trim: true,
    },
    budget: {
      type: Number,
      required: true,
      min: 0,
    },
    leadSource: {
      type: String,
      required: true,
      enum: ["Website", "Facebook", "Referral", "Walk-in"],
      trim: true,
    },
    status: {
      type: String,
      required: true,
      default: "New",
      enum: [
        "New",
        "Contacted",
        "Site Visit Scheduled",
        "Qualified",
        "Negotiation",
        "Closed",
        "Lost",
      ],
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

const Lead = mongoose.model("Lead", leadSchema);

export default Lead;
