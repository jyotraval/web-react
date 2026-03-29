import { useState } from 'react'
import './App.css'
import NameInputChild from './components/NameInputChild'
import NameGreetingChild from './components/NameGreetingChild'

function App() {
  const [name, setName] = useState('')

  return (
    <main className="app-shell">
      <h1>Parent Component</h1>
      <p className="subtitle">Data from Child 1 to Child 2 through Parent</p>

      <section className="children-grid">
        <NameInputChild name={name} onNameChange={setName} />
        <NameGreetingChild name={name} />
      </section>
    </main>
  )
}

export default App
