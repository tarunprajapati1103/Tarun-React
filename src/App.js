import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import TextFrom from './components/TextFrom';
import Alert from './components/Alert';
import About from './components/About';

import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";

function App() {
  const [mode, setMode] = useState('light');
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({ message, type });
    setTimeout(() => {
      setAlert(null);
    }, 2000);
  };

  const removeBodyClasses = () => {
    document.body.classList.remove('bg-light')
    document.body.classList.remove('bg-dark')
    document.body.classList.remove('bg-warning')
    document.body.classList.remove('bg-danger')
    document.body.classList.remove('bg-success')
  }
    const toggleMode = (cls) => {
      removeBodyClasses();
      console.log(cls)
      document.body.classList.add('bg-' + cls);
      if (mode === 'light') {
        setMode('dark');
        document.body.style.backgroundColor = '#212529';
        showAlert("Dark Mode Enabled", "success");
        document.title = "tarun - Dark Mode";
      } else {
        setMode('light');
        document.body.style.backgroundColor = 'white';
        showAlert("Light Mode Enabled", "success");
        document.title = "tarun - Light Mode";
      }
    };

    return (
      <Router>
        <Navbar title="Tarun" mode={mode} toggleMode={toggleMode} />
        <Alert alert={alert} />

        <div className="container my-3">
          <Routes>
            <Route path="/about" element={<About />} />
            <Route
              path="/"
              element={
                <TextFrom
                  heading="Enter the text"
                  mode={mode}
                  showAlert={showAlert}
                />
              }
            />
          </Routes>
        </div>
      </Router>
    );
  }

  export default App;
