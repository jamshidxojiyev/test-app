import { TColors, colors } from "../../constants";
import styled, { css } from "styled-components";

export type TTypographyProps = {
  color?: TColors;
  align?: "center" | "end" | "justify" | "left" | "right" | "start";
};

const globalStyle = css<TTypographyProps>`
  ${({ align }) =>
    align &&
    css`
      text-align: ${align};
    `}
  ${({ color }) =>
    color &&
    css`
      color: ${colors[color as TColors]};
    `}
`;

/* -------------------- text style -------------------- */
// display text
export const textStyleDisplay1 = css<TTypographyProps>`
  && {
    font-size: 64px;
    font-weight: 500;
    letter-spacing: 0px;
    line-height: 84px;
  }
`;
export const textStyleDisplay2 = css<TTypographyProps>`
  && {
    font-size: 56px;
    font-weight: 500;
    letter-spacing: 0px;
    line-height: 78px;
  }
`;
export const textStyleDisplay3 = css<TTypographyProps>`
  && {
    font-size: 48px;
    font-weight: 500;
    letter-spacing: 0px;
    line-height: 68px;
  }
`;
export const textStyleDisplay4 = css<TTypographyProps>`
  && {
    font-size: 32px;
    font-weight: 500;
    letter-spacing: 0px;
    line-height: 46px;
  }
`;

// heading text
export const textStyleH1 = css<TTypographyProps>`
  && {
    font-size: 38px;
    font-weight: 600;
    letter-spacing: 0px;
    line-height: 52px;
  }
`;
export const textStyleH2 = css<TTypographyProps>`
  && {
    font-size: 32px;
    font-weight: 600;
    letter-spacing: 0px;
    line-height: 44px;
  }
`;
export const textStyleH3 = css<TTypographyProps>`
  && {
    font-size: 26px;
    font-weight: 600;
    letter-spacing: 0px;
    line-height: 36px;
  }
`;
export const textStyleH4 = css<TTypographyProps>`
  && {
    font-size: 22px;
    font-weight: 600;
    letter-spacing: 0px;
    line-height: 30px;
  }
`;
export const textStyleH5 = css<TTypographyProps>`
  && {
    font-size: 18px;
    font-weight: 600;
    letter-spacing: 0px;
    line-height: 24px;
  }
`;
export const textStyleH6 = css<TTypographyProps>`
  && {
    font-size: 15px;
    font-weight: 600;
    letter-spacing: 0px;
    line-height: 21px;
  }
`;

// paragraph text
export const textStyleParagraphLead = css<TTypographyProps>`
  && {
    font-size: 18px;
    font-weight: 400;
    letter-spacing: 0px;
    line-height: 28px;
  }
`;
export const textStyleParagraph = css<TTypographyProps>`
  && {
    font-size: 15px;
    font-weight: 400;
    letter-spacing: 0px;
    line-height: 22px;
  }
`;
export const textStyleParagraphMedium = css<TTypographyProps>`
  && {
    font-size: 15px;
    font-weight: 500;
    letter-spacing: 0px;
    line-height: 22px;
  }
`;
export const textStyleParagraphSemiBold = css<TTypographyProps>`
  && {
    font-size: 15px;
    font-weight: 600;
    letter-spacing: 0px;
    line-height: 22px;
  }
`;
export const textStyleParagraphBold = css<TTypographyProps>`
  && {
    font-size: 15px;
    font-weight: 700;
    letter-spacing: 0px;
    line-height: 22px;
  }
`;
export const textStyleParagraphSmall = css<TTypographyProps>`
  && {
    font-size: 13px;
    font-weight: 400;
    letter-spacing: 0px;
    line-height: 20px;
  }
`;
export const textStyleParagraphSmallSemiBold = css<TTypographyProps>`
  && {
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0px;
    line-height: 14px;
  }
`;
export const textStyleParagraphSmallBold = css<TTypographyProps>`
  && {
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0px;
    line-height: 20px;
  }
`;

// extra text
export const textStyleDeleteText = css<TTypographyProps>`
  && {
    font-size: 15px;
    text-decoration: line-through;
    font-weight: 400;
    letter-spacing: 0px;
    line-height: 24px;
  }
`;
export const textStyleItalicized = css<TTypographyProps>`
  && {
    font-size: 15px;
    font-weight: 400;
    letter-spacing: 0px;
    line-height: 24px;
  }
`;
export const textStyleUnderline = css<TTypographyProps>`
  && {
    font-size: 16px;
    font-weight: 400;
    letter-spacing: 0px;
    line-height: 24px;
  }
`;
export const textStyleCaption = css<TTypographyProps>`
  && {
    font-size: 11px;
    font-weight: 400;
    letter-spacing: 0px;
    line-height: 14px;
  }
`;

// button text
export const textStyleButtonLG = css<TTypographyProps>`
  && {
    font-size: 17px;
    font-weight: 500;
    letter-spacing: 0.4300000071525574px;
    line-height: 22px;
  }
`;
export const textStyleButtonDefault = css<TTypographyProps>`
  && {
    font-size: 15px;
    font-weight: 500;
    letter-spacing: 0.4300000071525574px;
  }
`;
export const textStyleButtonSmall = css<TTypographyProps>`
  && {
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.4300000071525574px;
    line-height: 16px;
  }
`;

// label text
export const textStyleLabelLg = css<TTypographyProps>`
  && {
    font-size: 18px;
    font-weight: 400;
    letter-spacing: 0px;
  }
`;
export const textStyleLabelDefault = css<TTypographyProps>`
  && {
    font-size: 15px;
    font-weight: 400;
    letter-spacing: 0px;
  }
`;
export const textStyleLabelSm = css<TTypographyProps>`
  && {
    font-size: 13px;
    font-weight: 400;
    letter-spacing: 0px;
  }
`;

// input text
export const textStyleInputLg = css<TTypographyProps>`
  && {
    font-size: 18px;
    font-weight: 400;
    letter-spacing: 0px;
  }
`;
export const textStyleInputDefault = css<TTypographyProps>`
  && {
    font-size: 15px;
    font-weight: 400;
    letter-spacing: 0px;
  }
`;
export const textStyleInputSm = css<TTypographyProps>`
  && {
    font-size: 13px;
    font-weight: 400;
    letter-spacing: 0px;
  }
`;

// placeholder text
export const textStylePlaceholderLg = css<TTypographyProps>`
  && {
    font-size: 18px;
    font-weight: 400;
    letter-spacing: 0px;
    line-height: 22px;
  }
`;
export const textStylePlaceholderDefault = css<TTypographyProps>`
  && {
    font-size: 15px;
    font-weight: 400;
    letter-spacing: 0px;
    line-height: 24px;
  }
`;
export const textStylePlaceholderSm = css<TTypographyProps>`
  && {
    font-size: 13px;
    font-weight: 400;
    letter-spacing: 0px;
    line-height: 21px;
  }
`;

// accordion header text
export const textStyleAccordionHeader = css<TTypographyProps>`
  && {
    font-size: 18px;
    font-weight: 400;
    letter-spacing: 0px;
    line-height: 22px;
  }
`;

//
//
/* -------------------- Typography components -------------------- */
//
//

// Display Typography
export const TypographyDisplay1 = styled.h1<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleDisplay1}
  }
`;
export const TypographyDisplay2 = styled.h1<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleDisplay2}
  }
`;
export const TypographyDisplay3 = styled.h1<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleDisplay3}
  }
`;
export const TypographyDisplay4 = styled.h1<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleDisplay4}
  }
`;

// Heading Typography
export const TypographyH1 = styled.h1<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleH1}
  }
`;
export const TypographyH2 = styled.h2<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleH2}
  }
`;
export const TypographyH3 = styled.h3<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleH3}
  }
`;
export const TypographyH4 = styled.h4<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleH4}
  }
`;
export const TypographyH5 = styled.h5<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleH5}
  }
`;
export const TypographyH6 = styled.h6<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleH6}
  }
`;

// Paragraph Typography
export const TypographyParagraphLead = styled.p<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleParagraphLead}
  }
`;
export const TypographyParagraph = styled.p<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleParagraph}
  }
`;
export const TypographyParagraphMedium = styled.p<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleParagraphMedium}
  }
`;
export const TypographyParagraphSemiBold = styled.p<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleParagraphSemiBold}
  }
`;
export const TypographyParagraphBold = styled.p<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleParagraphBold}
  }
`;
export const TypographyParagraphSmall = styled.p<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleParagraphSmall}
  }
`;
export const TypographyParagraphSmallSemiBold = styled.p<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleParagraphSmallSemiBold}
  }
`;
export const TypographyParagraphSmallBold = styled.p<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleParagraphSmallBold}
  }
`;

// Extra Typography
export const TypographyDeleteText = styled.del<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleDeleteText}
  }
`;
export const TypographyItalicized = styled.i<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleItalicized}
  }
`;
export const TypographyUnderline = styled.u<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleUnderline}
  }
`;
export const TypographyCaption = styled.span<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleCaption}
  }
`;

// Button Typography
export const TypographyButtonLG = styled.button<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleButtonLG}
  }
`;
export const TypographyButtonDefault = styled.button<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleButtonDefault}
  }
`;
export const TypographyButtonSmall = styled.button<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleButtonSmall}
  }
`;

// Label Typography
export const TypographyLabelLg = styled.label<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleLabelLg}
  }
`;
export const TypographyLabelDefault = styled.label<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleLabelDefault}
  }
`;
export const TypographyLabelSm = styled.label<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleLabelSm}
  }
`;

// Input Typography
export const TypographyInputLg = styled.input<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleInputLg}
  }
`;
export const TypographyInputDefault = styled.input<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleInputDefault}
  }
`;
export const TypographyInputSm = styled.input<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleInputSm}
  }
`;

// Placeholder Typography
export const TypographyPlaceholderLg = styled.button<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStylePlaceholderLg}
  }
`;
export const TypographyPlaceholderDefault = styled.button<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStylePlaceholderDefault}
  }
`;
export const TypographyPlaceholderSm = styled.button<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStylePlaceholderSm}
  }
`;

// Accordion Header Typography
export const TypographyAccordionHeader = styled.p<TTypographyProps>`
  && {
    ${globalStyle};
    ${textStyleAccordionHeader}
  }
`;
