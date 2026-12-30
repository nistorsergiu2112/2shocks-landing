import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// Keep controls that need React disabled until their handlers are attached.
export function useInteractive() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
