import express from "express";
import { GetRole } from "../controller/RoleController.js";
const router = express.Router();

router.get("/", GetRole);

export default router;
