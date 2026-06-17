# SiteSupply AI App Build Specification

Use this document as the detailed prompt/specification for building the SiteSupply app with an AI coding tool.

## 1. Product Name

SiteSupply

## 2. Simple Product Meaning

SiteSupply is an internal web/mobile app for a construction company.

It helps project sites manage material requests, store stock, manager approvals, procurement, delivery, inventory, and leadership tracking in one place.

The main idea is:

Site engineer asks for material -> Store manager checks existing stock -> Only shortage goes to project manager -> Approved shortage goes to procurement -> Material arrives -> Store updates stock -> Leadership sees dashboard.

## 3. Main Problem

In construction sites, materials like cement, steel, pipes, diesel, tools, and safety items are needed daily.

Currently, these requests can happen through:

- WhatsApp
- Phone calls
- Paper notes
- Excel sheets
- Store registers
- Email

This creates confusion because people may not know:

- Who requested material
- How much was requested
- How much is already available in store
- Whether manager approved it
- Whether procurement started purchase
- Whether material reached the site
- Whether stock was updated
- Why work got delayed

SiteSupply should solve this by creating one digital workflow.

## 4. Most Important Business Rule

Do not send every material request directly to the project manager for purchase approval.

First, the request must go to the store manager/storekeeper to check available stock.

Example:

- Site engineer asks for 100 kg cement.
- Store manager checks store and finds 40 kg already available.
- Store manager issues 40 kg from existing stock.
- System calculates shortage: 60 kg.
- Only 60 kg goes to project manager for approval.
- If project manager approves, procurement purchases only 60 kg.

This prevents unnecessary purchases.

## 5. User Roles

The app must support different users with different logins and different dashboards.

### Roles

1. Site Engineer
2. Store Manager
3. Project Manager
4. Procurement Team
5. Finance Team
6. Director / Admin

## 6. Signup Requirement

The signup screen must ask the user to choose their role.

Fields:

- Full name
- Email
- Phone number
- Password
- Confirm password
- Role dropdown or role cards:
  - Site Engineer
  - Store Manager
  - Project Manager
  - Procurement Team
  - Finance Team
  - Director / Admin
- Assigned project/site, if role is site-specific

Important behavior:

- If user selects Site Engineer, after signup/login open Site Engineer dashboard.
- If user selects Store Manager, after signup/login open Store Manager dashboard.
- If user selects Project Manager, after signup/login open Project Manager dashboard.
- If user selects Procurement Team, after signup/login open Procurement dashboard.
- If user selects Finance Team, after signup/login open Finance dashboard.
- If user selects Director/Admin, after signup/login open Leadership dashboard.

## 7. Login Requirement

Login screen fields:

- Email
- Password

After successful login:

- Check the user's saved role.
- Redirect to the correct dashboard based on role.

Example:

- Store manager logs in -> Store Manager UI should open.
- Project manager logs in -> Project Manager UI should open.
- Director logs in -> Director dashboard should open.

## 8. App Navigation By Role

### Site Engineer UI

Purpose: Raise material requests and track their status.

Pages:

- Dashboard
- Create Material Request
- My Requests
- Request Details
- Notifications
- Profile

Dashboard should show:

- Total requests raised
- Pending store check
- Waiting for manager approval
- In procurement
- Completed requests
- Rejected requests

Site Engineer can:

- Create material request
- View own requests
- See how much material was issued from store
- See shortage quantity
- See approval status
- See procurement status
- Cancel request if not processed yet

Site Engineer cannot:

- Approve requests
- Change stock
- Create purchase orders
- See all company financial data

### Store Manager UI

Purpose: Check stock first, issue available material, and forward shortage.

Pages:

- Dashboard
- Pending Stock Checks
- Inventory
- Issue Material
- Receive Material
- Stock History
- Low Stock Alerts
- Request Details
- Profile

Dashboard should show:

- Requests waiting for stock check
- Low stock items
- Today's issued materials
- Today's received materials
- Current inventory value or count

Store Manager can:

- View requests from site engineers
- Check available stock for requested material
- Enter available quantity
- Issue full or partial quantity from store
- Forward shortage to project manager
- Reject incorrect requests with reason
- Add stock received
- Update stock outward
- View stock history

Important stock-check actions:

- If requested quantity <= available stock:
  - Issue full quantity.
  - Mark request as "Fulfilled from Store".
  - Do not send to project manager/procurement.

- If requested quantity > available stock and available stock > 0:
  - Issue available quantity.
  - Calculate shortage.
  - Send shortage to project manager.
  - Status becomes "Partially Issued - Waiting for Approval".

- If available stock = 0:
  - Send full requested quantity to project manager.
  - Status becomes "No Stock - Waiting for Approval".

Store Manager cannot:

- Approve purchase request as project manager
- Create final purchase order unless also assigned procurement role
- Access finance payment approval

### Project Manager UI

Purpose: Approve or reject shortage quantities after store check.

Pages:

- Dashboard
- Approval Queue
- Approved Requests
- Rejected Requests
- Request Details
- Site Summary
- Profile

Dashboard should show:

- Requests waiting for approval
- Approved shortage requests
- Rejected requests
- Delayed material requests
- High-priority requests

Project Manager can:

- View only requests after store verification
- See original requested quantity
- See quantity issued by store
- See shortage quantity
- Approve shortage
- Reject shortage with reason
- Modify approved quantity
- Add comments

Example:

- Requested: 100 kg cement
- Store issued: 40 kg
- Shortage: 60 kg
- Project manager approves 60 kg or reduces it to 50 kg or rejects it.

Project Manager cannot:

- Directly change store stock
- Create vendor payment
- Edit another manager's project unless admin allows

### Procurement Team UI

Purpose: Purchase approved shortage material.

Pages:

- Dashboard
- Approved Procurement Requests
- Vendor Quotes
- Purchase Orders
- Delivery Tracking
- Request Details
- Vendor Master
- Profile

Dashboard should show:

- Approved requests waiting for purchase
- Purchase orders created
- Materials in delivery
- Delayed deliveries
- Vendor quote pending

Procurement can:

- See only manager-approved shortage requests
- Add vendor quotes
- Select vendor
- Create purchase order
- Update PO status
- Add expected delivery date
- Mark material as dispatched
- Mark delivery pending/partial/delivered

Procurement cannot:

- Approve original site request
- Issue store material
- Make finance payment approval

### Finance Team UI

Purpose: Match PO, delivery, invoice, and payment status.

Pages:

- Dashboard
- Pending Invoices
- PO-GRN-Invoice Matching
- Payment Status
- Vendor Bills
- Request Details
- Profile

Finance can:

- View purchase orders
- View goods received notes
- Upload invoice details
- Match invoice quantity and amount
- Mark payment pending/processed
- Flag mismatch

Finance cannot:

- Change material request quantity
- Approve procurement need
- Change physical stock

### Director / Admin UI

Purpose: Full visibility and control.

Pages:

- Leadership Dashboard
- All Requests
- All Sites
- Inventory Overview
- Procurement Overview
- Delayed Requests
- Low Stock Items
- User Management
- Reports
- Settings

Director/Admin can:

- View all sites
- View all requests
- View all inventory
- View approval delays
- View procurement delays
- View low stock alerts
- Add/edit users
- Add/edit projects
- Add/edit sites
- Add/edit material master
- Add/edit vendors
- Export reports

## 9. Main Workflow

### Workflow Name

Material Request to Fulfillment

### Step 1: Site Engineer Creates Request

Fields:

- Project/Site
- Material category
- Material name
- Unit
- Quantity required
- Required date
- Priority: Low, Normal, High, Urgent
- Reason/purpose
- Optional attachment/photo

When submitted:

- Status = "Pending Store Check"
- Store manager for that site receives notification.

### Step 2: Store Manager Checks Stock

Store manager opens pending request.

System shows:

- Requested quantity
- Current available stock at same site
- Current available stock at other sites, if available
- Minimum stock level
- Recent usage history

Store manager enters:

- Quantity available to issue
- Comments

System calculates:

- Shortage quantity = Requested quantity - Issued from store

### Scenario A: Full Stock Available

Example:

- Requested: 100 kg cement
- Available: 120 kg cement
- Store issues: 100 kg
- Shortage: 0

System behavior:

- Deduct 100 kg from stock.
- Mark request as "Fulfilled from Store".
- Notify site engineer.
- Do not send to project manager.
- Do not send to procurement.

### Scenario B: Partial Stock Available

Example:

- Requested: 100 kg cement
- Available: 40 kg cement
- Store issues: 40 kg
- Shortage: 60 kg

System behavior:

- Deduct 40 kg from stock.
- Mark request as "Partially Issued".
- Send only 60 kg shortage to project manager.
- Notify site engineer: "40 kg issued from store, 60 kg awaiting approval."

### Scenario C: No Stock Available

Example:

- Requested: 100 kg cement
- Available: 0 kg cement
- Store issues: 0 kg
- Shortage: 100 kg

System behavior:

- Send full 100 kg to project manager.
- Status = "No Stock - Waiting for Approval".
- Notify site engineer.

### Scenario D: Store Manager Rejects Request

Example reasons:

- Wrong material selected
- Duplicate request
- Wrong site
- Quantity entered incorrectly

System behavior:

- Status = "Rejected by Store".
- Store manager must enter rejection reason.
- Site engineer gets notification.
- Site engineer can edit and resubmit.

### Step 3: Project Manager Approves Shortage

Project manager sees:

- Original requested quantity
- Quantity already issued by store
- Shortage quantity
- Reason from site engineer
- Store manager comment
- Required date
- Priority

Actions:

- Approve shortage
- Reject shortage
- Modify approved quantity
- Ask for clarification

### Scenario E: Manager Approves Full Shortage

Example:

- Shortage: 60 kg
- Manager approves: 60 kg

System behavior:

- Status = "Approved for Procurement".
- Procurement team gets notification.

### Scenario F: Manager Approves Partial Shortage

Example:

- Shortage: 60 kg
- Manager approves: 40 kg

System behavior:

- Approved quantity = 40 kg.
- Status = "Partially Approved for Procurement".
- Procurement sees only 40 kg.
- Site engineer gets notification.

### Scenario G: Manager Rejects Shortage

System behavior:

- Status = "Rejected by Project Manager".
- Manager must enter rejection reason.
- Site engineer and store manager get notification.
- Procurement does not receive request.

### Step 4: Procurement Purchases Approved Quantity

Procurement sees:

- Approved quantity
- Required date
- Project/site
- Material details
- Priority

Procurement actions:

- Add vendor quote
- Compare quotes
- Select vendor
- Create purchase order
- Add PO number
- Add expected delivery date
- Update status

Procurement statuses:

- Procurement Pending
- Quote Requested
- Quote Received
- Vendor Selected
- PO Created
- Dispatched
- Partially Delivered
- Delivered

### Step 5: Store Manager Receives Material

When delivery reaches site:

Store manager enters:

- PO number
- Delivered quantity
- Delivery challan number
- Delivery date
- Vendor name
- Upload challan/photo
- Quality check status: Accepted, Partially Accepted, Rejected

System behavior:

- Add accepted quantity to inventory.
- Mark goods receipt created.
- Notify procurement and finance.

### Step 6: Finance Matches Invoice

Finance sees:

- Purchase order
- Goods receipt
- Invoice

Finance actions:

- Add invoice number
- Add invoice amount
- Match invoice quantity with received quantity
- Mark payment status
- Flag mismatch

Payment statuses:

- Invoice Pending
- Invoice Received
- Matched
- Mismatch Found
- Payment Pending
- Payment Processed

### Step 7: Leadership Dashboard Updates

Director/Admin sees:

- Total requests
- Requests by status
- Pending store checks
- Pending manager approvals
- Pending procurement
- Delayed deliveries
- Low stock items
- Site-wise inventory
- Material consumption
- Vendor performance

## 10. Request Status Flow

Use these statuses:

1. Draft
2. Pending Store Check
3. Fulfilled from Store
4. Partially Issued - Waiting for Approval
5. No Stock - Waiting for Approval
6. Rejected by Store
7. Waiting for Project Manager Approval
8. Approved for Procurement
9. Partially Approved for Procurement
10. Rejected by Project Manager
11. Procurement Pending
12. Quote Requested
13. Quote Received
14. Vendor Selected
15. PO Created
16. Dispatched
17. Partially Delivered
18. Delivered
19. Goods Received
20. Invoice Pending
21. Payment Pending
22. Payment Processed
23. Completed
24. Cancelled

## 11. Data Tables

### Users

Fields:

- id
- full_name
- email
- phone
- password_hash
- role
- assigned_project_id
- assigned_site_id
- is_active
- created_at
- updated_at

### Projects

Fields:

- id
- project_name
- project_code
- location
- project_manager_id
- status
- created_at

### Sites

Fields:

- id
- project_id
- site_name
- site_code
- location
- store_manager_id
- status

### Materials

Fields:

- id
- material_code
- material_name
- category
- unit
- minimum_stock_level
- description
- is_active

### Inventory

Fields:

- id
- site_id
- material_id
- available_quantity
- reserved_quantity
- minimum_stock_level
- last_updated

### MaterialRequests

Fields:

- id
- request_number
- requested_by_user_id
- project_id
- site_id
- material_id
- requested_quantity
- unit
- required_date
- priority
- reason
- status
- created_at
- updated_at

### StoreChecks

Fields:

- id
- material_request_id
- store_manager_id
- available_quantity_at_check
- issued_quantity
- shortage_quantity
- store_comment
- checked_at

### Approvals

Fields:

- id
- material_request_id
- project_manager_id
- shortage_quantity
- approved_quantity
- approval_status
- approval_comment
- approved_at

### ProcurementRecords

Fields:

- id
- material_request_id
- procurement_user_id
- approved_quantity
- vendor_id
- quote_amount
- selected_quote_amount
- po_number
- expected_delivery_date
- procurement_status
- created_at
- updated_at

### Vendors

Fields:

- id
- vendor_name
- contact_person
- phone
- email
- gst_number
- address
- rating
- is_active

### GoodsReceipts

Fields:

- id
- procurement_record_id
- material_request_id
- received_by_store_manager_id
- delivered_quantity
- accepted_quantity
- rejected_quantity
- challan_number
- challan_photo_url
- received_date
- quality_status
- comments

### InventoryLedger

Fields:

- id
- site_id
- material_id
- transaction_type
- quantity
- reference_type
- reference_id
- before_quantity
- after_quantity
- created_by_user_id
- created_at

Transaction types:

- INWARD
- OUTWARD
- ISSUE_TO_SITE
- RETURN
- TRANSFER_IN
- TRANSFER_OUT
- ADJUSTMENT

### Invoices

Fields:

- id
- procurement_record_id
- invoice_number
- invoice_date
- invoice_amount
- matched_status
- payment_status
- finance_comment
- created_at

## 12. Dashboard Cards

### Site Engineer Dashboard Cards

- My total requests
- Pending store check
- Partially issued
- Waiting for approval
- In procurement
- Completed
- Rejected

### Store Manager Dashboard Cards

- Pending stock checks
- Low stock items
- Issued today
- Received today
- Partially issued requests
- Stock value/count

### Project Manager Dashboard Cards

- Pending approvals
- Approved this week
- Rejected this week
- Urgent requests
- Delayed requests
- Site-wise shortage

### Procurement Dashboard Cards

- Approved requests waiting for purchase
- Quotes pending
- PO created
- Delivery delayed
- Delivered this week

### Finance Dashboard Cards

- Invoices pending
- Invoice mismatches
- Payment pending
- Payment processed

### Director/Admin Dashboard Cards

- Total active requests
- Requests pending by stage
- Site-wise delays
- Low stock across sites
- Procurement value
- Vendor delay report
- Monthly material consumption

## 13. Notifications

The app should show notifications inside the app.

Optional later: email or WhatsApp alerts.

Notification examples:

- Site engineer submitted request.
- Store manager issued partial stock.
- Request waiting for project manager approval.
- Project manager approved shortage.
- Procurement created PO.
- Material delivered.
- Invoice mismatch found.
- Request completed.

## 14. Permissions

### Site Engineer

Can create and view own requests only.

### Store Manager

Can view requests for assigned site, check stock, issue material, receive material, and update inventory.

### Project Manager

Can approve/reject shortage requests for assigned projects.

### Procurement

Can act only after project manager approval.

### Finance

Can view PO/GRN/invoice/payment data.

### Director/Admin

Can view and manage everything.

## 15. UI Design Requirements

Design style:

- Clean internal business tool
- Simple dashboard
- Mobile-friendly
- Easy for field users
- Large clear buttons
- Clear status labels
- Minimal colors
- No fancy marketing homepage

Use status colors:

- Grey: Draft or pending
- Blue: In progress
- Green: Approved/completed
- Orange: Waiting/action needed
- Red: Rejected/delayed

Important:

- Do not make it look like a public website.
- Make it look like an internal operations dashboard.
- First screen should be login/signup, not a marketing page.

## 16. Pages To Build

Build these pages:

1. Login
2. Signup with role selection
3. Site Engineer Dashboard
4. Create Material Request
5. My Requests
6. Store Manager Dashboard
7. Pending Stock Checks
8. Inventory List
9. Issue Material
10. Receive Material
11. Project Manager Dashboard
12. Approval Queue
13. Procurement Dashboard
14. Vendor Quote Screen
15. Purchase Order Screen
16. Delivery Tracking
17. Finance Dashboard
18. Invoice Matching
19. Director/Admin Dashboard
20. User Management
21. Project/Site Management
22. Material Master
23. Vendor Master
24. Reports

## 17. Sample Data

Add sample users:

| Name | Email | Role |
|---|---|---|
| Ravi Site Engineer | site@rvr.com | Site Engineer |
| Suresh Store Manager | store@rvr.com | Store Manager |
| Anil Project Manager | manager@rvr.com | Project Manager |
| Priya Procurement | procurement@rvr.com | Procurement Team |
| Kavya Finance | finance@rvr.com | Finance Team |
| Director Admin | admin@rvr.com | Director/Admin |

Use password for all sample users:

password123

Add sample project:

- Project A - Hyderabad Site

Add sample materials:

- Cement, unit kg, available stock 40 kg
- Steel Rods, unit tons, available stock 2 tons
- Diesel, unit liters, available stock 100 liters
- Safety Helmets, unit pieces, available stock 25 pieces
- PVC Pipes, unit pieces, available stock 10 pieces

## 18. Demo Scenario To Include

The app should support this demo:

### Cement Scenario

1. Login as Site Engineer.
2. Create request for 100 kg cement for Project A.
3. Status becomes "Pending Store Check".
4. Login as Store Manager.
5. Open pending request.
6. See available stock: 40 kg.
7. Issue 40 kg from store.
8. System calculates shortage: 60 kg.
9. Request goes to Project Manager.
10. Login as Project Manager.
11. Approve 60 kg.
12. Login as Procurement.
13. Create PO for 60 kg cement.
14. Mark expected delivery date.
15. Login as Store Manager.
16. Receive 60 kg cement.
17. Inventory updates.
18. Login as Director/Admin.
19. See completed request in dashboard.

## 19. Edge Cases

The app should handle these:

### Duplicate Request

If same site requests same material on same day, show warning:

"Similar request already exists. Do you still want to continue?"

### Urgent Request

If priority is urgent, show it at top of store manager and project manager queues.

### Store Has More Than Requested

If store has more stock than requested, fulfill fully from store.

### Store Has Less Than Requested

Issue available stock and send only shortage forward.

### Store Has Zero Stock

Send full request to manager.

### Manager Rejects

Stop procurement and notify site engineer.

### Procurement Delay

If expected delivery date is missed, mark as delayed.

### Partial Delivery

If procurement ordered 60 kg but only 30 kg arrives:

- Store manager receives 30 kg.
- Status becomes "Partially Delivered".
- Remaining 30 kg stays pending.

### Invoice Mismatch

If invoice says 60 kg but received is 50 kg, finance flags mismatch.

## 20. Reports

Build simple reports:

- Requests by status
- Requests by site
- Low stock report
- Procurement delay report
- Material consumption report
- Vendor delivery performance
- Monthly purchase summary

## 21. AI Build Prompt

Copy and paste this prompt into an AI app builder:

```text
Build a role-based internal web app called SiteSupply for a construction company called RVR Projects.

The app manages project-site material requests, stock checking, manager approvals, procurement, goods receipt, inventory, finance matching, and leadership dashboards.

The app must start with login and signup. In signup, the user must choose a role: Site Engineer, Store Manager, Project Manager, Procurement Team, Finance Team, or Director/Admin. After login, redirect each user to a different dashboard based on their role.

Main workflow:
1. Site Engineer creates a material request with project, site, material, quantity, required date, priority, and reason.
2. Request status becomes Pending Store Check.
3. Store Manager checks available stock first.
4. If requested quantity is fully available, Store Manager issues full quantity from inventory and request becomes Fulfilled from Store. It should not go to manager or procurement.
5. If partial stock is available, Store Manager issues available quantity, system calculates shortage, and only shortage quantity goes to Project Manager.
6. If no stock is available, full requested quantity goes to Project Manager.
7. Project Manager approves, rejects, or modifies only shortage quantity.
8. Approved shortage goes to Procurement Team.
9. Procurement adds vendor quote, selects vendor, creates PO, and updates delivery status.
10. Store Manager receives delivered material, uploads challan/photo, and inventory updates.
11. Finance matches PO, goods receipt, invoice, and payment status.
12. Director/Admin sees dashboards across all projects and sites.

Example scenario:
Site Engineer requests 100 kg cement for Project A. Store Manager sees 40 kg cement in stock, issues 40 kg, and system sends only 60 kg shortage to Project Manager. Project Manager approves 60 kg. Procurement creates PO for only 60 kg. Store receives 60 kg and closes the request.

Build role-based pages:
- Login
- Signup with role selection
- Site Engineer Dashboard
- Create Material Request
- My Requests
- Store Manager Dashboard
- Pending Stock Checks
- Inventory
- Issue Material
- Receive Material
- Project Manager Dashboard
- Approval Queue
- Procurement Dashboard
- Vendor Quotes
- Purchase Orders
- Delivery Tracking
- Finance Dashboard
- Invoice Matching
- Director/Admin Dashboard
- User Management
- Project/Site Management
- Material Master
- Vendor Master
- Reports

Use these statuses:
Draft, Pending Store Check, Fulfilled from Store, Partially Issued - Waiting for Approval, No Stock - Waiting for Approval, Rejected by Store, Waiting for Project Manager Approval, Approved for Procurement, Partially Approved for Procurement, Rejected by Project Manager, Procurement Pending, Quote Requested, Quote Received, Vendor Selected, PO Created, Dispatched, Partially Delivered, Delivered, Goods Received, Invoice Pending, Payment Pending, Payment Processed, Completed, Cancelled.

Use sample users:
site@rvr.com password123 role Site Engineer
store@rvr.com password123 role Store Manager
manager@rvr.com password123 role Project Manager
procurement@rvr.com password123 role Procurement Team
finance@rvr.com password123 role Finance Team
admin@rvr.com password123 role Director/Admin

Use sample materials:
Cement with 40 kg stock, Steel Rods with 2 tons stock, Diesel with 100 liters stock, Safety Helmets with 25 pieces stock, PVC Pipes with 10 pieces stock.

Design should be a clean internal operations dashboard, mobile-friendly, simple for field users, with clear status labels and role-based permissions.
```

## 22. What The MVP Must Prove

The MVP must prove:

1. A site engineer can raise a request.
2. Store manager checks stock before manager approval.
3. Existing stock is used first.
4. Only shortage goes for approval.
5. Only approved shortage goes to procurement.
6. Store receipt updates inventory.
7. Every role sees only their own relevant dashboard.
8. Director can see the full picture.

