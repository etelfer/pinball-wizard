import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { createUser, getUserByEmail } from "../../services/UserService.js"

export const Register = () => {
  const [user, setUser] = useState({
    id: "",
    fullName: "",
    email: "",
  })
  let navigate = useNavigate()

  const registerNewUser = () => {
    const newUser = {
      ...user
    }

    createUser(newUser).then((createdUser) => {
      // eslint-disable-next-line no-prototype-builtins
      if (createdUser.hasOwnProperty("id")) {
        localStorage.setItem(
          "pinball_wizard_player",
          JSON.stringify({
            id: createdUser.id,
            name: createdUser.fullName
          })
        )

        navigate("/")
      }
    })
  }

  const handleRegister = (e) => {
    e.preventDefault()
    getUserByEmail(user.email).then((response) => {
      if (response.length > 0) {
        // Duplicate email. No good.
        window.alert("Account with that email address already exists")
      } else {
        // Good email, create user.
        registerNewUser()
      }
    })
  }

  const updateUser = (evt) => {
    const copy = { ...user }
    copy[evt.target.id] = evt.target.value
    setUser(copy)
  }

  return (
    <main className="container-fluid vh-100 d-flex justify-content-center align-items-center">
      <div className="card shadow-lg" style={{ width: "400px" }}>
        <div className="card-body p-5">
            <h1 className="h3 mb-3 fw-normal text-center">Become A Pinball Wizard!</h1>
            
            <form onSubmit={handleRegister}>
                <div className="form-floating mb-3">
                    <input
                        onChange={updateUser}
                        type="text"
                        id="fullName"
                        className="form-control"
                        placeholder="Enter your name"
                        required
                        autoFocus
                    />
                    <label htmlFor="fullName">Full Name</label>
                </div>
                
                <div className="form-floating mb-3">
                    <input
                        onChange={updateUser}
                        type="email"
                        id="email"
                        className="form-control"
                        placeholder="Email address"
                        required
                    />
                    <label htmlFor="email">Email Address</label>
                </div>

                <button type="submit" className="btn btn-secondary w-100 py-2 ">Register</button>
            </form>
        </div>
      </div>
    </main>
  )
}