import { FC, useEffect, useMemo } from "react";
import { toast } from "react-toastify";
import { Row } from "gcs-flexbox";
import { useFormik } from "formik";
import { FormField, Modal } from "../../../../components";
import { Button } from "../../../../styles";
import type { IncomeBody } from "../../../../interfaces";
import {
  useCreateIncomeMutation,
  useGetProductsQuery,
  useGetUnitsQuery,
  useUpdateIncomeMutation,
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
}) => {
  const isEdit = !!income;
  const { data: products = [] } = useGetProductsQuery();
  const { data: units = [] } = useGetUnitsQuery();

  const [createIncome, { isLoading: creating }] = useCreateIncomeMutation();
  const [updateIncome, { isLoading: updating }] = useUpdateIncomeMutation();
  const submitting = creating || updating;

  const formik = useFormik<FormState>({
    initialValues: initialForm(null),
    validate: validateIncomeForm,
    onSubmit: async (values) => {
      const body: IncomeBody = {
        productId: values.productId,
        quantity: Number(values.quantity),
        unitCost: Number(values.unitCost),
        date: values.date,
        note: values.note.trim() || undefined,
      };
      try {
        if (income) {
          await updateIncome({ id: income.id, body }).unwrap();
          toast.success("Kirim yangilandi");
        } else {
          await createIncome(body).unwrap();
          toast.success("Kirim qo'shildi");
        }
        onClose();
      } catch (err) {
        const message =
          (err as { data?: { message?: string } })?.data?.message ??
          "Xatolik yuz berdi";
        toast.error(message);
      }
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
    () => products.find((p) => p.id === formik.values.productId),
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
          <Button type="submit" disabled={submitting || formik.isSubmitting}>
            {isEdit ? "Yangilash" : "Saqlash"}
          </Button>
        </Actions>
      </Form>
    </Modal>
  );
};

export default IncomeFormModal;
