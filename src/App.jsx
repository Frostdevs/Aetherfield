import { useState } from 'react'
import './App.css'
import Landingpage from './Pages/Landingpage/Landingpage'
import {BrowserRouter, Routes, Route } from 'react-router-dom'
import Article from './Pages/Article/Article'
import Careers from './Pages/Careers/Careers'
import Journal from './Pages/Journal/Journal'
import About from './Pages/About/About'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='container'>
<BrowserRouter>
<Routes>
  <Route path='/' element={ <Landingpage/>}/>
  <Route path='/Article' element={<Article/>}/>
  <Route path='/Careers' element={<Careers/>}/>
  <Route path='/Journal' element={<Journal/>}/>
  <Route path='/About' element={<About/>}/>

</Routes>
</BrowserRouter>
    
    </div>
  )
}

export default App
