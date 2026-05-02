import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import PaqueteDetalle from './pages/PaqueteDetalle'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/paquete/:slug" element={<PaqueteDetalle />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
