**Role & Goal**: You are a senior JavaScript engineer. Review the following code and identify potential bugs or edge cases.  

**Structure**:Return results as a Markdown table with columns: Issue, Severity (low/medium/high), Suggested Fix.  
Explain your reasoning briefly for each issue.

**Code**:
```js
function formatPrice(price) {
  return "$" + price.toFixed(2);
}
```

**Context**:
Assume this runs in a Node.js 18 API for a global e-commerce app (multiple currencies).
