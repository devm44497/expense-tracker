import { Request, Response } from 'express';
import  bcrypt  from 'bcryptjs';
import { userModel } from '../models/usermodel.js';
import jwt from 'jsonwebtoken';

const signup = async (req: Request, res:Response) => {
    try{
        const { name , email , password } : any = req.body;
        console.log("Request", req.body);
        const User = await userModel.findOne({ email });
        if (User) {
            return res.status(400).json({ message : "User already exists", success : false });
        }
        const newUser: any  = new userModel({name, email, password});
        newUser.password = await bcrypt.hash(password, 10);
        await newUser.save();
        res.status(200).json({ message : "User created succesfully", success : true });
    }catch (err) {
        console.log("Error in db", err)
        res.status(500).json({ message : "Internal server error", success : false });

    }
}

const login = async (req: Request, res:Response) => {
    try {const { email , password } : any = req.body;
    const user = await userModel.findOne({email});
    if (!user){
        return res.status(400).json({ message : "User does not exist", succes : false})
    }
    const ispassequal = await bcrypt.compare(password, user.password);
    if(!ispassequal){
        return res.status(400).json({ message : "Credentials not matched.... try again", success : false})
    }
    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is not defined");
    }
    const jwtToken = jwt.sign(
        { email : user.email, _id : user._id },
        process.env.JWT_SECRET,
        { expiresIn : '24h'}
    )
    res.status(200).json({
        message : "login succes",
        success : true,
        jwtToken,
        email,
        name : user.name
    })}
    catch (err) {
        res.status(500).json({ message : "Internal server error", success : false });

    }
}

export { login , signup };