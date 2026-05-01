import { Link } from 'react-router-dom'

export default function ProductCard({ product }) {
  return (
    <article className="card product-card">
      <div className="product-icon">{product.image}</div>

      <div className="card-body">
        <div className="card-row">
          <span className="badge">{product.category}</span>
          <span className="price">${product.price}</span>
        </div>

        <h3>{product.name}</h3>
        <p>{product.description.slice(0, 78)}...</p>

        <Link to={`/product/${product.id}`} className="button-link">
          View details
        </Link>
      </div>
    </article>
  )
}
