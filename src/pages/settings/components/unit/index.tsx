import { FC, useState } from "react";
import { toast } from "react-toastify";
import {
  ConfirmModal,
  DataTable,
  PageHeader,
  RowActions,
} from "../../../../components";
import type { DataColumn } from "../../../../components/data-table/index.d";
import type { IProductUnit } from "../../../../interfaces";
import {
  useDeleteUnitMutation,
  useGetUnitsQuery,
} from "../../../../store";
import { UnitFormModal } from "./components";
import { Wrap } from "./index.s";

const UnitPage: FC = () => {
  const { data: units = [], isLoading } = useGetUnitsQuery();
  const [deleteUnit] = useDeleteUnitMutation();

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<IProductUnit | null>(null);
  const [deleting, setDeleting] = useState<IProductUnit | null>(null);

  const openAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (unit: IProductUnit) => {
    setEditing(unit);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditing(null);
  };

  const handleDelete = async () => {
    if (!deleting) return;
    try {
      await deleteUnit(deleting.id).unwrap();
      toast.success(`"${deleting.label}" o'chirildi`);
    } catch (err) {
      const message =
        (err as { data?: { message?: string } })?.data?.message ??
        "O'chirishda xatolik";
      toast.error(message);
    } finally {
      setDeleting(null);
    }
  };

  const columns: DataColumn<IProductUnit>[] = [
    { key: "label", header: "Nomi", render: (r) => r.label },
    { key: "value", header: "Kalit", render: (r) => r.value },
    {
      key: "actions",
      header: "Amallar",
      align: "right",
      render: (r) => (
        <RowActions
          onEdit={() => openEdit(r)}
          onDelete={() => setDeleting(r)}
        />
      ),
    },
  ];

  return (
    <Wrap>
      <PageHeader
        title="O'lchov birliklari"
        buttonText="Birlik qo'shish"
        buttonAction={openAdd}
      />
      <DataTable
        columns={columns}
        rows={units}
        emptyLabel={isLoading ? "Yuklanmoqda..." : "O'lchov birliklari yo'q"}
      />
      <UnitFormModal
        open={formOpen}
        unit={editing}
        onClose={closeForm}
      />
      <ConfirmModal
        open={deleting !== null}
        title="Birlikni o'chirish"
        message={
          deleting
            ? `"${deleting.label}" birligini o'chirishni tasdiqlaysizmi?`
            : ""
        }
        confirmText="O'chirish"
        confirmVariant="danger"
        onConfirm={handleDelete}
        onClose={() => setDeleting(null)}
      />
    </Wrap>
  );
};

export default UnitPage;
