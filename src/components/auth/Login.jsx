import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { getUserByEmail } from "../../services/UserService"


export const Login = () => {
    const [email, setEmail] = useState()
    const navigate = useNavigate()

    const handleLogin = (e) => {
        e.preventDefault()

        return getUserByEmail(email).then((foundUsers) => {
            if (foundUsers.length === 1) {
                const user = foundUsers[0]
                localStorage.setItem(
                    "pinball_wizard_player",
                    JSON.stringify({
                        id: user.id,
                        name: user.fullName,
                    })
                )
                navigate("/")
            }
            else {
                window.alert("Invalid login")
            }
        })
    }
    return (
    <main className="container-fluid vh-100 d-flex justify-content-center align-items-center">
      <div className="card shadow-lg" style={{ width: "400px" }}>
        <div className="card-body p-5">
          <h1 className="h3 mb-3 fw-normal text-center">Pinball Wizard Score Log</h1>

<div style={{ textAlign: 'center', marginBottom: '20px' }}>
  <i className="fa-solid fa-hat-wizard fa-4x text-primary"></i>
</div>


          <form onSubmit={handleLogin}>
            <div className="form-floating mb-3">
              <input
                style={{ fontSize: "0.8rem" }}
                type="email"
                value={email}
                onChange={(evt) => setEmail(evt.target.value)}
                className="form-control"
                id="floatingInput"
                placeholder="name@example.com"
                required
                autoFocus
              />
              <label htmlFor="floatingInput">enter your email here</label>
            </div>

            <button className="btn btn-primary w-100 py-2" type="submit">
              Sign in
            </button>
          </form>

          <div className="mt-4 text-center">
            <span className="text-muted">Not yet registered? </span>
            <Link to="/register" className="text-decoration-none text-secondary">
              Sign up here!
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}