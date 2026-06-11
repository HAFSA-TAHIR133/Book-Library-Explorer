import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import BookCard from "../components/BookCard";
import { useNavigate } from "react-router-dom";
import '../App.css'

function BooksPage(){
    const [books,setBook] =useState([]);
    const [isLoading,setIsLoading] = useState(false);
    const [searchParams] = useSearchParams();
    const searchQuery= searchParams.get("search");
    const navigate=useNavigate();
    useEffect(()=>{
        if(!searchQuery) return;

        const fetchBook = async ()=>{
            setIsLoading(true);
            try{
                const response = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(searchQuery)}`);
                // console.log("single book data fetch");
                const data = await response.json();
                setBook(data.docs || []);
            }
            catch(error){
                    console.log("fetch search book error", error);
            }
            finally{
                setIsLoading(false);
            }

        }
        fetchBook();

    },[searchQuery])


    return (<>
        <div className="books-page">

      <h2>Search Results For: "{searchQuery || 'Nothing searched yet'}"</h2>
      <button onClick={() => navigate(-1)} className='goback-btn' >Go Back</button>

      {isLoading ? (
        <p>Loading books... Please wait...</p>
      ) : (
        <div className="books-list">
          {books.length === 0 && searchQuery && <p style={{boxShadow:"none", fontSize:"26px", textAlign:"center"}}>No books found.</p>  }
          
          {books.map((Singlebook) => (

            <BookCard key={Singlebook.key} book={Singlebook} />
          ))}
        </div>
      )}
      
    </div>
        
    </>
    

  );
}
export default BooksPage;
