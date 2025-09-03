import './App.css'
import { BrowserRouter, Routes, Route} from 'react-router-dom'
import Login from './Login'
import Home from './Home'

function App() {

  return (
      <div>
        <BrowserRouter>
          <Routes>
            <Route path='/login' element={<Login></Login>}></Route>
            <Route path='/home' element={<Home></Home>}></Route>
          </Routes>
        </BrowserRouter>
      </div>
  )
}

export default App
