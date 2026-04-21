import styled from "styled-components";

export const TypographyH1 = styled.h1<{ color?: string }>`
  margin: 0;
  font-size: 28px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: ${({ color }) => color ?? "var(--text)"};
`;

export const TypographyH2 = styled.h2<{ color?: string }>`
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  color: ${({ color }) => color ?? "var(--text)"};
`;

export const TypographyH3 = styled.h3<{ color?: string }>`
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: ${({ color }) => color ?? "var(--text)"};
`;

export const TypographyBody = styled.p<{ color?: string; size?: number }>`
  margin: 0;
  font-size: ${({ size }) => `${size ?? 14}px`};
  color: ${({ color }) => color ?? "var(--text-muted)"};
`;
