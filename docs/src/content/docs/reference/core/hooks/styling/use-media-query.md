---
title: Hooks | useMediaQuery
description: Observe CSS media queries, react to responsive layout changes, and manage media query subscriptions in ZikoJS.
sidebar:
    label: useMediaQuery
---

# useMediaQuery

The `useMediaQuery` hook observes multiple CSS media queries and executes the callback associated with the first matching rule.

It uses the browser's native `matchMedia()` API and listens for media query changes. When the active matching rule changes, its callback is executed.

If none of the rules match, an optional fallback callback is executed.

The hook returns a `MediaQuery` instance, providing methods and properties to inspect the current state, subscribe to changes, manually re-evaluate queries, and stop observing them.

## Import

```js
import { useMediaQuery } from 'ziko/hooks';
```

You can also instantiate the `MediaQuery` class directly:

```js
import { MediaQuery } from 'ziko/hooks';
```

## Syntax

```ts
export interface MediaQueryRule {
    query: string;
    callback: () => void;
}

export type MediaQueryFallback = () => void;

export type MediaQueryChangeListener = (
    current: MediaQueryRule | null,
    previous: MediaQueryRule | null
) => void;

export declare function useMediaQuery(
    rules?: MediaQueryRule[],
    fallback?: MediaQueryFallback
): MediaQuery;
```

## Parameters

### `rules`

An array of media query rules.

Each rule contains:

| Property | Type | Description |
|---|---|---|
| `query` | `string` | CSS media query expression. |
| `callback` | `() => void` | Function executed when this rule becomes active. |

Example:

```js
const rules = [
    {
        query: '(max-width: 600px)',
        callback: () => console.log('Mobile')
    },
    {
        query: '(min-width: 601px)',
        callback: () => console.log('Desktop')
    }
];
```

Rules are evaluated in array order. When multiple queries match, the first matching rule is selected.

### `fallback`

An optional function executed when none of the media query rules match.

```js
const fallback = () => {
    console.log('No matching media query');
};
```

If omitted, an empty function is used.

## Return value

Returns a `MediaQuery` instance.

```ts
export declare class MediaQuery {
    constructor(
        rules?: MediaQueryRule[],
        fallback?: MediaQueryFallback
    );

    readonly current: string | null;
    readonly matches: boolean;

    onChange(
        callback: MediaQueryChangeListener
    ): () => void;

    update(): this;

    destroy(): void;
}
```

### Properties

#### `current`

Returns the currently active media query string.

```js
media.current;
```

- Returns the query string when a rule matches.
- Returns `null` when no rule matches.

#### `matches`

Indicates whether any registered media query currently matches.

```js
media.matches;
```

Returns:

- `true` when a rule is active.
- `false` when no rule matches.

### Methods

#### `onChange(callback)`

Subscribes to changes in the active media query.

```ts
onChange(
    callback: (
        current: MediaQueryRule | null,
        previous: MediaQueryRule | null
    ) => void
): () => void;
```

The callback receives:

| Parameter | Type | Description |
|---|---|---|
| `current` | `MediaQueryRule \| null` | Newly active rule. |
| `previous` | `MediaQueryRule \| null` | Previously active rule. |

Returns an unsubscribe function.

```js
const unsubscribe = media.onChange((current, previous) => {
    console.log('Current:', current?.query);
    console.log('Previous:', previous?.query);
});

// Stop receiving notifications.
unsubscribe();
```

#### `update()`

Manually re-evaluates all registered media queries.

```js
media.update();
```

Returns the same `MediaQuery` instance, allowing method chaining.

#### `destroy()`

Stops observing media query changes and releases registered listeners.

```js
media.destroy();
```

After destruction, the instance no longer reacts to media query changes.

## Examples

### Basic usage

```js
const media = useMediaQuery([
    {
        query: '(max-width: 600px)',
        callback: () => console.log('Mobile')
    },
    {
        query: '(min-width: 601px)',
        callback: () => console.log('Desktop')
    }
]);
```

The first matching rule is activated immediately when the instance is created.

### Responsive layout detection

You can define separate rules for mobile, tablet, and desktop layouts.

```js
const media = useMediaQuery([
    {
        query: '(max-width: 600px)',
        callback: () => console.log('Mobile layout')
    },
    {
        query: '(min-width: 601px) and (max-width: 1024px)',
        callback: () => console.log('Tablet layout')
    },
    {
        query: '(min-width: 1025px)',
        callback: () => console.log('Desktop layout')
    }
], () => {
    console.log('No matching layout');
});
```

### Using the fallback

The fallback executes whenever no registered rule matches.

```js
const media = useMediaQuery([
    {
        query: '(orientation: portrait)',
        callback: () => console.log('Portrait')
    }
], () => {
    console.log('Landscape');
});
```

### Observing active rule changes

Use `onChange()` to observe transitions between matching rules.

```js
const media = useMediaQuery([
    {
        query: '(max-width: 600px)',
        callback: () => console.log('Mobile')
    },
    {
        query: '(min-width: 601px)',
        callback: () => console.log('Desktop')
    }
]);

const unsubscribe = media.onChange((current, previous) => {
    console.log('New query:', current?.query);
    console.log('Previous query:', previous?.query);
});
```

The listener receives the complete rule objects, not just their query strings.

### Inspecting the current state

```js
console.log(media.current);
console.log(media.matches);
```

You can use these properties to determine which responsive rule is currently active.

### Manual re-evaluation

```js
media.update();
```

This explicitly checks the registered queries again and returns the same instance.

### Cleaning up

When the observer is no longer needed, call `destroy()`.

```js
const media = useMediaQuery([
    {
        query: '(max-width: 600px)',
        callback: () => console.log('Mobile')
    }
]);

const unsubscribe = media.onChange((current, previous) => {
    console.log(current, previous);
});

// Remove the change subscription.
unsubscribe();

// Stop observing media queries.
media.destroy();
```

## Execution lifecycle

The `MediaQuery` instance follows this lifecycle:

1. **Initialization:** Validates the rules and fallback, creates a `MediaQueryList` for each rule, and registers change listeners.
2. **Initial evaluation:** Immediately evaluates all rules without waiting for a resize event.
3. **Rule selection:** Selects the first matching rule in the array.
4. **Callback execution:** Executes the selected rule's callback, or the fallback when no rule matches.
5. **Change notification:** Notifies registered `onChange()` listeners when the active rule changes.
6. **Destruction:** Removes native media query listeners and clears registered subscriptions.

## Notes

- Media query expressions use standard CSS media query syntax.
- The browser's native `matchMedia()` API is used internally.
- Rules are evaluated in their original array order.
- When multiple rules match, only the first matching rule is activated.
- The initial callback or fallback runs immediately during construction.
- A rule callback is not repeatedly executed when its rule remains active.
- `onChange()` listeners are notified only when the active rule changes.
- The `current` property contains the active query string, not the complete rule object.
- The `matches` property indicates whether any rule is currently active.
- Calling `destroy()` removes native event listeners and clears registered `onChange()` listeners.
- Calling `update()` after destruction has no effect.
- The implementation requires browser support for `matchMedia()` and `MediaQueryList.addEventListener()`.

## Relationship with matchMedia

| Feature | `matchMedia()` | `useMediaQuery()` |
|---|---|---|
| Evaluate a media query | Yes | Yes |
| Observe changes | Yes | Yes |
| Multiple ordered rules | No built-in support | Yes |
| Fallback callback | No | Yes |
| Track active rule | No built-in rule manager | Yes |
| Subscribe to active-rule transitions | Manual | `onChange()` |
| Explicit cleanup | Remove event listener | `destroy()` |

`useMediaQuery` builds on the native browser API to provide a higher-level observer for managing multiple responsive conditions.

## See also

- `useCssVars` — Manage CSS custom properties.
- `useTheme` — Define and switch between themes.
- `useEffect` — Execute side effects in response to reactive state changes.
- [Window.matchMedia()](https://developer.mozilla.org/en-US/docs/Web/API/Window/matchMedia) — Native browser media query API.
- [Media Queries](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries) — Learn about CSS media queries.