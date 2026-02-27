const FilterBar = ({ filters, setFilters, onApply, onReset }) => {
  const handleChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="filter-bar">
      {/* Header */}
      <div className="filter-header">
        <div className="filter-icon">
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#818cf8" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" />
          </svg>
        </div>
        <h3 className="filter-title">Filters</h3>
      </div>

      {/* Filter grid */}
      <div className="filter-grid">
        <div className="filter-field">
          <label className="filter-label">Start Date</label>
          <input type="date" value={filters.startDate} onChange={(e) => handleChange('startDate', e.target.value)} className="form-input" />
        </div>
        <div className="filter-field">
          <label className="filter-label">End Date</label>
          <input type="date" value={filters.endDate} onChange={(e) => handleChange('endDate', e.target.value)} className="form-input" />
        </div>
        <div className="filter-field">
          <label className="filter-label">Category</label>
          <select value={filters.category} onChange={(e) => handleChange('category', e.target.value)} className="form-input">
            <option value="">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Clothing">Clothing</option>
            <option value="Books">Books</option>
          </select>
        </div>
        <div className="filter-field">
          <label className="filter-label">Status</label>
          <select value={filters.status} onChange={(e) => handleChange('status', e.target.value)} className="form-input">
            <option value="">All Statuses</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Buttons */}
      <div className="filter-actions">
        <button onClick={onApply} className="btn-primary">Apply Filters</button>
        <button onClick={onReset} className="btn-secondary">Reset</button>
      </div>
    </div>
  );
};

export default FilterBar;
