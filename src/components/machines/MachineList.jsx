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
        <div className="machines">
            <h2>Machines</h2>
            <div className="row">
            {machines.map((machine) => {
                return <MachineDetails key={machine.id} machine={machine}/>
            })}
        </div>
        </div>
     )
}