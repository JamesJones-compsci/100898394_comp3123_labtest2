import React, { useState } from "react";

function SearchBar({ city, onSearch }) {
  // local state just for the input field
  const [inputValue, setInputValue] = useState(city);

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmed = inputValue.trim();
    if (!trimmed) return;

    // Call the parent callback (App)
    onSearch(trimmed);
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        className="search-input"
        placeholder="Search by city name..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button className="search-button" type="submit">
        Search
      </button>
    </form>
  );
}

export default SearchBar;
