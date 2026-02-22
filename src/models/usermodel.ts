import mongoose from "mongoose";
import { Schema } from "mongoose";

const userSchema = new Schema({
    name: {
        type : String,
        required : true
    },
    email: {
        type : String,
        required : true    
    },
    password : {
        type: String,
        required : true
    },
    expense : [
        {
            text : {
                type : String,
                required : true
            },
            amount : {
                type : Number,
                required : true
            },
            createdat : {
                type : Date,
                default : Date.now
            }
        }
    ]
})

const userModel = mongoose.model("user", userSchema);
export { userModel };