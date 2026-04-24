import { FC, useState } from "react";
import { toast } from "react-toastify";
import { Row } from "gcs-flexbox";
import {
  ConfirmModal,
  DataTable,
  PageHeader,
  RowActions,
} from "../../components";
import { getCategoryLabel, getUnitLabel } from "../../constants";
import { formatMoney, formatNumber } from "../../utils";
import type { DataColumn } from "../../components/data-table/index.d";
import type { Product } from "../../interfaces";
import { StockBadge } from "./styles.s";
import { Subtext } from "../../styles";
import {
  useDeleteProductMutation,
  useGetCategoriesQuery,
  useGetProductsQuery,
  useGetUnitsQuery,
} from "../../store";
import { ProductFormModal, ViewProductModal } from "./components";

const Products: FC = () => {
  const { data: products = [], isLoading } = useGetProductsQuery();
  const { data: categories = [] } = useGetCategoriesQuery();
  const { data: units = [] } = useGetUnitsQuery();

  const [deleteProduct] = useDeleteProductMutation();

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [viewing, setViewing] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState<Product | null>(null);

  const openAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (product: Product) => {
    setEditing(product);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditing(null);
  };

  const handleDelete = async () => {
    if (!deleting) return;
    try {
      await deleteProduct(deleting.id).unwrap();
      toast.success(`"${deleting.name}" o'chirildi`);
    } catch (err) {
      const message =
        (err as { data?: { message?: string } })?.data?.message ??
        "O'chirishda xatolik";
      toast.error(message);
    } finally {
      setDeleting(null);
    }
  };

  const columns: DataColumn<Product>[] = [
    { key: "name", header: "Nomi", render: (r) => r.name },
    { key: "brend", header: "Brend", render: (r) => r.brend },
    { key: "sku", header: "SKU", render: (r) => r.sku },
    {
      key: "cat",
      header: "Kategoriya",
      render: (r) => getCategoryLabel(categories, r.category),
    },
    {
      key: "cost",
      header: "Olingan",
      render: (r) => formatMoney(r.costPrice),
      align: "center",
    },
    {
      key: "sell",
      header: "Sotuv",
      render: (r) => formatMoney(r.sellPrice),
      align: "center",
    },
    {
      key: "stock",
      header: "Qoldiq",
      align: "center",
      render: (r) => (
        <Row gap={8} wrap="nowrap" content="center">
          <Subtext>
            {formatNumber(r.stock)} {getUnitLabel(units, r.unit)}
          </Subtext>
          <StockBadge $low={r.stock < r.minStock}>
            {r.stock < r.minStock ? "Kam" : "Yetarli"}
          </StockBadge>
        </Row>
      ),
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
        title="Mahsulotlar"
        subtitle="Barcha mahsulotlar ro'yxati"
        buttonText="Mahsulot qo'shish"
        buttonAction={openAdd}
      />
      <DataTable
        columns={columns}
        rows={products}
        emptyLabel={isLoading ? "Yuklanmoqda..." : "Mahsulotlar yo'q"}
      />
      <ProductFormModal
        open={formOpen}
        product={editing}
        onClose={closeForm}
      />
      <ViewProductModal product={viewing} onClose={() => setViewing(null)} />
      <ConfirmModal
        open={deleting !== null}
        title="Mahsulotni o'chirish"
        message={
          deleting
            ? `"${deleting.name}" mahsulotini o'chirishni tasdiqlaysizmi? Bu amalni orqaga qaytarib bo'lmaydi.`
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

export default Products;
