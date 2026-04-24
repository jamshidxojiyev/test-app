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
  addUnit,
  deleteUnit,
  selectUnits,
  updateUnit,
  useAppDispatch,
  useAppSelector,
} from "../../../../store";
import { UnitFormModal } from "./components";
import { Wrap } from "./index.s";

const UnitPage: FC = () => {
  const dispatch = useAppDispatch();
  const units = useAppSelector(selectUnits);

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

  const handleSubmit = (unit: IProductUnit) => {
    if (editing) {
      dispatch(updateUnit(unit));
      toast.success("O'lchov birligi yangilandi");
    } else {
      dispatch(addUnit(unit));
      toast.success("O'lchov birligi qo'shildi");
    }
  };

  const handleDelete = () => {
    if (!deleting) return;
    dispatch(deleteUnit(deleting.id));
    toast.success(`"${deleting.label}" o'chirildi`);
    setDeleting(null);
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
        emptyLabel="O'lchov birliklari yo'q"
      />
      <UnitFormModal
        open={formOpen}
        unit={editing}
        onClose={closeForm}
        onSubmit={handleSubmit}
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
