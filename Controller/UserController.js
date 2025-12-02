const { User } = require("../Model/userModel");
const { messageHandler } = require("../Utils/messageHandler");
const Bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { transporter } = require("../Utils/nodemailer");
const registerHandler = async (req, res) => {
    try {
        const { username, email, password, role } = req.body;

        if (!username || !email || !password || !role) {
            return messageHandler(res, 400, "All fields are required");
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return messageHandler(res, 400, "User already exists");
        }

        const hashedPass = await Bcrypt.hash(password, 10);

        const newUser = await User.create({
            username,
            email,
            password: hashedPass,
            role,
        });
        console.log(newUser)
        return messageHandler(res, 200, "User created successfully", newUser);
    } catch (error) {
        return messageHandler(res, 500, `Register Server Error: ${error.message}`, error);
    }
};
const loginHandler = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (email === "" || password === "") {
            return messageHandler(res, 400, "All Cridentials Required");
        }
        const user = await User.findOne({ email });
        if (!user) {
            return messageHandler(res, 404, "User NOT EXIST");
        }
        const passVerify = await Bcrypt.compare(password, user.password);
        if (passVerify) {
            const userId = user._id;
            const secretkey = 'thisisarendeomekey';
            const token = jwt.sign({ userId }, secretkey);
            return messageHandler(res, 200, "LoggedIn Successfully", {
                token: token,
                user,
            });
        } else {
            return messageHandler(res, 400, "Incorrect Password");
        }
    } catch (error) {
        messageHandler(res, 500, "login server Error", error.message);
    }
};
const forgotPass = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return messageHandler(res, 400, "Email is required!");
        }

        const user = await User.findOne({ email });

        if (!user) {
            return messageHandler(res, 404, "User not found. Kindly register.");
        }
        const id = user._id;
        const passwordResetLink = `http://localhost:2000/user/password/reset/${id}`;
        

        await transporter.sendMail(
            {
                from: "sohailkhattana21@gmail.com",
                to: email,
                subject: "Password Reset Link",
                text: `Click the link to reset your password: ${passwordResetLink}`,
                html: `
          <div style="font-family: Arial, sans-serif; padding: 10px;">
            <h2>Password Reset Request</h2>
            <p>Hello,</p>
            <p>It seems you requested a password reset. Please click the link below to reset your password:</p>
            <a href="${passwordResetLink}" style="display:inline-block; background-color:#007bff; color:#fff; padding:10px 15px; text-decoration:none; border-radius:5px;">Reset Password</a>
            <p>If you did not request this, please ignore this email.</p>
            <p>Thanks,<br/>Your App Team</p>
          </div>
        `,
            },
            (error, info) => {
                if (error) {
                    console.error("Email sending error:", error);
                    return messageHandler(
                        res,
                        500,
                        "Failed to send password reset email."
                    );
                }
                console.log("Email sent:", info.response);
                return messageHandler(
                    res,
                    200,
                    "Password reset link sent to your email successfully."
                );
            }
        );
    } catch (error) {
        console.error("Server error:", error);
        return messageHandler(res, 500, `Forgot Server Error: ${error.message}`);
    }
};
const resetPassHandler = async (req, res) => {
  try {
    const { newPass, confirmPass } = req.body;
    const { userId } = req.params;
    if (newPass !== confirmPass) {
      return messageHandler(res, 400, "Password Does not Match");
    }
    const hashPass = await Bcrypt.hash(newPass, 10);
    const updatePass = await User.findByIdAndUpdate(userId, {
      password: hashPass,
    });
    if (updatePass) {
      return messageHandler(res, 200, "Password Change Successfully");
    } else {
      return messageHandler(
        res,
        500,
        "some error. Kindly try again after sometime"
      );
    }
  } catch (error) {
    return messageHandler(res, 500, `Reset Server Error: ${error.message}`);
  }
};

const deleteUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const { password } = req.body;
    const user = await User.findById(userId);

    if (!userId || !password) {
      return messageHandler(res, 400, "User ID and password are required.");
    }
    if (!user) {
      return messageHandler(res, 404, "User Not Found!");
    }
    const passVerify = await Bcrypt.compare(password, user.password);
    if (passVerify) {
      const deleteUser = await User.findByIdAndDelete(userId);
      return messageHandler(res, 200, "User Deleted Successfully");
    } else {
      return messageHandler(res, 400, "Incorrect Password");
    }
  } catch (error) {
    return messageHandler(
      res,
      500,
      `Delete User Server Error: ${error.message}`
    );
  }
};


module.exports = { registerHandler, loginHandler,forgotPass,resetPassHandler,deleteUser };
