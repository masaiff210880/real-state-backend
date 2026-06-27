import mongoose from "mongoose";
import Lead from "../modal/lead.modal.js";

export const createLead = async (req, res) => {
  try {
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({
        status: false,
        message:
          "Request body is empty. Send JSON with fullName, email, phoneNumber, interestedProperty, unitType, budget, leadSource, and status.",
      });
    }

    const lead = await Lead.create(req.body);
    return res.status(201).json({
      status: true,
      message: "Lead created successfully",
      data: lead,
    });
  } catch (error) {
    return res.status(400).json({
      status: false,
      message: "Failed to create lead",
      error: error.message,
    });
  }
};

export const getAllLeads = async (req, res) => {
  try {
    const { search = "", status, unitType, sortOrder = "desc" } = req.query;

    const query = {};

    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: "i" } },
        { phoneNumber: { $regex: search, $options: "i" } },
      ];
    }

    if (status) {
      query.status = status;
    }

    if (unitType) {
      query.unitType = unitType;
    }

    const sort = sortOrder === "asc" ? 1 : -1;

    const leads = await Lead.find(query).sort({ createdAt: sort });

    return res.status(200).json({
      message: "Leads fetched successfully",
      status: true,
      total: leads.length,
      data: leads,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch leads",
      status: false,
      total: 0,
      data: [],
      error: error.message,
    });
  }
};

export const getLeadSummary = async (_req, res) => {
  try {
    const groupedCounts = await Lead.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    const statusCounts = groupedCounts.reduce((accumulator, item) => {
      accumulator[item._id] = item.count;
      return accumulator;
    }, {});

    const summary = {
      totalLeads: Object.values(statusCounts).reduce(
        (total, count) => total + count,
        0,
      ),
      newLeads: statusCounts.New || 0,
      contactedLeads: statusCounts.Contacted || 0,
      siteVisitScheduledLeads: statusCounts["Site Visit Scheduled"] || 0,
      closedLeads: statusCounts.Closed || 0,
      lostLeads: statusCounts.Lost || 0,
    };

    return res.status(200).json({
      status: true,
      message: "Lead summary fetched successfully",
      data: summary,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: "Failed to fetch lead summary",
      data: {
        totalLeads: 0,
        newLeads: 0,
        contactedLeads: 0,
        siteVisitScheduledLeads: 0,
        closedLeads: 0,
        lostLeads: 0,
      },
      error: error.message,
    });
  }
};

export const getLeadById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: false,
        message: "Invalid lead ID",
      });
    }

    const lead = await Lead.findById(id);

    if (!lead) {
      return res.status(404).json({
        status: false,
        message: "Lead not found",
      });
    }

    return res.status(200).json({
      status: true,
      data: lead,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: "Failed to fetch lead",
      error: error.message,
    });
  }
};

export const updateLead = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: false,
        message: "Invalid lead ID",
      });
    }

    const updatedLead = await Lead.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedLead) {
      return res.status(404).json({
        status: false,
        message: "Lead not found",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Lead updated successfully",
      data: updatedLead,
    });
  } catch (error) {
    return res.status(400).json({
      status: false,
      message: "Failed to update lead",
      error: error.message,
    });
  }
};

export const deleteLead = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: false,
        message: "Invalid lead ID",
      });
    }

    const deletedLead = await Lead.findByIdAndDelete(id);

    if (!deletedLead) {
      return res.status(404).json({
        status: false,
        message: "Lead not found",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Lead deleted successfully",
      data: deletedLead,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: "Failed to delete lead",
      error: error.message,
    });
  }
};
