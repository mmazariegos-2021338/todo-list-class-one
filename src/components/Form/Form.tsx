import type { FormEvent } from 'react';
import { Form, Button } from 'react-bootstrap';
import './Form.scss';

interface FormTaskAndGoalProps {
  /** Evita IDs duplicados cuando el mismo formulario está en escritorio y en el modal. */
  idPrefix?: string;
}

export function FormTaskAndGoal({ idPrefix = '' }: FormTaskAndGoalProps) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
  };

  const id = (suffix: string) => (idPrefix ? `${idPrefix}${suffix}` : suffix);

  return (
    <Form className="form-task-goal" onSubmit={handleSubmit}>
      <Form.Group className="mb-3" controlId={id('goalName')}>
        <Form.Label>Name</Form.Label>
        <Form.Control type="text" placeholder="" />
      </Form.Group>
      <Form.Group className="mb-3" controlId={id('goalDescription')}>
        <Form.Label>Description</Form.Label>
        <Form.Control as="textarea" rows={4} />
      </Form.Group>
      <Form.Group className="mb-4" controlId={id('goalDueDate')}>
        <Form.Label>Due Date</Form.Label>
        <Form.Control type="date" />
      </Form.Group>
      <Button type="submit" className="form-task-goal__btn-add rounded-pill">
        Add Goal
      </Button>
    </Form>
  );
}
