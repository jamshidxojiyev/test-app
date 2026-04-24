import { ChangeEvent, FC, useEffect, useMemo } from "react";
import { Row } from "gcs-flexbox";
import { useFormik } from "formik";
import { FormField, Modal } from "../../../../components";
import { Button } from "../../../../styles";
import type { Sale } from "../../../../interfaces";
import {
  selectProducts,
  selectUnits,
  useAppSelector,
} from "../../../../store";
import { ISaleFormModalProps } from "./index.d";
import { Actions, Form } from "./styles.s";
import { buildSaleFields } from "./form.data";
import {
  initialForm,
  toFormState,
  validateSaleForm,
} from "./form.schema";
import type { FormState } from "./form.schema";

const SaleFormModal: FC<ISaleFormModalProps> = ({
  open,
  sale,
  onClose,
  onSubmit,
}) => {
  const isEdit = !!sale;
  const products = useAppSelector(selectProducts);
  const units = useAppSelector(selectUnits);

  const formik = useFormik<FormState>({
    initialValues: initialForm(null, null),
    validate: validateSaleForm,
    onSubmit: (values) => {
      const selected = products.find(
        (p) => String(p.id) === values.productId,
      );
      if (!selected) return;
      const quantity = Number(values.quantity);
      const unitPrice = Number(values.unitPrice);
      const result: Sale = {
        id: sale?.id ?? Date.now(),
        productId: selected.id,
        productName: selected.name,
        unit: selected.unit,
        quantity,
        unitPrice,
        totalAmount: quantity * unitPrice,
        date: values.date,
        note: values.note.trim() || undefined,
      };
      if (onSubmit(result)) onClose();
    },
  });

  const { resetForm, setFieldValue } = formik;
  useEffect(() => {
    if (open) {
      const first = products[0] ?? null;
      resetForm({
        values: sale
          ? toFormState(sale)
          : initialForm(first?.id ?? null, first?.sellPrice ?? null),
      });
    }
  }, [open, sale, products, resetForm]);

  const selectedProduct = useMemo(
    () => products.find((p) => String(p.id) === formik.values.productId),
    [products, formik.values.productId],
  );

  const fields = useMemo(
    () => buildSaleFields(products, units, selectedProduct),
    [products, units, selectedProduct],
  );

  const handleProductChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const value = e.target.value;
    setFieldValue("productId", value);
    const next = products.find((p) => String(p.id) === value);
    if (next) setFieldValue("unitPrice", String(next.sellPrice));
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? "Sotuvni tahrirlash" : "Yangi sotuv qo'shish"}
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
                onChange={
                  field.name === "productId"
                    ? handleProductChange
                    : formik.handleChange
                }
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

export default SaleFormModal;
