---
title: Time | tick
description: Create and control repeated timer executions with configurable intervals, execution limits, and lifecycle methods in ZikoJS.
sidebar:
    label: tick
---

# tick

The `tick` utility provides a controllable mechanism for executing a callback repeatedly at a specified time interval.

Unlike the native `setInterval`, ZikoJS provides a dedicated `Tick` class that encapsulates the timer's state, execution count, and lifecycle methods.

Each tick invokes the supplied callback with the `Tick` instance as an argument, allowing the callback to inspect the timer, access its current frame, or stop execution programmatically.

## Import

```js
import { tick, Tick } from 'ziko/time';
```

## Syntax

```ts
tick(
    fn: (self: Tick) => void,
    ms: number,
    count?: number,
    start?: boolean
): Tick;
```

## Parameters

| Parameter | Type | Default | Description |
|---|---|---|---|
| `fn` | `(self: Tick) => void` | — | Callback executed on every tick. Receives the `Tick` instance. |
| `ms` | `number` | — | Interval between executions, in milliseconds. |
| `count` | `number` | `Infinity` | Maximum number of callback executions. |
| `start` | `boolean` | `true` | Whether to start the timer immediately. |

## Return Value

Returns a `Tick` instance exposing the following properties and methods.

### Properties

| Property | Type | Description |
|---|---|---|
| `ms` | `number` | Configured interval in milliseconds. |
| `fn` | `(self: Tick) => void` | Callback executed on each tick. |
| `count` | `number` | Maximum number of executions. |
| `frame` | `number` | Current execution counter, starting at `1`. |
| `id` | `ReturnType<typeof setInterval> \| null` | Native interval identifier, or `null` when stopped. |
| `running` | `boolean` | Indicates whether the timer is currently running. |

### Methods

| Method | Return type | Description |
|---|---|---|
| `start()` | `this` | Starts or restarts the timer. |
| `stop()` | `this` | Stops the timer. |
| `isRunning()` | `boolean` | Returns whether the timer is active. |

## Examples

### Basic Usage

Create a timer that executes a callback every second.

```js
const timer = tick((self) => {
    console.log('Tick!', self.frame);
}, 1000);
```

The timer starts automatically and continues executing indefinitely by default.

### Limiting Executions

The `count` parameter specifies the maximum number of callback executions.

```js
const timer = tick((self) => {
    console.log(`Execution ${self.frame}`);
}, 1000, 5);
```

This timer executes the callback five times before stopping automatically.

### Controlling the Timer

You can manually control execution using the `start()` and `stop()` methods.

```js
const timer = tick(() => {
    console.log('Running...');
}, 1000, Infinity, false);

// Start the timer
timer.start();

// Stop the timer
timer.stop();

// Start it again
timer.start();
```

Passing `false` as the fourth argument prevents automatic startup.

### Checking Timer State

Use `isRunning()` or access the `running` property to determine whether the timer is active.

```js
const timer = tick(() => {
    console.log('Tick');
}, 1000);

console.log(timer.isRunning()); // true

timer.stop();

console.log(timer.isRunning()); // false
```

### Stopping from Within the Callback

Since the callback receives the `Tick` instance, it can control its own execution.

```js
const timer = tick((self) => {
    console.log(`Frame: ${self.frame}`);

    if (self.frame === 3) {
        self.stop();
    }
}, 1000);
```

This stops the timer after its third callback execution.

### Method Chaining

The `start()` and `stop()` methods return the current instance, allowing method chaining.

```js
const timer = tick(() => {
    console.log('Tick');
}, 1000, Infinity, false);

timer
    .start()
    .stop()
    .start();
```

## Using the Tick Class Directly

The `Tick` class can also be instantiated directly when more explicit control over timer initialization is needed.

```js
const timer = new Tick(
    (self) => {
        console.log(`Frame: ${self.frame}`);
    },
    1000,
    5,
    true
);
```

Unlike the `tick()` factory function, the constructor does not start automatically unless its fourth argument is truthy.

## TypeScript

The TypeScript declarations are:

```ts
export declare class Tick {
    ms: number;
    fn: (self: Tick) => void;
    count: number;
    frame: number;
    id: ReturnType<typeof setInterval> | null;
    running: boolean;

    constructor(
        fn: (self: Tick) => void,
        ms: number,
        count?: number,
        start?: boolean
    );

    start(): this;
    stop(): this;
    isRunning(): boolean;
}

export declare function tick(
    fn: (self: Tick) => void,
    ms: number,
    count?: number,
    start?: boolean
): Tick;
```

## Notes

- The interval is expressed in milliseconds.
- The callback executes at most `count` times.
- The default execution limit is `Infinity`.
- The factory function starts the timer automatically by default.
- The `Tick` constructor does not start automatically by default.
- Calling `start()` on an already running timer does not create another interval.
- Calling `stop()` clears the active interval.
- Restarting a stopped timer resets `frame` to `1`.
- `stop()` does not reset the execution counter.
- When the execution limit is reached, the timer stops automatically.
- The callback receives the `Tick` instance, providing access to its state and control methods.

## See Also

- [setInterval()](https://developer.mozilla.org/en-US/docs/Web/API/Window/setInterval)
- [clearInterval()](https://developer.mozilla.org/en-US/docs/Web/API/Window/clearInterval)
- [timeout](./timeout)