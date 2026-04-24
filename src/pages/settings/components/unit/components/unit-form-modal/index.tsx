import { FC, useEffect } from "react";
import { Row } from "gcs-flexbox";
import { useFormik } from "formik";
import { IUnitFormModalProps } from "./index.d";
import { Actions, Form } from "./styles.s";
import { unitFields } from "./form.data";
import { initialForm, toFormState, validateUnitForm } from "./form.schema";
import type { FormState } from "./form.schema";
import { IProductUnit } from "../../../../../../interfaces";
import { FormField, Modal } from "../../../../../../components";
import { Button } from "../../../../../../styles";

const UnitFormModal: FC<IUnitFormModalProps> = ({
  open,
  unit,
  onClose,
  onSubmit,
}) => {
  const isEdit = !!unit;

  const formik = useFormik<FormState>({
    initialValues: initialForm,
    validate: validateUnitForm,
    onSubmit: (values) => {
      const result: IProductUnit = {
        id: unit?.id ?? Date.now(),
        value: values.value.trim(),
        label: values.label.trim(),
      };
      onSubmit(result);
      onClose();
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
          <Button type="submit" disabled={formik.isSubmitting}>
            {isEdit ? "Yangilash" : "Saqlash"}
          </Button>
        </Actions>
      </Form>
    </Modal>
  );
};

export default UnitFormModal;
