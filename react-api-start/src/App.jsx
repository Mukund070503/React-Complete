import React from 'react'
import { Routes, Route , Link} from 'react-router-dom'
import Home from './components/Home.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'

const App = () => {
  return (
    <div>
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/" style={{ marginRight: "10px", color: "black" }}>Home</Link>
        <Link to="/about" style={{ marginRight: "10px", color: "black" }}>About</Link>
        <Link to="/contact" style={{ color: "black" }}>Contact</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
};


export default App
