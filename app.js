import express from "express";
import Db from "./config/db.js";
import RoleRoutes from "./routes/RoleRoutes.js";
import UserRoutes from "./routes/UserRoutes.js";
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.status(200).json({ message: "Halo Nama Saya Alen" });
});

app.use(express.json());
const startApp = () => {
  try {
    Db.authenticate();
    app.use("/role", RoleRoutes);
    app.use("/user", UserRoutes);
    // Db.sync();
    app.listen(port, () => {
      console.log("Aplikasi Berjalan dengan lancar berada di port :  ", port);
    });
  } catch (error) {
    console.log("Mohon cek koneksi");
  }
};

startApp();
