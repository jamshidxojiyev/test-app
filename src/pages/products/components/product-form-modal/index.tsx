import { ChangeEvent, FC, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Row } from "gcs-flexbox";
import { Modal } from "../../../../components";
import {
  Button,
  Input,
  Select,
  TypographyLabelDefault,
} from "../../../../styles";
import type { Category, Product, ProductUnit } from "../../../../interfaces";
import { categories, productUnits } from "../../../../constants";
import { IProductFormModalProps } from "./index.d";
import { Actions, Form } from "./styles.s";

type FormState = {
  name: string;
  sku: string;
  category: Category;
  unit: ProductUnit;
  stock: string;
  costPrice: string;
  sellPrice: string;
};

const initialForm: FormState = {
  name: "",
  sku: "",
  category: categories[0].value,
  unit: productUnits[0].value,
  stock: "",
  costPrice: "",
  sellPrice: "",
};

const toFormState = (product: Product): FormState => ({
  name: product.name,
  sku: product.sku,
  category: product.category,
  unit: product.unit,
  stock: String(product.stock),
  costPrice: String(product.costPrice),
  sellPrice: String(product.sellPrice),
});

const ProductFormModal: FC<IProductFormModalProps> = ({
  open,
  product,
  onClose,
  onSubmit,
}) => {
  const isEdit = !!product;
  const [form, setForm] = useState<FormState>(initialForm);

  useEffect(() => {
    if (open) setForm(product ? toFormState(product) : initialForm);
  }, [open, product]);

  const updateField =
    (field: keyof FormState) =>
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = () => {
    if (!form.name.trim() || !form.sku.trim()) {
      toast.error("Nom va SKU majburiy");
      return;
    }
    const stock = Number(form.stock);
    const costPrice = Number(form.costPrice);
    const sellPrice = Number(form.sellPrice);
    if (!Number.isFinite(stock) || stock < 0) {
      toast.error("Soni noto'g'ri");
      return;
    }
    if (!Number.isFinite(costPrice) || costPrice < 0) {
      toast.error("Olingan narx noto'g'ri");
      return;
    }
    if (!Number.isFinite(sellPrice) || sellPrice < 0) {
      toast.error("Sotuv narxi noto'g'ri");
      return;
    }
    const nowISO = new Date().toISOString();
    const result: Product = {
      id: product?.id ?? Date.now(),
      name: form.name.trim(),
      sku: form.sku.trim(),
      category: form.category,
      unit: form.unit,
      stock,
      minStock: product?.minStock ?? Math.max(1, Math.round(stock * 0.2)),
      costPrice,
      sellPrice,
      createdAt: product?.createdAt ?? nowISO,
      updatedAt: nowISO,
    };
    onSubmit(result);
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? "Mahsulotni tahrirlash" : "Yangi mahsulot qo'shish"}
    >
      <Form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        <Row direction="column" gap={6}>
          <TypographyLabelDefault color="textMuted" htmlFor="p-name">
            Tovar nomi
          </TypographyLabelDefault>
          <Input
            id="p-name"
            value={form.name}
            onChange={updateField("name")}
            placeholder="Masalan: Sement M-400 50kg"
          />
        </Row>
        <Row direction="column" gap={6}>
          <TypographyLabelDefault color="textMuted" htmlFor="p-sku">
            SKU / Barcode
          </TypographyLabelDefault>
          <Input
            id="p-sku"
            value={form.sku}
            onChange={updateField("sku")}
            placeholder="Masalan: CEM-400-50"
          />
        </Row>
        <Row direction="column" gap={6}>
          <TypographyLabelDefault color="textMuted" htmlFor="p-category">
            Kategoriya
          </TypographyLabelDefault>
          <Select
            id="p-category"
            value={form.category}
            onChange={updateField("category")}
          >
            {categories.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </Select>
        </Row>
        <Row gap={12} wrap="nowrap">
          <Row direction="column" gap={6}>
            <TypographyLabelDefault color="textMuted" htmlFor="p-unit">
              O'lchov birligi
            </TypographyLabelDefault>
            <Select
              id="p-unit"
              value={form.unit}
              onChange={updateField("unit")}
            >
              {productUnits.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </Select>
          </Row>
          <Row direction="column" gap={6}>
            <TypographyLabelDefault color="textMuted" htmlFor="p-stock">
              Qoldiq
            </TypographyLabelDefault>
            <Input
              id="p-stock"
              type="number"
              min={0}
              value={form.stock}
              onChange={updateField("stock")}
              placeholder={`0 ${form.unit}`}
            />
          </Row>
        </Row>
        <Row gap={12} wrap="nowrap">
          <Row direction="column" gap={6}>
            <TypographyLabelDefault color="textMuted" htmlFor="p-cost">
              Olingan narxi (so'm)
            </TypographyLabelDefault>
            <Input
              id="p-cost"
              type="number"
              min={0}
              value={form.costPrice}
              onChange={updateField("costPrice")}
              placeholder="0"
            />
          </Row>
          <Row direction="column" gap={6}>
            <TypographyLabelDefault color="textMuted" htmlFor="p-sell">
              Sotiladigan narxi (so'm)
            </TypographyLabelDefault>
            <Input
              id="p-sell"
              type="number"
              min={0}
              value={form.sellPrice}
              onChange={updateField("sellPrice")}
              placeholder="0"
            />
          </Row>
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

export default ProductFormModal;
