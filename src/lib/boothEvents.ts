import { EventEmitter } from "node:events";

const globalForEvents = globalThis as unknown as { boothEvents?: EventEmitter };

export const boothEvents: EventEmitter =
    globalForEvents.boothEvents ??
    (globalForEvents.boothEvents = new EventEmitter());