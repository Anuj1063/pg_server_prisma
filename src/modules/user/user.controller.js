const userService = require("./user.service");

const createUser = async (req, res) => {
  try {
    let { name, email, password } = req.body;

    if (!email) {
      return res.status(400).json({
        message: "Email is required",
      });
    }
    email = email.trim().toLowerCase();
    const user = await userService.createUser({
      name,
      email,
      password,
    });

    return res.status(201).json({
      message: "User created successfully",
      data: user,
    });
  } catch (error) {
    if (error.code === "P2002") {
      return res.status(409).json({
        message: "Email already exists",
      });
    }
    console.error("Create user error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const getUsers = async (req, res) => {
  const users = await userService.getUsers();
  res.json(users);
};

const getUserById = async (req, res) => {
  const user = await userService.getUserById(Number(req.params.id));
  res.json(user);
};

module.exports = {
  createUser,
  getUsers,
  getUserById,
};
