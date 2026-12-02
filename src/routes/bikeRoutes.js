import { Router } from "express";
import BikeController from '../controllers/BikeControllers.js';
import auth from "../middleware/auth.js"



const router = Router();

router.get("/bikes", auth.authUser, BikeController.getAll);
router.get("/bikes/:id", auth.authUser, BikeController.getOne);
router.post("/bikes", auth.authUser, BikeController.create);
router.patch("/bikes/:id", auth.authUser, BikeController.update);
router.delete("/bikes/:id", auth.authUser, BikeController.delete);

export default router;
