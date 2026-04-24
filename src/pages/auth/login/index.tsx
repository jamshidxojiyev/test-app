import { FC } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useFormik } from "formik";
import { Row } from "gcs-flexbox";
import { LoginWrap, LoginCard, Form, DemoHint } from "./styles.s";
import {
  Button,
  TypographyH3,
  TypographyParagraph,
  TypographyParagraphBold,
} from "../../../styles";
import { FormField } from "../../../components";
import { useAppDispatch } from "../../../store";
import { loginSlice } from "../../../store/slices/authSlice";
import { loginFields } from "./form.data";
import { validateLoginForm } from "./form.schema";
import type { LoginFormValues } from "./form.schema";

const Login: FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const formik = useFormik<LoginFormValues>({
    initialValues: { email: "", password: "" },
    validate: validateLoginForm,
    onSubmit: (values) => {
      dispatch(loginSlice(values));
      toast.success("Muvaffaqiyatli kirdingiz");
      navigate("/home", { replace: true });
    },
  });

  return (
    <LoginWrap>
      <LoginCard>
        <TypographyParagraphBold color="primary">
          Inventar
        </TypographyParagraphBold>
        <TypographyH3 color="text">Tizimga kirish</TypographyH3>
        <TypographyParagraph color="textMuted">
          Hisobingizga kiring va inventarizatsiyani boshqaring
        </TypographyParagraph>
        <Form onSubmit={formik.handleSubmit} noValidate>
          <Row wrap="wrap" gap={12}>
            {loginFields.map((field) => {
              const fieldName = field.name as keyof LoginFormValues;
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
          <Button
            type="submit"
            $size="lg"
            $fullWidth
            disabled={formik.isSubmitting}
          >
            Kirish
          </Button>
        </Form>
        <DemoHint>
          Demo rejim: istalgan email va parol bilan kirish mumkin
        </DemoHint>
      </LoginCard>
    </LoginWrap>
  );
};

export default Login;
