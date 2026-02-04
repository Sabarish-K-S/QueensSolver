import { useState, useEffect } from 'react'
import './App.css'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom';
import Home from './Home';
import QueensGame from './QueensGame';
import ParticleOrbitEffect from './components/lightswind/particle-orbit-effect'
import SplashCursor from './components/SmokeEffect/Smoky';
function App() {
  return (
     <>
     <div className='effect'>
      {/* <ParticleOrbitEffect 
  particleCount={25}
  radius={25}
  intensity={1.9}
  colorRange={[6, 270]}
  autoColors={true}/> */}
  <SplashCursor/>
        </div> 
      <Router>
      <Routes>
        <Route path='/QueensGame' element={<Home/>}/>
        <Route path='/' element={<QueensGame/>}/>
      </Routes>
    </Router>

    </>
    
  )
}

export default App