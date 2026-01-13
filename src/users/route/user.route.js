import express from "express";
import { register } from "../controller/register.controller.js";
import { findUser } from "../controller/searchUser.controller.js";
import { findAllUser } from "../controller/searchUsers.controller.js";
import { deleteUser } from "../controller/deleteUser.controller.js";
import { updateUser } from "../controller/updateUser.controller.js";
import { isAdmin } from "../../middleware/isAdmin.js";
// import validate from '../../middleware/validate.js';
import checkUser from "../../middleware/checkUser.js";
import { loginUser } from "../controller/login.controller.js";
import {
  registerSchema,
  loginSchema,
} from "../validator/validator.auth.schema.js";
import { validateBody } from "../../middleware/validateSchema.js";
import {
  getHippo,
  getProfile,
} from "../controller/profilePicture.controller.js";
const router = express.Router();

router.post(
  "/user/register",
  validateBody(registerSchema),
  checkUser,
  register
);
router.post("/user/login", validateBody(loginSchema), loginUser);
router.get("/user/:id", findUser);

router.get("/user", isAdmin, findAllUser);

router.delete("/user/:id", deleteUser);

router.put("/user/updateuser/:id", updateUser);

router.get("/profile-picture", getProfile);

router.get("/hippo", getHippo);
export default router;
