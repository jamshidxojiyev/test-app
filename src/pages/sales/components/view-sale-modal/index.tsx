import { FC } from "react";
import { Modal } from "../../../../components";
import { formatMoney, formatNumber } from "../../../../utils";
import { getUnitLabel } from "../../../../constants";
import { useGetUnitsQuery } from "../../../../store";
import { IViewSaleModalProps } from "./index.d";
import { DetailGrid, Term, Value } from "./styles.s";

const ViewSaleModal: FC<IViewSaleModalProps> = ({ sale, onClose }) => {
  const open = sale !== null;
  const { data: units = [] } = useGetUnitsQuery();

  return (
    <Modal open={open} onClose={onClose} title="Sotuv tafsilotlari" width={460}>
      {sale && (
        <DetailGrid>
          <Term>Mahsulot</Term>
          <Value>{sale.productName}</Value>

          <Term>Soni</Term>
          <Value>
            {formatNumber(sale.quantity)} {getUnitLabel(units, sale.unit)}
          </Value>

          <Term>Birlik narxi</Term>
          <Value>{formatMoney(sale.unitPrice)}</Value>

          <Term>Jami summa</Term>
          <Value>{formatMoney(sale.totalAmount)}</Value>

          <Term>Sana</Term>
          <Value>{sale.date.slice(0, 10)}</Value>

          {sale.note && (
            <>
              <Term>Izoh</Term>
              <Value>{sale.note}</Value>
            </>
          )}
        </DetailGrid>
      )}
    </Modal>
  );
};

export default ViewSaleModal;
