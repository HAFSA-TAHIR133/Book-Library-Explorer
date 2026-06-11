import { useState } from "react";
import { useNavigate } from "react-router-dom";
import '../App.css'

function SearchBar(){
    const [searchBook,setSearchBook] = useState("");

    const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault(); 
    
    if (searchBook.toLowerCase().trim()) {
      // Navigate to /books?search=your_query_here
      navigate(`/books?search=${encodeURIComponent(searchBook)}`); // encode the query if the user type the special characters
    }
  };

    return (<>
        <form onSubmit={handleSearch} className="searchbar">
            <input type="text" placeholder ="Search A Book" value={searchBook} onChange={(e) => setSearchBook(e.target.value)} />
            <button className="search-btn" >Search Required Book</button>
        </form>
    </>);
}

export default SearchBar;