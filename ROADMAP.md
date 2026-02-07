# Implementation Roadmap

Strategic plan for completing SubTrack to match comprehensive Odoo-like documentation.

---

## 🎯 Vision

Transform SubTrack from a basic subscription management system into a full-featured Odoo-like platform with complete subscription lifecycle, automated billing, discount management, and comprehensive reporting.

---

## 📅 Phase 1: Critical Business Workflows (2-3 weeks)

**Goal:** Enable core subscription-to-invoice flow

### 1.1 Subscription State Machine ⭐⭐⭐
**Priority:** CRITICAL  
**Effort:** 5 days  
**Dependencies:** None

**Tasks:**
- [ ] Add state transitions in backend service
- [ ] Implement "Send Quotation" action (draft → quotation_sent)
- [ ] Implement "Confirm" action (quotation_sent → confirmed)
- [ ] Add state bar UI component
- [ ] Add conditional action buttons based on state
- [ ] Lock order lines after confirmation
- [ ] Add email notification on send

**Acceptance Criteria:**
- User can send quotation to customer
- State changes reflected in UI
- Order lines become read-only after confirm
- Email sent with quotation link

---

### 1.2 Create Invoice from Subscription ⭐⭐⭐
**Priority:** CRITICAL  
**Effort:** 4 days  
**Dependencies:** 1.1 (must be confirmed)

**Tasks:**
- [ ] Add "Create Invoice" button (visible after confirm)
- [ ] Implement invoice creation logic
- [ ] Copy order lines to invoice lines
- [ ] Link invoice to subscription (source field)
- [ ] Set invoice dates (invoice_date, due_date from payment term)
- [ ] Redirect to draft invoice page
- [ ] Hide "Create Invoice" if invoice already exists

**Acceptance Criteria:**
- Button appears only on confirmed subscriptions
- Invoice created with all order line data
- Invoice shows source subscription link
- Can't create duplicate invoices

---

### 1.3 Invoice State Machine ⭐⭐⭐
**Priority:** CRITICAL  
**Effort:** 5 days  
**Dependencies:** None

**Tasks:**
- [ ] Add state transitions (draft → confirmed → paid / cancelled)
- [ ] Implement "Confirm" action
- [ ] Implement "Cancel" action
- [ ] Implement "Reset to Draft" from cancelled
- [ ] Add state bar UI
- [ ] Add conditional action buttons
- [ ] Update invoice totals on state change

**Acceptance Criteria:**
- Draft invoices can be confirmed or cancelled
- Confirmed invoices can be paid or cancelled
- Cancelled invoices can be reset to draft
- State changes logged

---

### 1.4 Payment Processing ⭐⭐⭐
**Priority:** CRITICAL  
**Effort:** 4 days  
**Dependencies:** 1.3

**Tasks:**
- [ ] Create payment form component (method, amount, date)
- [ ] Implement "Pay" action in backend
- [ ] Update invoice state to "paid"
- [ ] Record payment details (method, date, amount)
- [ ] Hide "Pay" button after payment
- [ ] Show payment details in invoice
- [ ] Validate payment amount

**Acceptance Criteria:**
- Payment form shows on confirmed invoices
- Payment recorded with details
- Invoice state changes to paid
- Amount due updated to 0

---

### 1.5 PDF Generation ⭐⭐
**Priority:** HIGH  
**Effort:** 5 days  
**Dependencies:** 1.3

**Tasks:**
- [ ] Install PDF library (pdfkit/puppeteer)
- [ ] Create invoice PDF template
- [ ] Implement PDF generation endpoint
- [ ] Add "Download" button on invoice
- [ ] Add "Print" button with browser print
- [ ] Create order PDF template
- [ ] Add download to order confirmation page

**Acceptance Criteria:**
- Invoice PDF includes logo, details, lines, totals
- Download triggers file save
- Print opens print dialog
- PDF matches invoice data exactly

---

## 📅 Phase 2: E-commerce Completion (2 weeks)

**Goal:** Complete shopping cart to order flow

### 2.1 Discount Code System ⭐⭐⭐
**Priority:** HIGH  
**Effort:** 4 days  
**Dependencies:** None

**Tasks:**
- [ ] Create discount validation endpoint
- [ ] Add discount input field in cart
- [ ] Implement "Apply" button logic
- [ ] Validate discount rules (date, usage, min purchase, quantity, product)
- [ ] Calculate discount amount (percentage/fixed)
- [ ] Show discount line in cart summary
- [ ] Add "Remove" button for discount
- [ ] Track usage count
- [ ] Block discount if limit reached

**Acceptance Criteria:**
- Valid codes apply successfully
- Invalid codes show error message
- Discount appears in cart summary
- Usage increments on order completion
- Limited discounts block after max usage

---

### 2.2 Product Variant Selection ⭐⭐
**Priority:** HIGH  
**Effort:** 3 days  
**Dependencies:** None

**Tasks:**
- [ ] Create variant selection dropdown/modal
- [ ] Display attribute name and values
- [ ] Show extra price per variant
- [ ] Auto-update product price when variant selected
- [ ] Pass variant to cart
- [ ] Display variant in cart line items
- [ ] Include variant extra price in totals

**Acceptance Criteria:**
- Variants shown in product detail
- Price updates with variant selection
- Cart shows selected variant
- Total includes variant extra price

---

### 2.3 Address Management ⭐⭐
**Priority:** HIGH  
**Effort:** 3 days  
**Dependencies:** None

**Tasks:**
- [ ] Create Address model
- [ ] Build address list page
- [ ] Build address form (add/edit)
- [ ] Auto-select default address in checkout
- [ ] Add "use different address" option
- [ ] Save new address during checkout
- [ ] Display saved addresses for selection

**Acceptance Criteria:**
- User can save multiple addresses
- Default address auto-selected
- Can add new address in checkout
- Address saved for future orders

---

### 2.4 Order Confirmation Page ⭐⭐
**Priority:** HIGH  
**Effort:** 2 days  
**Dependencies:** None

**Tasks:**
- [ ] Create order confirmation route
- [ ] Build confirmation page UI
- [ ] Display order number, thank you message
- [ ] Show order summary (products, discount, totals)
- [ ] Add "Print" button
- [ ] Add "Download" button
- [ ] Link to order detail page

**Acceptance Criteria:**
- Page shows after successful payment
- Order number displayed prominently
- Summary matches actual order
- Print/download work

---

### 2.5 Checkout Flow Enhancement ⭐
**Priority:** MEDIUM  
**Effort:** 2 days  
**Dependencies:** 2.3

**Tasks:**
- [ ] Add progress indicator (Order → Address → Payment)
- [ ] Add order summary sidebar (visible on address & payment)
- [ ] Persist cart during checkout steps
- [ ] Add "Back" button on each step
- [ ] Validate address before proceeding to payment

**Acceptance Criteria:**
- Progress bar shows current step
- Summary visible throughout
- Can navigate back/forward
- Data persists between steps

---

## 📅 Phase 3: Advanced Subscription Features (2 weeks)

**Goal:** Complete subscription lifecycle automation

### 3.1 Renew Subscription ⭐⭐⭐
**Priority:** HIGH  
**Effort:** 4 days  
**Dependencies:** 1.1, 1.2

**Tasks:**
- [ ] Add "Renew" button on confirmed subscriptions
- [ ] Create renewal logic (copy to new subscription)
- [ ] Set subscription_type = 'renewal'
- [ ] Link via parent_subscription_id
- [ ] Copy all order lines
- [ ] Calculate new dates (order_date, next_invoice)
- [ ] Create portal "Renew" button (if plan allows)

**Acceptance Criteria:**
- Backend renew creates new subscription
- Links to parent subscription
- All lines copied
- Portal shows renew if plan.renewable = true

---

### 3.2 Upsell Subscription ⭐⭐
**Priority:** MEDIUM  
**Effort:** 3 days  
**Dependencies:** 1.1, 1.2

**Tasks:**
- [ ] Add "Upsell" button on confirmed subscriptions
- [ ] Create upsell logic (copy + allow edits)
- [ ] Set subscription_type = 'upsell'
- [ ] Link via parent_subscription_id
- [ ] Allow modifying order lines
- [ ] Save as draft for editing

**Acceptance Criteria:**
- Creates new subscription
- Pre-fills with original lines
- Lines are editable
- Links to parent

---

### 3.3 Subscription History Tracking ⭐⭐
**Priority:** MEDIUM  
**Effort:** 3 days  
**Dependencies:** 3.1, 3.2

**Tasks:**
- [ ] Add "History" button on confirmed subscriptions
- [ ] Query child subscriptions (where parent_id = current_id)
- [ ] Display list modal/page with renewals and upsells
- [ ] Show count badges (3 renewals, 1 upsell)
- [ ] Link to each child subscription
- [ ] Show dates and status

**Acceptance Criteria:**
- History button shows count
- Modal lists all child subscriptions
- Can navigate to each one
- Shows type (renewal/upsell)

---

### 3.4 Cancel & Close Subscription ⭐⭐
**Priority:** MEDIUM  
**Effort:** 2 days  
**Dependencies:** 1.1

**Tasks:**
- [ ] Add "Cancel" button (backend)
- [ ] Add "Close" button (backend + portal if plan allows)
- [ ] Implement state transition to cancelled/closed
- [ ] Stop future invoicing
- [ ] Add cancellation reason field
- [ ] Show only if plan.closable = true (portal)

**Acceptance Criteria:**
- Cancels subscription in backend
- Closes from portal if allowed
- No more invoices generated
- State updated

---

### 3.5 Quotation Template Auto-Populate ⭐⭐
**Priority:** MEDIUM  
**Effort:** 3 days  
**Dependencies:** None

**Tasks:**
- [ ] On template selection, fetch template data
- [ ] Auto-fill recurring plan
- [ ] Auto-fill product lines from template
- [ ] Calculate expiration date (validity days)
- [ ] Set last_forever / end_after values
- [ ] Populate quantities

**Acceptance Criteria:**
- Selecting template populates all fields
- Product lines match template
- Expiration calculated correctly
- Manual edit still allowed

---

### 3.6 Quotation Expiration Handling ⭐
**Priority:** LOW  
**Effort:** 3 days  
**Dependencies:** 3.5

**Tasks:**
- [ ] Create background job/cron
- [ ] Check quotations daily
- [ ] Compare current date with expiration
- [ ] Auto-close expired quotations
- [ ] Send notification to salesperson
- [ ] Log expiration event

**Acceptance Criteria:**
- Daily check runs automatically
- Expired quotations closed
- Notification sent
- State = closed

---

## 📅 Phase 4: Configuration & Rules (1 week)

**Goal:** Complete configuration modules

### 4.1 Payment Terms with Early Discount ⭐
**Priority:** LOW  
**Effort:** 2 days  
**Dependencies:** None

**Tasks:**
- [ ] Add due_days calculation on invoice
- [ ] Add early_discount fields to payment term
- [ ] Calculate discount if paid early
- [ ] Apply discount on invoice payment
- [ ] Display discount in payment form

**Acceptance Criteria:**
- Due date calculated from term
- Early payment shows discount
- Discount applied on pay

---

### 4.2 Admin-Only Discount Creation ⭐⭐
**Priority:** HIGH  
**Effort:** 1 day  
**Dependencies:** None

**Tasks:**
- [ ] Check user role in discount routes
- [ ] Hide "New" button for non-admin
- [ ] Block API calls if not admin
- [ ] Show read-only view for internal

**Acceptance Criteria:**
- Only admin can create/edit/delete
- Internal users see but can't modify

---

### 4.3 Salesperson Auto-Fill & Restriction ⭐
**Priority:** MEDIUM  
**Effort:** 2 days  
**Dependencies:** None

**Tasks:**
- [ ] Default salesperson to req.user.id
- [ ] Check role before allowing change
- [ ] Make field read-only if not admin
- [ ] Display current user name

**Acceptance Criteria:**
- Defaults to logged-in user
- Only admin can change
- Non-admin see read-only field

---

## 📅 Phase 5: Users & Multi-Contact (4 days)

**Goal:** Complete user/contact relationship

### 5.1 Multiple Contacts Per User ⭐
**Priority:** MEDIUM  
**Effort:** 2 days  
**Dependencies:** None

**Tasks:**
- [ ] Display contacts list on user detail
- [ ] Add "New Contact" button
- [ ] Create contact form with user_id link
- [ ] Show all contacts in table
- [ ] Link contacts to subscriptions

**Acceptance Criteria:**
- User page shows all contacts
- Can add new contact
- Contact links to user

---

### 5.2 Default Contact on Signup ⭐
**Priority:** LOW  
**Effort:** 1 day  
**Dependencies:** None

**Tasks:**
- [ ] After user creation, create contact
- [ ] Copy user data to contact
- [ ] Link via user_id
- [ ] Mark as default

**Acceptance Criteria:**
- Signup creates user + contact
- Contact data matches user

---

### 5.3 Subscription Count & Filter ⭐
**Priority:** LOW  
**Effort:** 1 day  
**Dependencies:** None

**Tasks:**
- [ ] Count active subscriptions per user
- [ ] Display count on user detail
- [ ] Make count clickable
- [ ] Filter subscription list by user

**Acceptance Criteria:**
- Count shown on user page
- Click navigates to filtered list

---

## 📅 Phase 6: UI/UX Polish (3 days)

**Goal:** Better user experience

### 6.1 Product Image Gallery ⭐
**Priority:** LOW  
**Effort:** 2 days  
**Dependencies:** None

**Tasks:**
- [ ] Add image upload to product form
- [ ] Store multiple images
- [ ] Display thumbnail gallery
- [ ] Click to view large image
- [ ] Modal/lightbox for zoom

**Acceptance Criteria:**
- Can upload multiple images
- Thumbnails shown in detail page
- Click opens large view

---

### 6.2 Breadcrumbs Navigation ⭐
**Priority:** LOW  
**Effort:** 1 day  
**Dependencies:** None

**Tasks:**
- [ ] Create breadcrumb component
- [ ] Add to all portal pages
- [ ] Generate from route path
- [ ] Make links clickable

**Acceptance Criteria:**
- Breadcrumbs on all pages
- Shows current path
- Links work

---

## 📅 Phase 7: Reporting & Analytics (1 week)

**Goal:** Business intelligence dashboard

### 7.1 Reporting Dashboard ⭐⭐
**Priority:** MEDIUM  
**Effort:** 5 days  
**Dependencies:** None

**Tasks:**
- [ ] Design dashboard layout
- [ ] Create KPI cards (MRR, ARR, active subs, churn)
- [ ] Build subscription analytics chart
- [ ] Build revenue chart
- [ ] Build product performance chart
- [ ] Add date range filter
- [ ] Add export to CSV

**Acceptance Criteria:**
- Dashboard shows key metrics
- Charts are interactive
- Date filter works
- Can export data

---

## 📊 Effort Summary

| Phase | Duration | Priority | Dependencies |
|-------|----------|----------|--------------|
| Phase 1: Workflows | 2-3 weeks | CRITICAL | None |
| Phase 2: E-commerce | 2 weeks | HIGH | Phase 1 |
| Phase 3: Subscriptions | 2 weeks | HIGH | Phase 1, 2 |
| Phase 4: Configuration | 1 week | MEDIUM | Phase 1 |
| Phase 5: Users | 4 days | MEDIUM | None |
| Phase 6: UI/UX | 3 days | LOW | All phases |
| Phase 7: Reporting | 1 week | MEDIUM | Phase 1, 3 |
| **TOTAL** | **8-10 weeks** | | |

---

## 🎯 Success Metrics

### Phase 1 Success:
- ✅ Can create quotation → send → confirm → invoice → pay
- ✅ Complete invoice lifecycle tested
- ✅ PDFs generated for download

### Phase 2 Success:
- ✅ Can shop → add to cart → apply discount → checkout → order
- ✅ Variants work correctly
- ✅ Address saved

### Phase 3 Success:
- ✅ Can renew subscription
- ✅ Can upsell subscription
- ✅ History tracked correctly

### Phase 7 Success:
- ✅ Dashboard shows real data
- ✅ All charts functional
- ✅ Export works

---

## 🚀 Quick Wins (Can be done immediately)

1. **Admin-only discount** - 1 day, high impact
2. **Salesperson default** - 2 days, good UX
3. **Order confirmation page** - 2 days, completes checkout
4. **Breadcrumbs** - 1 day, better navigation
5. **Change password** - 2 days, user requested

---

## 📝 Development Best Practices

### For Each Feature:
1. ✅ Write API endpoint
2. ✅ Add validation
3. ✅ Create service method
4. ✅ Build UI component
5. ✅ Add tests (if time permits)
6. ✅ Update documentation
7. ✅ Docker rebuild & test

### Code Quality:
- TypeScript for type safety
- Zod/express-validator for validation
- Error handling with try-catch
- Toast notifications for user feedback
- Loading states for async operations

---

**Last Updated:** February 7, 2026  
**Status:** Active Development  
**Current Phase:** Phase 1 (Workflows)
