import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Builder from './pages/Builder'
import FormViewer from './pages/FormViewer'
import Responses from './pages/Responses'

const App = ()=> (
  <BrowserRouter>
    <nav style={{padding:12, borderBottom:'1px solid #ddd'}}>
      <Link to="/">Home</Link> | <Link to="/builder">Builder</Link>
    </nav>
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/builder' element={<Builder/>} />
      <Route path='/form/:formId' element={<FormViewer/>} />
      <Route path='/forms/:formId/responses' element={<Responses/>} />
    </Routes>
  </BrowserRouter>
)

createRoot(document.getElementById('root')).render(<App/>)
