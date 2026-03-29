function NameGreetingChild({ name }) {
  return (
    <div className="glass-panel child-panel child-2">
      <div className="node-badge">Child 2</div>
      <h2>Receiver</h2>
      <div className="output-group">
        <label>Received State</label>
        <div className="modern-output" key={name}>
          {name ? (
            <span className="highlight-text">"{name}"</span>
          ) : (
            <span className="muted-text">Waiting for data...</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default NameGreetingChild;
