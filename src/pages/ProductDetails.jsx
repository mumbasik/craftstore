import { Link, useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Layout from '../components/Layout'

export default function ProductDetails() {
  const { id } = useParams()
  const product = useSelector(state =>
    state.products.find(item => item.id === Number(id))
  )

  return (
    <Layout>
      {!product ? (
        <div className="details-card">
          <h2>Product not found</h2>
          <Link to="/" className="button-link">Back to home</Link>
        </div>
      ) : (
        <div className="details-card">
          <div className="details-icon">{product.image}</div>
          <span className="badge">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="details-text">{product.description}</p>
          <p className="details-price">${product.price}</p>
          <Link to="/" className="button-link">Back to home</Link>
        </div>
      )}
    </Layout>
  )
}
