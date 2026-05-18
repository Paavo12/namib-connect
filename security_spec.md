# security_spec.md

## Data Invariants
1. A Business must have an `ownerId` matching the creator's `uid`.
2. A Service must belong to a valid Business.
3. An Appointment must link a valid Business, Client, and Service.
4. A Review must be linked to a Business and have an `authorId` matching the authenticated user.
5. Users can only modify their own profiles.

## The Dirty Dozen Payloads (Rejection Targets)

1. **Identity Theft (User Profile)**: Attempting to update another user's `role` to 'admin'.
2. **Business Hijack**: Attempting to change the `ownerId` of an existing business.
3. **Shadow Field Injection**: Adding `verified: true` to a business creation payload by a non-admin.
4. **Orphaned Service**: Creating a service for a business that doesn't exist.
5. **Review Spoofing**: Creating a review with an `authorId` that doesn't match the authenticated user.
6. **Appointment Tampering**: A user attempting to read/update an appointment they are not part of (neither host nor client).
7. **Massive Payload**: Attempting to inject a 1MB string into the business `name`.
8. **Invalid ID**: Using special characters or overly long strings as document IDs.
9. **Price Manipulation**: Setting a negative price for a service.
10. **State Shortcutting**: Skipping the 'pending' state of an appointment directly to 'completed' without 'confirmed'. (Though terminal state locking is more standard).
11. **PII Leak**: An unauthenticated user attempting to list all user emails.
12. **Double Booking (Relational Write Gap)**: Creating an appointment without checking if the service exists (Relational Sync).

## Test Runner (Planned)
We will use `firestore.rules.test.ts` to verify these boundaries.
