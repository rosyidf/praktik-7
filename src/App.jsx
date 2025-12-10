import React from 'react';
import BasicFetchingDemo from './components/BasicFetchingDemo';
import AdvancedFetchingDemo from './components/AdvancedFetchingDemo';
import CRUDOperationsDemo from './components/CRUDOperationsDemo';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Praktik 7: Data Fetching in React</h1>
      </header>
      
      <main className="main-content">
        <div className="demo-section">
          <BasicFetchingDemo />
        </div>
        
        <div className="demo-section">
          <AdvancedFetchingDemo />
        </div>
        
        <div className="demo-section">
          <CRUDOperationsDemo />
        </div>
      </main>
      
      <footer className="App-footer">
        <p>React Data Fetching Demo - Praktik 7</p>
      </footer>
    </div>
  );
}

export default App;