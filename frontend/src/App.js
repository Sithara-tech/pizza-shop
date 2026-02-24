import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ItemManagement from './components/ItemManagement';
import InvoiceManagement from './components/InvoiceManagement';


function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<ItemManagement />} />
          <Route path="/invoices" element={<InvoiceManagement />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
