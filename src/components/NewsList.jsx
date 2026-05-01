import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function NewsList() {
  const news = useSelector(state => state.news)

  return (
    <section className="section-block">
      <div className="section-head">
        <h2>News</h2>
        <p>Fresh updates from the store and workshop.</p>
      </div>

      <div className="news-grid">
        {news.map(item => (
          <article key={item.id} className="card news-card">
            <h3>{item.title}</h3>
            <p>{item.content.slice(0, 90)}...</p>
            <Link to={`/news/${item.id}`} className="text-link">
              Read more
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}
