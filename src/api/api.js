import axios from "axios";

const API_BASE_URL = "http://localhost:5000"; // Using env variable for flexibility

// Fetch all or filtered products
export const getProducts = async (category = "All") => {
  try {
    // Build the URL with category query if necessary
    const url = category && category !== "All"
      ? `${API_BASE_URL}/api/products?category=${encodeURIComponent(category)}`
      : `${API_BASE_URL}/api/products`;  // Default to all products if no category

    const response = await axios.get(url);
    return response.data; // Return fetched data
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};

// Fetch a single product by ID
export const getProductById = async (productId) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/api/products/${productId}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching product with ID ${productId}:`, error);
    return null;
  }
};

// Add a review to a product
export const addReview = async (productId, newReview) => {
  console.log("newReview in addReview:", newReview); // Debugging log

  try {
    const response = await axios.post(`${API_BASE_URL}/api/reviews/add/${productId}`, newReview);
    if (response.status === 200) {
      return response.data; // Return the response data after successful review submission
    } else {
      throw new Error("Failed to submit review");
    }
  } catch (error) {
    console.error("Error adding review:", error);
    throw new Error("Failed to add review");
  }
};

export const getReviewsByProductId = async (productId) => {
  try {
    const res = await axios.get(`${API_BASE_URL}/api/reviews/fetch/${productId}`);
    return res.data;
  } catch (error) {
    console.error("Error fetching reviews:", error);
    throw new Error("Failed to fetch reviews");
  }
};

export const placeOrder = async (newOrder) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/api/orders/place`, newOrder);
    return response.data;
  } catch (error) {
    console.error("❌ Error placing order:", error);
    throw new Error("Failed to place order.");
  }
};

// Get orders for a specific user (optional, if needed)
export const getOrdersByUserId = async (userId) => {
  try {
    const res = await axios.get(`${API_BASE_URL}/api/orders/user/${userId}`);
    return res.data;
  } catch (error) {
    console.error("❌ Error fetching orders:", error);
    throw new Error("Failed to fetch orders.");
  }
};

export const searchProducts = async (query) => {
  try {
    const res = await axios.get(`${API_BASE_URL}/api/products/search?query=${encodeURIComponent(query)}`);
    return Array.isArray(res.data) ? res.data : [];
  } catch (error) {
    console.error("Error searching products:", error);
    return [];
  }
};
// ✅ Corrected deleteReview using Axios
export const deleteReview = async (reviewId) => {
  try {
    const response = await axios.delete(`${API_BASE_URL}/api/reviews/delete/${reviewId}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`, // optional if you’re using auth
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error deleting review:", error.response?.data || error.message);
    throw new Error("Failed to delete review");
  }
};

