import React, {useState} from "react";
import {Button, Grid, InputAdornment, MenuItem, TextField} from "@mui/material";
import type {Category, TransactionMutation} from "../../types";

interface Props {
    onSubmit: (transaction: TransactionMutation) => void;
    existingTransaction?: TransactionMutation;
    categories: Category[];
    isLoading?: boolean;
}

const emptyState: TransactionMutation = {
    category: '',
    amount: '',
    createdAt: '',
};

const TransactionForm: React.FC<Props> = ({ onSubmit, existingTransaction, categories, isLoading = false }) => {
    const [type, setType] = useState<'income' | 'expense'>('expense');

    const [transaction, setTransaction] = useState<TransactionMutation>(
        existingTransaction || { ...emptyState, createdAt: new Date().toISOString() }
    );

    React.useEffect(() => {
        if (existingTransaction) {
            const cat = categories.find(c => c.id === existingTransaction.category);
            if (cat) {
                setType(cat.type);
            }
        }
    }, [existingTransaction, categories]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setTransaction((prev) => ({
            ...prev,
            [name]: name === 'amount' ? Number(value) : value,
        }));
    };

    const handleTypeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newType = e.target.value as 'income' | 'expense';
        setType(newType);
        setTransaction(prev => ({ ...prev, category: '' }));
    };

    const onFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({
            ...transaction,
            amount: Number(transaction.amount),
            createdAt: existingTransaction ? transaction.createdAt : new Date().toISOString()
        });
    };

    const availableCategories = categories.filter(c => c.type === type);

    return (
        <form onSubmit={onFormSubmit}>
            <Grid container spacing={2}>
                <Grid size={12}>
                    <TextField
                        select
                        required
                        label="Type"
                        value={type}
                        onChange={handleTypeChange}
                        fullWidth
                    >
                        <MenuItem value="income">Income</MenuItem>
                        <MenuItem value="expense">Expense</MenuItem>
                    </TextField>
                </Grid>

                <Grid size={12}>
                    <TextField
                        select
                        required
                        label="Category"
                        name="category"
                        value={transaction.category}
                        onChange={handleChange}
                        fullWidth
                        disabled={availableCategories.length === 0}
                    >
                        {availableCategories.map((cat) => (
                            <MenuItem key={cat.id} value={cat.id}>
                                {cat.name}
                            </MenuItem>
                        ))}
                    </TextField>
                </Grid>

                <Grid size={12}>
                    <TextField
                        required
                        type="number"
                        label="Amount"
                        name="amount"
                        value={transaction.amount}
                        onChange={handleChange}
                        fullWidth
                        slotProps={{
                            input: {
                                endAdornment: <InputAdornment position="end">KGS</InputAdornment>,
                                inputProps: { min: 0 }
                            },
                        }}
                    />
                </Grid>

                <Grid size={12} sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                    <Button type="submit" variant="contained" disabled={isLoading}>
                        {isLoading ? 'Saving...' : 'Save'}
                    </Button>
                </Grid>
            </Grid>
        </form>
    );
};

export default TransactionForm;