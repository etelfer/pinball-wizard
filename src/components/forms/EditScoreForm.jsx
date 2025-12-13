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


        if (parseInt(score.score) <= originalScore) {
            window.alert("Tilt! You can only update this if you beat your previous high score.")
            return 
        }

        const localPinballUser = localStorage.getItem("pinball_wizard_player")
        const pinballUserObject = JSON.parse(localPinballUser)


        getScoresByUserId(pinballUserObject.id).then((userScores) => {
            
            const duplicate = userScores.find(existing => 
                existing.machineId === parseInt(score.machineId) && 
                existing.versionId === parseInt(score.versionId) &&
                existing.id !== score.id 
            )

            if (duplicate) {
                window.alert("Tilt! You already have that version of this machine on your profile, please edit that score!")
                return
            }

            const editedScore = {
                id: score.id,
                userId: pinballUserObject.id,
                machineId: parseInt(score.machineId),
                score: parseInt(score.score),
                versionId: parseInt(score.versionId),
                datePlayed: new Date().toISOString().split('T')[0]
            }

            updateScore(editedScore).then(() => {
                navigate("/profile")
            })
        })
    }

    const currentMachine = machines.find(m => m.id === score.machineId)

    return (
        <main className="container-fluid vh-100 d-flex flex-column justify-content-center align-items-center">
            
            {/* Main Heading outside the card - Reduced margin for compactness */}
            <div className="text-center mb-5">
                <h1 className="h1 mb-1 fw-normal text-white">Flippin' Awesome!</h1>
            </div>

            <div className="card shadow-lg bg-secondary" style={{ width: "400px" }}>
                {/* Reduced padding from p-5 to p-4 */}
                <div className="card-body p-4">
                    
                    {/* Subtitle inside the card - Reduced margin */}
                    <h2 className="h5 mb-3 text-center text-muted">Update Your High Score</h2>

                    <form>
                        <div className="form-group mb-2">
                            <label className="form-label text-muted fw-bold m-0" style={{ fontSize: '0.75rem' }}>Pinball Machine</label>
                            <div className="fs-5 fw-bold text-white">
                                {currentMachine?.name}
                            </div>
                        </div>
                        <div className="form-floating mb-2">
                            <input
                                type="text"
                                name="score"
                                id="score"
                                value={score?.score || ''}
                                onChange={handleInputChange}
                                className="form-control form-control-sm"
                                placeholder="Score"
                                required
                            />
                            <label htmlFor="score">Score</label>
                        </div>
                        <div className="mb-3">
                            <label className="form-label text-muted fw-bold d-block mb-2" style={{ fontSize: '0.75rem' }}>
                                Version Played
                            </label>
                            
                            {/* Reduced gap from gap-3 to gap-2 */}
                            <div className="d-flex flex-column gap-2">
                                {versions.map((versionObj) => {
                                    const isChecked = score.versionId === versionObj.id
                                    return (
                                        <div key={versionObj.id} className="form-check" style={{ minHeight: '1.5rem' }}>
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
                                                    transform: "scale(1.2)", // Reduced scale from 1.5
                                                    marginRight: "10px", // Reduced margin from 20px
                                                    backgroundColor: isChecked ? "transparent" : "",
                                                    borderColor: "#0dcaf0" 
                                                }}
                                            />
                                            <label 
                                                className="form-check-label text-white" 
                                                htmlFor={`version-${versionObj.id}`}
                                                style={{ fontSize: '0.8rem' }}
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