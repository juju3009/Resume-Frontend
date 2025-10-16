import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Landingpage from './pages/Landingpage'
import ResumegeneratorPage from './pages/ResumegeneratorPage'
import History from './pages/History'
import PageNotFound from './pages/PageNotFound'
import Header from './components/Header'
import Form from './components/Form'
import Footers from './components/Footers'

function App() {
 

  return (
    <>
    <Header/>
  <Routes>
    <Route path='/' element={<Landingpage/>}/>
    <Route path='/resume' element={<ResumegeneratorPage/>}/>
     <Route path='/form' element={<Form/>}/>
    <Route path='/history' element={<History/>}/>
    <Route path='*' element={<PageNotFound/>}/>
  </Routes>
  <Footers/>
    </>
  )
}

export default App
