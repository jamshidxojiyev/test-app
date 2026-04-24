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
import type { Sale } from "../../interfaces";
import {
  useDeleteSaleMutation,
  useGetSalesQuery,
  useGetUnitsQuery,
} from "../../store";
import { SaleFormModal, ViewSaleModal } from "./components";

const SalesPage: FC = () => {
  const { data: items = [], isLoading } = useGetSalesQuery();
  const { data: units = [] } = useGetUnitsQuery();

  const [deleteSale] = useDeleteSaleMutation();

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Sale | null>(null);
  const [viewing, setViewing] = useState<Sale | null>(null);
  const [deleting, setDeleting] = useState<Sale | null>(null);

  const openAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (sale: Sale) => {
    setEditing(sale);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditing(null);
  };

  const handleDelete = async () => {
    if (!deleting) return;
    try {
      await deleteSale(deleting.id).unwrap();
      toast.success(`"${deleting.productName}" sotuvi o'chirildi`);
    } catch (err) {
      const message =
        (err as { data?: { message?: string } })?.data?.message ??
        "O'chirishda xatolik";
      toast.error(message);
    } finally {
      setDeleting(null);
    }
  };

  const columns: DataColumn<Sale>[] = [
    { key: "product", header: "Mahsulot", render: (r) => r.productName },
    {
      key: "qty",
      header: "Soni",
      render: (r) =>
        `${formatNumber(r.quantity)} ${getUnitLabel(units, r.unit)}`,
      align: "center",
    },
    {
      key: "price",
      header: "Birlik narxi",
      render: (r) => formatMoney(r.unitPrice),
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
        title="Sotuv"
        subtitle="Amalga oshirilgan sotuvlar tarixi"
        buttonText="Sotuv qo'shish"
        buttonAction={openAdd}
      />
      <DataTable
        columns={columns}
        rows={items}
        emptyLabel={isLoading ? "Yuklanmoqda..." : "Sotuv yo'q"}
      />
      <SaleFormModal
        open={formOpen}
        sale={editing}
        onClose={closeForm}
      />
      <ViewSaleModal sale={viewing} onClose={() => setViewing(null)} />
      <ConfirmModal
        open={deleting !== null}
        title="Sotuvni o'chirish"
        message={
          deleting
            ? `"${deleting.productName}" sotuvini o'chirishni tasdiqlaysizmi? Qoldiq ${deleting.quantity} ${getUnitLabel(units, deleting.unit)}ga ko'payadi.`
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

export default SalesPage;
