import React from 'react';
import BaseInput from '../base/BaseInput';
import BaseButton from '../base/BaseButton';

/**
 * FilterSidebar - Product filtering sidebar
 * Composed of multiple filter sections
 */
function FilterSidebar({
  filters,
  filterOptions,
  onUpdateFilters,
  onResetFilters,
  onToggleFirmness,
  onToggleBrand,
  className = ''
}) {
  const { brands = [], firmnesses = [], sizes = [] } = filterOptions || {};

  return (
    <aside className={`w-full lg:w-64 flex-shrink-0 ${className}`}>
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
        <h3 className="text-lg font-semibold text-gray-900 mb-5">Filters</h3>

        {/* Price Range Filter */}
        <PriceRangeFilter
          minPrice={filters.minPrice}
          maxPrice={filters.maxPrice}
          onMinPriceChange={(value) => onUpdateFilters?.({ minPrice: value })}
          onMaxPriceChange={(value) => onUpdateFilters?.({ maxPrice: value })}
        />

        {/* Size Filter */}
        <SizeFilter
          sizes={sizes}
          selectedSize={filters.size}
          onSizeChange={(size) => onUpdateFilters?.({ size: filters.size === size ? '' : size })}
        />

        {/* Firmness Filter */}
        <CheckboxFilter
          title="Firmness"
          options={firmnesses}
          selectedOptions={filters.firmness}
          onToggle={onToggleFirmness}
        />

        {/* Brand Filter */}
        <CheckboxFilter
          title="Brand"
          options={brands}
          selectedOptions={filters.brands}
          onToggle={onToggleBrand}
        />

        {/* Clear Filters */}
        <BaseButton
          variant="link"
          fullWidth
          onClick={onResetFilters}
          className="mt-4"
        >
          Clear All Filters
        </BaseButton>
      </div>
    </aside>
  );
}

// Price Range Filter Section
function PriceRangeFilter({ minPrice, maxPrice, onMinPriceChange, onMaxPriceChange }) {
  return (
    <FilterSection title="Price Range">
      <div className="flex gap-2 items-center">
        <BaseInput
          type="number"
          placeholder="Min"
          value={minPrice}
          onChange={(e) => onMinPriceChange(e.target.value)}
          size="sm"
        />
        <span className="text-gray-400">—</span>
        <BaseInput
          type="number"
          placeholder="Max"
          value={maxPrice}
          onChange={(e) => onMaxPriceChange(e.target.value)}
          size="sm"
        />
      </div>
    </FilterSection>
  );
}

// Size Filter Section
function SizeFilter({ sizes, selectedSize, onSizeChange }) {
  return (
    <FilterSection title="Size">
      <div className="flex flex-wrap gap-2">
        {sizes.map(size => (
          <button
            key={size}
            onClick={() => onSizeChange(size)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              selectedSize === size
                ? 'bg-indigo-900 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {size}
          </button>
        ))}
      </div>
    </FilterSection>
  );
}

// Checkbox Filter Section (for Firmness and Brand)
function CheckboxFilter({ title, options, selectedOptions = [], onToggle }) {
  return (
    <FilterSection title={title}>
      <div className="space-y-2">
        {options.map(option => (
          <label key={option} className="flex items-center gap-2 cursor-pointer group">
            <input
              type="checkbox"
              checked={selectedOptions.includes(option)}
              onChange={() => onToggle?.(option)}
              className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
            />
            <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">
              {option}
            </span>
          </label>
        ))}
      </div>
    </FilterSection>
  );
}

// Filter Section Wrapper
function FilterSection({ title, children }) {
  return (
    <div className="mb-6">
      <h4 className="text-sm font-medium text-gray-700 mb-3">{title}</h4>
      {children}
    </div>
  );
}

// Export sub-components
FilterSidebar.PriceRange = PriceRangeFilter;
FilterSidebar.Size = SizeFilter;
FilterSidebar.Checkbox = CheckboxFilter;
FilterSidebar.Section = FilterSection;

export default FilterSidebar;
