# Bulk Order Quotation System - Implementation Summary

## Overview
A complete bulk order quotation system has been implemented, allowing customers to request quotes for bulk purchases and internal staff to respond with pricing.

## Features Implemented

### 1. Database Schema Changes
- **New Model:** `QuotationRequest` with fields:
  - `user_id`, `contact_id`, `product_id`, `quantity`
  - `requested_price`, `quoted_price`
  - `notes` (customer notes), `admin_notes` (internal notes)
  - `status` (pending, quoted, accepted, rejected, negotiating)
  
- **Product Enhancement:** Added `default_recurring_plan_id` field to link products to subscription types

### 2. Backend API
- **Service Layer:** `/backend/src/services/quotationRequest.service.js`
  - Full CRUD operations with role-based filtering
  - Portal users can only access their own requests
  - Internal/admin users can manage all requests

- **Controller:** `/backend/src/controllers/quotationRequest.controller.js`
  - GET `/api/quotation-requests` - List all (filtered by role)
  - GET `/api/quotation-requests/:id` - Get single request
  - POST `/api/quotation-requests` - Create new request
  - PUT `/api/quotation-requests/:id` - Update request details
  - PATCH `/api/quotation-requests/:id/status` - Update status and pricing
  - DELETE `/api/quotation-requests/:id` - Remove request

- **Validation:** Express-validator rules for all operations

### 3. Frontend Components

#### Portal - Bulk Orders Page (`/portal/bulk-orders`)
**Location:** `src/pages/portal/BulkOrderPage.tsx`

**Features:**
- Request new quotes with:
  - Product selection
  - Quantity input
  - Optional requested price
  - Optional contact selection
  - Customer notes
- View all your quotation requests
- Accept or reject quoted prices
- Status tracking with color-coded badges

#### Backend - Quotation Management (`/backend/quotations`)
**Location:** `src/pages/backend/quotations/QuotationListPage.tsx`

**Features:**
- View all customer quotation requests
- Filter by status (pending, quoted, negotiating, accepted, rejected)
- Send quotes with:
  - Quoted price per unit
  - Internal admin notes
- Edit existing quotes
- See customer details and notes

#### Product Form Enhancement
**Location:** `src/pages/backend/products/ProductFormPage.tsx`

**Added:** Default recurring plan dropdown selection
- Allows admins to link products to specific subscription types
- Optional field displayed after tax selection

### 4. Navigation Updates
- **Backend Sidebar:** Added "Quotations" link (MessageSquare icon)
- **Portal Navbar:** Added "Bulk Orders" link (MessageSquare icon)

### 5. React Hooks & Services
- **Hook:** `src/hooks/useQuotationRequests.ts`
  - Manages quotation request state
  - CRUD operations with error handling
  - Toast notifications
  
- **Service:** `src/services/quotationRequest.service.ts`
  - API communication layer
  - Handles filtering and status updates

## User Workflow

### For Portal Users (Customers):
1. Navigate to "Bulk Orders" in the portal
2. Select a product and enter quantity
3. Optionally provide a target price
4. Add notes for special requirements
5. Submit quote request
6. Wait for internal staff to quote a price
7. Accept, reject, or negotiate the quoted price

### For Internal Staff:
1. Navigate to "Quotations" in backend
2. See all pending quote requests
3. Review customer details, product, quantity, and notes
4. Enter a quoted price per unit
5. Add internal notes for documentation
6. Send quote to customer
7. Track acceptance/rejection status

## Status Flow
```
pending → quoted → accepted ✓
                → rejected ✗
                → negotiating ↻ → quoted
```

## Technical Details

### Database Migration
**File:** `backend/prisma/migrations/20260207_add_quotation_requests/migration.sql`

The migration creates:
- `QuotationRequestStatus` enum
- `quotation_requests` table with proper foreign keys
- `default_recurring_plan_id` column in products table

**To apply the migration:**
```bash
# Inside Docker container
docker-compose exec backend npx prisma migrate deploy

# Or restart backend to auto-apply
docker-compose restart backend
```

### Route Registration
The quotation routes are registered in `backend/src/app.js`:
```javascript
app.use('/api/quotation-requests', quotationRequestRoutes);
```

### Type Definitions
Updated `src/types/index.ts` to include:
- `Product.defaultRecurringPlanId` field
- `QuotationRequest` interface (in hook file)

## Files Created/Modified

### New Files:
- `backend/src/services/quotationRequest.service.js`
- `backend/src/controllers/quotationRequest.controller.js`
- `backend/src/routes/quotationRequest.routes.js`
- `backend/src/validations/quotationRequest.validation.js`
- `backend/prisma/migrations/20260207_add_quotation_requests/migration.sql`
- `src/pages/portal/BulkOrderPage.tsx`
- `src/pages/backend/quotations/QuotationListPage.tsx`
- `src/hooks/useQuotationRequests.ts`
- `src/services/quotationRequest.service.ts`

### Modified Files:
- `backend/prisma/schema.prisma` - Added QuotationRequest model and enum
- `backend/src/app.js` - Registered quotation routes
- `src/App.tsx` - Added routes for bulk orders and quotations
- `src/pages/backend/products/ProductFormPage.tsx` - Added recurring plan selection
- `src/components/layout/BackendNavbar.tsx` - Added Quotations nav item
- `src/components/layout/PortalNavbar.tsx` - Added Bulk Orders nav item
- `src/types/index.ts` - Added defaultRecurringPlanId to Product interface

## Testing Checklist

### Backend API Tests:
- [ ] Portal user can create quotation request
- [ ] Portal user can only see their own requests
- [ ] Internal user can see all requests
- [ ] Internal user can update status to 'quoted' with price
- [ ] Portal user can update status to 'accepted' or 'rejected'
- [ ] Validation prevents invalid data

### Frontend Tests:
- [ ] Portal bulk order form submits successfully
- [ ] Quotation list displays with correct statuses
- [ ] Status badges show correct colors
- [ ] Accept/Reject buttons work for quoted requests
- [ ] Internal quotation dialog sends quotes
- [ ] Product form saves default recurring plan

### Integration Tests:
- [ ] Complete workflow: request → quote → accept
- [ ] Negotiation workflow: request → quote → negotiate → quote → accept
- [ ] Filtering by status works correctly
- [ ] Navigation links work from both layouts

## Docker Rebuild
All changes have been applied with:
```bash
docker-compose down && docker-compose up -d --build
```

## Next Steps
1. Test the complete quotation workflow
2. Customize email notifications (future enhancement)
3. Add pricing history tracking (future enhancement)
4. Implement approval workflow for large quotes (future enhancement)

## Troubleshooting

### Migration Not Applied
If the quotation_requests table doesn't exist:
```bash
docker-compose exec backend npx prisma migrate deploy
# or
docker-compose restart backend
```

### Frontend Cannot Fetch Quotations
- Check backend is running: `docker-compose ps`
- Check backend logs: `docker-compose logs backend`
- Verify route registration in app.js
- Hard refresh browser (Cmd+Shift+R)

### 404 on Quotation Routes
- Ensure app.js includes the route import and registration
- Restart backend container
- Check browser console for CORS errors

## API Documentation

### Create Quotation Request
```http
POST /api/quotation-requests
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": 1,
  "quantity": 100,
  "requestedPrice": 45.00,
  "contactId": 5,
  "notes": "Need delivery by end of month"
}
```

### Send Quote
```http
PATCH /api/quotation-requests/:id/status
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "quoted",
  "quotedPrice": 48.50,
  "adminNotes": "Price includes rush delivery"
}
```

### Accept Quote
```http
PATCH /api/quotation-requests/:id/status
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "accepted"
}
```

---

**Implementation Date:** February 7, 2026  
**Status:** ✅ Backend Complete, ✅ Frontend Complete, ⏳ Testing Pending  
**Docker:** Rebuilt and Ready
