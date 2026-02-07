export interface CategoryMutation {
    name: string;
    type: 'income' | 'expense';
}

export interface Category extends CategoryMutation {
    id: string;
}

export interface ApiCategoriesList {
    [id: string]: CategoryMutation;
}

export interface TransactionMutation {
    category: string;
    amount: number | string;
    createdAt: string;
}

export interface Transaction extends TransactionMutation {
    id: string;
}

export interface ApiTransactionsList {
    [id: string]: TransactionMutation;
}