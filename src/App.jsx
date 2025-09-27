import { useState } from 'react'
import Header from './Components/Header'
import Result from './Components/Result'
import Customers from './Components/Customers'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <div className='bg-[rgb(245,245,245,1)]'>
     <Header/>
     <Result/>
     <Customers/>
     </div>
    </>
  )
}

export default App
