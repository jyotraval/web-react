import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const increment = () => setCount((prev) => prev + 1)
  const decrement = () => {
    if (count > 0) {
      setCount((prev) => prev - 1)
    }
  }
  const jump = () => setCount((prev) => prev + 5)

  return (
    <main className="app">
      <section className="counter-card">
        <h1>Counter</h1>
        <p className="count">{count}</p>
        <div className="button-group">
          <button className="action" type="button" onClick={increment}>
            Increment
          </button>
          <button className="action" type="button" onClick={decrement} disabled={count === 0}>
            Decrement
          </button>
          <button className="action" type="button" onClick={jump}>
            Jump 5
          </button>
        </div>
      </section>
    </main>
  )
}

export default App
