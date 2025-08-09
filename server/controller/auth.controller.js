import User from "../model/user.model.js";
import responder from "../utils/responder.utils.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const signUp = async (req, res) => {
    try {

        let { name, email, password, userName } = req.body;


        let requireData = ["name", "email", "password", "userName"];

        requireData.forEach((data) => {
            if (!req.body[data]) {
                return responder(res, null, 400, false, `${data} is required`);
            }
        })

        let alreadyExist = await User.findOne({ email });

        if (alreadyExist) {
            return responder(res, null, 400, false, "User already exists use another email");
        }

        let userNameExist = await User.findOne({ userName });

        if (userNameExist) {
            return responder(res, null, 400, false, "Username already exists use another username");
        }

        let hashPassword = await bcrypt.hash(password, 10);

        let createdUser = await User.create({
            name,
            email,
            password: hashPassword,
            userName
        });

        let savedUser = await createdUser.save();

        if (!savedUser) {
            return responder(res, null, 400, false, "User not created");
        }

        return responder(res, savedUser, 201, true, "User created successfully");


    } catch (error) {
        console.error("Error in signUp:", error);
        return responder(res, null, 500, false, "Internal Server Error");
    }

}

export { signUp };


const login = async (req, res) => {
    try {

        let { email, password } = req.body;

        let requireData = ["email", "password"];

        requireData.forEach((data) => {
            if (!req.body[data]) {
                return responder(res, null, 400, false, `${data} is required`);
            }
        })

        let foundedUser = await User.findOne({ email })

        if (!foundedUser) {
            return responder(res, null, 400, false, "user not found create new account")

        }

        let isPassMatch = await bcrypt.compare(password, foundedUser.password)

        if (!isPassMatch) {
            return responder(res, null, 400, false, "invalid crediontial")

        }

        let token = jwt.sign({
            _id: foundedUser._id,
            email: foundedUser.email,
            user_name: foundedUser.user_name
        }, process.env.JWT_SECRECT)

       console.log(token)

        req.session.token = token // storing token on the session .....
        return responder(res, null, 200, true, "login successfully")

    } catch (error) {
        console.error("Error in login:", error);
        return responder(res, null, 500, false, "Internal Server Error");

    }
}

export {login};