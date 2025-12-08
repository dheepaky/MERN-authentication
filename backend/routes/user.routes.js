import express from "express";
import {
  usersignup,
  userlogin,
  logout,
  getMe,
} from "../controllers/user.controller.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/getme", protect, getMe);
router.post("/signup", usersignup);
router.post("/login", userlogin);
router.post("/logout", logout);

export default router;
