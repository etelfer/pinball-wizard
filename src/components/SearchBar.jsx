export const SearchBar = ({ searchTerm, setSearchTerm, placeholder = "Find a Machine" }) => {
    return (
        <div className="mb-4">
            <input
                type="text"
                className="form-control"
                placeholder={placeholder}
                value={searchTerm}
                onChange={(event) => {setSearchTerm(event.target.value)}}
            />
        </div>
    )
}