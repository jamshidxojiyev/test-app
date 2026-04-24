import { FC } from "react";
import { Modal } from "../../../../components";
import { formatMoney, formatNumber } from "../../../../utils";
import { getUnitLabel } from "../../../../constants";
import { useGetUnitsQuery } from "../../../../store";
import { IViewIncomeModalProps } from "./index.d";
import { DetailGrid, Term, Value } from "./styles.s";

const ViewIncomeModal: FC<IViewIncomeModalProps> = ({ income, onClose }) => {
  const open = income !== null;
  const { data: units = [] } = useGetUnitsQuery();

  return (
    <Modal open={open} onClose={onClose} title="Kirim tafsilotlari" width={460}>
      {income && (
        <DetailGrid>
          <Term>Mahsulot</Term>
          <Value>{income.productName}</Value>

          <Term>Soni</Term>
          <Value>
            {formatNumber(income.quantity)} {getUnitLabel(units, income.unit)}
          </Value>

          <Term>Birlik narxi</Term>
          <Value>{formatMoney(income.unitCost)}</Value>

          <Term>Jami summa</Term>
          <Value>{formatMoney(income.totalAmount)}</Value>

          <Term>Sana</Term>
          <Value>{income.date.slice(0, 10)}</Value>

          {income.note && (
            <>
              <Term>Izoh</Term>
              <Value>{income.note}</Value>
            </>
          )}
        </DetailGrid>
      )}
    </Modal>
  );
};

export default ViewIncomeModal;
