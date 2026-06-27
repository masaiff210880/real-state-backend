import express from "express";

const leadRouter = express.Router();

import {
  createLead,
  getAllLeads,
  getLeadSummary,
  getLeadById,
  updateLead,
  deleteLead,
} from "../controller/lead.controller.js";

leadRouter.post("/leads-create", createLead);
leadRouter.post("/leads", createLead);
leadRouter.get("/leads", getAllLeads);
leadRouter.get("/leads-summary", getLeadSummary);
leadRouter.get("/leads/:id", getLeadById);
leadRouter.put("/leads/:id", updateLead);
leadRouter.delete("/leads/:id", deleteLead);

export default leadRouter;
