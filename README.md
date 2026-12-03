# servicenow-business-rules-use-cases
BR USE CASES
# ServiceNow Business Rules & Server-Side Automation Use Cases

This repository contains server-side Business Rule implementations built and tested on a ServiceNow Personal Developer Instance (PDI). Each use case automates common enterprise workflows across **Agile Development**, **Service Catalog**, and **Incident Management** using `GlideRecord` and server-side session APIs.

---

## Use Cases Overview

| # | Script File | Table | Trigger (`When`) | Business Problem Solved |
| :--- | :--- | :--- | :--- | :--- |
| **1** | `01_auto_create_scrum_tasks.js` | `rm_story` (Story) | **After Insert** | Eliminates manual task setup by automatically generating 4 standard Scrum Tasks (*Analysis, Coding, Documentation, Testing*) whenever a new Story is created. |
| **2** | `02_auto_close_ritm_on_task_complete.js` | `sc_task` (Catalog Task) | **After Update** (`State` changes to `Closed Complete`) | Prevents parent Requested Items (`RITM`) from staying open after Desktop Support or fulfillment teams close all associated Catalog Tasks (`SCTASK`). |
| **3** | `03_incident_in_progress_on_assignee_worknotes.js` | `incident` (Incident) | **Before Update** (`Work notes` changes) | Automatically transitions an Incident to **In Progress** when the assigned technician logs work notes, while ignoring updates from non-assigned users. |

---

## Key ServiceNow Concepts & APIs Demonstrated
* **Server-Side Scripting**: `GlideRecord`, `initialize()`, `addActiveQuery()`, `addQuery()`, `query()`, `next()`, `insert()`, and `update()`.
* **Execution Timing**: Understanding when to use **Before Update** (modifying `current` fields without a second database write) vs. **After Insert/Update** (querying or updating related child/parent records).
* **Session Context**: Validating the active user against record ownership via `gs.getUserID()`.
* **Low-Code vs. Pro-Code Awareness**: While implemented here using Business Rules to demonstrate `GlideRecord` logic, Use Case 2 can also be achieved via **Flow Designer** in no-code/low-code enterprise environments.

---

## Testing & Verification
All three Business Rules were verified end-to-end on a ServiceNow PDI:
1. **Story Creation (`rm_story`)**: Verified automatic generation of 4 linked `rm_scrum_task` records with sequential task types.
2. **Service Catalog Fulfillment (`sc_req_item` / `sc_task`)**: Verified that closing the first `SCTASK` leaves the parent `RITM` open, and closing the final active `SCTASK` transitions the `RITM` to **Closed Complete**.
3. **Incident Lifecycle (`incident`)**: Tested both positive (`assigned_to == gs.getUserID()`) and negative (`assigned_to != gs.getUserID()`) scenarios to ensure accurate state transitions.
