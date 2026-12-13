import React from 'react'

import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <header class="text-gray-600 body-font">
  <div class="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center" bis_skin_checked="1">
    <a class="flex title-font font-medium items-center text-white mb-4 md:mb-0">
      
      <span class="ml-3 text-xl">Portfolio</span>
    </a>
    <nav class="md:ml-auto flex flex-wrap items-center text-white justify-center">
     
      <Link to="/" class="mr-5 hover:text-gray-900" >Home</Link>
<Link to="/about" class="mr-5 hover:text-gray-900">About</Link>
<Link to="/services" class="mr-5 hover:text-gray-900">Services</Link>
<Link to="/projects" class="mr-5 hover:text-gray-900">Projects</Link>
<Link to="/contact" class="mr-5 hover:text-gray-900">Contact</Link>
    </nav>
  
  </div>
</header>
    </div>
  )
}

export default Navbar
