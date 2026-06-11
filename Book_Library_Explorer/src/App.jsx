import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'

import Home from './Pages/Home.jsx'
import BooksDetails from './Pages/BookDetails.jsx'
import Books from './Pages/Books.jsx'

import {Route,Routes} from 'react-router-dom'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route path='/'  element={<Home />} />
        <Route path='/books'  element={<Books />} />
        <Route path='/bookDetails/:id'  element={<BooksDetails />} />
      </Routes>
    </>
  )
}

export default App
