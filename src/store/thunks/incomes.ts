import { toast } from "react-toastify";
import type { AppDispatch, RootState } from "../store";
import type { Income } from "../../interfaces";
import { adjustStock } from "../slices/productsSlice";
import { addIncome, deleteIncome, updateIncome } from "../slices/incomesSlice";

export const addIncomeThunk =
  (income: Income) => (dispatch: AppDispatch) => {
    dispatch(addIncome(income));
    dispatch(adjustStock({ productId: income.productId, delta: income.quantity }));
    toast.success("Kirim qo'shildi");
  };

export const updateIncomeThunk =
  (next: Income) => (dispatch: AppDispatch, getState: () => RootState) => {
    const prev = getState().incomes.items.find((i) => i.id === next.id);
    if (!prev) return;

    if (prev.productId === next.productId) {
      const delta = next.quantity - prev.quantity;
      if (delta !== 0) {
        dispatch(adjustStock({ productId: next.productId, delta }));
      }
    } else {
      dispatch(adjustStock({ productId: prev.productId, delta: -prev.quantity }));
      dispatch(adjustStock({ productId: next.productId, delta: next.quantity }));
    }
    dispatch(updateIncome(next));
    toast.success("Kirim yangilandi");
  };

export const deleteIncomeThunk =
  (id: number) => (dispatch: AppDispatch, getState: () => RootState) => {
    const prev = getState().incomes.items.find((i) => i.id === id);
    if (!prev) return;
    const product = getState().products.items.find((p) => p.id === prev.productId);
    if (product && product.stock < prev.quantity) {
      toast.error(
        `"${prev.productName}" dan omborda ${product.stock} ${product.unit} qoldi — kirimni o'chirib bo'lmaydi`,
      );
      return;
    }
    dispatch(adjustStock({ productId: prev.productId, delta: -prev.quantity }));
    dispatch(deleteIncome(id));
    toast.success(`"${prev.productName}" kirimi o'chirildi`);
  };
