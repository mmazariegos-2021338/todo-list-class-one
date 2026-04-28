import type { FormEvent } from 'react';
import { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import { addTask } from '../../store/tasksSlice';
import { useAppDispatch } from '../../store/hooks';
import './Form.scss';

interface FormTaskAndGoalProps {
  idPrefix?: string;
  /** Se ejecuta tras agregar la tarea (p. ej. cerrar modal en móvil). */
  onTaskAdded?: () => void;
}

export function FormTaskAndGoal({ idPrefix = '', onTaskAdded }: FormTaskAndGoalProps) {
  const dispatch = useAppDispatch();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle || !dueDate.trim()) {
      return;
    }
    dispatch(
      addTask({
        title: trimmedTitle,
        description: description.trim(),
        dueDate,
      }),
    );
    setTitle('');
    setDescription('');
    setDueDate('');
    onTaskAdded?.();
  };

  const id = (suffix: string) => (idPrefix ? `${idPrefix}${suffix}` : suffix);

  return (
    <Form className="form-task-goal" onSubmit={handleSubmit}>
      <Form.Group className="mb-3" controlId={id('goalName')}>
        <Form.Label>Name</Form.Label>
        <Form.Control
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder=""
          required
        />
      </Form.Group>
      <Form.Group className="mb-3" controlId={id('goalDescription')}>
        <Form.Label>Description</Form.Label>
        <Form.Control
          as="textarea"
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </Form.Group>
      <Form.Group className="mb-4" controlId={id('goalDueDate')}>
        <Form.Label>Due Date</Form.Label>
        <Form.Control
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          required
        />
      </Form.Group>
      <Button type="submit" className="form-task-goal__btn-add rounded-pill">
        Add Goal
      </Button>
    </Form>
  );
}
