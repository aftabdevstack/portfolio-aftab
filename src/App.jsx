import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import ProjectArchive from './pages/ProjectArchive.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/archive" element={<ProjectArchive />} />
    </Routes>
  )
}
