import Button from "@mui/material/Button";

const FilterButtons = ({ currentFilter, onFilterChange }) => { 
    const filters = ['all', 'active', 'completed']; // This array holds the three available filter types.
  
    return (
      <div className="filter-buttons">
        {filters.map(filter => (
          <Button
            key={filter}
            onClick={() => onFilterChange(filter)}
            className={`filter-btn ${currentFilter === filter ? 'active' : ''}`}
          >
            {filter.charAt(0).toUpperCase() + filter.slice(1)}
          </Button>
        ))}
      </div>
    );
  };

  export default FilterButtons;