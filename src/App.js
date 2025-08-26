// import React from 'react';
// import './App.css';
// import Alert from './components/Alert';
// import Navbar from './components/Navbar';
// import TextForm from './components/TextForm';
// // import About from './components/About';
// import { useState } from 'react';


// function App() {

//   const [mode, setMode] = useState('light');

//   const toggleMode = () => {
//     if(mode === 'light'){
//       setMode('dark');
//       document.body.style.backgroundColor = 'rgb(22 22 38)';
//       showAlert("Dark mode enabled", "Success");
//     }
//     else{
//       setMode('light');
//       document.body.style.backgroundColor = 'white';
//       showAlert("Dark mode disabled", "Success");
//     }
//   }

//    const [alert, setAlert] = useState(null);
//    const showAlert = (message, type) => {
//     setAlert({
//       msg: message,
//       type: type
//     })
//     setTimeout(() => {
//       setAlert(null);
//     },1500)
//    }

//   return ( 
//     <>
//     <Navbar title="Text Analyzer" about="about" mode={mode} toggleMode={toggleMode}/>
//     <Alert alert={alert} showAlert={showAlert}/>
  
//     {/* <About alert={alert} showAlert={showAlert}/> */}
//     <TextForm heading="Analyze your Text" mode={mode} toggleMode={toggleMode} showAlert={showAlert} alert={alert}/>
        
//     </>
//   );
// }

// export default App;

import React, { useState } from 'react';
import './App.css';
import Alert from './components/Alert';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import About from './components/About';
import { Routes, Route } from 'react-router-dom';

function App() {
  const [mode, setMode] = useState('light');
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({ msg: message, type: type });
    setTimeout(() => setAlert(null), 1500);
  };

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = 'rgb(22 22 38)';
      showAlert("Dark mode enabled", "Success");
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert("Dark mode disabled", "Success");
    }
  };

  return ( 
    <>
      <Navbar title="Text Analyzer" mode={mode} toggleMode={toggleMode}/>
      <Alert alert={alert}/>

      <div className="container my-3">
        <Routes>
          <Route 
            path="/" 
            element={
              <TextForm 
                heading="Analyze your Text" 
                mode={mode} 
                toggleMode={toggleMode} 
                showAlert={showAlert} 
              />
            } 
          />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
