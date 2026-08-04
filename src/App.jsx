import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import MAside from './movieHub/MAside'
import MHeader from './movieHub/MHeader'
import HomeM from './movieHub/pages/HomeM'


// import About from './Head/About'
// import Contact from './Head/Contact'
// import Header from './Head/Header'
// import Display from './InstaFeed/Display'
// import DisHead from './InstaFeed/DisHead'
// import Home from './Head/Home'
// import Child from './Components/props/Child'
// import Parent  from './Components/props/Parent'


function App() {
 
const [isDark, setIsDark] = useState(false)
 const [isOpen, setIsOpen] = useState(false)
 const [searchTerm, setSearchTerm] = useState("");

  return (
    
    <div className={`${isDark ?"bg-white text-black" :"bg-black text-white"} `}>

    <div className={`${isOpen ?"grid grid-cols-[190px_10fr]"  : " grid grid-cols-[60px_10fr]"} grid-rows-[60px_15fr] min-h-screen`}>
      <MAside isOpen={isOpen} setIsOpen={setIsOpen}/>
      <MHeader
        isDark={isDark}
        setIsDark={setIsDark}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        />

      <HomeM 
      searchTerm={searchTerm} 
      isDark={isDark}
      setIsDark={setIsDark}/>
    </div>
      
      {/* <Parent/> */}
      {/* <Header/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
      </Routes> */}
      {/* <div className='row-span-2 fixed '>
      <Aside />
      </div>
      <DisHead/>
      <Display/> */}
    </div>
  )
}

export default App
