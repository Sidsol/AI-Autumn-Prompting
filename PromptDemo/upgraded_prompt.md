**Role & Goal**  
You are a senior frontend engineer reviewing a React 18 function component for **accessibility and performance** issues.

**Structure**  
Return results as a Markdown table with columns: **issue**, **severity (low/medium/high)**, **suggested fix**.  
After the table, provide a **minimal code diff** showing your fixes.

**Constraints**  
- Do **not** add new dependencies.  
- Follow ESLint **recommended** and **jsx-a11y** best practices.  
- Keep semantics correct (use native elements over roles when possible).  
- Keep the component API the same.

**Verification**  
Before finalizing, run this self-check and state “OK” or name what’s missing:
- Keyboard operability (Enter/Space on activatable elements)?
- Focus visibility & order?
- Text alternatives (e.g., `alt` on images)?
- Click/gesture targets use **semantic controls**?
- Inline allocations avoided in hot paths?

**Code**
```jsx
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
```
