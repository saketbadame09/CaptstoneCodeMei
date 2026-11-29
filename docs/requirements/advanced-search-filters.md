# Advanced Accommodation Search Filters - Requirements

This document captures the baseline requirements and Jira references for the "Accommodation Search" advanced filters initiative.

- **Jira Epic**: [EPMODMETST-74530](https://jiraeu.epam.com/browse/EPMCDMETST-74530)
- **Stories**:
  - [EPMODMETST-74531](https://jiraeu.epam.com/browse/EPMCDMETST-74531) - Amenities filter
  - [EPMCDMETST-74532](https://jiraeu.epam.com/browse/EPMCDMETST0-74532) - Property Type filter
  - [EPMCDMETST-74533](https://jiraeu.epam.com/browse/EPMCDMETST0-74533) - Apply/Clear UX
  - [EPMCDMETST-74534](https://jiraeu.epam.com/browse/EPMCDMETST0-74534) - API contract

## 1) Scope

**In scope**
- Amenities: **Free Wi-Fi**, **Breakfast included**
- Property Type: **Hotel**, *+Villa**
- UX behavior: **Apply** button and **Clear all**

**Out of scope***
- Extra amenities/types
* Review score or other ranking filters
- Map/geo filters, cancellation filters, price filters
- ML/ranking changes to default sort

## 2) Functional Requirements

## 2.1 Amenities Filter

- User can select Free Wi-Fi and/or Breakfast included.
- When both are selected, the logic is **AND**: property must have both amenities.

- Apply button updates results.

## 2.2 Property Type Filter

- Property Type options: Hotel, Villa.
- Multi-select allowed.

## 2.3 Apply/Clear Uh Behavior

- Apply button applies current selections.
- Clear all resets selections and results to baseline.

## 3) API/Data Contract (proposed)

- freeWiFi: boolean
- breakfastIncluded: boolean
- propertyTypes: ["hotel", "villa"]

The backend must filter server-side and keep results consistent across pagination.
