---
title: Hooks | useCssVars
description: Create, access, and update CSS custom properties dynamically with the useCssVars styling hook.
sidebar:
    label: useCssVars
---

# useCssVars

The `useCssVars` hook provides a convenient way to manage CSS custom properties (variables) from JavaScript.

It applies variables to a target element or document and returns two values:

- `vars`: A proxy that provides CSS `var()` references.
- `setVars`: A function for updating CSS variable values.

By default, variables use the `ziko` namespace and are applied to the document's root element.

## Import

```js
import { useCssVars } from 'ziko/hooks';
```

## Syntax

```ts
export type CssVarsData = Record<string, string | number>;

export type CssVarsTarget =
    | Document
    | HTMLElement
    | SVGElement
    | UIElement;

export interface UseCssVarsOptions {
    namespace?: string;
    target?: CssVarsTarget;
}

export type CssVarsSetter = (
    updates:
        | CssVarsData
        | ((current: CssVarsData) => CssVarsData)
) => Record<string, string>;

export type UseCssVarsResult = [
    vars: Record<string, string>,
    setVars: CssVarsSetter
];

export declare function useCssVars(
    initialData: CssVarsData,
    options?: UseCssVarsOptions
): UseCssVarsResult;
```

## Parameters

### `initialData`

The initial CSS custom property values.

| Type | Description |
|---|---|
| `Record<string, string \| number>` | An object whose keys represent variable names and whose values represent their initial values. |

### `options`

Optional configuration object.

| Option | Type | Default | Description |
|---|---|---|---|
| `namespace` | `string` | `"ziko"` | Prefix used when generating CSS custom property names. |
| `target` | `Document \| HTMLElement \| SVGElement \| UIElement` | `document` | Target whose style declaration receives the variables. |

## Return value

Returns a tuple containing two elements:

| Index | Name | Description |
|---|---|---|
| `0` | `vars` | Proxy providing CSS variable references. |
| `1` | `setVars` | Function for updating CSS variable values. |

### `vars`

Accessing a property returns a CSS `var()` expression.

For example:

```js
vars.primary
// "var(--ziko-primary)"
```

The generated name depends on the configured namespace.

### `setVars`

Updates CSS custom properties on the target.

It accepts either an object of updates or a function receiving the current variable data.

```ts
type CssVarsSetter = (
    updates:
        | CssVarsData
        | ((current: CssVarsData) => CssVarsData)
) => Record<string, string>;
```

The setter returns the same `vars` proxy, allowing it to be reused or chained.

## Examples

### Basic usage

```js
const [vars, setVars] = useCssVars({
    primary: '#3498db',
    spacing: '1rem'
});

element.style.color = vars.primary;
element.style.padding = vars.spacing;
```

The hook creates the following CSS custom properties on the document root:

```css
:root {
    --ziko-primary: #3498db;
    --ziko-spacing: 1rem;
}
```

### Updating variables

```js
const [vars, setVars] = useCssVars({
    primary: '#3498db',
    secondary: '#2ecc71'
});

setVars({
    primary: '#e74c3c'
});
```

Only the supplied properties are updated. Other existing variables remain unchanged.

### Functional updates

You can provide a function to calculate updates from the current variable data.

```js
const [vars, setVars] = useCssVars({
    primary: '#3498db',
    spacing: '1rem'
});

setVars(current => ({
    ...current,
    spacing: '2rem'
}));
```

The function receives a shallow copy of the current data.

### Custom namespace

Use the `namespace` option to customize the prefix of generated CSS variable names.

```js
const [vars, setVars] = useCssVars(
    {
        primary: 'blue',
        background: 'white'
    },
    {
        namespace: 'app'
    }
);
```

The resulting CSS variables are:

```css
:root {
    --app-primary: blue;
    --app-background: white;
}
```

### Targeting an element

You can apply CSS variables to a specific HTML element, SVG element, document, or ZikoJS `UIElement`.

```js
const container = document.querySelector('#app');

const [vars, setVars] = useCssVars(
    {
        primary: '#3498db',
        spacing: '1rem'
    },
    {
        namespace: 'app',
        target: container
    }
);
```

The variables are applied directly to the target's inline styles.

### Using variables in UI elements

```js
const [vars, setVars] = useCssVars({
    primary: '#3498db',
    text: '#ffffff'
});

const button = tags.button(
    {
        style: {
            backgroundColor: vars.primary,
            color: vars.text
        }
    },
    'Click me'
);
```

Updating the variables changes the CSS custom properties. Elements using those variables through CSS will reflect the new values.

## How it works

`useCssVars` is implemented through the `CssVars` class.

Its behavior can be summarized in four steps:

1. **Initialization:** Initial values are applied to the target's style declaration.
2. **Variable references:** A JavaScript `Proxy` generates CSS `var()` expressions when properties are accessed.
3. **Updates:** `setVars` applies new values using `style.setProperty()`.
4. **Namespace resolution:** Variable names are generated using the configured namespace.

The generated CSS property name follows this pattern:

```text
--{namespace}-{property}
```

When the namespace is an empty string, the property name becomes:

```text
--{property}
```

## Notes

- CSS variable values are converted to strings before being applied.
- Both strings and numbers are accepted as initial and updated values.
- Updating a variable does not remove other previously defined variables.
- The `vars` object is a proxy, not a regular object containing the actual CSS values.
- Accessing a property returns a CSS `var()` reference, not its computed value.
- The hook does not automatically subscribe to ZikoJS reactive state. Call `setVars` when you want to update variables.
- The default target is `globalThis.document`; in a browser, this resolves to the document.
- When targeting a `Document`, variables are applied to its `documentElement` style.
- When targeting a ZikoJS `UIElement`, the underlying DOM element is used.

## See also

- `useTheme` : Manage theme-related CSS variables.
- `useEffect` : Run side effects in response to reactive state changes.
- [CSS custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties) : Learn more about native CSS variables.