import { useState } from 'react'

import './App.css'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Content from './Components/Content'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='App'>
      <Header passkey = "header"/>
      <Content/>
      <Footer passKey = "Footer"/>
    </div>
     )
}

export default App
