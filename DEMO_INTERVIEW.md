# PanelPro demo and interview guide

## 90-second demonstration

1. **0–15 seconds** — Sign in using the demo account and open Dashboard. Explain that it gives workshop staff a view of inspections, pending reviews, severe damage and estimated value.
2. **15–25 seconds** — Change the date range. Point out that the KPIs, distribution, activity and recent records recalculate.
3. **25–50 seconds** — Open New assessment. Select a vehicle photo under 5 MB, show the preview and choose Analyze damage. Explain that the result is simulated. Show the panel estimates.
4. **50–65 seconds** — Complete the inspection form. Select Doorstep pickup or Insurance to show the conditional fields, then save.
5. **65–80 seconds** — In Inspections, search for the vehicle, filter by status and open its details. Show the status selector and quote download.
6. **80–90 seconds** — Open Widget settings, toggle a widget and return to the dashboard.

Record the application window with your preferred screen recorder. Use a sample vehicle image and fictional customer details. Keep the recording short and verify that the text is readable.

## Project explanation

PanelPro supports the workflow from vehicle photo to a workshop repair estimate. The dashboard summarizes the same inspection records that staff can search and update. The new assessment screen previews a photo, requests a simulated analysis, displays panel-level costs and validates the inspection details before saving.

## Technical discussion

### Why Redux Toolkit?

The signed-in profile, inspections and widget preferences are shared across routes. Slices keep updates predictable and async thunks expose loading and failure states. Form values remain local until submission.

### How does the mock AI work?

The mock service uses the file name and size to produce repeatable sample damage and cost values. It does not inspect pixels. A real model service could return the same damage response shape.

### How do dynamic forms work?

The form reads field definitions from JSON. Rules determine required fields, length and format checks. A showIf condition controls pickup address and claim number visibility. Hidden fields are excluded from submission.

### How are the dashboard numbers calculated?

The selected date range filters inspections first. A memoized calculation derives counts, total estimated value, severity groups and seven activity buckets from those records.

### What improves performance?

Routes load on demand. Memoization avoids repeating dashboard calculations when inputs are unchanged. CSS charts and a small SVG illustration avoid a charting dependency. Browser object URLs are revoked when the selected photo changes or the screen unmounts.

### How would this evolve for production?

Connect the mock API boundary to a backend, persist records centrally, add server-side validation and pagination, and integrate a real model service with review and confidence information. Add integration and accessibility testing.

## Live coding practice

- Add a field to the JSON form schema and demonstrate validation.
- Add a new widget using a derived metric and register its configuration.
- Explain how a new inspection changes the dashboard and persists across refreshes.
- Extend the inspection filters and reset pagination when a filter changes.

