import { FC, useEffect } from "react";
import { toast } from "react-toastify";
import { Row } from "gcs-flexbox";
import { useFormik } from "formik";
import { ICategoryFormModalProps } from "./index.d";
import { Actions, Form } from "./styles.s";
import { categoryFields } from "./form.data";
import { initialForm, toFormState, validateCategoryForm } from "./form.schema";
import type { FormState } from "./form.schema";
import type { CategoryBody } from "../../../../../../interfaces";
import { FormField, Modal } from "../../../../../../components";
import { Button } from "../../../../../../styles";
import {
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
} from "../../../../../../store";

const CategoryFormModal: FC<ICategoryFormModalProps> = ({
  open,
  category,
  onClose,
}) => {
  const isEdit = !!category;

  const [createCategory, { isLoading: creating }] =
    useCreateCategoryMutation();
  const [updateCategory, { isLoading: updating }] =
    useUpdateCategoryMutation();
  const submitting = creating || updating;

  const formik = useFormik<FormState>({
    initialValues: initialForm,
    validate: validateCategoryForm,
    onSubmit: async (values) => {
      const body: CategoryBody = {
        value: values.value.trim(),
        label: values.label.trim(),
      };
      try {
        if (category) {
          await updateCategory({ id: category.id, body }).unwrap();
          toast.success("Kategoriya yangilandi");
        } else {
          await createCategory(body).unwrap();
          toast.success("Kategoriya qo'shildi");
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
          <Button type="submit" disabled={submitting || formik.isSubmitting}>
            {isEdit ? "Yangilash" : "Saqlash"}
          </Button>
        </Actions>
      </Form>
    </Modal>
  );
};

export default CategoryFormModal;
