import React, { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom"; // ✅ Added Link
import "./SearchResults.css";

import { Spinner } from "react-bootstrap"; // Removed Container and Card
import { searchProducts } from "../api/api";

const SearchResults = () => {
  const location = useLocation();
  const query = new URLSearchParams(location.search).get("query");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const res = await searchProducts(query);
        console.log("🔍 Search results:", res);
        setResults(Array.isArray(res) ? res : []);
      } catch (err) {
        console.error("Search failed", err);
        setResults([]);
      } finally {
        setLoading(false);
      }
    };

    if (query) fetchResults();
  }, [query]);

  if (loading) return <Spinner animation="border" />;

  return (
    <div className="search-results">
      <h2>Search Results for "{query}"</h2>
      {results.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="product-grid">
          {results.map((product) => (
            <Link
              to={`/product/${product._id}`}
              key={product._id}
              className="product-card-link"
            >
              <div className="product-card">
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-img"
                />
                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-description">{product.description}</p>
                  <p className="product-price">₹{product.price}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchResults;
