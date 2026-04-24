import { FC } from "react";
import { Column } from "gcs-flexbox";
import {
  Input,
  Select,
  TypographyLabelDefault,
  TypographyParagraphSmall,
} from "../../styles";
import { IFormFieldProps } from "./index.d";

const FormField: FC<IFormFieldProps> = ({
  field,
  value,
  error,
  onChange,
  onBlur,
}) => {
  return (
    <Column
      size={12}
      difference={0}
      direction="column"
      gap={6}
      {...field.columnProps}
    >
      <TypographyLabelDefault color="textMuted" htmlFor={field.id}>
        {field.label}
      </TypographyLabelDefault>
      {field.type === "input" ? (
        <Input
          id={field.id}
          name={field.name}
          type={field.inputType ?? "text"}
          min={field.min}
          autoComplete={field.autoComplete}
          placeholder={field.placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
        />
      ) : (
        <Select
          id={field.id}
          name={field.name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
        >
          {field.options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </Select>
      )}
      {error && (
        <TypographyParagraphSmall color="danger">
          {error}
        </TypographyParagraphSmall>
      )}
    </Column>
  );
};

export default FormField;
export type {
  IFormFieldConfig,
  IInputFieldConfig,
  ISelectFieldConfig,
  SelectOption,
} from "./index.d";
