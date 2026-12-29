---
title: Hooks | useTheme
description: Define, apply, and switch between named themes using CSS custom properties in ZikoJS.
sidebar:
    label: useTheme
---

# useTheme

The `useTheme` hook provides a simple theme management API backed by CSS custom properties.

Define multiple themes as JavaScript objects, then switch between them using `setTheme`. The hook applies the selected theme's values to the target element as CSS variables.

It is built on top of [`useCssVars`](../css-vars/), reusing its CSS variable management capabilities.

## Import

```js
import { useTheme } from 'ziko/hooks';
```

## Syntax

```ts
export type ThemeValue = string | number | boolean;

export type Theme = Record<string, ThemeValue>;
export type Themes = Record<string, Theme>;

export interface UseThemeOptions {
    defaultTheme?: string;
    namespace?: string;
    validCssProps?: boolean;
    target?: Document | Element;
}

export type ThemeVariables = Record<string, string>;
export type SetTheme = (name: string) => ThemeVariables;
export type GetTheme = () => string;

export declare function useTheme(
    themes: Themes,
    options?: UseThemeOptions
): [
    vars: ThemeVariables,
    setTheme: SetTheme,
    getTheme: GetTheme
];
```

## Parameters

### `themes`

An object containing the available themes. Each property represents a theme name, and its value is an object of CSS variable names and values.

```js
const themes = {
    light: {
        background: '#ffffff',
        color: '#000000'
    },
    dark: {
        background: '#181818',
        color: '#ffffff'
    }
};
```

| Type | Description |
|---|---|
| `Themes` | A record mapping theme names to theme objects. |

Each theme must be a non-empty object value. The `themes` object itself must also be non-empty.

### `options`

An optional configuration object.

| Option | Type | Default | Description |
|---|---|---|---|
| `defaultTheme` | `string` | First theme key | Theme applied during initialization. |
| `namespace` | `string` | `"ziko"` | Prefix used for generated CSS custom properties. |
| `validCssProps` | `boolean` | `false` in the declaration | Intended to control CSS property validation. Not currently implemented in the runtime. |
| `target` | `Document \| Element` | `globalThis.document` | Document or element receiving the CSS variables. |

## Return value

Returns a tuple containing three elements:

| Index | Name | Description |
|---|---|---|
| `0` | `vars` | Proxy providing CSS variable references. |
| `1` | `setTheme` | Function for switching the active theme. |
| `2` | `getTheme` | Function returning the active theme name. |

### `vars`

Provides access to CSS custom property references.

```js
vars.background;
// "var(--ziko-background)"
```

Use these references in styles or CSS-related APIs.

### `setTheme(name)`

Applies the specified theme and updates the active theme.

```ts
type SetTheme = (name: string) => ThemeVariables;
```

- `name`: Name of an existing theme.
- Returns the `vars` proxy.
- Throws an error if the requested theme does not exist.

### `getTheme()`

Returns the name of the currently active theme.

```ts
type GetTheme = () => string;
```

## Examples

### Defining themes

```js
const themes = {
    light: {
        background: '#ffffff',
        foreground: '#222222',
        primary: '#3498db'
    },

    dark: {
        background: '#181818',
        foreground: '#f5f5f5',
        primary: '#9b59b6'
    }
};
```

Each theme defines values for the same conceptual design tokens.

### Basic usage

```js
const [vars, setTheme, getTheme] = useTheme({
    light: {
        background: '#ffffff',
        color: '#000000'
    },

    dark: {
        background: '#181818',
        color: '#ffffff'
    }
});

// Use the CSS variable references.
document.body.style.background = vars.background;
document.body.style.color = vars.color;

// Switch themes.
setTheme('dark');

console.log(getTheme()); // "dark"
```

The first theme (`light`) is applied initially because no `defaultTheme` option was provided.

### Setting the default theme

Use `defaultTheme` to choose which theme is applied during initialization.

```js
const [vars, setTheme, getTheme] = useTheme(
    {
        light: {
            background: '#ffffff',
            color: '#000000'
        },

        dark: {
            background: '#181818',
            color: '#ffffff'
        }
    },
    {
        defaultTheme: 'dark'
    }
);

console.log(getTheme()); // "dark"
```

### Custom namespace

Use `namespace` to customize the prefix of generated CSS variables.

```js
const [vars, setTheme] = useTheme(
    {
        light: {
            background: '#ffffff'
        },

        dark: {
            background: '#181818'
        }
    },
    {
        namespace: 'app'
    }
);
```

The generated variable is:

```css
--app-background
```

### Targeting a specific element

By default, theme variables are applied to the document root. You can provide another target.

```js
const container = document.querySelector('#app');

const [vars, setTheme] = useTheme(
    {
        light: {
            background: '#ffffff',
            color: '#222222'
        },

        dark: {
            background: '#181818',
            color: '#ffffff'
        }
    },
    {
        target: container
    }
);
```

This scopes the theme variables to the selected element rather than the document root.

### Building a theme switcher

```js
const [vars, setTheme, getTheme] = useTheme({
    light: {
        background: '#ffffff',
        color: '#222222'
    },

    dark: {
        background: '#181818',
        color: '#ffffff'
    }
});

const toggleTheme = () => {
    const nextTheme = getTheme() === 'light'
        ? 'dark'
        : 'light';

    setTheme(nextTheme);
};
```

You can connect `toggleTheme` to a button or another UI event.

## How it works

`useTheme` delegates CSS variable management to `useCssVars`.

Its initialization and switching process is straightforward:

1. **Validation:** Checks that the themes object is non-empty, the selected default theme exists, and each theme is an object.
2. **Initialization:** Creates CSS variables using the selected default theme.
3. **Theme switching:** `setTheme` applies the values of the requested theme through the CSS variable setter.
4. **Active theme tracking:** Stores the name of the currently selected theme.
5. **Theme retrieval:** `getTheme` returns that stored name.

Generated CSS variables follow the naming pattern:

```text
--{namespace}-{property}
```

For example, with the default namespace:

```css
:root {
    --ziko-background: #ffffff;
    --ziko-color: #000000;
}
```

## Notes

- The first theme key is used as the default when `defaultTheme` is omitted.
- The selected default theme must exist in the themes object.
- An empty themes object throws a `TypeError`.
- Each theme must be a non-null object and must not be an array.
- Switching to an unknown theme throws an error.
- Theme values support strings, numbers, and booleans according to the TypeScript declaration.
- Theme switching updates the variables defined by the selected theme. It does not explicitly remove variables omitted from that theme.
- `getTheme()` returns the active theme name, not the theme object.
- `vars` provides CSS variable references rather than computed CSS values.
- The hook does not automatically persist the selected theme or detect system color preferences.
- `validCssProps` is declared in the current TypeScript options but is not consumed by the JavaScript implementation.

## Relationship with useCssVars

| Hook | Responsibility |
|---|---|
| `useCssVars` | Manage individual CSS custom properties. |
| `useTheme` | Manage named collections of CSS custom properties and switch between them. |

Use `useCssVars` when you need direct control over CSS variables. Use `useTheme` when your application has multiple named visual configurations.

## See also

- `useCssVars` : Create and update CSS custom properties.
- `useEffect` : Run side effects in response to reactive state changes.
- [CSS custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties) — Learn about native CSS variables.