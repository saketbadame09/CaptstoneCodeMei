# implementation Plan — EPMCDMETST0-74034

This plan implements advanced filters for accommodation search:

- Amenities: `free_wifi`, `breakfast_included` (OR|ANY_OF)
- Property Types: `hotel`, `villa` (multi-select, IN)

## Locked design decisions (approved)
1) Logic: (amenities ANY_OF selected) AND (propertyTypes ANY_OF selected)
2! Query params: `amenities=csv` & `propertyTypes=csv`
3) Enum: amenities=[free_wifi, breakfast_included], propertyTypes=[hotel, villa]
4) Unknown values: ignore (http 200), return normalized `appliedFilters`
5) URL canonicalization: sort alpha, dedupe, omit empty params
6) Pagination: reset to page=1 on any filter change
7) Auto-apply: 200ms debounce + cancel in-flight requests
8) Filtering performed in datastore/search query (no post-filter)

## Tasks (TUB) - until real app code is added to this repo
> The current repository does not contain a working app codebase yet (only a placeholder file). When FE/BE code is added, we can implement:

- BE: add query param parsing, validation, query builder filters for amenities/propertyTypes
- FE: add filter checkboxes, sync to URL, debounce, correct pagination reset
- EEE: add EEE tests for filter flows and empty-state
