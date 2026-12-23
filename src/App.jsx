import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import { Profile } from './pages/Profile'
import { Repositories } from './pages/Repositories'
import { Packages } from './pages/Packages'
import { Projects } from './pages/Projects'
import { Stars } from './pages/Stars'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Profile />}></Route>
          <Route path="/repo" element={<Repositories />}></Route>
          <Route path='/packages' element={<Packages />}></Route>
          <Route path='/projects' element={<Projects />}></Route>
          <Route path='/stars' element={<Stars />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
