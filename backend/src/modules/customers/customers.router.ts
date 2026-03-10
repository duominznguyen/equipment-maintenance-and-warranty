import { Router } from "express";
import * as CustomersController from "./customers.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { roleMiddleware } from "../../middlewares/role.middleware.js";

const router = Router();

router.get(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  CustomersController.getAll,
);
router.get(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  CustomersController.getById,
);
router.post(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  CustomersController.create,
);
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  CustomersController.update,
);
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  CustomersController.remove,
);

export default router;
