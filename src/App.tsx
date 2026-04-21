import { useState } from 'react';
import { Container, Row, Col, Modal } from 'react-bootstrap';
import { Menu } from './components/Menu/Menu';
import { FormTaskAndGoal } from './components/Form/Form';
import { Item } from './components/Item/Item';
import type { GoalItemData } from './components/Item/Item';
import { AddingMobileButton } from './components/AddingMobileButton/AddingMobileButton';
import './App.scss';

const sampleGoals: GoalItemData[] = [
  { title: 'Meta 1', description: 'Descripción 1', dueDate: '15/05/2026' },
  { title: 'Meta 2', description: 'Descripción 2', dueDate: '20/06/2026' },
];

function App() {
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
              {sampleGoals.map((goal, index) => (
                <Item key={index} data={goal} />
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
          <Modal.Title>Nueva meta</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <FormTaskAndGoal idPrefix="modal-" />
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default App;
