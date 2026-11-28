# Owner Verification Checklist (`/VERIFY.md`)

Please review and confirm the following items found during the codebase audit:

1. **Fleet Size Discrepancy**:
   - Homepage & Footer state **500+ Vehicles**, whereas the original About page mentioned **"more than 50 premium vehicles"**. Please confirm which figure should be used everywhere.

2. **Office Location**:
   - Company Overview lists **Vasant Kunj, New Delhi**, while the Head Office is in **Rajnagar, Ghaziabad**. Please confirm if both should be listed in Company Overview.

3. **Brand Naming**:
   - Copy varies between **AST Solutions**, **AST Cab Service**, **AstCab.com**, and **astcab.com**. Please confirm the preferred primary brand name.

4. **Per-KM Pricing & Claims**:
   - Verify current per-KM rates on `/cars` (₹11–₹19/KM), `/tempo` (₹24–₹36/KM + driver allowance), and `/urbania` (₹35–₹40/KM + driver allowance).
   - Verify the Force Urbania **"Mercedes-derived powertrain"** claim.

5. **Support Response Time**:
   - Contact copy mentions **"within 24 hours"** alongside **"24/7 support"**. Please confirm preferred SLA wording.

6. **Malformed Branch Email**:
   - `info.astcabdelhi.com` is missing an `@` symbol (rendered as plain text in Footer and Contact). Please provide the valid email address.

7. **Missing Photography**:
   - `/tempo`: 20-seater and 26-seater currently share `/images/4.png`. Provide a distinct photo for one of them.
   - `/blogs`: Currently using temporary fleet covers (`/images/gallery/46.webp`, `34.webp`, `32.webp`). Provide dedicated editorial photography if desired.
   - Blog category chips: Suggested categories are **Group Travel**, **Destinations**, and **Buying Guide**—please confirm before enabling.

8. **Social Media URLs**:
   - Social links in `src/lib/site-config.ts` are currently empty (icons hidden). Provide real profile URLs to display them.
