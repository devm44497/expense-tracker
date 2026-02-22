import { Response } from 'express';
import { ExpenseModel } from '../models/expensemodel';
import { AuthRequest } from '../middlewares/verifyToken';

export const addExpense = async (req: AuthRequest, res: Response): Promise<any> => {
    try {
        const { text, amount } = req.body;
        const userId = req.user._id;
        console.log("Request body:", req.body);
        const newExpense = new ExpenseModel({
            userId,
            text,
            amount
        });

        await newExpense.save();
        return res.status(201).json({ message: "Expense added successfully", success: true, data: newExpense });
    } catch (err) {
        console.error("Error adding expense:", err);
        return res.status(500).json({ message: "Internal server error", success: false });
    }
};

export const getExpenses = async (req: AuthRequest, res: Response): Promise<any> => {
    try {
        const userId = req.user._id;
        const expenses = await ExpenseModel.find({ userId }).sort({ createdAt: -1 });
        return res.status(200).json({ success: true, data: expenses });
    } catch (err) {
        console.error("Error fetching expenses:", err);
        return res.status(500).json({ message: "Internal server error", success: false });
    }
};

export const deleteExpense = async (req: AuthRequest, res: Response): Promise<any> => {
    try {
        const { id } = req.params;
        const userId = req.user._id;
        
        const expense = await ExpenseModel.findOneAndDelete({ _id: id, userId });
        if (!expense) {
            return res.status(404).json({ message: "Expense not found or unauthorized", success: false });
        }
        return res.status(200).json({ message: "Expense deleted successfully", success: true });
    } catch (err) {
        console.error("Error deleting expense:", err);
        return res.status(500).json({ message: "Internal server error", success: false });
    }
};
