import { FC } from "react";
import { Row } from "gcs-flexbox";
import { IconButton } from "../../styles";
import { IconDelete, IconEdit, IconView } from "../../assets";
import { IRowActionsProps } from "./index.d";

const RowActions: FC<IRowActionsProps> = ({
  onEdit,
  onView,
  onDelete,
  iconSize = 18,
}) => {
  return (
    <Row gap={8} wrap="nowrap" content="flex-end">
      {onEdit && (
        <IconButton
          type="button"
          $tone="primary"
          onClick={onEdit}
          aria-label="Tahrirlash"
        >
          <IconEdit size={iconSize} />
        </IconButton>
      )}
      {onView && (
        <IconButton
          type="button"
          onClick={onView}
          aria-label="Ko'rish"
        >
          <IconView size={iconSize} />
        </IconButton>
      )}
      {onDelete && (
        <IconButton
          type="button"
          $tone="danger"
          onClick={onDelete}
          aria-label="O'chirish"
        >
          <IconDelete size={iconSize} />
        </IconButton>
      )}
    </Row>
  );
};

export default RowActions;
