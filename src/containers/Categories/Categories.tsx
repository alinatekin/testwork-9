import {useAppDispatch, useAppSelector} from "../../app/hooks.ts";
import {useEffect, useState} from "react";
import {
    selectCategories,
    selectCategoriesFetchLoading,
    selectCategoriesDeleteLoading,
    selectCategoriesCreateLoading,
    selectCategoriesUpdateLoading,
    updateCategory, createCategory, fetchCategories, deleteCategory
} from "../../store/categoriesSlice.ts";
import {Typography, Button, Grid, Paper, IconButton, Box, CircularProgress, Dialog, DialogTitle, DialogContent} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import type {Category, CategoryMutation} from "../../types";
import CategoryForm from "../../components/CategoryForm/CategoryForm.tsx";

const Categories = () => {
    const dispatch = useAppDispatch();
    const categories = useAppSelector(selectCategories);
    const loading = useAppSelector(selectCategoriesFetchLoading);
    const deleteLoading = useAppSelector(selectCategoriesDeleteLoading);
    const createLoading = useAppSelector(selectCategoriesCreateLoading);
    const updateLoading = useAppSelector(selectCategoriesUpdateLoading);

    const [open, setOpen] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [selectedCategory, setSelectedCategory] = useState<CategoryMutation | undefined>(undefined);

    useEffect(() => {
        dispatch(fetchCategories());
    }, [dispatch]);

    const handleOpen = () => setOpen(true);

    const handleClose = () => {
        setOpen(false);
        setEditingId(null);
        setSelectedCategory(undefined);
    };

    const handleEdit = (category: Category) => {
        setEditingId(category.id);
        setSelectedCategory({ name: category.name, type: category.type });
        setOpen(true);
    };

    const handleSubmit = async (category: CategoryMutation) => {
        if (editingId) {
            await dispatch(updateCategory({ id: editingId, category }));
        } else {
            await dispatch(createCategory(category));
        }
        dispatch(fetchCategories());
        handleClose();
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure?')) {
            await dispatch(deleteCategory(id));
            dispatch(fetchCategories());
        }
    };

    return (
        <>
            <Grid container justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                <Typography variant="h4">Categories</Typography>
                <Button variant="contained" onClick={handleOpen}>Add</Button>
            </Grid>

            {loading ? <CircularProgress /> : (
                <Grid container spacing={2} direction="column">
                    {categories.map((category) => (
                        <Paper key={category.id} sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography variant="h6">{category.name}</Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Typography
                                    color={category.type === 'income' ? 'success.main' : 'error.main'}
                                    fontWeight="bold"
                                    sx={{ textTransform: 'capitalize' }}
                                >
                                    {category.type}
                                </Typography>
                                <IconButton onClick={() => handleEdit(category)}><EditIcon /></IconButton>
                                <IconButton
                                    onClick={() => handleDelete(category.id)}
                                    disabled={deleteLoading === category.id}
                                >
                                    <DeleteIcon />
                                </IconButton>
                            </Box>
                        </Paper>
                    ))}
                </Grid>
            )}

            <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xs">
                <DialogTitle>{editingId ? 'Edit Category' : 'Add Category'}</DialogTitle>
                <DialogContent>
                    <Box sx={{ pt: 1 }}>
                        <CategoryForm
                            key={editingId || 'new-category'}
                            onSubmit={handleSubmit}
                            existingCategory={selectedCategory}
                            isLoading={editingId ? updateLoading : createLoading}
                        />
                    </Box>
                </DialogContent>
            </Dialog>
        </>
    );
};

export default Categories;