import User from "../Models/UserModel.js";
import generateToken from "../utils/Gentoken.js";

const getPlanCredits = (planName) => {
  if (planName === 'Pro') {
    return 5000;
  }

  if (planName === 'Team') {
    return 10000;
  }

  return 1000;
};

export const googleAuth = async (req, res) => {

  const { name, email, uid, photoURL } = req.body;

  if (!name || !email || !uid) {
    return res.status(400).json({ message: "Name, email, and uid are required" });
  }
  try {
    const existingUser = await User.findOne({ email });
    const tokenCookieOptions = {
      httpOnly: true,
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      secure: process.env.NODE_ENV === "production",
      expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      maxAge: 30 * 24 * 60 * 60 * 1000,
    };

    if (existingUser) {
      if ((existingUser.credits ?? 0) === 0) {
        existingUser.credits = getPlanCredits(existingUser.plan);
        await existingUser.save();
      }

      const token = generateToken(existingUser._id);

      res.cookie("token", token, tokenCookieOptions);

      return res.status(200).json({ message: "User already exists", user: existingUser, token });
    }

    const newUser = await User.create({
      name,
      email,
      password: uid,
      credits: 1000,
    });

    const token = generateToken(newUser._id);

    res.cookie("token", token, tokenCookieOptions);

    return res.status(201).json({ message: "User created successfully", user: newUser, token });

  } catch (error) {
    console.error("googleAuth error:", error.message);
    return res.status(500).json({ message: "Database not connected. Please check MongoDB configuration." });
  }

};

export const Logout=async(req,res)=>{
  try {
    res.clearCookie('token');
    res.status(200).json({message:"User logged out successfully"});
  } catch (error) {
    console.error("Logout error:", error);
    return res.status(500).json({ message: "Server error" });

  }


}

export const getUserByEmail = async (req, res) => {
  const { email } = req.query;

  if (!email) {
    return res.status(400).json({ message: 'Email is required' });
  }

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if ((user.credits ?? 0) === 0) {
      user.credits = getPlanCredits(user.plan);
      await user.save();
    }

    return res.status(200).json({ user });
  } catch (error) {
    console.error('getUserByEmail error:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

export const consumeCredits = async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: 'Email is required' });
  }

  try {
    const user = await User.findOneAndUpdate(
      { email, credits: { $gte: 100 } },
      { $inc: { credits: -100 } },
      { new: true },
    );

    if (!user) {
      const existingUser = await User.findOne({ email });

      if (!existingUser) {
        return res.status(404).json({ message: 'User not found' });
      }

      return res.status(400).json({ message: 'Not enough credits', credits: existingUser.credits ?? 0 });
    }

    return res.status(200).json({ message: 'Credits consumed', user });
  } catch (error) {
    console.error('consumeCredits error:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};
