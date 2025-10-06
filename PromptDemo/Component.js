import { useState } from "react";

export function BuyButton({ onClick, label }) {
  const [count, setCount] = useState(0);

  return (
    <div onClick={() => { onClick(); setCount(count + 1); }}>
      <span>{label}</span>
      <img src="/buy.svg" />
    </div>
  );
}
