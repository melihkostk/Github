import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import { Profile } from './pages/Profile'
import { Repositories } from './pages/Repositories'
import { Packages } from './pages/Packages'
import { Stars } from './pages/Stars'
import { RepositoryDetail } from './pages/RepositoryDetail'
import { Commits } from './pages/Commits'
import { Branches } from './pages/Branches'
import { FileDetail } from './pages/FileDetail'
import { Tags } from './pages/Tags'
import { NotFound } from './pages/NotFound'
import { FileTree } from './pages/FileTree'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Profile />}></Route>
          <Route path="/melihkostk" element={<Repositories />}></Route>
          <Route path='/packages' element={<Packages />}></Route>
          <Route path='/stars' element={<Stars />}></Route>
          <Route path='/melihkostk/:name' element={<RepositoryDetail />}></Route>
          <Route path='/melihkostk/:name/commits/main' element={<Commits />}></Route>
          <Route path='/melihkostk/:name/branches' element={<Branches />}></Route>
          <Route path='/melihkostk/:name/tags' element={<Tags />}></Route>
          <Route path='/melihkostk/:name/blob/main/:file' element={<FileDetail />}></Route>
          <Route path="/melihkostk/:name/tree/main/:file" element={<FileTree />}></Route>
          <Route path='*' element={<NotFound />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
