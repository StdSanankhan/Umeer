const { getData, setData } = require("../config/localDb");

// @desc    Register new user
const registerUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const data = getData();

    if (data.users.find(u => u.email === email)) {
      return res.status(400).json({ message: "User already exists" });
    }

    const newUser = { id: Date.now(), email, password };
    data.users.push(newUser);
    setData(data);

    res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Login user
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const data = getData();

    const user = data.users.find(u => u.email === email && u.password === password);

    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.status(200).json({ 
      message: "Login successful",
      user: { email: user.email }
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { registerUser, loginUser };
