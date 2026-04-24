import { FC, useEffect, useMemo } from "react";
import { Row } from "gcs-flexbox";
import { useFormik } from "formik";
import { FormField, Modal } from "../../../../components";
import { Button } from "../../../../styles";
import type { Product } from "../../../../interfaces";
import {
  selectCategories,
  selectUnits,
  useAppSelector,
} from "../../../../store";
import { IProductFormModalProps } from "./index.d";
import { Actions, Form } from "./styles.s";
import { buildProductFields } from "./form.data";
import {
  initialForm,
  toFormState,
  validateProductForm,
} from "./form.schema";
import type { FormState } from "./form.schema";

const ProductFormModal: FC<IProductFormModalProps> = ({
  open,
  product,
  onClose,
  onSubmit,
}) => {
  const isEdit = !!product;
  const categories = useAppSelector(selectCategories);
  const units = useAppSelector(selectUnits);

  const defaultCategory = categories[0]?.value ?? "";
  const defaultUnit = units[0]?.value ?? "";

  const formik = useFormik<FormState>({
    initialValues: initialForm(defaultCategory, defaultUnit),
    validate: validateProductForm,
    onSubmit: (values) => {
      const nowISO = new Date().toISOString();
      const stock = Number(values.stock);
      const costPrice = Number(values.costPrice);
      const sellPrice = Number(values.sellPrice);
      const result: Product = {
        id: product?.id ?? Date.now(),
        name: values.name.trim(),
        brend: values.brend.trim(),
        sku: values.sku.trim(),
        category: values.category,
        unit: values.unit,
        stock,
        minStock: product?.minStock ?? Math.max(1, Math.round(stock * 0.2)),
        costPrice,
        sellPrice,
        createdAt: product?.createdAt ?? nowISO,
        updatedAt: nowISO,
      };
      onSubmit(result);
      onClose();
    },
  });

  const { resetForm } = formik;
  useEffect(() => {
    if (open) {
      resetForm({
        values: product
          ? toFormState(product)
          : initialForm(defaultCategory, defaultUnit),
      });
    }
  }, [open, product, defaultCategory, defaultUnit, resetForm]);

  const fields = useMemo(
    () => buildProductFields(categories, units),
    [categories, units],
  );

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? "Mahsulotni tahrirlash" : "Yangi mahsulot qo'shish"}
    >
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Row wrap="wrap" gap={12}>
          {fields.map((field) => {
            const fieldName = field.name as keyof FormState;
            const touched = formik.touched[fieldName];
            const error = formik.errors[fieldName];
            return (
              <FormField
                key={field.id}
                field={field}
                value={formik.values[fieldName]}
                error={touched && error ? error : undefined}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            );
          })}
        </Row>
        <Actions>
          <Button type="button" $variant="secondary" onClick={onClose}>
            Bekor qilish
          </Button>
          <Button type="submit" disabled={formik.isSubmitting}>
            {isEdit ? "Yangilash" : "Saqlash"}
          </Button>
        </Actions>
      </Form>
    </Modal>
  );
};

export default ProductFormModal;
