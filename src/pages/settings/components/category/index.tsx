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
  useDeleteCategoryMutation,
  useGetCategoriesQuery,
} from "../../../../store";
import { CategoryFormModal } from "./components";
import { Wrap } from "./index.s";

const CategoryPage: FC = () => {
  const { data: categories = [], isLoading } = useGetCategoriesQuery();
  const [deleteCategory] = useDeleteCategoryMutation();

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

  const handleDelete = async () => {
    if (!deleting) return;
    try {
      await deleteCategory(deleting.id).unwrap();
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
        emptyLabel={isLoading ? "Yuklanmoqda..." : "Kategoriyalar yo'q"}
      />
      <CategoryFormModal
        open={formOpen}
        category={editing}
        onClose={closeForm}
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
