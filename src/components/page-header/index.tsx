import { FC } from "react";
import { IPageHeaderProps } from "./index.d";
import { PageHeaderWrap } from "./styles.s";
import { Button, TypographyH3, TypographyParagraphMedium } from "../../styles";
import { Row } from "gcs-flexbox";

const PageHeader: FC<IPageHeaderProps> = ({
  title,
  subtitle,
  buttonText,
  buttonAction,
}) => {
  return (
    <PageHeaderWrap>
      <Row width="fit-content" gap={6} direction="column">
        <TypographyH3 color="text">{title}</TypographyH3>
        {subtitle && (
          <TypographyParagraphMedium color="textMuted">
            {subtitle}
          </TypographyParagraphMedium>
        )}
      </Row>
      {buttonText && (
        <Button type="button" onClick={buttonAction}>
          {buttonText}
        </Button>
      )}
    </PageHeaderWrap>
  );
};

export default PageHeader;
