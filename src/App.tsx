import { useState } from 'react';
import { Container, Row, Col, Modal } from 'react-bootstrap';
import { Menu } from './components/Menu/Menu';
import { FormTaskAndGoal } from './components/Form/Form';
import { Item } from './components/Item/Item';
import { AddingMobileButton } from './components/AddingMobileButton/AddingMobileButton';
import { useAppSelector } from './store/hooks';
import './App.scss';

function App() {
  const tasks = useAppSelector((state) => state.tasks.items);
  const [showModal, setShowModal] = useState(false);

  const handleOpenModal = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);

  return (
    <div className="App">
      <Menu />

      <Container className="py-4 app-main">
        <Row className="g-4 align-items-start">
          <Col md={5} className="d-none d-md-block">
            <FormTaskAndGoal idPrefix="desktop-" />
          </Col>
          <Col xs={12} md={7}>
            <div className="goals-column">
              {tasks.length === 0 ? (
                <p className="text-muted text-center mb-0 py-4">
                  No hay tareas aún. Agrega una meta con nombre y fecha límite.
                </p>
              ) : (
                tasks.map((task) => <Item key={task.id} task={task} />)
              )}
            </div>
          </Col>
        </Row>

        <div className="d-md-none overlapping-div">
          <AddingMobileButton onClick={handleOpenModal} />
        </div>
      </Container>

      <Modal show={showModal} onHide={handleCloseModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>Nueva meta</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <FormTaskAndGoal idPrefix="modal-" onTaskAdded={handleCloseModal} />
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default App;
