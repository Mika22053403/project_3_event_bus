import type { Listener } from "./types";

export class EventBus {

    // Stores event names and their corresponding listeners
    private events: Map<string, Listener[]> = new Map();

    // Register a listener for an event
    on(event: string, listener: Listener): void {

        if (!this.events.has(event)) {
            this.events.set(event, []);
        }

        this.events.get(event)!.push(listener);
    }

    // Trigger an event and execute all its listeners
    emit(event: string, ...args: any[]): void {

        if (!this.events.has(event)) {
            return;
        }

        const listeners = this.events.get(event)!;

        for (const listener of listeners) {
            listener(...args);
        }
    }

    // Remove a listener from an event
    off(event: string, listener: Listener): void {

        if (!this.events.has(event)) {
            return;
        }

        const listeners = this.events.get(event)!;

        const updatedListeners = listeners.filter(
            (currentListener) => currentListener !== listener
        );

        this.events.set(event, updatedListeners);
    }

    // Register a listener that runs only once
    once(event: string, listener: Listener): void {

        const wrapper: Listener = (...args: any[]) => {

            listener(...args);

            this.off(event, wrapper);
        };

        this.on(event, wrapper);
    }
}