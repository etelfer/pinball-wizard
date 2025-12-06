import { Link, useNavigate } from "react-router-dom"

export const NavBar = () => {
    const navigate = useNavigate()

    return (
        <nav className="navbar navbar-expand navbar-dark bg-primary">
            <div className="container-fluid">

                <ul className="navbar-nav w-100 d-flex justify-content-evenly">
                    <li className="nav-item">
                        <Link className="nav-link" to="/">Home</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to="/newgame">New Game</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to="/profile">My Games</Link>
                    </li>
                    
                    {localStorage.getItem("pinball_wizard_player") ? (
                        <li className="nav-item">
                            <Link
                                className="nav-link"
                                to=""
                                onClick={() => {
                                    localStorage.removeItem("pinball_wizard_player")
                                    navigate("/", { replace: true })
                                }}
                            >
                                Logout
                            </Link>
                        </li>
                    ) : null}
                </ul>
            </div>
        </nav>
    )
}