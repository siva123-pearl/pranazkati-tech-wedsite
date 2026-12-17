# Security Specification: Pranazakti Technology Firestore Rules

## 1. Data Invariants
1. Default-deny catch-all blocks access to any undefined path (`match /{document=**} { allow read, write: if false; }`).
2. `enquiries` contain PII (`name`, `email`, `phone`, `message`); only verified admins (`isAdmin()`) may `get`, `list`, `update`, or `delete` enquiries. Public visitors may only `create` an enquiry with `status == 'new'`, `createdAt == request.time`, strict field key allowlisting, and email/length validation.
3. `portfolio_projects`, `cms_services`, and `articles` allow public `get`/`list` ONLY when `resource.data.published == true`. Unpublished drafts are accessible only to `isAdmin()`.
4. `site_settings` allows public `get` ONLY for document ID `'public_profile'`. All mutations and `list` queries require `isAdmin()`.
5. `admins` collection cannot be self-assigned by non-admin users; only the verified bootstrap super-admin (`gvelvel78@gmail.com` with `email_verified == true`) or existing admins can manage `admins`.
6. Every document ID on single-doc operations is validated with `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars).
7. Every write operation validates all field types, bounded array lengths (`<= 10`), string length boundaries, and server timestamps (`request.time`), and enforces immutable `createdAt` and `authorUid` on updates.
8. `employees` contains private HR details (`email`, `phone`, `joiningDate`, `employeeCode`); only verified admins (`isAdmin()`) may `get`, `list`, `create`, `update`, or `delete` employee documents.
9. `team_members` is a split public showcase collection containing strictly non-PII profile fields (`fullName`, `designation`, `department`, `bio`, `photoUrl`, `sortOrder`, `published`) readable publicly only when `published == true`.

## 2. Dirty Dozen Payloads (Must All Return PERMISSION_DENIED)
1. **Unauthenticated Admin Read on Enquiries**: Unauthenticated user runs `list` or `get` on `/enquiries`.
2. **Non-Admin Signed-In PII Read**: Signed-in non-admin user attempts `get` on `/enquiries/{id}` or `/employees/{id}`.
3. **Shadow Status Injection on Enquiry Create**: Public visitor creates enquiry with `status: 'responded'` instead of `'new'`.
4. **Ghost Field Injection on Enquiry Create**: Public visitor creates enquiry with extra field `isAdmin: true`.
5. **Backdated Timestamp Spoof on Enquiry Create**: Public visitor sets `createdAt` to a client-chosen past timestamp instead of `request.time`.
6. **Resource Exhaustion / 1MB String Poisoning**: Public visitor submits a 50,000-char `message` or invalid long doc ID `enquiryId` (>128 chars).
7. **Unverified Admin Email Spoof**: User with email `gvelvel78@gmail.com` but `email_verified: false` attempts admin write on `/portfolio_projects/{id}` or `/employees/{id}`.
8. **Draft Scrape via List Query**: Public visitor queries `/portfolio_projects` or `/team_members` without `published == true` filter (attempts to list unpublished items).
9. **Privilege Escalation on Admins**: Non-admin authenticated user attempts to write `/admins/{theirUid}` with `role: 'admin'`.
10. **Immutable CreatedAt Tampering**: Admin or user attempts to modify `createdAt` during an `update` on `/portfolio_projects/{id}` or `/employees/{id}`.
11. **Unbounded Array Injection**: Attempting to write `deliverables` with 25 items (`> 10`) on `/portfolio_projects/{id}`.
12. **Employee PII Leakage in Public Team Card**: Attempting to write `email` or `phone` into `/team_members/{id}` or list `/employees`.
