import { FaSearch } from "react-icons/fa";
import "./SearchBox.css";

function SearchBox({ value, handelChange }) {
  return (
    <label htmlFor="search" className="search-box">
      <FaSearch className="search-icon" />
      <input
        value={value}
        onChange={handelChange}
        id="search"
        type="text"
        placeholder="search for product..."
      />
    </label>
  );
}

export default SearchBox;
