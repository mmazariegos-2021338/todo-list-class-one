import { Card, Button } from 'react-bootstrap';
import type { Task } from '../../store/tasksSlice';
import { removeTask } from '../../store/tasksSlice';
import { useAppDispatch } from '../../store/hooks';
import { formatDueDate } from '../../utils/dateFormat';
import './Item.scss';

interface ItemProps {
  task: Task;
}

export function Item({ task }: ItemProps) {
  const dispatch = useAppDispatch();

  return (
    <Card className="goal-card mb-3">
      <Card.Body className="text-center">
        <Card.Title className="goal-card__title">{task.title}</Card.Title>
        <Card.Text className="goal-card__label fw-bold">Descripción</Card.Text>
        <Card.Text>{task.description || '—'}</Card.Text>
        <Card.Text className="goal-card__label fw-bold">Fecha de Vencimiento</Card.Text>
        <Card.Text>{formatDueDate(task.dueDate)}</Card.Text>
        <Button
          type="button"
          variant="light"
          className="goal-card__btn-delete rounded-pill mt-2"
          onClick={() => dispatch(removeTask(task.id))}
        >
          Eliminar
        </Button>
      </Card.Body>
    </Card>
  );
}
