// card shows:
// Title
// Author
// View Details Button
// [View Details]
// Step 9: Dynamic Routing

// When user clicks:
// View Details

// Navigate:
// /book/OL123W
// This is where useParams() comes in.

// BookCard.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import BookDetails from '../Pages/BookDetails.jsx'

const BookCard = ({ book }) => {
  const navigate = useNavigate();

  const bookId = book.key.split('/').pop();

  const handleViewDetails = () => {

    navigate(`/bookDetails/${bookId}`);
  };


  return (
    <>
    <div className="book-card">
    <img
  src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
  alt={book.title}
/>
      <h3>{book.title}</h3>
      <p>
        <strong>Author:</strong>{' '}
        {book.author_name ? book.author_name.join(', ') : 'Unknown Author'}
      </p>
      
      <button onClick={handleViewDetails} className="details-btn">View Details</button>
    </div>
    </>
  );
};

export default BookCard;