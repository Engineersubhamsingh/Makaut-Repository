// import User from "../models/User.js";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";

// // SIGNUP
// export const signup = async (req, res) => {
//   try {
//     const { name, email, password, role } = req.body;

//     // Already exists?
//     const exists = await User.findOne({ email });
//     if (exists) {
//       return res.status(400).json({ msg: "User already exists" });
//     }

//     const hashed = await bcrypt.hash(password, 10);

//     const newUser = await User.create({
//       name,
//       email,
//       password: hashed,
//       role: role || "student",
//     });

//     res.json({ msg: "Signup successful", userId: newUser._id });
//   } catch (err) {
//     res.status(500).json({ msg: "Signup error", error: err.message });
//   }
// };


// // LOGIN
// export const login = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email });
//     if (!user) return res.status(400).json({ msg: "User not found" });

//     const match = await bcrypt.compare(password, user.password);
//     if (!match) return res.status(400).json({ msg: "Incorrect password" });

//     const token = jwt.sign(
//       { id: user._id, role: user.role },
//       process.env.JWT_SECRET,
//       { expiresIn: "7d" }
//     );

//     res.json({
//       msg: "Login successful",
//       token,
//       role: user.role,
//       userId: user._id
//     });
//   } catch (err) {
//     res.status(500).json({ msg: "Login error", error: err.message });
//   }
// };



import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// ------------------------ SIGNUP ------------------------
export const signup = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ msg: "User already exists" });
    }

    const hashed = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hashed,
      role: role || "student",
    });

    res.json({
      msg: "Signup successful",
      userId: newUser._id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role
    });
  } catch (err) {
    res.status(500).json({ msg: "Signup error", error: err.message });
  }
};

// ------------------------ LOGIN ------------------------
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ msg: "Incorrect password" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      msg: "Login successful",
      token,
      role: user.role,
      userId: user._id,
      name: user.name,     // 🟢 REQUIRED FOR INITIALS
      email: user.email    // 🟢 OPTIONAL BUT GOOD
    });
  } catch (err) {
    res.status(500).json({ msg: "Login error", error: err.message });
  }
};
