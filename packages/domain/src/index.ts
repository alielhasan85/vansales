// The business rules of the whole app, written once and used by both the server and the salesman's
// phone, so the two always reach the same answer. Nothing in here touches a database, the network or
// the clock: everything it needs is handed to it.

export * from './money';
export * from './ids';
export * from './time';
