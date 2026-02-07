import type {ApiTransactionsList, Transaction, TransactionMutation} from "../types";
import axiosApi from "../axiosApi.ts";
import type {RootState} from "../app/store.ts";
import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";

interface TransactionsState {
    items: Transaction[];
    fetchLoading: boolean;
    createLoading: boolean;
    updateLoading: boolean;
    deleteLoading: boolean | string;
}

const initialState: TransactionsState = {
    items: [],
    fetchLoading: false,
    createLoading: false,
    updateLoading: false,
    deleteLoading: false,
};

export const fetchTransactions = createAsyncThunk<Transaction[]>(
    'transactions/fetchAll',
    async () => {
        const response = await axiosApi.get<ApiTransactionsList | null>('/transactions.json');
        const transactions = response.data;

        if (!transactions) {
            return [];
        }

        return Object.keys(transactions).map((id) => ({
            ...transactions[id],
            id,
        }));
    }
);

export const createTransaction = createAsyncThunk<void, TransactionMutation>(
    'transactions/create',
    async (transaction) => {
        await axiosApi.post('/transactions.json', transaction);
    }
);

interface UpdateTransactionParams {
    id: string;
    transaction: TransactionMutation;
}

export const updateTransaction = createAsyncThunk<void, UpdateTransactionParams>(
    'transactions/update',
    async ({ id, transaction }) => {
        await axiosApi.put(`/transactions/${id}.json`, transaction);
    }
);

export const deleteTransaction = createAsyncThunk<void, string>(
    'transactions/delete',
    async (id) => {
        await axiosApi.delete(`/transactions/${id}.json`);
    }
);

export const transactionsSlice = createSlice({
    name: 'transactions',
    initialState,
    reducers: {},
    extraReducers: (builder) => {

        builder.addCase(fetchTransactions.pending, (state) => {
            state.fetchLoading = true;
        });
        builder.addCase(fetchTransactions.fulfilled, (state, { payload: items }) => {
            state.fetchLoading = false;
            state.items = items;
        });
        builder.addCase(fetchTransactions.rejected, (state) => {
            state.fetchLoading = false;
        });


        builder.addCase(createTransaction.pending, (state) => {
            state.createLoading = true;
        });
        builder.addCase(createTransaction.fulfilled, (state) => {
            state.createLoading = false;
        });
        builder.addCase(createTransaction.rejected, (state) => {
            state.createLoading = false;
        });


        builder.addCase(updateTransaction.pending, (state) => {
            state.updateLoading = true;
        });
        builder.addCase(updateTransaction.fulfilled, (state) => {
            state.updateLoading = false;
        });
        builder.addCase(updateTransaction.rejected, (state) => {
            state.updateLoading = false;
        });


        builder.addCase(deleteTransaction.pending, (state, { meta }) => {
            state.deleteLoading = meta.arg;
        });
        builder.addCase(deleteTransaction.fulfilled, (state) => {
            state.deleteLoading = false;
        });
        builder.addCase(deleteTransaction.rejected, (state) => {
            state.deleteLoading = false;
        });
    },
});

export const transactionsReducer = transactionsSlice.reducer;

export const selectTransactions = (state: RootState) => state.transactions.items;
export const selectTransactionsFetchLoading = (state: RootState) => state.transactions.fetchLoading;
export const selectTransactionsCreateLoading = (state: RootState) => state.transactions.createLoading;
export const selectTransactionsUpdateLoading = (state: RootState) => state.transactions.updateLoading;
export const selectTransactionsDeleteLoading = (state: RootState) => state.transactions.deleteLoading;