import { useEffect, useState } from "react"
import { getAllMachines } from "../../services/MachineService"
import { MachineDetails } from "./MachineDetails"

export const MachineList = () => {
    const [machines, setMachines] = useState([])
    const [searchTerm, setSearchTerm] = useState("")

useEffect(() => {
    getAllMachines().then((machinesArray) => {
        // Sort the array before setting state
        const sortedMachines = machinesArray.sort((a, b) => 
            a.name.localeCompare(b.name)
        )
        setMachines(sortedMachines)
    })
}, [])

    const filteredMachines = machines.filter((machine) => {
        return machine.name.toLowerCase().includes(searchTerm.toLowerCase())
    })

     return (
        <div className="machines-container">
            <h2 className="display-5">Machines</h2>
            <div className="d-flex justify-content-end mb-5">
                <input 
                  onChange={(e) => setSearchTerm(e.target.value)}
                  type="text"
                  placeholder="Find a Machine"
                  className="machine-search form-control border-secondary text-white bg-secondary bg-opacity-25 mt-3"
                  style={{ width: "300px" }}
/>
</div>
            <div className="row">
            {filteredMachines.map((machine) => {
                return <MachineDetails key={machine.id} machine={machine}/>
            })}
        </div>
        </div>
     )
}