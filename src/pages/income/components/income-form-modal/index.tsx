import { FC, useEffect, useMemo } from "react";
import { Row } from "gcs-flexbox";
import { useFormik } from "formik";
import { FormField, Modal } from "../../../../components";
import { Button } from "../../../../styles";
import type { Income } from "../../../../interfaces";
import {
  selectProducts,
  selectUnits,
  useAppSelector,
} from "../../../../store";
import { IIncomeFormModalProps } from "./index.d";
import { Actions, Form } from "./styles.s";
import { buildIncomeFields } from "./form.data";
import {
  initialForm,
  toFormState,
  validateIncomeForm,
} from "./form.schema";
import type { FormState } from "./form.schema";

const IncomeFormModal: FC<IIncomeFormModalProps> = ({
  open,
  income,
  onClose,
  onSubmit,
}) => {
  const isEdit = !!income;
  const products = useAppSelector(selectProducts);
  const units = useAppSelector(selectUnits);

  const formik = useFormik<FormState>({
    initialValues: initialForm(null),
    validate: validateIncomeForm,
    onSubmit: (values) => {
      const selected = products.find(
        (p) => String(p.id) === values.productId,
      );
      if (!selected) return;
      const quantity = Number(values.quantity);
      const unitCost = Number(values.unitCost);
      const result: Income = {
        id: income?.id ?? Date.now(),
        productId: selected.id,
        productName: selected.name,
        unit: selected.unit,
        quantity,
        unitCost,
        totalAmount: quantity * unitCost,
        date: values.date,
        note: values.note.trim() || undefined,
      };
      onSubmit(result);
      onClose();
    },
  });

  const { resetForm } = formik;
  useEffect(() => {
    if (open) {
      const defaultId = products[0]?.id ?? null;
      resetForm({
        values: income ? toFormState(income) : initialForm(defaultId),
      });
    }
  }, [open, income, products, resetForm]);

  const selectedProduct = useMemo(
    () => products.find((p) => String(p.id) === formik.values.productId),
    [products, formik.values.productId],
  );

  const fields = useMemo(
    () => buildIncomeFields(products, units, selectedProduct),
    [products, units, selectedProduct],
  );

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? "Kirimni tahrirlash" : "Yangi kirim qo'shish"}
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

export default IncomeFormModal;
