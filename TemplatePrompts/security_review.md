**Role & Goal**:  You are a security engineer reviewing this Node.js API route.  
Identify potential vulnerabilities, unsafe patterns, or dependency risks.  

**Structure**: Return a Markdown table with columns: Vulnerability, Risk Level, Recommended Mitigation.

**Code**:
```js
app.post('/upload', (req, res) => {
  fs.writeFileSync('/tmp/' + req.body.filename, req.body.data);
  res.send('OK');
});
```

**Scope**:
Focus on input validation, file handling, and injection risks.
