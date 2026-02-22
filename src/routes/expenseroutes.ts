import { Router } from 'express';
import { addExpense, getExpenses, deleteExpense } from '../controller/expensecontroller';
import { ensureAuthenticated } from '../middlewares/verifyToken';

const router = Router();

// Protect all expense routes with the authentication middleware
router.use(ensureAuthenticated);

router.post('/', addExpense);
router.get('/', getExpenses);
router.delete('/:id', deleteExpense);

export default router;
