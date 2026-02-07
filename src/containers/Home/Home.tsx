import {useEffect, useState} from "react";
import {Typography, Button, Grid, Paper, IconButton, Box, CircularProgress, Dialog, DialogTitle, DialogContent} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import dayjs from "dayjs";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import {
    createTransaction, deleteTransaction, fetchTransactions, updateTransaction,
    selectTransactions, selectTransactionsFetchLoading, selectTransactionsCreateLoading,
    selectTransactionsDeleteLoading, selectTransactionsUpdateLoading
} from "../../store/transactionsSlice";
import { fetchCategories, selectCategories } from "../../store/categoriesSlice";
import TransactionForm from "../../components/TransactionForm/TransactionForm";
import type {Transaction, TransactionMutation} from "../../types";

const Home = () => {
    const dispatch = useAppDispatch();

    const transactions = useAppSelector(selectTransactions);
    const categories = useAppSelector(selectCategories);

    const transactionsLoading = useAppSelector(selectTransactionsFetchLoading);
    const createLoading = useAppSelector(selectTransactionsCreateLoading);
    const updateLoading = useAppSelector(selectTransactionsUpdateLoading);
    const deleteLoading = useAppSelector(selectTransactionsDeleteLoading);

    const [open, setOpen] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [selectedTransaction, setSelectedTransaction] = useState<TransactionMutation | undefined>(undefined);

    useEffect(() => {
        dispatch(fetchTransactions());
        dispatch(fetchCategories());
    }, [dispatch]);

    const sortedTransactions = [...transactions].sort((a, b) => {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

    const total = transactions.reduce((acc, transaction) => {
        const category = categories.find(c => c.id === transaction.category);
        if (!category) return acc;

        const amount = Number(transaction.amount);

        if (category.type === 'income') {
            return acc + amount;
        } else {
            return acc - amount;
        }
    }, 0);

    const handleOpen = () => setOpen(true);
    const handleClose = () => {
        setOpen(false);
        setEditingId(null);
        setSelectedTransaction(undefined);
    };

    const handleEdit = (transaction: Transaction) => {
        setEditingId(transaction.id);
        setSelectedTransaction({
            amount: transaction.amount,
            category: transaction.category,
            createdAt: transaction.createdAt
        });
        setOpen(true);
    };

    const handleSubmit = async (transaction: TransactionMutation) => {
        if (editingId) {
            await dispatch(updateTransaction({ id: editingId, transaction }));
        } else {
            await dispatch(createTransaction(transaction));
        }
        dispatch(fetchTransactions());
        handleClose();
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this transaction?')) {
            await dispatch(deleteTransaction(id));
            dispatch(fetchTransactions());
        }
    };

    return (
        <>
            <Grid container justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                <Box sx={{ border: '2px solid #000', p: 1, px: 2, borderRadius: 1 }}>
                    <Typography variant="h6" fontWeight="bold">
                        Total: <span style={{ color: total >= 0 ? 'green' : 'red' }}>{total} KGS</span>
                    </Typography>
                </Box>
                <Button variant="contained" onClick={handleOpen}>Add</Button>
            </Grid>

            {transactionsLoading ? <CircularProgress /> : (
                <Grid container spacing={2} direction="column">
                    {sortedTransactions.map((transaction) => {
                        const category = categories.find(c => c.id === transaction.category);
                        const isIncome = category?.type === 'income';
                        const sign = isIncome ? '+' : '-';
                        const color = isIncome ? 'success.main' : 'error.main';

                        return (
                            <Paper key={transaction.id} sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid #000' }}>
                                <Grid container alignItems="center" sx={{ width: '100%' }}>
                                    <Grid size={{ xs: 12, sm: 3 }}>
                                        <Typography variant="body2" color="text.secondary">
                                            {dayjs(transaction.createdAt).format('DD.MM.YYYY HH:mm:ss')}
                                        </Typography>
                                    </Grid>

                                    <Grid size={{ xs: 12, sm: 4 }}>
                                        <Typography fontWeight="bold">
                                            {category ? category.name : 'Unknown Category'}
                                        </Typography>
                                    </Grid>

                                    <Grid size={{ xs: 6, sm: 3 }} sx={{ textAlign: 'right' }}>
                                        <Typography fontWeight="bold" color={category ? color : 'text.disabled'}>
                                            {category ? `${sign}${transaction.amount} KGS` : 'N/A'}
                                        </Typography>
                                    </Grid>

                                    <Grid size={{ xs: 6, sm: 2 }} sx={{ textAlign: 'right', display: 'flex', justifyContent: 'flex-end' }}>
                                        <IconButton onClick={() => handleEdit(transaction)} sx={{ border: '1px solid #000', borderRadius: 1, mr: 1, p: 0.5 }}>
                                            <EditIcon fontSize="small" />
                                        </IconButton>
                                        <IconButton
                                            onClick={() => handleDelete(transaction.id)}
                                            disabled={deleteLoading === transaction.id}
                                            sx={{ border: '1px solid #000', borderRadius: 1, p: 0.5 }}
                                        >
                                            <DeleteIcon fontSize="small" />
                                        </IconButton>
                                    </Grid>
                                </Grid>
                            </Paper>
                        );
                    })}
                </Grid>
            )}

            <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xs">
                <DialogTitle>{editingId ? 'Edit Expense/Income' : 'Add Expense/Income'}</DialogTitle>
                <DialogContent>
                    <Box sx={{ pt: 1 }}>
                        <TransactionForm
                            key={editingId || 'new-transaction'}
                            onSubmit={handleSubmit}
                            existingTransaction={selectedTransaction}
                            categories={categories}
                            isLoading={editingId ? updateLoading : createLoading}
                        />
                    </Box>
                </DialogContent>
            </Dialog>
        </>
    );
};

export default Home;