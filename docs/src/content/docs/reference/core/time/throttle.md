---
title: Time | throttle
description: Limit how frequently a function can execute by enforcing a minimum interval between calls.
sidebar:
    label: throttle
---

# throttle

The `throttle` utility limits how frequently a function can execute. It ensures that the function is called at most once during each specified time interval.

Unlike `debounce`, which waits until calls stop, `throttle` allows the function to execute immediately when the delay condition is satisfied. Calls made too soon after the previous execution are ignored.

## Import

```js
import { throttle } from 'ziko/time';
```

## Syntax

```ts
throttle<T extends (...args: any[]) => any>(
    fn: T,
    delay: number
): (...args: Parameters<T>) => void;
```

## Parameters

| Parameter | Type | Description |
|---|---|---|
| `fn` | `T` | Function to execute. |
| `delay` | `number` | Minimum interval between executions, in milliseconds. |

## Return value

Returns a new function that accepts the same arguments as `fn`.

The returned function has a `void` return type. Calls that occur before the required interval has elapsed are ignored.

## Examples

### Basic usage

```js
const log = throttle(() => {
    console.log('Executed!');
}, 1000);

log(); // Executes immediately.
log(); // Ignored.
log(); // Ignored.

// Calls after the 1000ms interval can execute again.
```

### Throttling scroll events

```js
const handleScroll = throttle(() => {
    console.log('Scroll position:', window.scrollY);
}, 200);

window.addEventListener('scroll', handleScroll);
```

This limits the execution of `handleScroll` to at most once every 200 milliseconds.

### Throttling resize events

```js
const handleResize = throttle(() => {
    console.log('Window resized');
}, 500);

window.addEventListener('resize', handleResize);
```

## Behavior

- The first invocation executes immediately.
- The execution time is measured using `performance.now()`.
- If the elapsed time since the previous execution is less than `delay`, the invocation is ignored.
- Once the delay has elapsed, the next invocation can execute.
- The arguments from the invocation that passes the timing condition are forwarded to `fn`.

## Notes

- The delay is expressed in milliseconds.
- Throttling is based on elapsed time, not on a scheduled timer.
- Calls ignored during the delay are not queued or executed later.
- The implementation does not provide `cancel()` or `flush()` methods.
- The original function's return value is not returned by the throttled function.
- This implementation uses `performance.now()` for monotonic time measurement.

## debounce vs. throttle

| Utility | Execution behavior |
|---|---|
| `debounce` | Executes after calls stop for the specified delay. |
| `throttle` | Executes immediately when allowed, ignoring calls made too soon. |

## See also

- [`debounce`](../debounce/) — Delay execution until calls stop.
- [`timeout`](../timeout/) — Schedule a function to execute after a delay.
- [`tick`](../tick/) — Execute a function repeatedly at a specified interval.