import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs";
import generateToken from "../utils/generatetoken.js";

export const usersignup = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Field validation
    if (!username || !email || !password) {
      return res.status(400).json({ message: "Please fill all fields" });
    }

    // Check existing user
    const existuser = await userModel.findOne({
      $or: [{ username }, { email }],
    });

    if (existuser) {
      if (existuser.username === username) {
        return res.status(400).json({ message: "Username already exists" });
      }
      if (existuser.email === email) {
        return res.status(400).json({ message: "Email already exists" });
      }
    }

    //  Email validation
    const emailvalid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailvalid.test(email)) {
      return res.status(400).json({ message: "Enter a valid email address" });
    }

    // password
    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters" });
    }

    //use  bcrypt instead hash
    const hashedpassword = await bcrypt.hash(password, 10);

    // Create and save new user
    const users = new userModel({
      username,
      email,
      password: hashedpassword, //
    });

    if (users) {
      generateToken(res, users._id);
      await users.save();
    }

    const { password: _, ...userdata } = users._doc;

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      userdata,
    });
    // console.log(userlogin);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const userlogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Invalid credentials" });

    // generate JWT cookie
    generateToken(res, user._id);

    // send plain success message — NO circular object
    res.status(200).json({ message: "Login success" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const logout = async (req, res) => {
  res.clearCookie("jwt");
  res.status(200).json({ message: "Logged out successfully" });
};
export const getMe = async (req, res) => {
  try {
    const user = await userModel.findById(req.user._id).select("-password");
    res.status(200).json({ loggedIn: true, user });
  } catch (error) {
    console.log("Error in getMe controller", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
