import React from 'react'
import './App.css'
import TestId from './components/ApiTest'
import {  Routes, Route } from 'react-router-dom'
import Welcome from './components/Welcome'

function App() {
  



  return (
    
    <div>
     
   
   <Routes>
        <Route path="/" element={<Welcome/>}/>

    <Route path="/products/:id" element={<TestId/>}/>
   </Routes>
   

        </div>
      
    
    



  )
}

export default App
