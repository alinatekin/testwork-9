import type {CategoryMutation} from "../../types";
import {Button, Grid, MenuItem, TextField} from "@mui/material";
import React, {useState} from "react";

interface Props {
    onSubmit: (category: CategoryMutation) => void;
    existingCategory?: CategoryMutation;
    isLoading?: boolean;
}

const emptyState: CategoryMutation = {
    name: '',
    type: 'expense',
};

const CategoryForm: React.FC<Props> = ({ onSubmit, existingCategory, isLoading = false }) => {
    const [category, setCategory] = useState<CategoryMutation>(existingCategory || emptyState);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCategory((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const onFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(category);
    };

    return (
        <form onSubmit={onFormSubmit}>
            <Grid container spacing={2}>
                <Grid size={12}>
                    <TextField
                        required
                        label="Name"
                        name="name"
                        value={category.name}
                        onChange={handleChange}
                        fullWidth
                    />
                </Grid>
                <Grid size={12}>
                    <TextField
                        select
                        required
                        label="Type"
                        name="type"
                        value={category.type}
                        onChange={handleChange}
                        fullWidth
                    >
                        <MenuItem value="income">Income</MenuItem>
                        <MenuItem value="expense">Expense</MenuItem>
                    </TextField>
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

export default CategoryForm;