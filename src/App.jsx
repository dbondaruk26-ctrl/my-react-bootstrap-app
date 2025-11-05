import { useState } from "react";
import {
  Navbar, Nav, Container, Row, Col,
  Card, Button, Modal, Form, Carousel,
  Alert, Spinner
} from "react-bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';

export default function App() {
  const [showModal, setShowModal] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "" });

  const handleOpen = () => setShowModal(true);
  const handleClose = () => setShowModal(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setShowAlert(true);
      setShowModal(false);
      setFormData({ name: "", email: "" });
    }, 1000);
  };

  return (
    <>
      {/* Navbar */}
      <Navbar expand="lg" bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#">React Bootstrap Demo</Navbar.Brand>
          <Navbar.Toggle />
          <Navbar.Collapse>
            <Nav className="me-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#features">Features</Nav.Link>
            </Nav>
            <Button variant="outline-light" onClick={handleOpen}>
              Open Modal
            </Button>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container className="my-4">
        {/* Alert */}
        {showAlert && (
          <Alert variant="success" onClose={() => setShowAlert(false)} dismissible>
            Форма успішно надіслана!
          </Alert>
        )}

        {/* Carousel */}
        <Carousel className="mb-4">
          {[1, 2, 3].map((num) => (
            <Carousel.Item key={num}>
              <img
                className="d-block w-100"
                src={`https://picsum.photos/1200/300?random=${num}`}
                alt={`slide ${num}`}
              />
              <Carousel.Caption>
                <h3>Слайд {num}</h3>
              </Carousel.Caption>
            </Carousel.Item>
          ))}
        </Carousel>

        {/* Cards */}
        <Row className="g-4">
          {[1, 2, 3].map((num) => (
            <Col md={4} key={num}>
              <Card>
                <Card.Img variant="top" src={`https://picsum.photos/400/200?random=${num}`} />
                <Card.Body>
                  <Card.Title>Картка {num}</Card.Title>
                  <Button onClick={handleOpen}>Відкрити</Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Spinner */}
        <div className="mt-4 text-center">
          {loading ? <Spinner animation="border" /> : <p>Готово</p>}
        </div>
      </Container>

      {/* Modal + Form */}
      <Modal show={showModal} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Зворотній зв'язок</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Імʼя</Form.Label>
              <Form.Control
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group>
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Закрити
            </Button>
            <Button type="submit" disabled={loading}>
              Надіслати
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </>
  );
}
