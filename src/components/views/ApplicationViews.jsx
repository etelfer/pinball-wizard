import { Route, Routes } from "react-router-dom"
import { NavBar } from "../nav/NavBar"
import { MachineList } from "../machines/MachineList"

export const ApplicationViews = () => {
return (
    <>
      <NavBar />
      <div className="container p-5">
        <Routes>
          <Route path="/" element={< MachineList />} />
          <Route path="/profile" element={<h1>My Games</h1>} />
          <Route path="/newgame" element={<h1>Enter Your New Game!</h1>} />
          <Route path="/editscore" element={<h1>New High Score!</h1>} />
        </Routes>
      </div>
    </>
  )
}