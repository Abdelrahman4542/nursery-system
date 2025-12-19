import express from "express";
import {
  addChild,
  getChildren,
  updateChild,
  deleteChild
} from "../controllers/childController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();
router.use(authMiddleware);

router.post("/", addChild);
router.get("/", getChildren);
router.put("/:id", updateChild);
router.delete("/:id", deleteChild);

export default router;
