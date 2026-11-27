
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Resume from './Pages/Resume'
import Info from './Pages/Info'
import Saved from './Pages/Saved'
import Download from './Pages/Download'
import Pnf from './Pages/Pnf'
import View from './Pages/View'
import Home from './Pages/Home'

function App() {
  

  return (
    <>
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='resume'element={<Resume/>}/>
      <Route path='resume-details' element={<Info/>}/>
      <Route path='all-resumes' element={<Saved/>}/>
      <Route path='downloads' element={<Download/>}/>
      <Route path='/*'element={<Pnf/>}/>
      <Route path='/resume/:id' element={<View/>}/>



    </Routes>
    <Footer/>
     
    </>
  )
}

export default App

