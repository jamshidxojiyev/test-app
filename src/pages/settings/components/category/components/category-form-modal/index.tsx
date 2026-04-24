import { FC, useEffect } from "react";
import { Row } from "gcs-flexbox";
import { useFormik } from "formik";
import { ICategoryFormModalProps } from "./index.d";
import { Actions, Form } from "./styles.s";
import { categoryFields } from "./form.data";
import { initialForm, toFormState, validateCategoryForm } from "./form.schema";
import type { FormState } from "./form.schema";
import { ICategory } from "../../../../../../interfaces";
import { FormField, Modal } from "../../../../../../components";
import { Button } from "../../../../../../styles";

const CategoryFormModal: FC<ICategoryFormModalProps> = ({
  open,
  category,
  onClose,
  onSubmit,
}) => {
  const isEdit = !!category;

  const formik = useFormik<FormState>({
    initialValues: initialForm,
    validate: validateCategoryForm,
    onSubmit: (values) => {
      const result: ICategory = {
        id: category?.id ?? Date.now(),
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
      resetForm({ values: category ? toFormState(category) : initialForm });
    }
  }, [open, category, resetForm]);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? "Kategoriyani tahrirlash" : "Yangi kategoriya"}
    >
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Row wrap="wrap" gap={12}>
          {categoryFields.map((field) => {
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

export default CategoryFormModal;
