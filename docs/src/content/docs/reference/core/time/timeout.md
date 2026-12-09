---
title: Time | timeout
description: Schedule a delayed callback with timeout and receive a cancellable timer handle and a Promise in ZikoJS.
sidebar:
    label: timeout
---

# timeout

The `timeout` function schedules the execution of a callback after a specified delay.

Unlike the native `setTimeout`, it returns an object containing the timer identifier, a cancellation method, and a Promise that resolves when the scheduled timeout completes.

## Import

```js
import { timeout } from 'ziko/time';
```

## Syntax

```ts
timeout(ms: number, fn?: () => any): TimeoutResult
```

## Parameters

| Parameter | Type | Description |
|---|---|---|
| `ms` | `number` | The delay in milliseconds before executing the callback. |
| `fn` | `() => any` (optional) | The callback to execute when the delay expires. |

## Return Value

Returns a `TimeoutResult` object:

| Property | Type | Description |
|---|---|---|
| `id` | `ReturnType<typeof setTimeout>` | The identifier of the scheduled timer. |
| `clear` | `() => void` | Cancels the scheduled timeout. |
| `promise` | `Promise<void>` | Resolves when the timeout callback has completed. |

## Examples

### Basic Usage

```js
const timer = timeout(2000, () => {
    console.log('2 seconds elapsed!');
});
```

### Using the Promise

The returned Promise allows you to use `async/await`:

```js
async function run() {
    console.log('Waiting...');

    await timeout(2000).promise;

    console.log('Done!');
}

run();
```

### Cancelling a Timeout

Use the `clear()` method to cancel a scheduled timeout before it executes.

```js
const timer = timeout(5000, () => {
    console.log('This will not execute if cancelled in time.');
});

// Cancel the timeout
timer.clear();
```

### Combining with Async Operations

```js
async function delayedTask() {
    console.log('Starting task...');

    await timeout(1000).promise;

    console.log('Continuing after one second.');
}

delayedTask();
```

## TypeScript

The function exposes the following TypeScript definitions:

```ts
export interface TimeoutResult {
    id: ReturnType<typeof setTimeout>;
    clear: () => void;
    promise: Promise<void>;
}

export declare function timeout(
    ms: number,
    fn?: () => any
): TimeoutResult;
```

## Notes

- The delay is expressed in milliseconds.
- The callback is optional.
- Calling `clear()` cancels the scheduled timer.
- The Promise resolves after the timeout callback finishes executing.
- The Promise does not reject if the callback throws; a synchronous callback exception prevents the Promise from resolving normally and is reported as an uncaught exception because the Promise executor does not catch it.

## See Also

- [setTimeout()](https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout)
- [clearTimeout()](https://developer.mozilla.org/en-US/docs/Web/API/Window/clearTimeout)
- [Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)