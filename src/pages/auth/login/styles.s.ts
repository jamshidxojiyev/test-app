import styled from "styled-components";

export const LoginWrap = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background:
    radial-gradient(
      1200px 600px at 15% -10%,
      rgba(37, 99, 235, 0.15),
      transparent 60%
    ),
    radial-gradient(
      800px 500px at 110% 110%,
      rgba(34, 197, 94, 0.1),
      transparent 60%
    ),
    var(--bg);
`;

export const LoginCard = styled.div`
  width: 100%;
  max-width: 420px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 36px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const DemoHint = styled.div`
  margin-top: 8px;
  padding: 10px 12px;
  border-radius: var(--radius-md);
  background: var(--primary-soft);
  color: var(--text-muted);
  font-size: 12px;
  text-align: center;
`;
