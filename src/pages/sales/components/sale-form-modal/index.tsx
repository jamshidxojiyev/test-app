import { ChangeEvent, FC, useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { Row } from "gcs-flexbox";
import { Modal } from "../../../../components";
import {
  Button,
  Input,
  Select,
  TypographyLabelDefault,
} from "../../../../styles";
import type { Sale } from "../../../../interfaces";
import { selectProducts, useAppSelector } from "../../../../store";
import { getUnitLabel } from "../../../../constants";
import { formatNumber } from "../../../../utils";
import { ISaleFormModalProps } from "./index.d";
import { Actions, Form } from "./styles.s";

type FormState = {
  productId: string;
  quantity: string;
  unitPrice: string;
  date: string;
  note: string;
};

const todayISO = () => new Date().toISOString().slice(0, 10);

const initialForm = (
  defaultProductId: number | null,
  defaultPrice: number | null,
): FormState => ({
  productId: defaultProductId !== null ? String(defaultProductId) : "",
  quantity: "",
  unitPrice: defaultPrice !== null ? String(defaultPrice) : "",
  date: todayISO(),
  note: "",
});

const toFormState = (sale: Sale): FormState => ({
  productId: String(sale.productId),
  quantity: String(sale.quantity),
  unitPrice: String(sale.unitPrice),
  date: sale.date,
  note: sale.note ?? "",
});

const SaleFormModal: FC<ISaleFormModalProps> = ({
  open,
  sale,
  onClose,
  onSubmit,
}) => {
  const isEdit = !!sale;
  const products = useAppSelector(selectProducts);
  const [form, setForm] = useState<FormState>(() => initialForm(null, null));

  useEffect(() => {
    if (open) {
      const first = products[0] ?? null;
      setForm(
        sale
          ? toFormState(sale)
          : initialForm(first?.id ?? null, first?.sellPrice ?? null),
      );
    }
  }, [open, sale, products]);

  const selectedProduct = useMemo(
    () => products.find((p) => String(p.id) === form.productId),
    [products, form.productId],
  );

  const updateField =
    (field: keyof FormState) =>
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const value = e.target.value;
      setForm((prev) => {
        if (field === "productId") {
          const next = products.find((p) => String(p.id) === value);
          return {
            ...prev,
            productId: value,
            unitPrice: next ? String(next.sellPrice) : prev.unitPrice,
          };
        }
        return { ...prev, [field]: value };
      });
    };

  const handleSubmit = () => {
    if (!selectedProduct) {
      toast.error("Mahsulot tanlang");
      return;
    }
    if (!form.date) {
      toast.error("Sana majburiy");
      return;
    }
    const quantity = Number(form.quantity);
    const unitPrice = Number(form.unitPrice);
    if (!Number.isFinite(quantity) || quantity <= 0) {
      toast.error("Soni noto'g'ri");
      return;
    }
    if (!Number.isFinite(unitPrice) || unitPrice < 0) {
      toast.error("Birlik narxi noto'g'ri");
      return;
    }
    const result: Sale = {
      id: sale?.id ?? Date.now(),
      productId: selectedProduct.id,
      productName: selectedProduct.name,
      unit: selectedProduct.unit,
      quantity,
      unitPrice,
      totalAmount: quantity * unitPrice,
      date: form.date,
      note: form.note.trim() || undefined,
    };
    const ok = onSubmit(result);
    if (ok) onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? "Sotuvni tahrirlash" : "Yangi sotuv qo'shish"}
    >
      <Form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        <Row direction="column" gap={6}>
          <TypographyLabelDefault color="textMuted" htmlFor="s-product">
            Mahsulot
          </TypographyLabelDefault>
          <Select
            id="s-product"
            value={form.productId}
            onChange={updateField("productId")}
          >
            {products.length === 0 && <option value="">Mahsulot yo'q</option>}
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} — qoldiq: {formatNumber(p.stock)}{" "}
                {getUnitLabel(p.unit)}
              </option>
            ))}
          </Select>
        </Row>
        <Row gap={12} wrap="nowrap">
          <Row direction="column" gap={6}>
            <TypographyLabelDefault color="textMuted" htmlFor="s-qty">
              Soni
              {selectedProduct
                ? ` (${getUnitLabel(selectedProduct.unit)})`
                : ""}
            </TypographyLabelDefault>
            <Input
              id="s-qty"
              type="number"
              min={0}
              value={form.quantity}
              onChange={updateField("quantity")}
              placeholder="0"
            />
          </Row>
          <Row direction="column" gap={6}>
            <TypographyLabelDefault color="textMuted" htmlFor="s-price">
              Birlik narxi (so'm)
            </TypographyLabelDefault>
            <Input
              id="s-price"
              type="number"
              min={0}
              value={form.unitPrice}
              onChange={updateField("unitPrice")}
              placeholder="0"
            />
          </Row>
        </Row>
        <Row direction="column" gap={6}>
          <TypographyLabelDefault color="textMuted" htmlFor="s-date">
            Sana
          </TypographyLabelDefault>
          <Input
            id="s-date"
            type="date"
            value={form.date}
            onChange={updateField("date")}
          />
        </Row>
        <Row direction="column" gap={6}>
          <TypographyLabelDefault color="textMuted" htmlFor="s-note">
            Izoh (ixtiyoriy)
          </TypographyLabelDefault>
          <Input
            id="s-note"
            value={form.note}
            onChange={updateField("note")}
            placeholder="Qo'shimcha izoh"
          />
        </Row>
        <Actions>
          <Button type="button" $variant="secondary" onClick={onClose}>
            Bekor qilish
          </Button>
          <Button type="submit">{isEdit ? "Yangilash" : "Saqlash"}</Button>
        </Actions>
      </Form>
    </Modal>
  );
};

export default SaleFormModal;
