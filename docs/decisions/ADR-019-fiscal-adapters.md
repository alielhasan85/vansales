# ADR-019: Invoice model with pluggable fiscal/e-invoicing adapters
Status: Accepted

**Context:** GCC expansion brings e-invoicing regimes (e.g. Saudi ZATCA) with QR/XML requirements.

**Decision:** Invoice core is country-neutral; country adapter adds fields, signatures, submission, receipt QR.

**Consequences:** Market expansion without touching the sales core.
