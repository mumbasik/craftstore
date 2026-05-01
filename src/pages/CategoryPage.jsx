import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import Layout from "../components/Layout";
import ProductCard from "../components/ProductCard";

export default function CategoryPage() {
  const { category } = useParams();
  const categories = useSelector((state) => state.categories);
  const products = useSelector((state) =>
    state.products.filter((item) => item.category === category),
  );

  const categoryData = categories.find((item) => item.name === category);

  return (
    <Layout>
      <section className="section-block">
        <div className="section-head">
          <h1>{categoryData ? categoryData.label : "Category"}</h1>
          <p>Products filtered by selected category.</p>
        </div>

        {products.length === 0 ? (
          <div className="details-card">
            <h2>No products in this category</h2>
            <Link to="/" className="button-link">
              Back to home
            </Link>
          </div>
        ) : (
          <div className="products-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </Layout>
  );
}
