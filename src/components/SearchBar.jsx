import "./SearchBar.css";

const SearchBar = ({ search, setSearch }) => {

  return (
    <div className="search-container">

      <input
        type="text"
        placeholder="Search by Name or Email..."
        className="search-input"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

    </div>
  );
};

export default SearchBar;