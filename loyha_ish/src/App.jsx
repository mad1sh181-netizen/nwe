import {Routes,Route,NavLink } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'

function App() {
return (
<>
<nav>

<NavLink to="/" style={({ isActive }) => ({ color:isActive?'red':'blue' })}>
          Home
</NavLink>
        {" | "}
<NavLink to="/about" style={({ isActive }) => ({ color:isActive?'red':'blue' })}>
          About
</NavLink>

</nav>

<Routes>
<Route path="/" element={<Home/>}/>
<Route path="/about" element={<About/>}/>
</Routes>
</>
  )
}

export default App