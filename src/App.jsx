import { useState } from 'react'
import Header from './Components/Header'
import Result from './Components/Result'
import Customers from './Components/Customers'
import Footer from './Components/Footer'
import './App.css'

function App() {
  const [progress, setProgress] = useState(0)
  const [resolved, setResolved] = useState(0)


  return (
    <>
     <div className='bg-[rgb(245,245,245,1)]'>
     <Header></Header>
     <Result progress={progress} resolved={resolved}></Result>
     <Customers setProgress={setProgress} setResolved={setResolved}></Customers>
     </div>
     <Footer></Footer>
    </>
  )
}

export default App
