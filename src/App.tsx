import { useEffect, useState } from 'react';
import { Container, Row, Col, Modal, Alert } from 'react-bootstrap';
import { Menu, type AppView } from './components/Menu/Menu';
import { FormTaskAndGoal } from './components/Form/Form';
import { Item } from './components/Item/Item';
import { AddingMobileButton } from './components/AddingMobileButton/AddingMobileButton';
import { useAppDispatch, useAppSelector } from './store/hooks';
import { deleteGoal, fetchGoals } from './store/goalsSlice';
import { deleteTask, fetchTasks } from './store/tasksSlice';
import './App.scss';

function formatDate(date?: string) {
  if (!date) {
    return 'Sin fecha';
  }

  return new Date(date).toLocaleDateString('es-MX');
}

function App() {
  const dispatch = useAppDispatch();
  const [showModal, setShowModal] = useState(false);
  const [activeView, setActiveView] = useState<AppView>('goals');

  const { items: goals, loading: goalsLoading, error: goalsError } = useAppSelector(
    (state) => state.goals,
  );
  const { items: tasks, loading: tasksLoading, error: tasksError } = useAppSelector(
    (state) => state.tasks,
  );

  const isGoalsView = activeView === 'goals';
  const items = isGoalsView ? goals : tasks;
  const loading = isGoalsView ? goalsLoading : tasksLoading;
  const error = isGoalsView ? goalsError : tasksError;

  useEffect(() => {
    dispatch(fetchGoals());
    dispatch(fetchTasks());
  }, [dispatch]);

  const handleOpenModal = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);

  const handleDelete = (id?: string) => {
    if (!id) {
      return;
    }

    if (isGoalsView) {
      dispatch(deleteGoal(id));
      return;
    }

    dispatch(deleteTask(id));
  };

  return (
    <div className="App">
      <Menu activeView={activeView} onViewChange={setActiveView} />

      <Container className="py-4 app-main">
        {error && (
          <Alert variant="danger" className="mb-3">
            {error}
          </Alert>
        )}

        <Row className="g-4 align-items-start">
          <Col md={5} className="d-none d-md-block">
            <FormTaskAndGoal
              idPrefix="desktop-"
              mode={isGoalsView ? 'goal' : 'task'}
            />
          </Col>
          <Col xs={12} md={7}>
            <div className="goals-column">
              {loading && items.length === 0 && <p>Cargando...</p>}
              {!loading && items.length === 0 && (
                <p>No hay {isGoalsView ? 'metas' : 'tareas'} registradas.</p>
              )}
              {items.map((item) => (
                <Item
                  key={item._id}
                  data={{
                    title: item.title,
                    description: item.description,
                    dateLabel: isGoalsView ? 'Fecha de Vencimiento' : 'Fecha límite',
                    dateValue: formatDate(
                      isGoalsView
                        ? 'targetDate' in item
                          ? item.targetDate
                          : undefined
                        : 'dueDate' in item
                          ? item.dueDate
                          : undefined,
                    ),
                  }}
                  onDelete={() => handleDelete(item._id)}
                />
              ))}
            </div>
          </Col>
        </Row>

        <div className="d-md-none overlapping-div">
          <AddingMobileButton onClick={handleOpenModal} />
        </div>
      </Container>

      <Modal show={showModal} onHide={handleCloseModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>{isGoalsView ? 'Nueva meta' : 'Nueva tarea'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <FormTaskAndGoal
            idPrefix="modal-"
            mode={isGoalsView ? 'goal' : 'task'}
            onSuccess={handleCloseModal}
          />
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default App;
