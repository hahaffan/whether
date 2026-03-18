function RecentSearches({
  recentCities,
  filterText,
  setFilterText,
  onCityClick,
  onClear
}) {
  const filteredCities = recentCities.filter((c) =>
    c.toLowerCase().includes(filterText.toLowerCase())
  );

  if (recentCities.length === 0) return null;

  return (
    <div className="recent-section">
      <div className="recent-header">
        <h3>Recent Searches</h3>
        <button className="clear-btn" onClick={onClear} type="button">
          Clear All
        </button>
      </div>

      <input
        type="text"
        className="filter-input"
        placeholder="Filter recent cities..."
        value={filterText}
        onChange={(e) => setFilterText(e.target.value)}
      />

      <div className="recent-list">
        {filteredCities.length > 0 ? (
          filteredCities.map((c) => (
            <button
              key={c}
              className="recent-chip"
              onClick={() => onCityClick(c)}
              type="button"
            >
              {c}
            </button>
          ))
        ) : (
          <p className="no-match">No matching cities found.</p>
        )}
      </div>
    </div>
  );
}

export default RecentSearches;