import { Router } from "express";
import UserController from "../controllers/UserControllers.js";
import auth from "../middleware/auth.js";

const router = Router();

router.get("/profile", auth.authUser, UserController.getMe);
router.patch("/profile", auth.authUser, UserController.changeMe);

export default router;
