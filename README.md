# Purchase Control App

## Overview

**Purchase Control** is a custom Frappe app that implements a Purchase Approval workflow.

All components are bundled inside this app so that after installation, the system works without any manual setup.

---

## What This App Includes

### 1. Custom DocType

**Purchase Approval Request**

Fields:

* Requester
* Total Amount
* Priority
* Status
* Material Request
* Justification
* Approved By

---

### 2. Business Logic

* Approved documents become read-only
* Priority is auto-calculated based on total amount

---

### 3. SQL Query Report

**Report Name:** Approved High-Value Purchases

**Displays:**

* Purchase Approval Request ID
* Requester
* Total Amount
* Approved By
* Approved Date

**Filter:**

* Minimum Amount

---

### 4. Dummy Data (Auto-Created)

On app installation, a dummy approved **Purchase Approval Request** is automatically created using the `after_install` hook.

No manual data entry is required.

---

## Installation Steps

### 1. Get the App

```bash
bench get-app purchase_control
```

Or (local development):

```bash
bench get-app /path/to/purchase_control
```

---

### 2. Install App on Site

```bash
bench --site your_site_name install-app purchase_control
```

---

### 3. Run Migration

```bash
bench migrate
```

---

## Post Installation Checklist

After installation:

* DocType is available
* SQL Report is available
* Permissions are applied
* Dummy data exists

Everything works without manual configuration.

---

## Technical Notes

* Framework: Frappe v15
* Uses fixtures for Reports
* Uses `after_install` hook for dummy data creation

---

## Author

Custom Frappe App – Purchase Control
