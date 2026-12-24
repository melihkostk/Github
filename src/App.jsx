import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import { Profile } from './pages/Profile'
import { Repositories } from './pages/Repositories'
import { Packages } from './pages/Packages'
import { Stars } from './pages/Stars'
import { RepositoryDetail } from './pages/RepositoryDetail'
import { Commits } from './pages/Commits'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Profile />}></Route>
          <Route path="/repo" element={<Repositories />}></Route>
          <Route path='/packages' element={<Packages />}></Route>
          <Route path='/stars' element={<Stars />}></Route>
          <Route path='/repo/:name' element={<RepositoryDetail />}></Route>
          <Route path='/repo/:name/commits/main' element={<Commits />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
