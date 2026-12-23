import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import { Profile } from './pages/Profile'
import { Repositories } from './pages/Repositories'
import { Packages } from './pages/Packages'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Profile />}></Route>
          <Route path="/repo" element={<Repositories />}></Route>
          <Route path='/packages' element={<Packages />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
