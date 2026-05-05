async function runTests() {
  console.log("--- Starting Tests ---");

  // 1. Health Check
  let res = await fetch("http://localhost:3000/api/health");
  console.log("Health Check:", await res.json());

  // 2. Admin creates an INCOME
  res = await fetch("http://localhost:3000/api/records", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-User-Id": "1" },
    body: JSON.stringify({
      amount: 1200.5,
      type: "INCOME",
      category: "Freelance",
      date: new Date().toISOString()
    })
  });
  console.log("Admin Creating Income:", await res.json());

  // 3. Admin creates an EXPENSE
  res = await fetch("http://localhost:3000/api/records", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-User-Id": "1" },
    body: JSON.stringify({
      amount: 150,
      type: "EXPENSE",
      category: "Software Subscriptions",
      date: new Date().toISOString()
    })
  });
  console.log("Admin Creating Expense:", await res.json());

  // 4. Viewer fetches Dashboard
  res = await fetch("http://localhost:3000/api/dashboard/summary", {
    headers: { "X-User-Id": "3" }
  });
  console.log("Viewer Fetches Dashboard:", await res.json());

  // 5. Analyst fetches Records
  res = await fetch("http://localhost:3000/api/records", {
    headers: { "X-User-Id": "2" }
  });
  console.log("Analyst Fetches Records:", await res.json());

  // 6. Access Control Violation (Analyst trying to CREATE a record)
  res = await fetch("http://localhost:3000/api/records", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-User-Id": "2" }, // User 2 is Analyst
    body: JSON.stringify({
      amount: 50,
      type: "EXPENSE",
      category: "Food",
      date: new Date().toISOString()
    })
  });
  console.log("Analyst Attempting to Create Record (Should be 403!):", await res.json());

  // 7. Zod Validation Failure (Admin posting BAD data)
  res = await fetch("http://localhost:3000/api/records", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-User-Id": "1" }, 
    body: JSON.stringify({
      amount: "Not a number",  // Wrong type!
      type: "INCOME"
      // Missing category and date!
    })
  });
  console.log("Admin Posting Invalid Schema (Should be 400!):", await res.json());

}

runTests().catch(console.error);
