import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Books() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('https://seussology.info/api/books')
      .then(response => response.json())
      .then(data => {
        if (Array.isArray(data)) {
          setBooks(data)
        } else {
          setError('The books could not be loaded. Please try again later.')
        }
        setLoading(false)
      })
      .catch(() => {
        setError('The books could not be loaded. Please try again later.')
        setLoading(false)
      })
  }, [])

  return (
    <section>
      <h1>The bookshelf</h1>
      <p className="page-intro">Explore the world of Dr. Seuss. Choose a cover to discover the story.</p>
      {loading ? <p role="status">Loading books...</p> : null}
      {error ? <p role="alert">{error}</p> : null}
      <div className="books">
        {books.map(book => (
          <Link className="book" key={book.id} to={`/books/${book.id}`}>
            <div className="book-cover">
              <img src={book.image} alt={book.title} />
            </div>
            <h2>{book.title}</h2>
            <p>{book.year_published}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default Books
