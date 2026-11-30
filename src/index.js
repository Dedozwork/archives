// Reactive state: re-renders whenever a value changes
export function reactive(obj, onChange) {
    return new Proxy(obj, {
      set(target, key, value) {
        target[key] = value;
        onChange();
        return true;
      },
    });
  }
  
  // Create the app and mount it to an element
  export function createApp({ root, state, render }) {
    const el = document.querySelector(root);
    const data = reactive(state, () => {
      el.innerHTML = render(data);
    });
    el.innerHTML = render(data);
    return data;
  }