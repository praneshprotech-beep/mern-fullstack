import { useState } from "react";
import { Button } from "./ui/button";

function Counter() {
  const [count, setCount] = useState(0);
  function increase() {
    setCount(count + 1);
  }
  function decrease() {
    setCount(count - 1);
  }

  return (
    <section className="w-28 shrink-0 pt-6 text-center text-[15px] text-black">
      <h3 className="m-0 text-[16px] font-bold text-black">Counter App</h3>
      <p className="mt-1 font-bold">{count}</p>
      <div className="mt-1 flex flex-col items-center gap-2">
        <Button onClick={increase} className="h-6 min-w-16 rounded-[4px] bg-black px-2 text-[12px] font-bold text-white hover:bg-black/80">Increase</Button>
        <Button onClick={decrease} className="h-6 min-w-16 rounded-[4px] bg-black px-2 text-[12px] font-bold text-white hover:bg-black/80">Decrease</Button>
      </div>
    </section>
  );
}

export default Counter;