import { formatCategoryLabel, formatCurrency } from '../utils/formatCurrency';

function SearchFilterBar({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  maxPrice,
  priceLimit,
  onMaxPriceChange,
  categories,
  onResetFilters,
  hasActiveFilters
}) {
  return (
    <section className="filter-panel" aria-label="Search and filter products">
      <div className="filter-grid">
        <div className="field-group">
          <label htmlFor="search-input" className="field-label">
            Search Products
          </label>
          <input
            id="search-input"
            type="text"
            className="input"
            placeholder="Search by title, description, or category..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div className="field-group">
          <label htmlFor="category-select" className="field-label">
            Category
          </label>
          <select
            id="category-select"
            className="select"
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
          >
            <option value="all">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {formatCategoryLabel(category)}
              </option>
            ))}
          </select>
        </div>

        <div className="field-group">
          <label htmlFor="sort-select" className="field-label">
            Sort By
          </label>
          <select
            id="sort-select"
            className="select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="default">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating-desc">Highest Rated</option>
            <option value="title-asc">Name: A to Z</option>
          </select>
        </div>

        <div className="field-group">
          <label htmlFor="price-range" className="field-label">
            <span>Max Price</span>
            <span>{formatCurrency(maxPrice)}</span>
          </label>
          <input
            id="price-range"
            type="range"
            className="range-input"
            min="10"
            max={priceLimit}
            step="10"
            value={maxPrice}
            onChange={(e) => onMaxPriceChange(Number(e.target.value))}
          />
        </div>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={onResetFilters}
          disabled={!hasActiveFilters}
          style={{ opacity: hasActiveFilters ? 1 : 0.55 }}
        >
          Reset
        </button>
      </div>

      <div className="category-pills">
        <button
          type="button"
          className={`pill ${selectedCategory === 'all' ? 'active' : ''}`}
          onClick={() => onCategoryChange('all')}
        >
          All
        </button>
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`pill ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => onCategoryChange(category)}
          >
            {formatCategoryLabel(category)}
          </button>
        ))}
      </div>
    </section>
  );
}

export default SearchFilterBar;
