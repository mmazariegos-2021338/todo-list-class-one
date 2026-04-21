import { Container, Navbar, Nav } from 'react-bootstrap';
import './Menu.scss';

export function Menu() {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="app-menu">
      <Container fluid>
        <Navbar.Brand href="#">React-Bootstrap</Navbar.Brand>
        <Navbar.Toggle aria-controls="app-menu-nav" />
        <Navbar.Collapse id="app-menu-nav">
          <Nav className="me-auto">
            <Nav.Link href="#">Tareas</Nav.Link>
            <Nav.Link href="#">Metas</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
