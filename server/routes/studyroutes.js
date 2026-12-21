
const express = require("express");
const mongoose = require("mongoose");
const StudySession = require("../models/StudySession");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Protect all study session APIs
router.use(authMiddleware);

// GET ALL STUDY SESSIONS
router.get("/", async (req, res) => {
  try {
    const sessions = await StudySession.find({
      user: req.user
    }).sort({ studyDate: 1, reminderTime: 1 });

    res.status(200).json({
      success: true,
      count: sessions.length,
      sessions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch study sessions."
    });
  }
});

// ADD STUDY SESSION
router.post("/", async (req, res) => {
  try {
    const {
      subject,
      topic,
      studyDate,
      duration,
      reminderTime
    } = req.body;

    if (
      !subject?.trim() ||
      !topic?.trim() ||
      !studyDate ||
      duration === undefined ||
      !reminderTime
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields."
      });
    }

    const parsedDuration = Number(duration);
    const parsedDate = new Date(studyDate);

    if (!Number.isFinite(parsedDuration) || parsedDuration < 1) {
      return res.status(400).json({
        success: false,
        message: "Duration must be at least 1 minute."
      });
    }

    if (Number.isNaN(parsedDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid study date."
      });
    }

    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(reminderTime)) {
      return res.status(400).json({
        success: false,
        message: "Reminder time must use HH:MM format."
      });
    }

    const session = await StudySession.create({
      subject: subject.trim(),
      topic: topic.trim(),
      studyDate: parsedDate,
      duration: parsedDuration,
      reminderTime,
      user: req.user
    });

    res.status(201).json({
      success: true,
      message: "Study session created successfully.",
      session
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to create study session."
    });
  }
});

// UPDATE STUDY SESSION
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid session ID."
      });
    }

    const allowedFields = [
      "subject",
      "topic",
      "studyDate",
      "duration",
      "reminderTime",
      "status"
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid update fields provided."
      });
    }

    if (updates.subject !== undefined) {
      if (typeof updates.subject !== "string" || !updates.subject.trim()) {
        return res.status(400).json({
          success: false,
          message: "Subject cannot be empty."
        });
      }
      updates.subject = updates.subject.trim();
    }

    if (updates.topic !== undefined) {
      if (typeof updates.topic !== "string" || !updates.topic.trim()) {
        return res.status(400).json({
          success: false,
          message: "Topic cannot be empty."
        });
      }
      updates.topic = updates.topic.trim();
    }

    if (updates.duration !== undefined) {
      updates.duration = Number(updates.duration);
      if (!Number.isFinite(updates.duration) || updates.duration < 1) {
        return res.status(400).json({
          success: false,
          message: "Invalid duration."
        });
      }
    }

    if (updates.studyDate !== undefined) {
      updates.studyDate = new Date(updates.studyDate);
      if (Number.isNaN(updates.studyDate.getTime())) {
        return res.status(400).json({
          success: false,
          message: "Invalid study date."
        });
      }
    }

    if (updates.reminderTime !== undefined) {
      if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(updates.reminderTime)) {
        return res.status(400).json({
          success: false,
          message: "Invalid reminder time."
        });
      }
    }

    if (
      updates.status !== undefined &&
      !["Pending", "Completed"].includes(updates.status)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid session status."
      });
    }

    const session = await StudySession.findOneAndUpdate(
      { _id: id, user: req.user },
      updates,
      { new: true, runValidators: true }
    );

    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Study session not found."
      });
    }

    res.status(200).json({
      success: true,
      message: "Study session updated successfully.",
      session
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to update study session."
    });
  }
});

// DELETE STUDY SESSION
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid session ID."
      });
    }

    const session = await StudySession.findOneAndDelete({
      _id: id,
      user: req.user
    });

    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Study session not found."
      });
    }

    res.status(200).json({
      success: true,
      message: "Study session deleted successfully."
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to delete study session."
    });
  }
});

module.exports = router;
