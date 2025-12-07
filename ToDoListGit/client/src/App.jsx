import { Route, Routes } from "react-router-dom"
import Login from "./component/login"
import Register from "./component/Register"
import Home from "./component/Home"


function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </>
  )
}

export default App
