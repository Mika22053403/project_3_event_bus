import { EventBus } from "../src/EventBus";

describe("EventBus", () => {

    test("should call listener when event is emitted", () => {
        const bus = new EventBus();

        const listener = jest.fn();

        bus.on("login", listener);
        bus.emit("login");

        expect(listener).toHaveBeenCalledTimes(1);
    });

    test("should pass arguments to listeners", () => {
        const bus = new EventBus();

        const listener = jest.fn();

        bus.on("login", listener);
        bus.emit("login", "Arosree");

        expect(listener).toHaveBeenCalledWith("Arosree");
    });

    test("should remove listener using off()", () => {
        const bus = new EventBus();

        const listener = jest.fn();

        bus.on("login", listener);
        bus.off("login", listener);

        bus.emit("login");

        expect(listener).not.toHaveBeenCalled();
    });

    test("should execute listener only once", () => {
        const bus = new EventBus();

        const listener = jest.fn();

        bus.once("login", listener);

        bus.emit("login");
        bus.emit("login");
        bus.emit("login");

        expect(listener).toHaveBeenCalledTimes(1);
    });

    test("should support multiple listeners", () => {
        const bus = new EventBus();

        const listener1 = jest.fn();
        const listener2 = jest.fn();

        bus.on("login", listener1);
        bus.on("login", listener2);

        bus.emit("login");

        expect(listener1).toHaveBeenCalled();
        expect(listener2).toHaveBeenCalled();
    });

    test("should not throw when emitting an unknown event", () => {
        const bus = new EventBus();

        expect(() => {
            bus.emit("unknown");
        }).not.toThrow();
    });

});