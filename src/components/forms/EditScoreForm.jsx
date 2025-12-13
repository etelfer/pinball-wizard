import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { getAllMachines } from "../../services/MachineService";
import { getAllVersions } from "../../services/versionService";
import { updateScore, getScoreById, getScoresByUserId } from "../../services/ScoreService";


export const EditScoreForm = () => {
    const [machines, setMachines] = useState([])
    const [versions, setVersions] = useState([])
    const [score, setScore] = useState({})
    const [originalScore, setOriginalScore] = useState(0)

    const navigate = useNavigate()
    const { scoreId } = useParams()

    useEffect(() => {
        getAllMachines().then((machinesArray) => {
            setMachines(machinesArray)
        })
    }, [])

    useEffect(() => {
        getAllVersions().then((versionsArray) => {
            setVersions(versionsArray)
        })
    }, [])

    useEffect(() => {
        getScoreById(scoreId).then((scoreObj) => {
            setScore(scoreObj)
            setOriginalScore(scoreObj.score)
        })
    }, [scoreId])

    const handleInputChange = (event) => {
        const stateCopy = { ...score }
        stateCopy[event.target.name] = event.target.value
        setScore(stateCopy)
    }

    const handleSave = (event) => {
        event.preventDefault()

        // 1. Basic High Score Validation
        if (parseInt(score.score) <= originalScore) {
            window.alert("Tilt! You can only update this if you beat your previous high score.")
            return 
        }

        const localPinballUser = localStorage.getItem("pinball_wizard_player")
        const pinballUserObject = JSON.parse(localPinballUser)

        // 2. Fetch ALL scores to check for version conflicts
        getScoresByUserId(pinballUserObject.id).then((userScores) => {
            
            // Check if another score card already exists for this Machine + Version
            const duplicate = userScores.find(existing => 
                existing.machineId === parseInt(score.machineId) && 
                existing.versionId === parseInt(score.versionId) &&
                existing.id !== score.id // IMPORTANT: Don't match the card we are currently editing!
            )

            if (duplicate) {
                window.alert("Tilt! You already have that version of this machine on your profile, please edit that score!")
                return
            }

            // 3. Prepare Object
            const editedScore = {
                id: score.id,
                userId: pinballUserObject.id,
                machineId: parseInt(score.machineId),
                score: parseInt(score.score),
                versionId: parseInt(score.versionId),
                datePlayed: new Date().toISOString().split('T')[0]
            }

            // 4. Save
            updateScore(editedScore).then(() => {
                navigate("/profile")
            })
        })
    }

    const currentMachine = machines.find(m => m.id === score.machineId)

    return (
        <main className="container-fluid vh-100 d-flex justify-content-center align-items-center">
            <div className="card shadow-lg card bg-secondary" style={{ width: "400px" }}>
                <div className="card-body p-5">
                    <h1 className="h3 mb-3 fw-normal text-center">Flippin' Awesome!</h1>
                    <h2 className="h5 mb-4 text-center text-muted">Update Your High Score</h2>

                    <form>
                        <div className="form-group mb-3">
                            <label className="form-label text-muted text-uppercase fw-bold" style={{ fontSize: '0.8rem' }}>Pinball Machine</label>
                            <div className="fs-5 fw-bold text-white">
                                {currentMachine?.name}
                            </div>
                        </div>
                        <div className="form-floating mb-3">
                            <input
                                type="text"
                                name="score"
                                id="score"
                                value={score?.score || ''}
                                onChange={handleInputChange}
                                className="form-control"
                                placeholder="Score"
                                required
                            />
                            <label htmlFor="score">Score</label>
                        </div>
                        <div className="mb-4">
                            <label className="form-label text-muted text-uppercase fw-bold d-block mb-3" style={{ fontSize: '0.8rem' }}>
                                Version Played
                            </label>
                            
                            <div className="d-flex flex-column gap-3">
                                {versions.map((versionObj) => {
                                    const isChecked = score.versionId === versionObj.id
                                    return (
                                        <div key={versionObj.id} className="form-check">
                                            <input
                                                className="form-check-input border-info"
                                                type="radio"
                                                name="versionId"
                                                id={`version-${versionObj.id}`}
                                                value={versionObj.id}
                                                onChange={(e) => {
                                                    const copy = { ...score }
                                                    copy.versionId = parseInt(e.target.value)
                                                    setScore(copy)
                                                }}
                                                checked={isChecked}
                                                style={{ 
                                                    transform: "scale(1.5)", 
                                                    marginRight: "20px",
                                                    backgroundColor: isChecked ? "transparent" : "",
                                                    borderColor: "#0dcaf0" 
                                                }}
                                            />
                                            <label 
                                                className="form-check-label text-white fs-8" 
                                                htmlFor={`version-${versionObj.id}`}
                                            >
                                                {versionObj.name}
                                            </label>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>

                        <button 
                            className="btn btn-primary w-100 py-2" 
                            onClick={handleSave}
                        >
                            Update Score!
                        </button>
                    </form>
                </div>
            </div>
        </main>
    )
}