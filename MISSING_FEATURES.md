# Missing Features Analysis

This document lists all features from the comprehensive documentation that are **not yet implemented** in the current system.

---

## 1. Subscription Workflow & State Management

### 1.1 Send Quotation
**Status:** ❌ Not Implemented  
**Purpose:** Send quotation to client via email, changing state from `draft` to `quotation_sent`  
**Location:** Backend Subscription Form View  
**Requirements:**
- "Send" button in draft state
- Email notification to customer
- State transition: `draft` → `quotation_sent`
- Preview button appears after sending

### 1.2 Quotation Preview (Portal View)
**Status:** ❌ Not Implemented  
**Purpose:** Allow customers to view quotation before confirmation  
**Location:** Portal preview link from backend  
**Requirements:**
- Public/portal preview link
- Shows quotation details without login
- Customer can accept/reject

### 1.3 Quotation Expiration Handling
**Status:** ❌ Not Implemented  
**Purpose:** Auto-close quotations that aren't confirmed within validity period  
**Location:** Subscription Form + Quotation Template  
**Requirements:**
- Track expiration date from quotation template validity days
- Background job to auto-close expired quotations
- Display expiration warning in UI

### 1.4 Create Invoice from Subscription
**Status:** ❌ Not Implemented  
**Purpose:** Generate invoice from confirmed subscription  
**Location:** Backend Subscription Form View (after confirmation)  
**Requirements:**
- "Create Invoice" button appears after confirmation
- Redirects to draft invoice page
- Pre-populates invoice with subscription order lines
- Links invoice to subscription (source field)

### 1.5 Renew Subscription
**Status:** ❌ Not Implemented  
**Purpose:** Create new subscription order with same products for renewal  
**Location:** Backend Subscription Form + Portal Order Detail  
**Requirements:**
- "Renew" button on confirmed subscription
- Creates new subscription with `type: renewal`
- Links to parent subscription via `parent_subscription_id`
- Copies all order lines
- Computes new order date and next invoice date
- Shows in history of original subscription

### 1.6 Upsell Subscription
**Status:** ❌ Not Implemented  
**Purpose:** Create new order to upgrade/change subscription products  
**Location:** Backend Subscription Form  
**Requirements:**
- "Upsell" button on confirmed subscription
- Creates new subscription with `type: upsell`
- Links to parent subscription
- Allows modifying products
- Shows in history of original subscription

### 1.7 Cancel/Close Subscription
**Status:** ❌ Not Implemented  
**Purpose:** Cancel or close subscription  
**Location:** Backend Subscription Form + Portal Order Detail  
**Requirements:**
- "Cancel" and "Close" buttons
- State transitions to `cancelled` or `closed`
- Portal shows these buttons only if plan allows (closable flag)

### 1.8 Subscription History Tracking
**Status:** ❌ Not Implemented  
**Purpose:** Track all renewals, upsells related to original subscription  
**Location:** Backend Subscription Form  
**Requirements:**
- "History" button on confirmed subscription
- Shows list of all child subscriptions (renewals, upsells)
- Display count of renewals and upsells
- Link to each related subscription

### 1.9 Order Lines Lock After Confirmation
**Status:** ❌ Not Implemented  
**Purpose:** Prevent editing order lines after subscription is confirmed  
**Location:** Backend Subscription Form  
**Requirements:**
- All order line fields become read-only after confirmation
- Only specific actions allowed (Create Invoice, Renew, etc.)

---

## 2. Invoice Workflow & State Management

### 2.1 Invoice State Machine
**Status:** ❌ Not Implemented  
**Purpose:** Complete invoice lifecycle: Draft → Confirmed → Paid / Cancelled  
**Location:** Backend Invoice Page  
**Requirements:**
- State bar showing: Draft | Confirmed | Paid | Cancelled
- Action buttons change based on state:
  - **Draft:** Confirm, Cancel
  - **Confirmed:** Subscription, Preview, Send, Pay, Print
  - **Cancelled:** Reset to Draft
  - **Paid:** Preview, Print, Download

### 2.2 Confirm Invoice
**Status:** ❌ Not Implemented  
**Purpose:** Confirm draft invoice, lock it for payment  
**Location:** Backend Invoice Page  
**Requirements:**
- "Confirm" button in draft state
- Validates invoice data
- Changes state to `confirmed`
- Invoice becomes immutable (except payment)

### 2.3 Cancel Invoice & Reset to Draft
**Status:** ❌ Not Implemented  
**Purpose:** Cancel invoice or reset cancelled invoice back to draft  
**Location:** Backend Invoice Page  
**Requirements:**
- "Cancel" button in draft/confirmed state
- "Reset to Draft" button in cancelled state
- State transitions: draft/confirmed → cancelled → draft

### 2.4 Pay Invoice (Backend)
**Status:** ❌ Not Implemented  
**Purpose:** Record payment for invoice with payment form  
**Location:** Backend Invoice Page  
**Requirements:**
- "Pay" button in confirmed state
- Payment popup/form with:
  - Payment method (dropdown: Online/Cash)
  - Amount field
  - Payment date field
- Updates invoice state to `paid`
- Records payment details
- Hides Pay button after payment

### 2.5 Send Invoice
**Status:** ❌ Not Implemented  
**Purpose:** Email invoice to customer  
**Location:** Backend Invoice Page  
**Requirements:**
- "Send" button in confirmed state
- Email with invoice PDF attachment
- Notification to customer

### 2.6 Print/Download Invoice PDF
**Status:** ❌ Not Implemented  
**Purpose:** Generate and download invoice as PDF  
**Location:** Backend Invoice Page + Portal Invoice Page  
**Requirements:**
- "Print" / "Download" button
- PDF generation with invoice template
- Company logo, address, invoice details
- Product lines, taxes, totals
- Payment status

### 2.7 Link Back to Subscription
**Status:** ❌ Not Implemented  
**Purpose:** Navigate from invoice to related subscription  
**Location:** Backend Invoice Page  
**Requirements:**
- "Subscription" button (appears after confirmation)
- Links to subscription form view
- Subscription form should hide "Create Invoice" button if invoice already exists

---

## 3. Product Variants & Pricing

### 3.1 Variant Selection Popup in Product Detail
**Status:** ❌ Not Implemented  
**Purpose:** Show variant options in small popup when viewing product  
**Location:** Portal Product Detail Page  
**Requirements:**
- Small popup/modal listing available variants
- Shows attribute name and values
- Displays extra price per variant
- Price automatically adjusts when variant selected
- Example: "Brand: Odoo (+₹20)"

### 3.2 Variant Price Calculation in Cart
**Status:** ❌ Not Implemented  
**Purpose:** Apply variant extra prices to cart items  
**Location:** Cart Service + Cart Page  
**Requirements:**
- Add variant extra price to base sales price
- Display total price including variant
- Show variant details in cart line item

### 3.3 Recurring Price Display in Product Detail
**Status:** ⚠️ Partially Implemented  
**Purpose:** Show pricing for different billing periods  
**Location:** Portal Product Detail Page  
**Requirements:**
- List all available recurring plans with prices
- Display as: "Monthly: ₹1200 (₹1200/month)"
- Display 6 Months: "₹5760 (₹960/month)"
- Display Yearly: "₹10,080 (₹840/month)"
- Highlight savings on longer plans

---

## 4. Discount System

### 4.1 Discount Code Validation in Cart
**Status:** ❌ Not Implemented  
**Purpose:** Allow customers to apply discount codes in cart  
**Location:** Portal Cart Page  
**Requirements:**
- Discount code input field
- "Apply" button
- Validation against discount rules:
  - Check if code exists
  - Check date range (start/end date)
  - Check usage limit
  - Check minimum purchase amount
  - Check minimum quantity
  - Check product applicability
- Display success message: "You have successfully applied"
- Show discount line: "10% on your order → -120 rs"
- Display "Remove" button next to applied discount

### 4.2 Discount Application Logic
**Status:** ❌ Not Implemented  
**Purpose:** Calculate and apply discount to cart  
**Location:** Cart Service  
**Requirements:**
- Calculate discount based on type (percentage vs fixed)
- Apply to specific product or all products
- Respect minimum purchase and quantity rules
- Update cart totals (subtotal, tax, total)

### 4.3 Admin-Only Discount Creation
**Status:** ⚠️ Needs Enforcement  
**Purpose:** Restrict discount creation to admin users only  
**Location:** Backend Discount Page  
**Requirements:**
- Check user role before showing "New" button
- API endpoint validates admin role
- Internal users can view but not create/edit/delete

### 4.4 Discount Usage Tracking
**Status:** ❌ Not Implemented  
**Purpose:** Track discount usage against limit  
**Location:** Discount Model + Cart Service  
**Requirements:**
- Increment `current_usage` when discount applied to order
- Block discount if `current_usage >= max_usage`
- Display usage count in discount list/form

### 4.5 Product-Specific Discounts
**Status:** ❌ Not Implemented  
**Purpose:** Apply discount only to specific products  
**Location:** Discount Form + Cart Validation  
**Requirements:**
- Product selection field (optional)
- If no product selected → applies to all products
- If product selected → applies only to that product
- Validation in cart checks product match

---

## 5. Quotation Templates

### 5.1 Auto-populate from Template
**Status:** ❌ Not Implemented  
**Purpose:** Pre-fill subscription form when template selected  
**Location:** Backend Subscription Form  
**Requirements:**
- When quotation template selected in dropdown:
  - Auto-populate recurring plan
  - Auto-populate product lines (from template lines)
  - Set validity days → expiration date
  - Set last forever / end after values
  - Pre-fill quantities

### 5.2 Template Validity Enforcement
**Status:** ❌ Not Implemented  
**Purpose:** Auto-close quotations that exceed template validity  
**Location:** Subscription Service (background job)  
**Requirements:**
- Calculate expiration date from quotation date + validity days
- Background job checks daily for expired quotations
- Auto-change state to `closed` if not confirmed by expiration

### 5.3 Last Forever Option
**Status:** ❌ Not Implemented  
**Purpose:** Define if subscription should continue indefinitely  
**Location:** Quotation Template Form + Subscription Logic  
**Requirements:**
- Boolean toggle in template
- If true → no end date calculated
- If false → calculate end date from `end_after` value

### 5.4 End After Configuration
**Status:** ❌ Not Implemented  
**Purpose:** Define when subscription ends  
**Location:** Quotation Template Form  
**Requirements:**
- Number input + dropdown (Week/Month/Year)
- Calculate subscription end_date from start_date + end_after

---

## 6. Payment Terms

### 6.1 Early Payment Discount
**Status:** ❌ Not Implemented  
**Purpose:** Offer discount for early payment  
**Location:** Payment Term Form + Invoice Calculation  
**Requirements:**
- Early discount amount field
- Early discount type (percentage/fixed)
- Calculate discount if paid before due date
- Display in invoice

### 6.2 Due Date Calculation
**Status:** ❌ Not Implemented  
**Purpose:** Auto-calculate invoice due date based on payment term  
**Location:** Invoice Creation  
**Requirements:**
- Add `due_days` to invoice_date
- Set as due_date in invoice
- Display in invoice form

---

## 7. Users & Contacts Management

### 7.1 Multiple Contacts Per User
**Status:** ⚠️ Schema Supports, UI Missing  
**Purpose:** One user can have multiple contact records  
**Location:** Users/Contacts Page  
**Requirements:**
- User detail page shows all linked contacts
- Button to add new contact for user
- Contact form links to user_id

### 7.2 Default Contact Creation on Signup
**Status:** ❌ Not Implemented  
**Purpose:** Auto-create contact record when user signs up  
**Location:** Signup Service  
**Requirements:**
- After user creation, create matching contact record
- Link contact to user via `user_id`
- Copy name, email, phone, address

### 7.3 Subscription Count on User Page
**Status:** ❌ Not Implemented  
**Purpose:** Show active subscription count for user  
**Location:** Backend User Detail Page  
**Requirements:**
- Display count of active subscriptions
- Clickable → redirects to subscription list filtered by user
- Update count when subscriptions added/removed

### 7.4 Change Password
**Status:** ❌ Not Implemented  
**Purpose:** Allow users to change their password  
**Location:** User Detail Page + My Profile  
**Requirements:**
- Change password form
- Current password verification
- New password validation
- Confirmation password match

---

## 8. Salesperson Management

### 8.1 Default to Logged-in User
**Status:** ⚠️ Needs Implementation  
**Purpose:** Auto-set salesperson to current user  
**Location:** Subscription Form  
**Requirements:**
- On new subscription creation, default salesperson to `req.user.id`
- Display current user name in salesperson field

### 8.2 Admin-Only Salesperson Change
**Status:** ❌ Not Implemented  
**Purpose:** Only admin can change salesperson  
**Location:** Subscription Form  
**Requirements:**
- Check if current user is admin
- If not admin → salesperson field is read-only
- If admin → salesperson field is editable dropdown

---

## 9. Portal Checkout & Orders

### 9.1 Address Selection in Checkout
**Status:** ❌ Not Implemented  
**Purpose:** Select or add shipping/billing address  
**Location:** Portal Checkout Address Page  
**Requirements:**
- Display saved addresses
- Auto-select default address
- Option to add new address
- Address form: name, street, city, state, zip, country
- Save address for future use

### 9.2 Address Management
**Status:** ❌ Not Implemented  
**Purpose:** Save and manage multiple addresses per user  
**Location:** My Account / Profile  
**Requirements:**
- List all saved addresses
- Add new address
- Edit existing address
- Delete address
- Set default address

### 9.3 Order Confirmation Page
**Status:** ❌ Not Implemented  
**Purpose:** Show order success page after payment  
**Location:** `/shop/order/confirmation/:orderId`  
**Requirements:**
- "Thank you" message
- Order number display (S0001)
- "Your payment has been processed"
- Order summary with products, discount, totals
- Print/Download button

### 9.4 Print/Download Order PDF
**Status:** ❌ Not Implemented  
**Purpose:** Generate order receipt as PDF  
**Location:** Order Confirmation + Order Detail  
**Requirements:**
- PDF generation with order details
- Include products, prices, discount, summary
- Company branding
- Download link

### 9.5 Close/Renew from Portal
**Status:** ❌ Not Implemented  
**Purpose:** Allow customers to close or renew subscriptions  
**Location:** Portal Order Detail Page  
**Requirements:**
- Show "Close" button only if `recurring_plan.closable === true`
- Show "Renew" button only if `recurring_plan.renewable === true`
- Show "Pause" button only if `recurring_plan.pausable === true`
- Call API to perform action
- Update subscription state

### 9.6 Pause Subscription
**Status:** ❌ Not Implemented  
**Purpose:** Temporarily pause subscription  
**Location:** Portal Order Detail  
**Requirements:**
- "Pause" button visible based on plan settings
- State transition to `paused`
- Stop billing during pause
- "Resume" button to restart

---

## 10. Portal Invoice Payment

### 10.1 Pay Invoice from Portal
**Status:** ❌ Not Implemented  
**Purpose:** Allow customers to pay invoice online  
**Location:** Portal Invoice Detail Page  
**Requirements:**
- "Payment" button on unpaid invoices
- Payment gateway integration
- Payment method selection
- Process payment
- Update invoice state to `paid`

### 10.2 Invoice Download from Portal
**Status:** ❌ Not Implemented  
**Purpose:** Download invoice PDF from portal  
**Location:** Portal Invoice Detail Page  
**Requirements:**
- "Download" button
- Generate invoice PDF
- Trigger download

---

## 11. Auto-generated Numbers

### 11.1 Subscription Number Generation
**Status:** ⚠️ Partially Implemented  
**Purpose:** Auto-generate unique subscription numbers  
**Location:** Subscription Service  
**Requirements:**
- Format: `SOxxx` or `Subxxx` (e.g., SO001, Sub001)
- Auto-increment on creation
- Ensure uniqueness
- Cannot be edited by user

### 11.2 Invoice Number Generation
**Status:** ⚠️ Partially Implemented  
**Purpose:** Auto-generate unique invoice numbers  
**Location:** Invoice Service  
**Requirements:**
- Format: `INV/xxxx` (e.g., INV/0015)
- Auto-increment on creation
- Ensure uniqueness
- Cannot be edited by user

---

## 12. Product Images

### 12.1 Multiple Product Images
**Status:** ❌ Not Implemented  
**Purpose:** Upload and display multiple images per product  
**Location:** Product Form + Product Detail  
**Requirements:**
- Image upload field (multiple files)
- Store image URLs/paths
- Display in product form as gallery
- Show in portal product detail

### 12.2 Image Gallery in Product Detail
**Status:** ❌ Not Implemented  
**Purpose:** Show product images with zoom/expand functionality  
**Location:** Portal Product Detail Page  
**Requirements:**
- Display main image (large)
- Show thumbnail images (img1, img2, img3)
- Click thumbnail → switch main image
- Click main image → open in larger modal/zoom view

---

## 13. Navigation & UI Enhancements

### 13.1 Breadcrumbs
**Status:** ❌ Not Implemented  
**Purpose:** Show navigation path in portal  
**Location:** All Portal Pages  
**Requirements:**
- Display breadcrumb trail
- Examples:
  - "All Products > Service > Odoo"
  - "My Orders > Order/S0001"
  - "My Orders > Order/S0001 > Inv/001"
- Clickable links for navigation

### 13.2 Order Summary Box in Checkout
**Status:** ❌ Not Implemented  
**Purpose:** Display order summary on address and payment pages  
**Location:** Checkout Address & Payment Pages  
**Requirements:**
- Sticky sidebar with order summary
- Shows product names and prices
- Shows discount if applied
- Shows subtotal, taxes, total
- Visible on both address and payment steps

---

## 14. Reporting & Analytics

### 14.1 Reporting Dashboard
**Status:** ❌ Not Implemented  
**Purpose:** Display business metrics and analytics  
**Location:** `/backend/reporting`  
**Requirements:**
- Subscription analytics:
  - Active subscriptions count
  - Churned subscriptions
  - Monthly recurring revenue (MRR)
  - Annual recurring revenue (ARR)
  - Customer lifetime value
- Invoice reports:
  - Paid vs unpaid
  - Overdue invoices
  - Revenue by period
- Product performance:
  - Best selling products
  - Revenue by product
- Charts and visualizations

---

## 15. Business Rules Enforcement

### 15.1 Quotation Validity Expiration
**Status:** ❌ Not Implemented  
**Purpose:** Auto-close quotations that aren't confirmed in time  
**Requirements:**
- Background job/cron to check expiration
- Compare current date with expiration date
- Auto-change state to `closed` if expired

### 15.2 Payment Visibility Rules
**Status:** ❌ Not Implemented  
**Purpose:** Hide Pay button if payment already done  
**Location:** Invoice Page  
**Requirements:**
- Check `payment_done` or `state === 'paid'`
- Hide Pay button if already paid
- Show payment details instead

### 15.3 Minimum Purchase & Quantity Rules
**Status:** ❌ Not Implemented  
**Purpose:** Enforce discount minimums  
**Location:** Cart Service  
**Requirements:**
- Validate cart subtotal >= discount.min_purchase
- Validate total quantity >= discount.min_quantity
- Block discount application if rules not met
- Display error message

---

## Summary Statistics

| Category | Total Features | Implemented | Partially Implemented | Not Implemented |
|----------|----------------|-------------|----------------------|-----------------|
| **Subscription Workflow** | 9 | 0 | 0 | 9 |
| **Invoice Workflow** | 7 | 0 | 0 | 7 |
| **Product Variants** | 3 | 0 | 1 | 2 |
| **Discount System** | 5 | 0 | 1 | 4 |
| **Quotation Templates** | 4 | 0 | 0 | 4 |
| **Payment Terms** | 2 | 0 | 0 | 2 |
| **Users/Contacts** | 4 | 0 | 1 | 3 |
| **Salesperson** | 2 | 0 | 1 | 1 |
| **Portal Checkout** | 6 | 0 | 0 | 6 |
| **Portal Invoice** | 2 | 0 | 0 | 2 |
| **Auto Numbers** | 2 | 0 | 2 | 0 |
| **Product Images** | 2 | 0 | 0 | 2 |
| **Navigation/UI** | 2 | 0 | 0 | 2 |
| **Reporting** | 1 | 0 | 0 | 1 |
| **Business Rules** | 3 | 0 | 0 | 3 |
| **TOTAL** | **54** | **0** | **6** | **48** |

---

## Priority Recommendations

### 🔴 Critical (Core Business Flow):
1. Subscription state machine (Send, Confirm, Create Invoice)
2. Invoice state machine (Draft → Confirmed → Paid)
3. Create Invoice from Subscription
4. Discount code validation in cart
5. Order confirmation page

### 🟡 High (Essential Features):
1. Renew/Upsell functionality
2. Product variant selection
3. Print/Download PDF (invoices & orders)
4. Address management in checkout
5. Quotation template auto-populate
6. Payment form in invoice

### 🟢 Medium (Enhanced Functionality):
1. Subscription history tracking
2. Quotation expiration handling
3. Salesperson default/admin-only change
4. Multiple contacts per user
5. Payment terms with early discount
6. Image gallery for products

### 🔵 Low (Nice to Have):
1. Breadcrumbs
2. Reporting dashboard
3. Pause subscription
4. Order summary box in checkout
5. Change password UI

---

## Next Steps

1. **Phase 1 - Critical Flow:**
   - Implement subscription state machine
   - Implement invoice state machine
   - Connect subscription to invoice creation

2. **Phase 2 - Cart & Checkout:**
   - Discount validation in cart
   - Address management
   - Order confirmation page

3. **Phase 3 - Advanced Features:**
   - Renew/Upsell logic
   - History tracking
   - PDF generation

4. **Phase 4 - Polish:**
   - Reporting dashboard
   - UI enhancements
   - Business rule enforcement
