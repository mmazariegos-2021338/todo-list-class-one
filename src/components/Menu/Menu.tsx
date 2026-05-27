import { Container, Navbar, Nav } from 'react-bootstrap';
import './Menu.scss';

export type AppView = 'tasks' | 'goals';

interface MenuProps {
  activeView: AppView;
  onViewChange: (view: AppView) => void;
}

export function Menu({ activeView, onViewChange }: MenuProps) {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="app-menu">
      <Container fluid>
        <Navbar.Brand href="#">To Do List</Navbar.Brand>
        <Navbar.Toggle aria-controls="app-menu-nav" />
        <Navbar.Collapse id="app-menu-nav">
          <Nav className="me-auto">
            <Nav.Link
              active={activeView === 'tasks'}
              onClick={() => onViewChange('tasks')}
            >
              Tareas
            </Nav.Link>
            <Nav.Link
              active={activeView === 'goals'}
              onClick={() => onViewChange('goals')}
            >
              Metas
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
