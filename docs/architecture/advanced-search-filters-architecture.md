# Architecture Design: Advanced Accommodation Search Filters

JIRA: Epic [EPMCDMETST0-74530](https://jiraeu.epam.com/browse/EPMCDMETST-74530)

Stories: EPMCDMETST0-74531..74534

Scope: Web (responsive) - Amenities (Free Wi-Fi, Breakfast included) and Property Type (Hotel, Villa)

Confirmed UX: Apply button + Clear all + Active filter indicator (badge/chips)

---

## 0) Overview

Travelers are overwhelmed by too many accommodation options. Add advanced filters so users can refine results by preferred amenities and property type.

## Key behaviors
- Amenities: Multi-select; when multiple are selected, logic = AND (e.g. WI/FI and Breakfast).