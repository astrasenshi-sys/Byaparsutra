# Security Specification — BYAPARSUTRA Owner Inquiry Inbox

## 1. Data Invariants
- All collections default to deny read and write (`match /{document=**} { allow read, write: if false; }`).
- Customer inquiries in `/inquiries/{inquiryId}` allow public `create` ONLY when:
  - Document ID passes `isValidId(inquiryId)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars).
  - Payload contains strictly the 13 schema keys (no shadow or ghost fields).
  - `status` is strictly `'new'` on creation.
  - `createdAt == request.time` and `updatedAt == request.time` (server timestamps only).
  - Every string satisfies strict type, minimum, maximum length, and email regex bounds.
- PII Isolation: Zero public `get` or `list` access. Only the verified owner (`email_verified == true` and `email == 'astrasenshi@gmail.com'`) can `get`, `list`, `update`, or `delete`.
- Update Isolation: Only the verified owner can update, and ONLY `status` (`new` | `reviewed` | `resolved`) and `updatedAt` (`request.time`) may change; all customer fields and `createdAt` remain immutable.

## 2. Adversarial "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. **Unauthenticated `list` / `get`** on `/inquiries` -> Denied (`!isOwner()`).
2. **Non-owner signed-in user `list` / `get`** (`other@gmail.com`) -> Denied (`email != 'astrasenshi@gmail.com'`).
3. **Unverified email spoofing** (`email == 'astrasenshi@gmail.com'`, `email_verified: false`) -> Denied (`email_verified == true` required).
4. **Shadow/Ghost field injection** (`isAdmin: true` or `extra: 1` on `create`) -> Denied (`keys().hasOnly(...)`).
5. **Pre-marked status spoofing** (`status: 'resolved'` on `create`) -> Denied (`status == 'new'` required).
6. **Client-forged timestamp** (`createdAt: new Date(0)` instead of `request.time`) -> Denied (`createdAt == request.time`).
7. **Oversized message DoS / Denial-of-Wallet** (`message.length > 2500`) -> Denied (`size() <= 2500`).
8. **Malformed document ID poisoning** (`inquiryId = "../admin"` or 500-char ID) -> Denied (`isValidId(inquiryId)`).
9. **Invalid source enum** (`source: 'admin_override'`) -> Denied (`source in ['contact', 'pricing', 'support']`).
10. **Invalid email format** (`email: 'not-an-email'`) -> Denied (`matches(...)`).
11. **Public user `update` or `delete`** on existing inquiry -> Denied (`isOwner()` required).
12. **Owner tampering immutable customer fields on `update`** (`affectedKeys` includes `message` or `createdAt`) -> Denied (`affectedKeys().hasOnly(['status', 'updatedAt'])`).
