import express from "express";
import {body, validationResult} from "express-validator";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import fetchUser from "../middlewere/fetchUser.js"

const router = express.Router();

router.post("/createuser", [
    body("name", "Name is required").isLength({ min: 3 }),
    body("email", "Email is required").isEmail(),
    body("password", "Password is required").isLength({min: 5}),
], async(req, res) => {
    const validationErrors = validationResult(req);
    if(!validationErrors.isEmpty()) {
        return res.status(400).json({success: false, errors: validationErrors.array()});
    }

    try{
        let user = await User.findOne({email: req.body.email});
        if(user) {
            return res.status(400).json({success: false, message: "User with this email already exists"})
        }

        const salt = await bcrypt.genSalt(10);
        const secpass = await bcrypt.hash(req.body.password, salt);

        const newuser = await User.create({
            name: req.body.name,
            email: req.body.email,
            password: secpass
        });

        const data = { 
            id: newuser.id
        }

        const authToken = jwt.sign(data, process.env.JWT_SECRET);
        console.log(authToken);
        return res.status(200).json({success: true, token: authToken})
    }catch(error) {
        return res.status(400).json("Internal server error");
    }
});

router.post("/login", [
    body("email", "Email is required").isEmail(),
    body("password", "Password is required").isLength({min: 5})
], async(req, res) => {
    const validationErrors = validationResult(req);
    if(!validationErrors.isEmpty()) {
        return res.status(400).json({success: false, errors: validationErrors.array()});
    }

    try{
        let user = await User.findOne({email: req.body.email});
        if(!user) {
            return res.status(400).json({success: false, message: "Please try to login with correct credentials"});
        }

        const passwordcompare = await bcrypt.compare(req.body.password, user.password)
        if(!passwordcompare){
            return res.status(400).json({success: false, message: "Please try to login with correct credentials"});
        }

        const data = {
            id: user.id
        }

        const authToken = jwt.sign(data, process.env.JWT_SECRET);
        console.log("Login Successful");
        return res.status(200).json({success: true, token: authToken, message: "Login Successful"})
    }catch(error) {
        return res.status(400).json("Internal server error");
    }

});

router.get("/getuser", fetchUser, async(req,res) => {
    try{
         const userId = req.user.id;
    let user = await User.findById(userId).select('-password');
    if(!user) {
        return res.status(400).json({success: false, message: "Please authenticate using valid credentials"})
    }

    return res.status(200).json({success: true, data: user})
    }catch(error){
        return res.status(400).json({success: false, message: "Internal Server Error"})
    }
   

})

export default router;