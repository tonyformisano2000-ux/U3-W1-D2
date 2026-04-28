import horror from "../../Books/horror.json";
import { Button, Card, Container, Row } from "react-bootstrap";
const AllTheBooks = () => {
  return (
    <>
      <Container>
        <Row className="d-flex justify-content-center">
          {horror.map((libro) => {
            return (
              <Card className="col-3 g-3" key={libro.asin}>
                <Card.Img variant="top" src={libro.img} />
                <Card.Body className="d-flex flex-column justify-content-between">
                  <Card.Title>{libro.title}</Card.Title>
                  <div className="d-flex justify-content-between">
                    <p>{libro.category}</p>
                    <Button variant="primary" className="rounded-2 text-white">
                      {libro.price}€
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            );
          })}
        </Row>
      </Container>
    </>
  );
};
export default AllTheBooks;
