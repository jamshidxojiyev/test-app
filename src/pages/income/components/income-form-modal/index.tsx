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
import type { Income } from "../../../../interfaces";
import {
  selectProducts,
  useAppSelector,
} from "../../../../store";
import { getUnitLabel } from "../../../../constants";
import { IIncomeFormModalProps } from "./index.d";
import { Actions, Form } from "./styles.s";

type FormState = {
  productId: string;
  quantity: string;
  unitCost: string;
  date: string;
  note: string;
};

const todayISO = () => new Date().toISOString().slice(0, 10);

const initialForm = (defaultProductId: number | null): FormState => ({
  productId: defaultProductId !== null ? String(defaultProductId) : "",
  quantity: "",
  unitCost: "",
  date: todayISO(),
  note: "",
});

const toFormState = (income: Income): FormState => ({
  productId: String(income.productId),
  quantity: String(income.quantity),
  unitCost: String(income.unitCost),
  date: income.date,
  note: income.note ?? "",
});

const IncomeFormModal: FC<IIncomeFormModalProps> = ({
  open,
  income,
  onClose,
  onSubmit,
}) => {
  const isEdit = !!income;
  const products = useAppSelector(selectProducts);
  const [form, setForm] = useState<FormState>(() => initialForm(null));

  useEffect(() => {
    if (open) {
      const defaultId = products[0]?.id ?? null;
      setForm(income ? toFormState(income) : initialForm(defaultId));
    }
  }, [open, income, products]);

  const selectedProduct = useMemo(
    () => products.find((p) => String(p.id) === form.productId),
    [products, form.productId],
  );

  const updateField =
    (field: keyof FormState) =>
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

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
    const unitCost = Number(form.unitCost);
    if (!Number.isFinite(quantity) || quantity <= 0) {
      toast.error("Soni noto'g'ri");
      return;
    }
    if (!Number.isFinite(unitCost) || unitCost < 0) {
      toast.error("Birlik narxi noto'g'ri");
      return;
    }
    const result: Income = {
      id: income?.id ?? Date.now(),
      productId: selectedProduct.id,
      productName: selectedProduct.name,
      unit: selectedProduct.unit,
      quantity,
      unitCost,
      totalAmount: quantity * unitCost,
      date: form.date,
      note: form.note.trim() || undefined,
    };
    onSubmit(result);
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? "Kirimni tahrirlash" : "Yangi kirim qo'shish"}
    >
      <Form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        <Row direction="column" gap={6}>
          <TypographyLabelDefault color="textMuted" htmlFor="i-product">
            Mahsulot
          </TypographyLabelDefault>
          <Select
            id="i-product"
            value={form.productId}
            onChange={updateField("productId")}
          >
            {products.length === 0 && <option value="">Mahsulot yo'q</option>}
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.sku})
              </option>
            ))}
          </Select>
        </Row>
        <Row gap={12} wrap="nowrap">
          <Row direction="column" gap={6}>
            <TypographyLabelDefault color="textMuted" htmlFor="i-qty">
              Soni{selectedProduct ? ` (${getUnitLabel(selectedProduct.unit)})` : ""}
            </TypographyLabelDefault>
            <Input
              id="i-qty"
              type="number"
              min={0}
              value={form.quantity}
              onChange={updateField("quantity")}
              placeholder="0"
            />
          </Row>
          <Row direction="column" gap={6}>
            <TypographyLabelDefault color="textMuted" htmlFor="i-cost">
              Birlik narxi (so'm)
            </TypographyLabelDefault>
            <Input
              id="i-cost"
              type="number"
              min={0}
              value={form.unitCost}
              onChange={updateField("unitCost")}
              placeholder="0"
            />
          </Row>
        </Row>
        <Row direction="column" gap={6}>
          <TypographyLabelDefault color="textMuted" htmlFor="i-date">
            Sana
          </TypographyLabelDefault>
          <Input
            id="i-date"
            type="date"
            value={form.date}
            onChange={updateField("date")}
          />
        </Row>
        <Row direction="column" gap={6}>
          <TypographyLabelDefault color="textMuted" htmlFor="i-note">
            Izoh (ixtiyoriy)
          </TypographyLabelDefault>
          <Input
            id="i-note"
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

export default IncomeFormModal;
