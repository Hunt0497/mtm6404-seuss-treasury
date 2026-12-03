import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Quotes() {
  const [quotes, setQuotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('https://seussology.info/api/quotes/random/10')
      .then(response => response.json())
      .then(data => {
        if (Array.isArray(data)) {
          setQuotes(data)
        } else {
          setError('The quotes could not be loaded. Please try again later.')
        }
        setLoading(false)
      })
      .catch(() => {
        setError('The quotes could not be loaded. Please try again later.')
        setLoading(false)
      })
  }, [])

  return (
    <section>
      <h1>A little Seuss wisdom</h1>
      <p className="page-intro">Ten random quotes from the world of Dr. Seuss.</p>
      {loading ? <p role="status">Loading quotes...</p> : null}
      {error ? <p role="alert">{error}</p> : null}
      <div className="quotes">
        {quotes.map(quote => (
          <blockquote key={quote.id}>
            <p>“{quote.text}”</p>
            <cite><Link to={`/books/${quote.book.id}`}>{quote.book.title}</Link></cite>
          </blockquote>
        ))}
      </div>
    </section>
  )
}

export default Quotes
