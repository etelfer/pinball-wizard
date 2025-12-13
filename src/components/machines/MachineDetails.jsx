export const MachineDetails = ({ machine }) => {
  return (
    <div className="col-sm-6 col-lg-4 mb-4">

      <div className="card h-100 shadow-sm bg-primary">
        
        <img
          src={machine.image}
          alt={machine.name}
          className="card-img-top"
          style={{ height: "250px", objectFit: "cover" }}
          
        />

        <div className="card-body">
          <h5 className="card-title">{machine.name}</h5>
          <div className="d-flex flex-column gap-1 mb-3">
          <p className="card-text text-muted mb-0">
             Manufacturer: {machine.manufacturer}
          </p>
          <p className="text-secondary mb-0">Year: {machine.year}</p>
          </div>
        </div>
      </div>
    </div>
  )
}