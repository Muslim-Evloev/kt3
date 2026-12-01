import { Router } from "express";
import UserController from "../controllers/UserControllers.js";
import auth from "../middleware/auth.js";

const router = Router();

router.get("/", auth.authUser, UserController.getMe);
router.patch("/", auth.authUser, UserController.changeMe);

export default router;
