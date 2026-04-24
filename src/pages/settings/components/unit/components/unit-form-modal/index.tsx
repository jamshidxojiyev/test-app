import { FC, useEffect } from "react";
import { toast } from "react-toastify";
import { Row } from "gcs-flexbox";
import { useFormik } from "formik";
import { IUnitFormModalProps } from "./index.d";
import { Actions, Form } from "./styles.s";
import { unitFields } from "./form.data";
import { initialForm, toFormState, validateUnitForm } from "./form.schema";
import type { FormState } from "./form.schema";
import type { UnitBody } from "../../../../../../interfaces";
import { FormField, Modal } from "../../../../../../components";
import { Button } from "../../../../../../styles";
import {
  useCreateUnitMutation,
  useUpdateUnitMutation,
} from "../../../../../../store";

const UnitFormModal: FC<IUnitFormModalProps> = ({
  open,
  unit,
  onClose,
}) => {
  const isEdit = !!unit;

  const [createUnit, { isLoading: creating }] = useCreateUnitMutation();
  const [updateUnit, { isLoading: updating }] = useUpdateUnitMutation();
  const submitting = creating || updating;

  const formik = useFormik<FormState>({
    initialValues: initialForm,
    validate: validateUnitForm,
    onSubmit: async (values) => {
      const body: UnitBody = {
        value: values.value.trim(),
        label: values.label.trim(),
      };
      try {
        if (unit) {
          await updateUnit({ id: unit.id, body }).unwrap();
          toast.success("O'lchov birligi yangilandi");
        } else {
          await createUnit(body).unwrap();
          toast.success("O'lchov birligi qo'shildi");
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
      resetForm({ values: unit ? toFormState(unit) : initialForm });
    }
  }, [open, unit, resetForm]);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? "Birlikni tahrirlash" : "Yangi o'lchov birligi"}
    >
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Row wrap="wrap" gap={12}>
          {unitFields.map((field) => {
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

export default UnitFormModal;
