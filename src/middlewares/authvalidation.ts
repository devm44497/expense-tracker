import joi from 'joi';
import { Request, Response } from 'express';

const signupvalidation = (req: Request, res: Response, next: any) => {
    const Schema = joi.object({
        name : joi.string().min(3).max(30).required(),
        email : joi.string().email().required(),
        password : joi.string().min(8).max(16).required()
    })
    const { err } : any = Schema.validate(req.body)
    if (err){
        return res.status(400).json({ message : 'Invalid data format', err });
    }
    next();
}

const loginvalidation = (req: Request, res: Response, next: any) => {
    const Schema = joi.object({
        email : joi.string().email().required(),
        password : joi.string().min(8).max(16).required()
    })
    const { err  } : any = Schema.validate(req.body)
    if (err){
        return res.status(400).json({ message : 'Try Again', err });
    }
    next(); 
}

export { loginvalidation , signupvalidation };