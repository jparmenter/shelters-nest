# Cat Shelter App – MVP API Specification

## Overview
- **Style:** REST JSON (simple, predictable endpoints)  
- **Auth:** none for MVP (single-org only); add JWT/OAuth later  
- **Versioning:** prefix with `/v1`  

---

## Entities

### Org
```json
{
  "id": "uuid",
  "name": "string",
  "contactEmail": "string?",
  "contactPhone": "string?",
  "createdAt": "iso8601"
}
```

## Cat

```json
{
  "id": "uuid",
  "orgId": "uuid",
  "name": "string",
  "sex": "M" | "F" | "Unknown",
  "ageEstimateMonths": "number?",
  "coatColor": "string?",
  "intakeDate": "iso8601?",
  "status": "TRAPPED" | "IN_FOSTER" | "AVAILABLE" | "HOLD" | "ADOPTED",
  "trappedWhere": "string?",
  "tags": ["string"],
  "notes": "string?",
  "photos": ["url"],
  "createdAt": "iso8601",
  "updatedAt": "iso8601"
}
```

