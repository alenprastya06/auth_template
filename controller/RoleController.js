import Role from "../models/Role.js";
import User from "../models/User.js";
export const GetRole = async (req, res) => {
  try {
    const role = await Role.findAll({
      include: {
        model: User,
      },
    });
    res.status(200).json({ message: "Berhasil", role });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
