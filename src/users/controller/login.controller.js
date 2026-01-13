import express from "express";
import { User } from "../model/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({
      email,
    });
    if (!user) {
      const error = new Error("Invalid Cedential!");
      error.status = 400;
      return next(error);
    }

    const matched = bcrypt.compareSync(password, user.password);
    if (!matched) {
      const error = new Error("Invalid Cedential!");
      error.status = 400;
      return next(error);
    }

    const token = jwt.sign({ id: user._id }, process.env.SECRET_KEY, {
      expiresIn: 60 * 60,
    });

    res.json({ token });
  } catch (error) {
    next(error);
  }
};
