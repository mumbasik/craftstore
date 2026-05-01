import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function CategoryList() {
  const categories = useSelector(state => state.categories)

  return (
    <section className="section-block">
      <div className="section-head">
        <h2>Categories</h2>
        <p>Choose a group to view matching handmade products.</p>
      </div>

      <div className="category-grid">
        {categories.map(category => (
          <Link
            key={category.id}
            to={`/category/${category.name}`}
            className="category-card"
          >
            <span>{category.label}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
