import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { getScoresByUserId, deleteScore } from "../services/ScoreService"

export const UserProfile = () => {
  const [userScores, setUserScores] = useState([])
  const [searchTerm, setSearchTerm] = useState("")
  const navigate = useNavigate()

  const localPinballUser = localStorage.getItem("pinball_wizard_player")
  const pinballUserObject = JSON.parse(localPinballUser)

  useEffect(() => {
    getScoresByUserId(pinballUserObject.id).then((scoresArray) => {
      setUserScores(scoresArray)
    })
  }, [pinballUserObject.id])

      const filteredScores = userScores.filter((scoreObj) => {
        return scoreObj.machine.name.toLowerCase().includes(searchTerm.toLowerCase())
    })
        .sort((a, b) => {
        return a.machine.name.localeCompare(b.machine.name)
    })
  

  return (
    <div className="container mt-3 mb-3">
      <div className="row mb-2">
        <div className="col text-center">
          <h1 className="display-4 text-white">My High Scores</h1>
          <p className="text-muted mt-3">Welcome back, {pinballUserObject.name}!</p>
        </div>
      </div>
      <div className="d-flex justify-content-end mb-3">
        <input 
          onChange={(e) => setSearchTerm(e.target.value)}
          type="text"
          placeholder="Find a Machine"
          className="machine-search form-control border-secondary text-white bg-secondary bg-opacity-25"
          style={{ width: "300px" }}
/>
</div>
      <div className="row">
        {filteredScores.map((scoreObj) => {
          return (
            <div className="col-sm-6 col-lg-4 mb-4" key={scoreObj.id}>
              <div className="card h-100 shadow-sm bg-primary">
                
                <img
                  src={scoreObj.machine.image}
                  alt={scoreObj.machine.name}
                  className="card-img-top"
                  style={{ height: "250px", objectFit: "cover" }}
                />

                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{scoreObj.machine.name}</h5>
                <div className="d-flex flex-column gap-1 mb-3">
                    <p className="card-text text-muted mb-0">
                        Version: {scoreObj.version.name}
                    </p>
                    <p className="card-text text-secondary mb-0">
                        Manufacturer: {scoreObj.machine.manufacturer}
                    </p>
                    <p className="card-text text-muted mb-0">
                        Year: {scoreObj.machine.year}
                    </p>
                </div>

                  <div className="mt-auto border-top pt-3 text-center w-100">
                    
                    <h5 className="fw-bold mb-3">
                        High Score: {parseInt(scoreObj.score).toLocaleString()}
                    </h5>
                    <div className="d-flex flex-column gap-2">
                    <button
                        className="btn btn-secondary btn-sm w-100 shadow-sm fw-bold"
                        onClick={() => navigate(`/scores/${scoreObj.id}/edit`)}
                    >
                        ENTER NEW HIGH SCORE HERE!
                    </button>

                                            <button
                            className="btn btn-dark btn-sm shadow-sm fw-bold d-flex align-items-center justify-content-center gap-2"
                            onClick={() => {
                                deleteScore(scoreObj.id).then(() => {
                                    getScoresByUserId(pinballUserObject.id).then((scoresArray) => {
                                        setUserScores(scoresArray)
                                    })
                                })
                            }}
                        >
                        Delete <i className="fa-duotone fa-solid fa-trash-can"></i>
                    </button>
                    </div>

                  </div>

                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

