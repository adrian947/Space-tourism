import { useCallback, useState } from "react";

/** Tab state + WAI-ARIA arrow-key navigation (Left/Right/Up/Down/Home/End). */
export const useTabs = (count, initial = 0) => {
  const [index, setIndex] = useState(initial);

  const onKeyDown = useCallback(
    (e) => {
      const keys = {
        ArrowRight: 1,
        ArrowDown: 1,
        ArrowLeft: -1,
        ArrowUp: -1,
      };
      let next;
      if (e.key in keys) next = (index + keys[e.key] + count) % count;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = count - 1;
      else return;

      e.preventDefault();
      setIndex(next);
      const tabs = e.currentTarget.parentElement.querySelectorAll('[role="tab"]');
      tabs[next] && tabs[next].focus();
    },
    [index, count]
  );

  return [index, setIndex, onKeyDown];
};
