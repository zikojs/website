---
title: Hooks | useEffect
description: Run side effects in response to reactive state changes, with support for cleanup and dependency tracking.
sidebar:
    label: useEffect
---

# useEffect

The `useEffect` hook runs a side effect immediately and re-executes it whenever one of its reactive state dependencies changes.

It subscribes to the provided `StateGetter` dependencies and passes their current values to the effect callback. If the callback returns a cleanup function, that function runs before the next execution and when the effect is disposed.

## Import

```js
import { useEffect } from 'ziko/hooks';
```

Check your package's hook entry point if your project uses a different export path.

## Syntax

```ts
useEffect<T extends readonly unknown[]>(
    callback: (...values: T) => void | (() => void),
    deps: { [K in keyof T]: StateGetter<T[K]> }
): () => void;
```

## Parameters

| Parameter | Type | Description |
|---|---|---|
| `callback` | `(...values: T) => void \| (() => void)` | Effect function. It may return a cleanup function. |
| `deps` | `StateGetter[]` | Reactive state getters to observe. |

## Return value

Returns a function that disposes the effect.

Calling this function:
1. Unsubscribes from all reactive dependencies.
2. Executes the current cleanup function, if one exists.

## Examples

### Basic usage

```js
import { useState, useEffect } from 'ziko/hooks';

const [count, setCount] = useState(0);

const dispose = useEffect(
    values => {
        console.log('Count:', values[0]);
    },
    [count]
);

setCount(1); // Count: 1
setCount(2); // Count: 2

// Stop observing count.
dispose();
```

The effect executes once when registered, then again whenever `count` changes.

### Multiple dependencies

```js
const [firstName, setFirstName] = useState('John');
const [lastName, setLastName] = useState('Doe');

useEffect(
    values => {
        const [first, last] = values;

        console.log(`Name: ${first} ${last}`);
    },
    [firstName, lastName]
);
```

The values are provided in the same order as the reactive dependencies.

### Cleanup

```js
const [active, setActive] = useState(true);

const dispose = useEffect(
    ([isActive]) => {
        if (!isActive) return;

        const id = setInterval(() => {
            console.log('Running...');
        }, 1000);

        return () => {
            clearInterval(id);
        };
    },
    [active]
);

// Changing active triggers the previous cleanup
// before the effect executes again.
setActive(false);

// Dispose the effect and run its current cleanup.
dispose();
```

Cleanup is useful for releasing resources such as timers, event listeners, subscriptions, and other external effects.

## Execution lifecycle

The hook follows this lifecycle:

1. **Registration:** It identifies reactive state getters in the dependency list and subscribes to them.
2. **Initial execution:** It executes the callback immediately.
3. **Dependency change:** When a subscribed state changes, the hook runs the previous cleanup function, if present, and then executes the callback again.
4. **Disposal:** The returned function unsubscribes from every dependency and executes the remaining cleanup function.

## Notes

- The effect runs immediately; it does not wait for the first dependency change.
- Dependencies must be reactive `StateGetter` values.
- The implementation filters the dependency list to retain only recognized state getters.
- Cleanup runs before the next effect execution, not after it.
- Calling the disposer prevents future executions and runs the current cleanup.
- The hook does not automatically dispose itself; retain and call the returned function when the effect is no longer needed.
- This implementation does not support asynchronous cleanup handling.

### Callback argument shape

There is a small difference between the current runtime implementation and the TypeScript declaration.

The implementation calls the callback with one argument containing an array of dependency values:

```js
callback(getValues());
```

Therefore, the runtime usage is:

```js
useEffect(
    values => {
        console.log(values[0]);
    },
    [count]
);
```

The declaration currently describes the callback as receiving the dependency values as separate arguments. Consider aligning the implementation and declaration to avoid this discrepancy.

## See also

- `useState` : Create reactive state.
- `useDerived` : Derive reactive values from other state.
- `useReactive` : Work with reactive data structures.