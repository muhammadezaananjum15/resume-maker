const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const cvController = require("../controllers/cv.controller");

const cvRouter = express.Router();

/**
 * Public routes: anyone can browse available CV templates
 */
cvRouter.get("/templates", cvController.getTemplatesController);
cvRouter.get("/templates/:templateId", cvController.getTemplateByIdController);
cvRouter.post("/templates/seed", cvController.seedTemplatesController);

/**
 * Protected routes: manage user resumes in DB
 */
cvRouter.post("/", authMiddleware.authUser, cvController.createResumeController);
cvRouter.get("/user", authMiddleware.authUser, cvController.getAllUserResumesController);
cvRouter.get("/:id", authMiddleware.authUser, cvController.getResumeByIdController);
cvRouter.put("/:id", authMiddleware.authUser, cvController.updateResumeController);
cvRouter.delete("/:id", authMiddleware.authUser, cvController.deleteResumeController);
cvRouter.post("/:id/duplicate", authMiddleware.authUser, cvController.duplicateResumeController);

module.exports = cvRouter;
