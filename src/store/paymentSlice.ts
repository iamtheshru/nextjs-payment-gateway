import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { PaymentStatus, Transaction } from "@/types";
import { saveTransactions } from "@/utils/storage";

export const MAX_RETRIES = 3;

interface PaymentState {
  status: PaymentStatus;
  currentTransactionId: string | null;
  attemptCount: number;
  failureReason: string | null;
  selectedTransaction: Transaction | null;
  transactions: Transaction[];
}

const initialState: PaymentState = {
  status: "idle",
  currentTransactionId: null,
  attemptCount: 0,
  failureReason: null,
  selectedTransaction: null,
  transactions: [],
};

const paymentSlice = createSlice({
  name: "payment",
  initialState,
  reducers: {
    setStatus(state, action: PayloadAction<PaymentStatus>) {
      state.status = action.payload;
    },

    setTransactionId(state, action: PayloadAction<string>) {
      state.currentTransactionId = action.payload;
    },

    incrementAttempt(state) {
      state.attemptCount += 1;
    },

    setFailureReason(state, action: PayloadAction<string | null>) {
      state.failureReason = action.payload;
    },

    addTransaction(state, action: PayloadAction<Transaction>) {
      state.transactions.unshift(action.payload);
      saveTransactions(state.transactions);
    },

    updateTransaction(
      state,
      action: PayloadAction<{ id: string; updates: Partial<Transaction> }>
    ) {
      const { id, updates } = action.payload;
      const idx = state.transactions.findIndex((tx) => tx.id === id);
      if (idx !== -1) {
        state.transactions[idx] = { ...state.transactions[idx], ...updates };
        saveTransactions(state.transactions);
      }
    },

    selectTransaction(state, action: PayloadAction<Transaction | null>) {
      state.selectedTransaction = action.payload;
    },

    resetPayment(state) {
      state.status = "idle";
      state.currentTransactionId = null;
      state.attemptCount = 0;
      state.failureReason = null;
    },

    initTransactions(state, action: PayloadAction<Transaction[]>) {
      state.transactions = action.payload;
    },
  },
});

export const {
  setStatus,
  setTransactionId,
  incrementAttempt,
  setFailureReason,
  addTransaction,
  updateTransaction,
  selectTransaction,
  resetPayment,
  initTransactions,
} = paymentSlice.actions;

export default paymentSlice.reducer;
