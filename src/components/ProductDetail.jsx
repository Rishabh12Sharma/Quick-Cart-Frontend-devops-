import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductById, addReview, getReviewsByProductId } from "../api/api";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import { Container, Row, Col, Button, Alert, Spinner, Form, ListGroup } from "react-bootstrap";
import { deleteReview } from "../api/api";

const ProductDetail = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const [rating, setRating] = useState(1);
  const [comment, setComment] = useState("");
  const [reviews, setReviews] = useState([]);
  const [error, setError] = useState("");

  // Fetch product details
  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const data = await getProductById(productId);
        if (!data || Object.keys(data).length === 0) {
          setProduct(null);
        } else {
          setProduct(data);
        }
      } catch (error) {
        console.error("Error fetching product:", error);
        setProduct(null);
      }
      setLoading(false);
    };
    fetchProduct();
  }, [productId]);

  // Fetch reviews for this product
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const data = await getReviewsByProductId(productId);
        if (Array.isArray(data)) {
          setReviews(data);  // Safely set the reviews if it's an array
        } else {
          setReviews([]);  // If not an array, set reviews as an empty array
        }
      } catch (error) {
        console.error("Error fetching reviews:", error);
        setReviews([]);  // In case of error, set reviews as empty array
      }
    };
    fetchReviews();
  }, [productId]);

  // Add to cart
  const handleAddToCart = () => {
    if (!user) {
      alert("Please log in to add items to your cart.");
      navigate("/login");
      return;
    }
    addToCart(product);
  };

  // Submit a review
  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      alert("Please log in to add a review.");
      navigate("/login");
      return;
    }

    // Ensure user information is available
    if (!user.userId || !user.name) {
      console.error("User information is incomplete", user);
      setError("Failed to submit review. Please log in again.");
      return;
    }

    const newReview = {
      rating,
      comment,
      userId: user.userId, // Change from user._id to user.userId
      name: user.name,
      productId: productId,
    };

    try {
      const data = await addReview(productId, newReview);
      console.log("Review submitted successfully:", data);  // Log to check review response
      setReviews([data, ...reviews]);  // Add the new review to the top
      setRating(5);
      setComment("");
      setError(""); // Clear error on success
    } catch (error) {
      console.error("Error submitting review:", error);
      setError("Failed to submit review. Please try again.");
    }
  };
  const handleDeleteReview = async (reviewId) => {
  if (!window.confirm("Are you sure you want to delete this review?")) return;

  try {
    await deleteReview(reviewId);
    setReviews(reviews.filter((r) => r._id !== reviewId));
  } catch (error) {
    console.error("Error deleting review:", error);
    setError("Failed to delete review. Try again.");
  }
};

  if (loading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" variant="primary" />
        <p>Loading product details...</p>
      </Container>
    );
  }

  if (!product) {
    return (
      <Container className="text-center mt-5">
        <Alert variant="danger">Product not found!</Alert>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <Row className="align-items-center">
        <Col xs={12} md={6} className="text-center">
          <img
            src={product.image}
            alt={product.name}
            className="img-fluid rounded shadow"
            style={{ maxHeight: "400px", objectFit: "cover" }}
          />
        </Col>

        <Col xs={12} md={6}>
          <h2 className="fw-bold">{product.name}</h2>
          <p className="text-muted">{product.description}</p>
          <h4 className="text-success">₹{product.price}</h4>
          <Button
            variant={user ? "success" : "secondary"}
            size="lg"
            className="mt-3 w-100"
            onClick={handleAddToCart}
            disabled={!user}
          >
            {user ? "Add to Cart" : "Login to Add"}
          </Button>
        </Col>
      </Row>

      <Row className="mt-5">
        <Col>
          <h3>Customer Reviews</h3>
          {reviews.length === 0 ? (
            <Alert variant="info">No reviews yet. Be the first to review!</Alert>
          ) : (
              <ListGroup>
                {reviews.map((review, index) => (
                  <ListGroup.Item key={index}>
                    <strong>{review.name || "Anonymous"} - Rating: {review.rating}</strong>
                    <p>{review.comment}</p>

                    {user && review.userId === user.userId && (
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDeleteReview(review._id)}
                      >
                        Delete
                      </Button>
                    )}
                  </ListGroup.Item>
                ))}
              </ListGroup>
          )}
        </Col>
      </Row>

      {user && (
        <Row className="mt-5">
          <Col>
            <h4>Add a Review</h4>
            <Form onSubmit={handleReviewSubmit}>
              {error && <Alert variant="danger">{error}</Alert>}
              <Form.Group controlId="formRating">
                <Form.Label>Rating</Form.Label>
                <Form.Control
                  as="select"
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <option key={star} value={star}>
                      {star} Star{star > 1 ? "s" : ""}
                    </option>
                  ))}
                </Form.Control>
              </Form.Group>
              <Form.Group controlId="formComment" className="mt-3">
                <Form.Label>Comment</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  required
                />
              </Form.Group>
              <Button
                variant="primary"
                type="submit"
                className="mt-3"
                disabled={!comment || !rating}
              >
                Submit Review
              </Button>
            </Form>
          </Col>
        </Row>
      )}
    </Container>
  );
};

export default ProductDetail;
