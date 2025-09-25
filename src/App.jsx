import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import PokemonForm from './PokemonForm'
import Pokemon from './Pokemon'
import PokemonShow from './PokemonShow'
import Home from './Home'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'

function App() {


  return (
    <>
      <BrowserRouter>
        <div>
          <Routes>
            <Route path = '/' element={<Home />}/>
            <Route path = '/pokemon/:pokemon' element={<PokemonShow />}/>
          </Routes>
        </div>
      </BrowserRouter>
    </>
  )
}

export default App
