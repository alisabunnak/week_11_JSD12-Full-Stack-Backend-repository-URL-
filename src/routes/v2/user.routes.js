import { Router } from "express";
import { User } from "../../modules/users/user.model.js";

export const router = Router();

router.get("/", async (req, res) => {
  const users = await User.find();
  res.json({ success: true, data: users });
});

router.get("/:id", async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    return res.status(404).json({ success: false, error: "user not found" });
  }
  res.json({ success: true, data: user });
});

router.post("/", async (req, res) => {
  const { username, email, password, role } = req.body || {};

  if (!username || !email || !password) {
    return res.status(400).json({ success: false, error: "username, email, and password are required" });
  }

  const newUser = await User.create({ username, email, password, role });
  return res.status(201).json({ success: true, data: newUser });
});

router.put("/:id", async (req, res) => {
  const { username, email, password } = req.body || {};

  if (!username || !email || !password) {
    return res.status(400).json({ success: false, error: "username, email, and password are required" });
  }

  const user = await User.findByIdAndUpdate(
    req.params.id,
    { username, email, password },
    { new: true }
  );

  if (!user) {
    return res.status(404).json({ success: false, error: "user not found" });
  }

  res.status(200).json({ success: true, data: user });
});

router.delete("/:id", async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) {
    return res.status(404).json({ success: false, error: "user not found" });
  }
  res.status(200).json({ success: true, message: "user deleted" });
});
