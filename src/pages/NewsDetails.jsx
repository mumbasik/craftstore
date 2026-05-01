import { Link, useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Layout from '../components/Layout'

export default function NewsDetails() {
  const { id } = useParams()
  const article = useSelector(state =>
    state.news.find(item => item.id === Number(id))
  )

  return (
    <Layout>
      {!article ? (
        <div className="details-card">
          <h2>News not found</h2>
          <Link to="/" className="button-link">Back to home</Link>
        </div>
      ) : (
        <article className="details-card news-details">
          <p className="eyebrow">Store news</p>
          <h1>{article.title}</h1>
          <p className="details-text">{article.content}</p>
          <Link to="/" className="button-link">Back to home</Link>
        </article>
      )}
    </Layout>
  )
}
