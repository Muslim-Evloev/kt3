import { Router } from "express";
import BikeController from '../controllers/BikeControllers.js';



const router = Router();

router.get("/", auth.authUser, BikeController.getAll);
router.get("/:id", auth.authUser, BikeController.getOne);
router.post("/", auth.authUser, BikeController.create);
router.patch("/:id", auth.authUser, BikeController.update);
router.delete("/:id", auth.authUser, BikeController.delete);

export default router;
