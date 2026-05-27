import { Card, Button } from 'react-bootstrap';
import './Item.scss';

export interface ItemData {
  title: string;
  description: string;
  dateLabel: string;
  dateValue: string;
}

interface ItemProps {
  data: ItemData;
  onDelete?: () => void;
}

export function Item({ data, onDelete }: ItemProps) {
  return (
    <Card className="goal-card mb-3">
      <Card.Body className="text-center">
        <Card.Title className="goal-card__title">{data.title}</Card.Title>
        <Card.Text className="goal-card__label fw-bold">Descripción</Card.Text>
        <Card.Text>{data.description || 'Sin descripción'}</Card.Text>
        <Card.Text className="goal-card__label fw-bold">{data.dateLabel}</Card.Text>
        <Card.Text>{data.dateValue}</Card.Text>
        <Button
          type="button"
          variant="light"
          className="goal-card__btn-delete rounded-pill mt-2"
          onClick={onDelete}
        >
          Eliminar
        </Button>
      </Card.Body>
    </Card>
  );
}
