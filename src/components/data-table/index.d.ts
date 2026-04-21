import type { ReactNode } from "react";

export interface DataColumn<T> {
  key: string;
  header: string;
  render: (row: T) => ReactNode;
  align?: "left" | "right" | "center";
  width?: string;
}

export interface IDataTableProps<T> {
  columns: DataColumn<T>[];
  rows: T[];
  emptyLabel?: string;
}
