import mongoose from 'mongoose';

const mongo_url : any = process.env.MONGO_URL;

mongoose.connect(mongo_url)
   .then(() =>{
    console.log("DB Connection Succesful");
   }).catch((err : any) =>{
    console.log("Connection failed", err);
})
export {}