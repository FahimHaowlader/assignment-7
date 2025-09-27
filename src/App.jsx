import { useState } from 'react'
import Header from './Components/Header'
import Result from './Components/Result'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Header/>
     <Result/>
    </>
  )
}

export default App
