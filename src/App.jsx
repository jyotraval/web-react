import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="app">
      <section className="counter-card">
        <h1>Counter</h1>
        <p className="count">{count}</p>
        <button
          className="action"
          type="button"
          onClick={() => setCount((value) => value + 1)}
        >
          Increment
        </button>
      </section>
    </main>
  )
}

export default App
