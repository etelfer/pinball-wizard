import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { getAllMachines } from "../../services/MachineService";
import { getAllVersions } from "../../services/versionService";
import { createScore, getScoresByUserId } from "../../services/ScoreService";

export const AddScoreForm = () => {
    const [machines, setMachines] = useState([])
    const [versions, setVersions] = useState([])
    const [score, setScore] = useState({})

    const navigate = useNavigate()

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

    const handleInputChange = (event) => {
        const stateCopy = { ...score }
        stateCopy[event.target.name] = event.target.value
        setScore(stateCopy)
    }

    const handleSave = (event) => {
        event.preventDefault()
        const localPinballUser = localStorage.getItem("pinball_wizard_player")
        const pinballUserObject = JSON.parse(localPinballUser)

        getScoresByUserId(pinballUserObject.id).then((existingScores) => {
            
            const duplicateScore = existingScores.find(existing => 
                existing.machineId === parseInt(score.machineId) && 
                existing.versionId === parseInt(score.versionId)
            )

            if (duplicateScore) {
                window.alert("Tilt! You already have a score for this version. Go to your profile to update your high score!")
                return 
            }
            const newlyAddedScore = {
                userId: pinballUserObject.id,
                machineId: parseInt(score.machineId),
                score: parseInt(score.score),
                versionId: parseInt(score.versionId),
                datePlayed: new Date().toISOString().split('T')[0]
            }

            createScore(newlyAddedScore).then(() => {
                navigate("/profile")
            })
        })
    }

    return (
        <main className="container-fluid vh-100 d-flex flex-column justify-content-center align-items-center">
            
            {/* Main Heading outside the card - Reduced margin for compactness */}
            <div className="text-center mb-5">
                <h1 className="h1 mb-1 fw-normal text-white">Good Game Pinball Wizard!</h1>
            </div>
            
            <div className="card shadow-lg bg-secondary" style={{ width: "400px" }}>
                {/* Reduced padding to p-4 */}
                <div className="card-body p-4">
                    
                    {/* Subtitle inside the card */}
                    <h2 className="h5 mb-3 text-center text-muted">Log Your New Score</h2>

                    <form>

                        <div className="form-floating mb-2">
                            <select
                                name="machineId"
                                id="machineId"
                                value={score?.machineId || ''}
                                onChange={handleInputChange}
                                className="form-select form-select-sm"
                                required
                            >
                                <option value="0"></option>
                                {machines.map(m => (
                                    <option key={m.id} value={m.id}>{m.name}</option>
                                ))}
                            </select>
                            <label htmlFor="machineId">Pinball Machine</label>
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
                            
                            {/* Reduced gap to gap-2 */}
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
                                                    transform: "scale(1.2)", // Reduced scale
                                                    marginRight: "10px", // Reduced margin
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
                            Nice Score!
                        </button>
                    </form>
                </div>
            </div>
        </main>
    )
}