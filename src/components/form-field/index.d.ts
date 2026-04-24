import type { ChangeEventHandler, FocusEventHandler } from "react";
import type { IColumnProps } from "gcs-flexbox";

export type SelectOption = {
  readonly value: string;
  readonly label: string;
};

type BaseFieldConfig = {
  id: string;
  name: string;
  label: string;
  columnProps?: IColumnProps;
};

export type IInputFieldConfig = BaseFieldConfig & {
  type: "input";
  placeholder?: string;
  inputType?: "text" | "number" | "email" | "password" | "date";
  min?: number;
  autoComplete?: string;
};

export type ISelectFieldConfig = BaseFieldConfig & {
  type: "select";
  options: readonly SelectOption[];
};

export type IFormFieldConfig = IInputFieldConfig | ISelectFieldConfig;

export interface IFormFieldProps {
  field: IFormFieldConfig;
  value: string;
  error?: string;
  onChange: ChangeEventHandler<HTMLInputElement | HTMLSelectElement>;
  onBlur: FocusEventHandler<HTMLInputElement | HTMLSelectElement>;
}
