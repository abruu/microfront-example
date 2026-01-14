import React, { useEffect, useRef, useState } from 'react';
import { createApp } from 'vue';

function App() {
  const vueRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Dynamically import the Vue component from the remote
    import('vueRemote/HelloVue')
      .then((module) => {
        const HelloVue = module.default;
        
        // Mount the Vue component inside the ref div
        if (vueRef.current) {
          createApp(HelloVue).mount(vueRef.current);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error('Failed to load Vue component:', err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif' }}>
      <h1>⚛️ React Host Application</h1>
      <p>This is the React host app consuming a Vue 3 component via Module Federation.</p>
      
      <div style={{ marginTop: '30px' }}>
        <h3>Remote Vue Component:</h3>
        {loading && <p>Loading Vue component...</p>}
        {error && <p style={{ color: 'red' }}>Error: {error}</p>}
        <div ref={vueRef}></div>
      </div>
    </div>
  );
}

export default App;
