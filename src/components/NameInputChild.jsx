function NameInputChild({ name, onNameChange }) {
  return (
    <div className="card">
      <h2>Child 1: Input</h2>
      <label htmlFor="nameInput">Enter your name</label>
      <input
        id="nameInput"
        type="text"
        value={name}
        onChange={(event) => onNameChange(event.target.value)}
        placeholder="Type your name"
      />
    </div>
  )
}

export default NameInputChild
