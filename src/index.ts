import { EventBus } from "./EventBus";

const bus = new EventBus();

console.log("===== on() Example =====");

bus.on("login", (name) => {
    console.log(`Welcome ${name}`);
});

bus.on("login", (name) => {
    console.log(`${name} logged in successfully`);
});

bus.emit("login", "Arosree");

console.log("\n===== off() Example =====");

const logoutListener = (name: string) => {
    console.log(`${name} logged out`);
};

bus.on("logout", logoutListener);

bus.emit("logout", "Arosree");

bus.off("logout", logoutListener);

bus.emit("logout", "Arosree");

console.log("\n===== once() Example =====");

bus.once("signup", (name) => {
    console.log(`${name} signed up successfully`);
});

bus.emit("signup", "Arosree");
bus.emit("signup", "Arosree");
bus.emit("signup", "Arosree");