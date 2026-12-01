import Bike from "../models/Bike.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class BikeController {
  async getAll(req, res) {
    try {
      const bikes = await Bike.find();
      return res.status(200).json(bikes);
    } catch (error) {
      return res.status(500).json({ message: "Ошибка при получении велосипедов", error: error.message });
    }
  }

  async getOne(req, res) {
    try {
      const { id } = req.params;
      const bike = await Bike.findById(id);
      if (!bike) {
        return res.status(404).json({ message: "Велосипед не найден" });
      }
      return res.status(200).json(bike);
    } catch (error) {
      return res.status(500).json({ message: "Ошибка при получении велосипеда", error: error.message });
    }
  }

  async create(req, res) {
    try {
      const { model, type, pricePerHour, status, userId } = req.body;
      let imageName = req.body.image || "";

      if (req.files && req.files.image) {
        const { image } = req.files;
        imageName = Date.now() + "_" + image.name;
        await image.mv(path.resolve(__dirname, "../../uploads", imageName));
      }

      const bike = await Bike.create({
        model,
        type,
        pricePerHour,
        image: imageName,
        status,
        userId: userId || null
      });

      return res.status(201).json(bike);
    } catch (error) {
      return res.status(500).json({ message: "Ошибка при создании велосипеда", error: error.message });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const updateData = { ...req.body };

      if (req.files && req.files.image) {
        const { image } = req.files;
        const imageName = Date.now() + "_" + image.name;
        await image.mv(path.resolve(__dirname, "../../uploads", imageName));
        updateData.image = imageName;
      }

      const updatedBike = await Bike.findByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true
      });

      if (!updatedBike) {
        return res.status(404).json({ message: "Велосипед не найден" });
      }

      return res.status(200).json(updatedBike);
    } catch (error) {
      return res.status(500).json({ message: "Ошибка при обновлении велосипеда", error: error.message });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;
      const deletedBike = await Bike.findByIdAndDelete(id);

      if (!deletedBike) {
        return res.status(404).json({ message: "Велосипед не найден" });
      }

      return res.status(200).json({ message: "Велосипед успешно удален" });
    } catch (error) {
      return res.status(500).json({ message: "Ошибка при удалении велосипеда", error: error.message });
    }
  }
}

export default new BikeController();
