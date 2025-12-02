## debounced-value
A package for exporting a hook to debounce updates to a value.  
***To test, run `npm run dev`***  
The hook initiates an internal timer and restarts the timer with each update attempt. There are two modes of operarion:  
1. Leading mode - the value is updated first, then a cooldown timer is initiated. Nothing is done once the timer runs out.  
2. Trailing (Default) - the cooldown timer is initiated and the value is updated once the timer times out.  
  
**The following are the overloads for the hook**  
```typescript
useDebouncedValue<T?>(newValue: T, timeout?: number): {value: T, cancel: () => void, flush: () => T};

useDebouncedValue<T?>(newValue: T, leading?: boolean): {value: T, cancel: () => void, flush: () => T};

useDebouncedValue<T?>(newValue: T, timeout: number, leading?: boolean): {value: T, cancel: () => void, flush: () => T};
```