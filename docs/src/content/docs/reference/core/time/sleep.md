---
title: API | sleep
description: Pause asynchronous execution for a specified duration using a Promise-based delay utility in ZikoJS.
sidebar:
    label: sleep
---

# sleep

The `sleep` function creates a Promise that resolves after a specified delay.

It provides a simple way to introduce pauses into asynchronous workflows using `async/await`, without manually creating Promises or managing timers.

## Import

```js
import { sleep } from 'ziko/time';
```

## Syntax

```ts
sleep(ms: number): Promise<void>
```

## Parameters

| Parameter | Type | Description |
|---|---|---|
| `ms` | `number` | The delay in milliseconds before the Promise resolves. |

## Return Value

Returns a `Promise<void>` that resolves after the specified delay.

## Examples

### Basic Usage

```js
await sleep(1000);

console.log('One second elapsed!');
```

### Using Async/Await

```js
async function run() {
    console.log('Starting...');

    await sleep(2000);

    console.log('Continuing after two seconds.');
}

run();
```

### Sequential Delays

Multiple `sleep` calls can be combined to introduce pauses between operations.

```js
async function sequence() {
    console.log('Step 1');

    await sleep(1000);

    console.log('Step 2');

    await sleep(1000);

    console.log('Step 3');
}

sequence();
```

### Creating a Countdown

```js
async function countdown() {
    for (let i = 5; i > 0; i--) {
        console.log(i);
        await sleep(1000);
    }

    console.log('Go!');
}

countdown();
```

## TypeScript

The TypeScript declaration is:

```ts
export declare const sleep: (ms: number) => Promise<void>;
```

## Notes

- The delay is expressed in milliseconds.
- The function returns a Promise that resolves after the timer expires.
- The Promise does not return a value.
- `sleep` does not block the JavaScript execution thread.
- The actual delay may be longer than requested due to JavaScript event-loop scheduling.
- Unlike `timeout`, `sleep` does not expose a timer identifier or cancellation method.

## See Also

- [timeout](../timeout)
- [Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)
- [setTimeout()](https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout)