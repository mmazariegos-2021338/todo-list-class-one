import { Card, Button } from 'react-bootstrap';
import './Item.scss';

export interface GoalItemData {
  title: string;
  description: string;
  dueDate: string;
}

interface ItemProps {
  data: GoalItemData;
  onDelete?: () => void;
}

export function Item({ data, onDelete }: ItemProps) {
  return (
    <Card className="goal-card mb-3">
      <Card.Body className="text-center">
        <Card.Title className="goal-card__title">{data.title}</Card.Title>
        <Card.Text className="goal-card__label fw-bold">Descripción</Card.Text>
        <Card.Text>{data.description}</Card.Text>
        <Card.Text className="goal-card__label fw-bold">Fecha de Vencimiento</Card.Text>
        <Card.Text>{data.dueDate}</Card.Text>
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
