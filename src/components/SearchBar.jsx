export default function SearchBar({ value, onChange, onSubmit, disabled }) {
  return (
    <form className="searchBar" onSubmit={(e) => { e.preventDefault(); onSubmit?.() }}>
      <input
        type="text"
        placeholder="Buscar películas..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
      />
      {/* <button className="button primary" type="submit" disabled={disabled}>Buscar</button> */}
    </form>
  )
}
