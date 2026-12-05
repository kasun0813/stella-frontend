import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LoginPage from './pages/loginPage'
import RegisterPage from './pages/registerPage'

function App() {
  return (
    <BrowserRouter>
      <div className='w-full h-[100vh] bg-red-600 flex justify-center items-center'>

        <Routes path="/">
          <Route path ="/" element={<h1 className='text-white text-3xl'>Home Page</h1>} />
          <Route path ="/register" element={<RegisterPage/>} />
          <Route path ="/login" element={<LoginPage/>} />
        </Routes>

      </div>
    </BrowserRouter>
    
  )
}

export default App
