---
title: Time | debounce
description: Delay function execution until a specified period has elapsed without another invocation.
sidebar:
    label: debounce
---

# debounce

The `debounce` utility delays the execution of a function until a specified amount of time has passed without another call.

Each time the returned function is invoked, the previous pending execution is cancelled and the delay starts again. This is useful for handling frequent events such as input changes, window resizing, or search queries.

## Import

```js
import { debounce } from 'ziko/time';
```

## Syntax

```ts
debounce<T extends (...args: any[]) => any>(
    fn: T,
    delay?: number
): (...args: Parameters<T>) => void;
```

## Parameters

| Parameter | Type | Default | Description |
|---|---|---|---|
| `fn` | `T` | — | Function to execute after the delay. |
| `delay` | `number` | `1000` | Time to wait, in milliseconds, after the last invocation. |

## Return value

Returns a new function that accepts the same arguments as `fn`.

The returned function has a `void` return type. It schedules the execution of `fn` rather than executing it immediately.

## Examples

### Basic usage

```js
const log = debounce(() => {
    console.log('Executed!');
}, 500);

// Only one execution occurs if these calls happen
// within the same 500ms interval.
log();
log();
log();
```

### Debouncing input events

```js
const search = debounce((query) => {
    console.log('Searching for:', query);
}, 300);

input.addEventListener('input', (event) => {
    search(event.target.value);
});
```

In this example, the search function runs only after the user stops typing for 300 milliseconds.

### Default delay

```js
const handleResize = debounce(() => {
    console.log('Window resized');
});

window.addEventListener('resize', handleResize);
```

When no delay is provided, `debounce` uses a default delay of **1000 milliseconds**.

## Behavior

- Every invocation clears the previously scheduled timeout.
- The delay restarts after each invocation.
- The original function executes only after the delay passes without another invocation.
- The arguments from the latest invocation are passed to the original function.
- After execution, the internal timeout identifier is reset.

## Notes

- The delay is expressed in milliseconds.
- The returned function does not expose the original function's return value.
- The implementation does not provide a `cancel()` or `flush()` method.
- The original function is invoked with the arguments from the latest call.

## See also

- [`timeout`](../timeout/) — Schedule a function to execute after a delay.
- [`sleep`](../sleep/) — Pause asynchronous execution for a specified duration.
- [`tick`](../tick/) — Execute a function repeatedly at a specified interval.