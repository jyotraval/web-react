import { useState, useRef, useEffect } from 'react';
import './App.css';
import NameInputChild from './components/NameInputChild';
import NameGreetingChild from './components/NameGreetingChild';

function App() {
  const [name, setName] = useState('');
  const [packets, setPackets] = useState([]);
  const [paths, setPaths] = useState({ p1: '', p2: '' });

  const parentRef = useRef(null);
  const child1Ref = useRef(null);
  const child2Ref = useRef(null);
  const svgRef = useRef(null);

  useEffect(() => {
    const updatePaths = () => {
      if (
        !parentRef.current ||
        !child1Ref.current ||
        !child2Ref.current ||
        !svgRef.current
      )
        return;

      const parentBox = parentRef.current.getBoundingClientRect();
      const c1Box = child1Ref.current.getBoundingClientRect();
      const c2Box = child2Ref.current.getBoundingClientRect();
      const svgBox = svgRef.current.getBoundingClientRect();

      // Parent center bottom
      const pBottomX = parentBox.left + parentBox.width / 2 - svgBox.left;
      const pBottomY = parentBox.bottom - svgBox.top;

      // Child 1 center top
      const c1TopX = c1Box.left + c1Box.width / 2 - svgBox.left;
      const c1TopY = c1Box.top - svgBox.top;

      // Child 2 center top
      const c2TopX = c2Box.left + c2Box.width / 2 - svgBox.left;
      const c2TopY = c2Box.top - svgBox.top;

      // Draw curve from Child 1 (Top) to Parent (Bottom)
      const path1 = `M ${c1TopX} ${c1TopY} C ${c1TopX} ${
        c1TopY - 100
      }, ${pBottomX} ${pBottomY + 100}, ${pBottomX} ${pBottomY}`;
      // Draw curve from Parent (Bottom) to Child 2 (Top)
      const path2 = `M ${pBottomX} ${pBottomY} C ${pBottomX} ${
        pBottomY + 100
      }, ${c2TopX} ${c2TopY - 100}, ${c2TopX} ${c2TopY}`;

      setPaths({ p1: path1, p2: path2 });
    };

    updatePaths();
    // Re-check after layout shifts
    const t1 = setTimeout(updatePaths, 100);
    const t2 = setTimeout(updatePaths, 500);

    window.addEventListener('resize', updatePaths);
    return () => {
      window.removeEventListener('resize', updatePaths);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  const handleTransfer = (newData) => {
    // Stage 1: Move from Child1 -> Parent
    const id = Date.now() + Math.random();
    setPackets((prev) => [...prev, { id, data: newData, stage: 1 }]);

    setTimeout(() => {
      // Stage 2: Move from Parent -> Child2
      setPackets((prev) =>
        prev.map((p) => (p.id === id ? { ...p, stage: 2 } : p))
      );
      setName(newData); // update parent state exactly when packet hits the parent

      setTimeout(() => {
        // Final cleanup
        setPackets((prev) => prev.filter((p) => p.id !== id));
      }, 800);
    }, 800);
  };

  return (
    <div className="layout">
      {/* Background decoration */}
      <div className="bg-shape circle-1"></div>
      <div className="bg-shape circle-2"></div>

      <header className="header">
        <h1>React Data Flow</h1>
        <p>Seamlessly synchronizing data between sibling components via Parent</p>
      </header>

      <main className="architecture" ref={svgRef}>
        {/* SVG Connections and Animated Packets */}
        <div className="connections-container">
          <svg style={{ width: '100%', height: '100%', overflow: 'visible' }}>
            <defs>
              <marker
                id="arrowheadP"
                markerWidth="10"
                markerHeight="7"
                refX="9"
                refY="3.5"
                orient="auto"
              >
                <polygon points="0 0, 10 3.5, 0 7" fill="rgba(255, 255, 255, 0.4)" />
              </marker>
              <marker
                id="arrowheadC"
                markerWidth="10"
                markerHeight="7"
                refX="9"
                refY="3.5"
                orient="auto"
              >
                <polygon points="0 0, 10 3.5, 0 7" fill="rgba(255, 255, 255, 0.4)" />
              </marker>
            </defs>
            {paths.p1 && (
              <path className="svg-line" d={paths.p1} markerEnd="url(#arrowheadP)" />
            )}
            {paths.p2 && (
              <path className="svg-line" d={paths.p2} markerEnd="url(#arrowheadC)" />
            )}
          </svg>

          {/* Packets */}
          {packets.map((packet) => (
            <div
              key={`${packet.id}-${packet.stage}`}
              className="packet"
              style={{
                offsetPath: `path("${packet.stage === 1 ? paths.p1 : paths.p2}")`,
              }}
            >
              {packet.data ? `"${packet.data}"` : '""'}
            </div>
          ))}
        </div>

        {/* Components */}
        <div className="parent-node glass-panel" ref={parentRef}>
          <div className="node-badge">Parent State</div>
          <h2>Central Hub</h2>
          <div className="state-display">
            <span className="state-label">name:</span>
            <span className="state-value">
              {name ? `"${name}"` : '""'}
            </span>
          </div>
        </div>

        <div className="children-row">
          <div className="child-node" ref={child1Ref}>
            <NameInputChild onTransfer={handleTransfer} />
          </div>

          <div className="child-node" ref={child2Ref}>
            <NameGreetingChild name={name} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
