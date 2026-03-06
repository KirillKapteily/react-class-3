import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import RecipiesIn from "./components/Recipe"
import Difficulty from "./components/Difficulty"
import recipies from "./recipies.json"
import './App.css'

function App() {
  return (
    <>
     <RecipiesIn producut={recipies}/>
                   <Difficulty difficulty={recipies}/>
    </>
  )
}

export default App
