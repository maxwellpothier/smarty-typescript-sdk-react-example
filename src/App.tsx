/**
 * App Component
 *
 * This is the main application component that serves as the root of the React application.
 * It renders an Autocomplete component for address validation and autocomplete functionality
 * using the Smarty TypeScript SDK.
 *
 * From fly.io
 */
import React from 'react';
import './App.scss';
import Autocomplete from "./components/Autocomplete";

function App() {
  return (
    <div className="app"><Autocomplete /></div>

  );
}

export default App;
