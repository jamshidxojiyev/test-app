import { ChangeEvent, FC, useEffect, useMemo } from "react";
import { toast } from "react-toastify";
import { Row } from "gcs-flexbox";
import { useFormik } from "formik";
import { FormField, Modal } from "../../../../components";
import { Button } from "../../../../styles";
import type { SaleBody } from "../../../../interfaces";
import {
  useCreateSaleMutation,
  useGetProductsQuery,
  useGetUnitsQuery,
  useUpdateSaleMutation,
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
}) => {
  const isEdit = !!sale;
  const { data: products = [] } = useGetProductsQuery();
  const { data: units = [] } = useGetUnitsQuery();

  const [createSale, { isLoading: creating }] = useCreateSaleMutation();
  const [updateSale, { isLoading: updating }] = useUpdateSaleMutation();
  const submitting = creating || updating;

  const formik = useFormik<FormState>({
    initialValues: initialForm(null, null),
    validate: validateSaleForm,
    onSubmit: async (values) => {
      const body: SaleBody = {
        productId: values.productId,
        quantity: Number(values.quantity),
        unitPrice: Number(values.unitPrice),
        date: values.date,
        note: values.note.trim() || undefined,
      };
      try {
        if (sale) {
          await updateSale({ id: sale.id, body }).unwrap();
          toast.success("Sotuv yangilandi");
        } else {
          await createSale(body).unwrap();
          toast.success("Sotuv qo'shildi");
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
    () => products.find((p) => p.id === formik.values.productId),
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
    const next = products.find((p) => p.id === value);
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
          <Button type="submit" disabled={submitting || formik.isSubmitting}>
            {isEdit ? "Yangilash" : "Saqlash"}
          </Button>
        </Actions>
      </Form>
    </Modal>
  );
};

export default SaleFormModal;
