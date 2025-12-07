import countryData from "../countries.js";
const SearchBar = ({ setQuery }) => {
  return (
    <div className="search-container">
      <i className="fa-solid fa-magnifying-glass"></i>
      <input
        type="text"
        placeholder="Search for a country..."
        onChange={(event) => {
          setQuery(event.target.value.toLowerCase());
          // console.log(event.target.value);
        }}
      />
    </div>
  );
};
export default SearchBar;
