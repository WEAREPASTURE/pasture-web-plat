# Trader Dashboard TODO List

## Priority 1: Backend Data Integration

### 1. Product Management
- [x] Create Firestore service for products
- [x] Implement save product to Firestore
- [x] Implement load products from Firestore (filtered by trader)
- [x] Add image upload to Firebase Storage
- [x] Implement edit product functionality
- [x] Implement delete product functionality
- [x] Add product validation

### 2. Orders Management
- [x] Create Firestore service for orders
- [x] Implement load orders from Firestore (filtered by trader)
- [x] Implement update order status
- [x] Create order details view
- [x] Add order filtering by status

### 3. Analytics
- [x] Implement real analytics from Firestore
- [x] Calculate total revenue from orders
- [x] Calculate total orders
- [x] Calculate average order value
- [ ] Add sales chart (optional: use chart library)
- [x] Implement time range filtering

### 4. Shipping Profiles
- [x] Implement save shipping profiles to Firestore
- [x] Implement load shipping profiles from Firestore
- [x] Implement edit shipping profile
- [x] Implement delete shipping profile
- [x] Add shipping profile validation

### 5. Shop Customization
- [x] Implement save customization to Firestore
- [x] Implement load customization from Firestore
- [x] Add publish functionality
- [ ] Create live shop preview

### 6. Logo Upload
- [ ] Implement Firebase Storage for logo upload
- [ ] Save logo URL to user profile in Firestore
- [ ] Display uploaded logo in sidebar

## ✅ Completed Tasks Summary
### Sections 1-5 Complete:
- ✅ Product Management (7/7 tasks)
- ✅ Orders Management (5/5 tasks)  
- ✅ Analytics (5/6 tasks - chart pending)
- ✅ Shipping Profiles (5/5 tasks)
- ✅ Shop Customization (3/4 tasks - live preview pending)

## Priority 2: Missing Pages

### 7. Account & Payments Page
- [ ] Create `/trader/account` page
- [ ] Display Stripe Connect account status
- [ ] Link to Stripe dashboard
- [ ] Show payment settings

### 8. Shop Setup/Onboarding
- [ ] Create `/trader/onboarding` page
- [ ] Add shop configuration flow
- [ ] Add Stripe account setup

### 9. Product Edit Page
- [x] Create `/trader/products/[id]/edit` page
- [x] Load product data
- [x] Pre-fill form
- [x] Handle update

## Priority 3: Enhancements

### 10. Dashboard Metrics
- [ ] Calculate real total products
- [ ] Calculate real active orders
- [ ] Calculate real revenue
- [ ] Add recent activity widget

### 11. Product Images
- [ ] Add multi-image upload
- [ ] Create image gallery component
- [ ] Add image reordering

### 12. Order Details
- [x] Create order details modal/page
- [ ] Add print invoice functionality
- [ ] Add mark as shipped button (in order details page)
- [ ] Add tracking number field (in order details page)

### 13. Dashboard Navigation Fix
- [x] Fix syntax error in products/new/page.tsx

## Notes
- All TODO items are tracked in this file
- Check off items as they are completed
- Update this file as tasks are finished
