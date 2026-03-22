import express from "express";
const router = express.Router();

import { createUser  } from "../controllers/test.controller.js";

router.post("/", createUser); 

export default router;
