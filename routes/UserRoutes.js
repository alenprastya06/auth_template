import express from "express";
import { CreateUser, Login } from "../controller/UserController.js";
const router = express.Router();

router.post("/", CreateUser);
router.post("/login", Login);

export default router;
