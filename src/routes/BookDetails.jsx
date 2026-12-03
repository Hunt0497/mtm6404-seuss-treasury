import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

function BookDetails() {
  const params = useParams()
  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setLoading(true)
    setError('')
    fetch(`https://seussology.info/api/books/${params.id}`)
      .then(response => response.json())
      .then(data => {
        if (data.id) {
          setBook(data)
        } else {
          setError('This book could not be found.')
        }
        setLoading(false)
      })
      .catch(() => {
        setError('The book could not be loaded. Please try again later.')
        setLoading(false)
      })
  }, [params.id])

  return (
    <section>
      <Link className="back-link" to="/">Back to books</Link>
      {loading ? <p role="status">Loading book...</p> : error ? (
        <p role="alert">{error}</p>
      ) : (
        <div className="book-details">
          <img src={book.image} alt={book.title} />
          <div>
            <h1>{book.title}</h1>
            <p className="publication">By Dr. Seuss · Published {book.year_published}</p>
            <p className="description">{book.description}</p>
          </div>
        </div>
      )}
    </section>
  )
}

export default BookDetails
