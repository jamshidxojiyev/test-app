import { FC } from "react";
import { Modal } from "../../../../components";
import { formatMoney, formatNumber } from "../../../../utils";
import { getCategoryLabel, getUnitLabel } from "../../../../constants";
import {
  useGetCategoriesQuery,
  useGetUnitsQuery,
} from "../../../../store";
import { IViewProductModalProps } from "./index.d";
import { Badge, DetailGrid, Term, Value } from "./styles.s";

const ViewProductModal: FC<IViewProductModalProps> = ({ product, onClose }) => {
  const open = product !== null;
  const { data: categories = [] } = useGetCategoriesQuery();
  const { data: units = [] } = useGetUnitsQuery();
  const margin =
    product && product.costPrice > 0
      ? Math.round(
          ((product.sellPrice - product.costPrice) / product.costPrice) * 100,
        )
      : 0;

  return (
    <Modal open={open} onClose={onClose} title="Mahsulot tafsilotlari" width={460}>
      {product && (
        <DetailGrid>
          <Term>Nomi</Term>
          <Value>{product.name}</Value>

          <Term>SKU / Barcode</Term>
          <Value>{product.sku}</Value>

          <Term>Kategoriya</Term>
          <Value>{getCategoryLabel(categories, product.category)}</Value>

          <Term>O'lchov birligi</Term>
          <Value>{getUnitLabel(units, product.unit)}</Value>

          <Term>Qoldiq</Term>
          <Value>
            {formatNumber(product.stock)} {getUnitLabel(units, product.unit)}
            <Badge $low={product.stock < product.minStock}>
              {product.stock < product.minStock ? "Kam" : "Yetarli"}
            </Badge>
          </Value>

          <Term>Minimal qoldiq</Term>
          <Value>
            {formatNumber(product.minStock)} {getUnitLabel(units, product.unit)}
          </Value>

          <Term>Olingan narxi</Term>
          <Value>{formatMoney(product.costPrice)}</Value>

          <Term>Sotiladigan narxi</Term>
          <Value>{formatMoney(product.sellPrice)}</Value>

          <Term>Foyda marjasi</Term>
          <Value>{margin}%</Value>
        </DetailGrid>
      )}
    </Modal>
  );
};

export default ViewProductModal;
