import { Router } from "express";
import { fn, col, literal } from "sequelize";
import { Inquiry } from "../models/index.js";
import { verifyToken } from "../middleware/auth.js";

const router = Router();

// Allowed inquiry types
// - Form-based: project, freelance, consultation, other
// - Floating quick-contact: whatsapp, email, phone
const VALID_TYPES = [
  "project",
  "freelance",
  "consultation",
  "other",
  "whatsapp",
  "email",
  "phone",
];

// =============================================
// POST /api/contact/inquiry  (PUBLIC)
// Submit a new inquiry from the contact form
// =============================================
router.post("/inquiry", async (req, res) => {
  try {
    const {
      inquiryType,
      name,
      email,
      phone,
      company,
      projectType,
      technology,
      budget,
      timeline,
      workType,
      duration,
      consultationArea,
      problem,
      subject,
      message,
    } = req.body;

    // Basic validation
    if (!inquiryType || !VALID_TYPES.includes(inquiryType)) {
      return res.status(400).json({ error: "Invalid inquiry type" });
    }
    if (!name || !email || !message) {
      return res
        .status(400)
        .json({ error: "Name, email and message are required" });
    }

    // Email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: "Invalid email format" });
    }

    const created = await Inquiry.create({
      inquiry_type: inquiryType,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone?.trim() || null,
      company: company?.trim() || null,
      project_type: projectType?.trim() || null,
      technology: technology?.trim() || null,
      budget: budget?.trim() || null,
      timeline: timeline?.trim() || null,
      work_type: workType?.trim() || null,
      duration: duration?.trim() || null,
      consultation_area: consultationArea?.trim() || null,
      problem: problem?.trim() || null,
      subject: subject?.trim() || null,
      message: message.trim(),
    });

    res.status(201).json({
      message: "Inquiry submitted successfully",
      id: created.id,
    });
  } catch (err) {
    console.error("Inquiry submission error:", err);
    res.status(500).json({ error: "Failed to submit inquiry" });
  }
});

// =============================================
// GET /api/inquiries  (ADMIN)
// Get all inquiries with optional filters
// =============================================
router.get("/", verifyToken, async (req, res) => {
  try {
    const { type, status } = req.query;

    const where = {};
    if (type && VALID_TYPES.includes(type)) where.inquiry_type = type;
    if (status) where.status = status;

    const rows = await Inquiry.findAll({
      where,
      order: [["created_at", "DESC"]],
      raw: true,
    });

    res.json({ count: rows.length, inquiries: rows });
  } catch (err) {
    console.error("Fetch inquiries error:", err);
    res.status(500).json({ error: "Failed to fetch inquiries" });
  }
});

// =============================================
// GET /api/inquiries/stats  (ADMIN)
// Get counts grouped by inquiry type and status
// =============================================
router.get("/stats", verifyToken, async (req, res) => {
  try {
    const byType = await Inquiry.findAll({
      attributes: ["inquiry_type", [fn("COUNT", col("*")), "count"]],
      group: ["inquiry_type"],
      order: [[literal("count"), "DESC"]],
      raw: true,
    });

    const byStatus = await Inquiry.findAll({
      attributes: ["status", [fn("COUNT", col("*")), "count"]],
      group: ["status"],
      raw: true,
    });

    const total = await Inquiry.count();

    res.json({ total, byType, byStatus });
  } catch (err) {
    console.error("Stats error:", err);
    res.status(500).json({ error: "Failed to fetch stats" });
  }
});

// =============================================
// GET /api/inquiries/:id  (ADMIN)
// Get a single inquiry by id (marks as read)
// =============================================
router.get("/:id", verifyToken, async (req, res) => {
  try {
    const inquiry = await Inquiry.findByPk(req.params.id);

    if (!inquiry) {
      return res.status(404).json({ error: "Inquiry not found" });
    }

    // Mark as read
    if (inquiry.status === "new") {
      await inquiry.update({ status: "read" });
    }

    res.json({ inquiry });
  } catch (err) {
    console.error("Fetch inquiry error:", err);
    res.status(500).json({ error: "Failed to fetch inquiry" });
  }
});

// =============================================
// PATCH /api/inquiries/:id/status  (ADMIN)
// Update inquiry status
// =============================================
router.patch("/:id/status", verifyToken, async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ["new", "read", "replied", "archived"];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }

    const [affectedRows] = await Inquiry.update(
      { status },
      { where: { id: req.params.id } }
    );

    if (affectedRows === 0) {
      return res.status(404).json({ error: "Inquiry not found" });
    }

    res.json({ message: "Status updated", status });
  } catch (err) {
    console.error("Status update error:", err);
    res.status(500).json({ error: "Failed to update status" });
  }
});

// =============================================
// DELETE /api/inquiries/:id  (ADMIN)
// Delete an inquiry
// =============================================
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const deleted = await Inquiry.destroy({
      where: { id: req.params.id },
    });

    if (deleted === 0) {
      return res.status(404).json({ error: "Inquiry not found" });
    }

    res.json({ message: "Inquiry deleted" });
  } catch (err) {
    console.error("Delete inquiry error:", err);
    res.status(500).json({ error: "Failed to delete inquiry" });
  }
});

export default router;
