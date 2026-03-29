function NameGreetingChild({ name }) {
  const message = name.trim() ? `Hey ${name}` : 'Hey there'

  return (
    <div className="card">
      <h2>Child 2: Output</h2>
      <p className="greeting">{message}</p>
    </div>
  )
}

export default NameGreetingChild
