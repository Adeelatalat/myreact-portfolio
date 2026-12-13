// import React from 'react'
// import Navbar from './components/Navbar'
// import About from './components/About'
// import Home from './components/Home'
// import Services from './components/Services'
// import Projects from './components/Projects'
// import Contact from './components/Contact'
// import Footer from './components/Footer'
// import { BrowserRouter, Route, Routes } from "react-router-dom";
// const App = () => {
//   return (
//     <div>
//     <Navbar/>
//    <BrowserRouter>
//    <Routes>
//     <Home/>
//       <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/services" element={<Services />} />
//           <Route path="/projects" element={<Projects />} />
//           <Route path="/contact" element={<Contact />} />
//     </Routes>
//     <Footer/>
//     </BrowserRouter>
//     </div>
//   )
// }

// export default App

import React from 'react'
import Navbar from './components/Navbar'
import About from './components/About'
import Home from './components/Home'
import Services from './components/Services'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

import { BrowserRouter, Route, Routes } from "react-router-dom"

const App = () => {
  return (
    <BrowserRouter>
      <div>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
