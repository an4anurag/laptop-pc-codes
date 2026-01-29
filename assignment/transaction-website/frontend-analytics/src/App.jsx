// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App


import React, { useState } from "react";
import AreaChartCallDuration from "./components/AreaChartCallDuration";
import DonutSadPath from "./components/DonutSadPath";
import ChartEditor from "./components/ChartEditor";

const sampleAreaData = [
  { time: "08:00", duration: 20 },
  { time: "09:00", duration: 30 },
  { time: "10:00", duration: 45 },
  { time: "11:00", duration: 35 },
  { time: "12:00", duration: 50 }
];

export default function App() {
  const [areaData, setAreaData] = useState(sampleAreaData);
  const [editorOpen, setEditorOpen] = useState(false);

  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif", padding: 24 }}>
      <header style={{ marginBottom: 20 }}>
        <h1>Call Analytics Dashboard</h1>
      </header>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 24 }}>
        <div style={{ background: "#f7fbfd", padding: 16, borderRadius: 8 }}>
          <h3>Call Duration Analysis</h3>
          <AreaChartCallDuration data={areaData} />
          <button onClick={() => setEditorOpen(true)} style={{ marginTop: 12 }}>
            Edit chart values
          </button>
        </div>

        <div style={{ background: "#f7fbfd", padding: 16, borderRadius: 8 }}>
          <h3>Sad Path Analysis</h3>
          <DonutSadPath />
        </div>
      </div>

      {editorOpen && (
        <ChartEditor
          initialData={areaData}
          onClose={() => setEditorOpen(false)}
          onSave={(newData) => {
            setAreaData(newData);
            setEditorOpen(false);
          }}
        />
      )}
    </div>
  );
}
