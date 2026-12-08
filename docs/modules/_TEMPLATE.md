# Mxx — <module name>
Phase: Px

## Owns (entities)
One owner per entity: an entity listed here appears in no other module doc.

## Invariants (must always hold; each has a test named with its ID)
IDs are permanent: never renumber or reuse one. Tests carry the ID: `it('Mxx-I1: …')`.
- **Mxx-I1** …

## Commands to build (writes)
A command leaves this list when it ships. From then on it is in the generated API map.

## Events emitted (outbox)

## Open issues
Unfixed only. Delete a line when it's fixed. None.

## Code
Generated (ADR-021): [public API](../generated/api/mxx-<slug>.md) · [invariant tests](../generated/invariants.md)
