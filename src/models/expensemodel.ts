import mongoose, { Schema } from "mongoose";

const expenseSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    text: {
        type: String,
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const ExpenseModel = mongoose.model("expense", expenseSchema);
export { ExpenseModel };
