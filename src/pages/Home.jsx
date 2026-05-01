import { useSelector } from "react-redux";
import CategoryList from "../components/CategoryList";
import NewsList from "../components/NewsList";
import ProductCard from "../components/ProductCard";
import Layout from "../components/Layout";

export default function Home() {
  const products = useSelector((state) => state.products);

  return (
    <Layout>
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow">Handmade shop</p>
          <h1> Handmade crafted goods</h1>
        </div>
      </section>

      <CategoryList />
      <NewsList />

      <section className="section-block">
        <div className="section-head">
          <h2>Products</h2>
          <p>Explore all available items</p>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </Layout>
  );
}
