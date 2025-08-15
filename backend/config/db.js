import mongoose from 'mongoose';

export const connectDB = async ()=>{
    await mongoose.connect('mongodb+srv://sujitbaniya851:resume2025@cluster0.rzdrjaz.mongodb.net/RESUME').then(()=>{
        console.log("DB CONNECTED");
    })
}