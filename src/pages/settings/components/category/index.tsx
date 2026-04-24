import { FC, useState } from "react";
import { toast } from "react-toastify";
import {
  ConfirmModal,
  DataTable,
  PageHeader,
  RowActions,
} from "../../../../components";
import type { DataColumn } from "../../../../components/data-table/index.d";
import type { ICategory } from "../../../../interfaces";
import {
  addCategory,
  deleteCategory,
  selectCategories,
  updateCategory,
  useAppDispatch,
  useAppSelector,
} from "../../../../store";
import { CategoryFormModal } from "./components";
import { Wrap } from "./index.s";

const CategoryPage: FC = () => {
  const dispatch = useAppDispatch();
  const categories = useAppSelector(selectCategories);

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<ICategory | null>(null);
  const [deleting, setDeleting] = useState<ICategory | null>(null);

  const openAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (category: ICategory) => {
    setEditing(category);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditing(null);
  };

  const handleSubmit = (category: ICategory) => {
    if (editing) {
      dispatch(updateCategory(category));
      toast.success("Kategoriya yangilandi");
    } else {
      dispatch(addCategory(category));
      toast.success("Kategoriya qo'shildi");
    }
  };

  const handleDelete = () => {
    if (!deleting) return;
    dispatch(deleteCategory(deleting.id));
    toast.success(`"${deleting.label}" o'chirildi`);
    setDeleting(null);
  };

  const columns: DataColumn<ICategory>[] = [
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
        title="Kategoriyalar"
        buttonText="Kategoriya qo'shish"
        buttonAction={openAdd}
      />
      <DataTable
        columns={columns}
        rows={categories}
        emptyLabel="Kategoriyalar yo'q"
      />
      <CategoryFormModal
        open={formOpen}
        category={editing}
        onClose={closeForm}
        onSubmit={handleSubmit}
      />
      <ConfirmModal
        open={deleting !== null}
        title="Kategoriyani o'chirish"
        message={
          deleting
            ? `"${deleting.label}" kategoriyasini o'chirishni tasdiqlaysizmi?`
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

export default CategoryPage;
