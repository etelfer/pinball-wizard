import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { getAllMachines } from "../../services/MachineService";
import { getAllVersions } from "../../services/versionService";
import { createScore } from "../../services/ScoreService";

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

        const newlyAddedScore = {
            userId: pinballUserObject.id,
            machineId: parseInt(score.machineId),
            score: parseInt(score.score),
            versionId: parseInt(score.versionId)
        }

        createScore(newlyAddedScore).then(() => {
            navigate("/profile")
        })
    }

    return (
        <main className="container-fluid vh-100 d-flex justify-content-center align-items-center">
            <div className="card shadow-lg card bg-secondary" style={{ width: "400px" }}>
                <div className="card-body p-5">
                    <h1 className="h3 mb-3 fw-normal text-center">Good Game Pinball Wizard!</h1>
                    <h2 className="h5 mb-4 text-center text-muted">Log Your New Score</h2>

                    <form>
                        <div className="form-floating mb-3">
                            <select
                                name="machineId"
                                id="machineId"
                                value={score?.machineId || ''}
                                onChange={handleInputChange}
                                className="form-select"
                                required
                            >
                                <option value="0"></option>
                                {machines.map(m => (
                                    <option key={m.id} value={m.id}>{m.name}</option>
                                ))}
                            </select>
                            <label htmlFor="machineId">Pinball Machine</label>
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
                        <div className="form-floating mb-3">
                            <select
                                name="versionId"
                                id="versionId"
                                value={score?.versionId || ''}
                                onChange={handleInputChange}
                                className="form-select"
                                required
                            >
                                <option value="0"></option>
                                {versions.map(v => (
                                    <option key={v.id} value={v.id}>{v.name}</option>
                                ))}
                            </select>
                            <label htmlFor="versionId">Version Played</label>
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