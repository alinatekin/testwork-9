import axiosApi from "../axiosApi.ts";
import type {ApiCategoriesList, ApiTransactionsList, Category, CategoryMutation} from "../types";
import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import type {RootState} from "../app/store.ts";

interface CategoriesState {
    items: Category[];
    fetchLoading: boolean;
    createLoading: boolean;
    updateLoading: boolean;
    deleteLoading: boolean | string;
}

const initialState: CategoriesState = {
    items: [],
    fetchLoading: false,
    createLoading: false,
    updateLoading: false,
    deleteLoading: false,
};

export const fetchCategories = createAsyncThunk<Category[]>(
    'categories/fetchAll',
    async () => {
        const response = await axiosApi.get<ApiCategoriesList | null>('/categories.json');
        const categories = response.data;

        if (!categories) {
            return [];
        }

        return Object.keys(categories).map((id) => ({
            ...categories[id],
            id,
        }));
    }
);

export const createCategory = createAsyncThunk<void, CategoryMutation>(
    'categories/create',
    async (category) => {
        await axiosApi.post('/categories.json', category);
    }
);

interface UpdateCategoryParams {
    id: string;
    category: CategoryMutation;
}

export const updateCategory = createAsyncThunk<void, UpdateCategoryParams>(
    'categories/update',
    async ({ id, category }) => {
        await axiosApi.put(`/categories/${id}.json`, category);
    }
);

export const deleteCategory = createAsyncThunk<void, string>(
    'categories/delete',
    async (categoryId) => {
        const response = await axiosApi.get<ApiTransactionsList | null>('/transactions.json');
        const transactions = response.data;

        if (transactions) {
            const promises = Object.keys(transactions).map(async (transactionId) => {
                if (transactions[transactionId].category === categoryId) {
                    await axiosApi.delete(`/transactions/${transactionId}.json`);
                }
            });

            await Promise.all(promises);
        }

        await axiosApi.delete(`/categories/${categoryId}.json`);
    }
);

export const categoriesSlice = createSlice({
    name: 'categories',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchCategories.pending, (state) => {
            state.fetchLoading = true;
        });
        builder.addCase(fetchCategories.fulfilled, (state, { payload: items }) => {
            state.fetchLoading = false;
            state.items = items;
        });
        builder.addCase(fetchCategories.rejected, (state) => {
            state.fetchLoading = false;
        });

        builder.addCase(createCategory.pending, (state) => {
            state.createLoading = true;
        });
        builder.addCase(createCategory.fulfilled, (state) => {
            state.createLoading = false;
        });
        builder.addCase(createCategory.rejected, (state) => {
            state.createLoading = false;
        });

        builder.addCase(updateCategory.pending, (state) => {
            state.updateLoading = true;
        });
        builder.addCase(updateCategory.fulfilled, (state) => {
            state.updateLoading = false;
        });
        builder.addCase(updateCategory.rejected, (state) => {
            state.updateLoading = false;
        });

        builder.addCase(deleteCategory.pending, (state, { meta }) => {
            state.deleteLoading = meta.arg;
        });
        builder.addCase(deleteCategory.fulfilled, (state) => {
            state.deleteLoading = false;
        });
        builder.addCase(deleteCategory.rejected, (state) => {
            state.deleteLoading = false;
        });
    },
});

export const categoriesReducer = categoriesSlice.reducer;

export const selectCategories = (state: RootState) => state.categories.items;
export const selectCategoriesFetchLoading = (state: RootState) => state.categories.fetchLoading;
export const selectCategoriesCreateLoading = (state: RootState) => state.categories.createLoading;
export const selectCategoriesUpdateLoading = (state: RootState) => state.categories.updateLoading;
export const selectCategoriesDeleteLoading = (state: RootState) => state.categories.deleteLoading;