import React from "react";
import { IDataTableProps } from "./index.d";
import { TableWrap, Table, Th, Td, EmptyRow } from "./styles.s";

function DataTable<T extends { id: number | string }>({
  columns,
  rows,
  emptyLabel = "Ma'lumot yo'q",
}: IDataTableProps<T>) {
  return (
    <TableWrap>
      <Table>
        <thead>
          <tr>
            {columns.map((col) => (
              <Th key={col.key} $align={col.align} style={{ width: col.width }}>
                {col.header}
              </Th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <EmptyRow colSpan={columns.length}>{emptyLabel}</EmptyRow>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={row.id}>
                {columns.map((col) => (
                  <Td key={col.key} $align={col.align}>
                    {col.render(row)}
                  </Td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </TableWrap>
  );
}

export default DataTable;
