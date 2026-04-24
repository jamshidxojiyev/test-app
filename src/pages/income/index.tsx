import { FC, useState } from "react";
import { toast } from "react-toastify";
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
  useDeleteIncomeMutation,
  useGetIncomesQuery,
  useGetUnitsQuery,
} from "../../store";
import { IncomeFormModal, ViewIncomeModal } from "./components";

const IncomePage: FC = () => {
  const { data: items = [], isLoading } = useGetIncomesQuery();
  const { data: units = [] } = useGetUnitsQuery();

  const [deleteIncome] = useDeleteIncomeMutation();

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

  const handleDelete = async () => {
    if (!deleting) return;
    try {
      await deleteIncome(deleting.id).unwrap();
      toast.success(`"${deleting.productName}" kirimi o'chirildi`);
    } catch (err) {
      const message =
        (err as { data?: { message?: string } })?.data?.message ??
        "O'chirishda xatolik";
      toast.error(message);
    } finally {
      setDeleting(null);
    }
  };

  const columns: DataColumn<Income>[] = [
    { key: "product", header: "Mahsulot", render: (r) => r.productName },
    {
      key: "qty",
      header: "Soni",
      render: (r) =>
        `${formatNumber(r.quantity)} ${getUnitLabel(units, r.unit)}`,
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
    {
      key: "date",
      header: "Sana",
      render: (r) => r.date.slice(0, 10),
      align: "center",
    },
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
      <DataTable
        columns={columns}
        rows={items}
        emptyLabel={isLoading ? "Yuklanmoqda..." : "Kirim yo'q"}
      />
      <IncomeFormModal
        open={formOpen}
        income={editing}
        onClose={closeForm}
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
