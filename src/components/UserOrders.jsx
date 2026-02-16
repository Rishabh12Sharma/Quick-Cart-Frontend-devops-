import React, { useEffect, useState, useContext } from "react";
import { getOrdersByUserId } from "../api/api";
import { AuthContext } from "../context/AuthContext";
import { Container, Card, ListGroup, Spinner } from "react-bootstrap";

const UserOrders = () => {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getOrdersByUserId(user.userId);
        setOrders(data);
      } catch (err) {
        console.error(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (user?.userId) {
      fetchOrders();
    }
  }, [user]);

  if (loading) return <Spinner animation="border" />;

  return (
    <Container>
      <h2 className="my-4">🧾 Your Orders</h2>
      {orders.map((order) => (
        <Card key={order._id} className="mb-3">
          <Card.Header>Order placed on: {new Date(order.createdAt).toLocaleString()}</Card.Header>
          <ListGroup variant="flush">
            {order.cart.map((item) => (
              <ListGroup.Item key={item._id} className="d-flex align-items-center">
                {/* Debugging: Log the image URL */}
                {console.log(item.image)} 
                
                {/* Display Product Image with Fallback */}
                <img
                  src={item.image || "https://via.placeholder.com/50"} // Fallback image if none available
                  alt={item.name}
                  style={{ width: "50px", height: "50px", marginRight: "10px" }}
                />
                {/* Display Product Name and Quantity */}
                <div>
                  {item.name} × {item.quantity} — ₹{item.price}
                </div>
              </ListGroup.Item>
            ))}
          </ListGroup>
          <Card.Footer>Payment Method: {order.paymentMethod}</Card.Footer>
        </Card>
      ))}
    </Container>
  );
};

export default UserOrders;
