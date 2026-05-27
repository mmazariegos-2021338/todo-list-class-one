import { useState, type FormEvent } from 'react';
import { Form, Button } from 'react-bootstrap';
import { useAppDispatch } from '../../store/hooks';
import { createGoal } from '../../store/goalsSlice';
import { createTask } from '../../store/tasksSlice';
import './Form.scss';

interface FormTaskAndGoalProps {
  idPrefix?: string;
  mode?: 'goal' | 'task';
  onSuccess?: () => void;
}

export function FormTaskAndGoal({
  idPrefix = '',
  mode = 'goal',
  onSuccess,
}: FormTaskAndGoalProps) {
  const dispatch = useAppDispatch();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      return;
    }

    if (mode === 'goal') {
      await dispatch(
        createGoal({
          title: title.trim(),
          description: description.trim(),
          targetDate: date || undefined,
        }),
      );
    } else {
      await dispatch(
        createTask({
          title: title.trim(),
          description: description.trim(),
          dueDate: date || undefined,
        }),
      );
    }

    setTitle('');
    setDescription('');
    setDate('');
    onSuccess?.();
  };

  const id = (suffix: string) => (idPrefix ? `${idPrefix}${suffix}` : suffix);
  const isGoal = mode === 'goal';

  return (
    <Form className="form-task-goal" onSubmit={handleSubmit}>
      <Form.Group className="mb-3" controlId={id('name')}>
        <Form.Label>Name</Form.Label>
        <Form.Control
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </Form.Group>
      <Form.Group className="mb-3" controlId={id('description')}>
        <Form.Label>Description</Form.Label>
        <Form.Control
          as="textarea"
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </Form.Group>
      <Form.Group className="mb-4" controlId={id('dueDate')}>
        <Form.Label>{isGoal ? 'Due Date' : 'Fecha límite'}</Form.Label>
        <Form.Control
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </Form.Group>
      <Button type="submit" className="form-task-goal__btn-add rounded-pill">
        {isGoal ? 'Add Goal' : 'Add Task'}
      </Button>
    </Form>
  );
}
