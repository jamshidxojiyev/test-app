import { toast } from "react-toastify";
import type { AppDispatch, RootState } from "../store";
import type { Sale } from "../../interfaces";
import { adjustStock } from "../slices/productsSlice";
import { addSale, deleteSale, updateSale } from "../slices/salesSlice";

export const addSaleThunk =
  (sale: Sale) => (dispatch: AppDispatch, getState: () => RootState) => {
    const product = getState().products.items.find((p) => p.id === sale.productId);
    if (!product) {
      toast.error("Mahsulot topilmadi");
      return false;
    }
    if (product.stock < sale.quantity) {
      toast.error(
        `Omborda faqat ${product.stock} ${product.unit} bor, sotib bo'lmaydi`,
      );
      return false;
    }
    dispatch(addSale(sale));
    dispatch(adjustStock({ productId: sale.productId, delta: -sale.quantity }));
    toast.success("Sotuv qo'shildi");
    return true;
  };

export const updateSaleThunk =
  (next: Sale) => (dispatch: AppDispatch, getState: () => RootState) => {
    const prev = getState().sales.items.find((s) => s.id === next.id);
    if (!prev) return false;

    if (prev.productId === next.productId) {
      const delta = next.quantity - prev.quantity;
      const product = getState().products.items.find((p) => p.id === next.productId);
      if (product && delta > 0 && product.stock < delta) {
        toast.error(
          `Qoldiq yetmaydi: omborda ${product.stock} ${product.unit} bor`,
        );
        return false;
      }
      if (delta !== 0) {
        dispatch(adjustStock({ productId: next.productId, delta: -delta }));
      }
    } else {
      const newProduct = getState().products.items.find((p) => p.id === next.productId);
      if (newProduct && newProduct.stock < next.quantity) {
        toast.error(
          `Qoldiq yetmaydi: omborda ${newProduct.stock} ${newProduct.unit} bor`,
        );
        return false;
      }
      dispatch(adjustStock({ productId: prev.productId, delta: prev.quantity }));
      dispatch(adjustStock({ productId: next.productId, delta: -next.quantity }));
    }
    dispatch(updateSale(next));
    toast.success("Sotuv yangilandi");
    return true;
  };

export const deleteSaleThunk =
  (id: number) => (dispatch: AppDispatch, getState: () => RootState) => {
    const prev = getState().sales.items.find((s) => s.id === id);
    if (!prev) return;
    dispatch(adjustStock({ productId: prev.productId, delta: prev.quantity }));
    dispatch(deleteSale(id));
    toast.success(`"${prev.productName}" sotuvi o'chirildi`);
  };
