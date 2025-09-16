import User from "../models/User.js";
import bcrypt from "bcrypt";
import Role from "../models/Role.js";
import jwt from "jsonwebtoken";

export const CreateUser = async (req, res) => {
  try {
    const { username, password, role_id } = req.body;
    if (!username || !password || !role_id) {
      return res.status(400).json({ message: "Mohon Lengkapi data" });
    }
    const Existing = await User.findOne({ where: { username } });
    if (Existing) {
      return res.status(400).json({ message: "username sudah terdaftar" });
    }
    const cekRole = await Role.findByPk(role_id);
    if (!cekRole) {
      return res.status(400).json({ message: "Role Tidak Tersedia" });
    }
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);
    const newUser = await User.create({
      username,
      password: hashed,
      role_id,
    });
    const token = jwt.sign(
      { id: newUser.id, username: newUser.username, role_id: newUser.role_id },
      process.env.JWT_SECRET || "secretkey",
      { expiresIn: "1d" }
    );
    res.status(200).json({
      message: "User Berhasil di buat",
      user: {
        id: newUser.id,
        username: newUser.username,
        role_id: newUser.role_id,
      },
      token,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const Login = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res
        .status(400)
        .json({ message: "username dan password wajib diisi" });
    }
    const checkUser = await User.findOne({
      where: { username },
      include: {
        model: Role,
      },
    });
    if (!checkUser) {
      return res.status(400).json({ message: "username tidak tersedia" });
    }
    const match = await bcrypt.compare(password, checkUser.password);
    if (!match) {
      return res.status(400).json({ message: "Password Salah" });
    }
    const token = jwt.sign(
      {
        id: checkUser.id,
        username: checkUser.username,
        role_id: checkUser.role_id,
      },
      process.env.JWT_SECRET || "secretkey",
      { expiresIn: "1d" }
    );
    res.status(200).json({
      message: "Login Berhasil",
      user: {
        id: checkUser.id,
        username: checkUser.username,
        role_id: checkUser.role_id,
      },
      token,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
