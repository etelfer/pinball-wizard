import { useEffect, useState } from "react"
import { getAllMachines } from "../../services/MachineService"
import { MachineDetails } from "./MachineDetails"

export const MachineList = () => {
    const [machines, setMachines] = useState([])
        useEffect(() => { getAllMachines().then((machinesArray) => {
            setMachines(machinesArray)
        })
     },[])

     return (
        <div className="machines container mt-3">
            <h2 className="mb-5">Machines</h2>
            <div className="row">
            {machines.map((machine) => {
                return <MachineDetails key={machine.id} machine={machine}/>
            })}
        </div>
        </div>
     )
}