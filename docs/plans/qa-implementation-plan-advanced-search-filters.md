# QA + Implementation Plan

## Feature: Advanced Accommodation Search Filters (Amenities + Property Type)

EPIC: EPMCDMETST0-74530
Stories: EPMCDMETST0-74531, EPMODMETST-74532, EPMODMETST-74533, EPMODMETST-74534

---

## 1. Summary

Enable users on Web (responsive) to filter accommodation search results by:
- **Amenities**: Free Wi-Fi, Breakfast included (multi-select; when both selected, logic = AND)
- **Property Type**: Hotel, Villa (multi-select; union/OR behavior assumed)

UX:
- Apply button applies current selections
- Clear all resets selections
- Active filters indicated via badge/chips
- English only

---

## 2. Clarifying Questions (Blocking)

### 2.1 Backend & API
1. Does a search/filter API endpoint already exist? If yes, what is the endpoint and current query style (query params vs JSON body)?
2. Are amenities and property type fields already stored and populated? Exact field names/types?

### 2.2 Filter Interaction Logic
3. Property Type logic when both selected: confirm union/OR.
4. Filter persistence: session-only vs persisted via localStorage.

### 2.3 Story ownership mapping
5. Confirm ownership split across stories (UI/vack end vs integration vs QA/docs).

---

## 3. Assumptions (until clarified)

- A1 Property Type multi-select uses OR/union (Hotel OR Villa).
- A2 Filters are applied only via Apply button (no live update).
- A3 Clear all resets UI state and refetches baseline results.
- A4 Filter state persists during the search session; no cross-session persistence unless added.
- A5 Backend performs server-side filtering (not UI post-filter).
- A6 Pagination/sorting remain consistent after filtering.

---

## 4. Implementation Plan (Step-by-step)

### 4.1 Product/UX alignment
1. Confirm filter UI entry point (Filters button/panel) and active filter indicator pattern (chips vs badge count or both).
2. Confirm copy strings (English) and naming: Free Wi-Fi, Breakfast included, Hotel, Villa.
3. Define default state: no advanced filters selected.

### 4.2 Backend / API contract (Story: EPMODMETST-74534)
1. Define request contract to support:
   - freeWiFi: boolean
   - breakfastIncluded: boolean
   - propertyTypes: array of enum [hotel, villa]
2. Decide parameter encoding:
   - Query params example: freeWiFi=true&breakfastIncluded=true&propertyTypes=hotel,villa
   - OR JSON body example if POST search
3. Implement validation/behavior for unsupported values (ignore vs 400). Document decision.
4. Ensure filters are applied server-side and consistent across pagination.
5. Update/extend API documentation (OpenAPI/spec or internal docs).

### 4.3 Frontend UI
Stories: EPMODMETST-74531, EPMODMETST-74532

1. Add new filter sections to Filters panel:
   - Amenities with two checkboxes.
   - Property Type with two checkboxes (multi-select).
2. Maintain local filter state until Apply.
3. Implement Clear all.
4. Add active filter indicators on results page:
   - Badge count on Filters button and/or chips listing selections.
   - Chips removable (optional but recommended).
5. Ensure responsive behavior (mobile bottom sheet vs desktop side panel).

### 4.4 Integration (Story: EPMODMETST-74533)
1. On Apply, build search request with selected filters.
2. Trigger search refetch and reset pagination to page 1.
3. If app uses URL query sync today, align with existing style (optional).
4. Verify state persistence on back navigation within session.

---

## 5. QA Test Plan

Content onfile.
