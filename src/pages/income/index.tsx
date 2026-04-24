import  {FC, useState } from "react";
import {
  ConfirmModal,
  DataTable,
  PageHeader,
  RowActions,
} from "../../components";
import { getUnitLabel } from "../../constants";
import { formatMoney, formatNumber } from "../../utils";
import type { DataColumn } from "../../components/data-table/index.d";
import type { Income } from "../../interfaces";
import {
  addIncomeThunk,
  deleteIncomeThunk,
  selectIncomes,
  selectUnits,
  updateIncomeThunk,
  useAppDispatch,
  useAppSelector,
} from "../../store";
import { IncomeFormModal, ViewIncomeModal } from "./components";

const IncomePage: FC = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectIncomes);
  const units = useAppSelector(selectUnits);

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Income | null>(null);
  const [viewing, setViewing] = useState<Income | null>(null);
  const [deleting, setDeleting] = useState<Income | null>(null);

  const openAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (income: Income) => {
    setEditing(income);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditing(null);
  };

  const handleFormSubmit = (income: Income) => {
    if (editing) dispatch(updateIncomeThunk(income));
    else dispatch(addIncomeThunk(income));
  };

  const handleDelete = () => {
    if (!deleting) return;
    dispatch(deleteIncomeThunk(deleting.id));
    setDeleting(null);
  };

  const columns: DataColumn<Income>[] = [
    { key: "product", header: "Mahsulot", render: (r) => r.productName },
    {
      key: "qty",
      header: "Soni",
      render: (r) => `${formatNumber(r.quantity)} ${getUnitLabel(units, r.unit)}`,
      align: "center",
    },
    {
      key: "cost",
      header: "Birlik narxi",
      render: (r) => formatMoney(r.unitCost),
      align: "center",
    },
    {
      key: "total",
      header: "Jami",
      render: (r) => formatMoney(r.totalAmount),
      align: "center",
    },
    { key: "date", header: "Sana", render: (r) => r.date, align: "center" },
    {
      key: "actions",
      header: "Amallar",
      align: "right",
      render: (r) => (
        <RowActions
          onEdit={() => openEdit(r)}
          onView={() => setViewing(r)}
          onDelete={() => setDeleting(r)}
        />
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Kirim"
        subtitle="Omborga kirim qilingan mahsulotlar"
        buttonText="Kirim qo'shish"
        buttonAction={openAdd}
      />
      <DataTable columns={columns} rows={items} emptyLabel="Kirim yo'q" />
      <IncomeFormModal
        open={formOpen}
        income={editing}
        onClose={closeForm}
        onSubmit={handleFormSubmit}
      />
      <ViewIncomeModal income={viewing} onClose={() => setViewing(null)} />
      <ConfirmModal
        open={deleting !== null}
        title="Kirimni o'chirish"
        message={
          deleting
            ? `"${deleting.productName}" kirimini o'chirishni tasdiqlaysizmi? Qoldiq ${deleting.quantity} ${getUnitLabel(units, deleting.unit)}ga kamayadi.`
            : ""
        }
        confirmText="O'chirish"
        confirmVariant="danger"
        onConfirm={handleDelete}
        onClose={() => setDeleting(null)}
      />
    </>
  );
};

export default IncomePage;
