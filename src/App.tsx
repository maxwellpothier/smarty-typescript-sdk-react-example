/**
 * App Component
 *
 * The main application component that serves as the root of the React application.
 * This component renders an Autocomplete component within a styled container div,
 * demonstrating the usage of the Smarty TypeScript SDK for address autocomplete functionality.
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
