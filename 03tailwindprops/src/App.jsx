import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
     <h1 className="text-4xl font-bold text-blue-500">
      Tailwind is Working 🎉
    </h1>
    <Card/>
    <Card/>
    </>
  )
}

export default App
