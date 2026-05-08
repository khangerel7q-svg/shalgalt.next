"use client";

import Link from "next/link";

export default function ProductPage({ params }) {
  const { toggle, favorites, isLoaded } = useFav();
  const product = mockProducts.find((p) => p.id === parseInt(params.id));

  if (!product) {
    return (
      <>
        <Header />
        <main>
          <h1>Product not found</h1>
          <Link href="/">← Back</Link>
        </main>
      </>
    );
  }

  const isFav = isLoaded && favorites.includes(product.id);

  return (
    <>
      <Header />
      <main>
        <Link href="/" className="back">
          ← Back to Products
        </Link>
        <div className="detail-grid">
          <div className="detail-image"></div>
          <div className="detail-content">
            <span className="detail-category">{product.category}</span>
            <h1 className="detail-title">{product.title}</h1>
            {product.rating && (
              <div className="detail-rating">
                ★ {product.rating.rate}
                <span style={{ color: "#6b7280" }}>
                  ({product.rating.count} reviews)
                </span>
              </div>
            )}
            <div className="detail-desc-box">
              <div className="detail-desc-title">Description</div>
              <p style={{ color: "#374151", lineHeight: "1.6" }}>
                {product.description}
              </p>
            </div>
            {isLoaded && (
              <button
                className={`detail-btn ${isFav ? "fav" : "unfav"}`}
                onClick={() => toggle(product.id)}
              >
                {isFav ? "Remove from Favorites" : "Add to Favorites"}
              </button>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
