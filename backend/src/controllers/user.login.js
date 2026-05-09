const {User} = require('../models/user.model');
const { generateAccessToken } = require('../utils/auth.util.js');
const bcrypt = require('bcrypt');

const registerUser = async(req, res) => {

    let { email, password, username } = req.body;

    try {

        if(!username || !email || !password){
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        email = email.trim().toLowerCase();

        const existingUser = await User.findOne({ email });

        if(existingUser){
            return res.status(400).json({
                success: false,
                message: "User already exists"
            });
        }

        const newUser = await User.create({
            email,
            username,
            password
        });

        const accessToken = generateAccessToken(newUser);

        return res.status(201).json({
            success: true,
            message: "User successfully created",
            token: accessToken
        });

    } catch(error){

        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Some internal server error"
        });
    }
};


const loginUser = async(req, res) => {

    let { email, password } = req.body;

    try {

        if(!email || !password){
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        email = email.trim().toLowerCase();

        const user = await User.findOne({ email });

        if(!user){
            return res.status(400).json({
                success: false,
                message: "Invalid Credentials"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if(!isMatch){
            return res.status(400).json({
                success: false,
                message: "Invalid Credentials"
            });
        }

        const token = generateAccessToken(user);

        return res.status(200).json({
            success: true,
            message: "User can log in",
            token
        });

    } catch(error){

        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Some internal server error"
        });
    }
};


module.exports = {
    registerUser,
    loginUser
};