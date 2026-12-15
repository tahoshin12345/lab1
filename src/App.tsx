import { Route, Routes } from 'react-router-dom'
import Home from './pages/home'
import Products from './pages/products'
import About from './pages/about'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/about" element={<About />} />
    </Routes>
  )
}

export default App
