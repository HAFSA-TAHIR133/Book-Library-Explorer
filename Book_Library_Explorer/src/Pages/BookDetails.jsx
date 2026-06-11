import { useState, useEffect } from 'react';
import { useNavigate, useParams,Link } from 'react-router-dom';


function BookDetails() {
  const { id } = useParams(); 
  const [isLoading, setIsLoading] = useState(false);
  
  const [bookData, setBookData] = useState(null); 
  const navigate = useNavigate();
  const goBackToBooks=()=>{
    navigate(-1);
  }

  useEffect(() => {
    const fetchDetails = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`https://openlibrary.org/works/${id}.json`);
        const data = await response.json(); 
        
        setBookData(data);
      } catch (error) {
        console.log("Error in fetching the single book data.", error);
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      fetchDetails();
    }
  }, [id]); 

  return (
    <>
      {isLoading ? (
        <p>Loading book details... Please wait...</p>
      ) : bookData ? ( 
        
        <div className='single-book-details'>

          <h1>Title: {bookData.title}</h1>
          
          <div className="book-info">
            <p><strong>Database Key:</strong> {bookData.key}</p>
            {console.log(bookData)}
            <p><strong>Latest Revision:</strong> {bookData.latest_revision}</p>
            
            <p>
              <strong>Description:</strong>{' '}
              {typeof bookData.description === 'object' 
                ? bookData.description.value 
                : bookData.description || 'No description available for this book.'}
            </p>
          </div>
        </div>
        
      ) : (
        <p>No book description found.</p>
        
      )
      }
      <button onClick={goBackToBooks} className='goBackToBooks-btn'>Go Back</button>
    </>
  );
}

export default BookDetails;