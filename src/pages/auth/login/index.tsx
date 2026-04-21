import { FC, FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { LoginWrap, LoginCard, Form, DemoHint } from "./styles.s";
import {
  Button,
  Input,
  TypographyH3,
  TypographyLabelDefault,
  TypographyParagraph,
  TypographyParagraphBold,
} from "../../../styles";
import { Row } from "gcs-flexbox";
import { useAppDispatch } from "../../../store";
import { loginSlice } from "../../../store/slices/authSlice";

const Login: FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      toast.error("Email va parolni to'ldiring");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Email format noto'g'ri");
      return;
    }
    dispatch(loginSlice({ email, password }));
    toast.success("Muvaffaqiyatli kirdingiz");
    navigate("/home", { replace: true });
  };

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
        <Form onSubmit={handleSubmit}>
          <Row direction="column" gap={6}>
            <TypographyLabelDefault color="textMuted" htmlFor="email">
              Email
            </TypographyLabelDefault>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@example.com"
            />
          </Row>
          <Row direction="column" gap={6}>
            <TypographyLabelDefault color="textMuted" htmlFor="password">
              Parol
            </TypographyLabelDefault>
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Parol kiriting"
            />
          </Row>
          <Button type="submit" $size="lg" $fullWidth>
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
