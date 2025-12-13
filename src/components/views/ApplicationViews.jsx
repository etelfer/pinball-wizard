import { Route, Routes } from "react-router-dom"
import { NavBar } from "../nav/NavBar"
import { MachineList } from "../machines/MachineList"
import { AddScoreForm } from "../forms/AddScoreForm"
import { UserProfile } from "../UserProfile"
import { EditScoreForm } from "../forms/EditScoreForm"

export const ApplicationViews = () => {
return (
    <>
      <NavBar />
      <div className="container p-5">
        <Routes>
          <Route path="/" element={< MachineList />} />
          <Route path="/profile" element={<UserProfile />} />
          <Route path="/newmachine" element={< AddScoreForm />} />
          <Route path="/scores/:scoreId/edit" element={< EditScoreForm />} />
        </Routes>
      </div>
    </>
  )
}