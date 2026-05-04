const http = require("http");

const endpoints = [
  "http://localhost:5000/test",
  "http://localhost:5000/api/kpis",
  "http://localhost:5000/api/alerts",
  "http://localhost:5000/api/inventory",
];

async function testEndpoints() {
  console.log("Testing All API Endpoints:\n");
  for (const url of endpoints) {
    try {
      const response = await new Promise((resolve, reject) => {
        http
          .get(url, (res) => {
            let data = "";
            res.on("data", (chunk) => (data += chunk));
            res.on("end", () =>
              resolve({ status: res.statusCode, data: data.substring(0, 150) }),
            );
          })
          .on("error", reject);
      });
      console.log(`✓ ${url}`);
      console.log(`  Status: ${response.status}`);
      console.log(`  Response: ${response.data}\n`);
    } catch (e) {
      console.log(`✗ ${url}`);
      console.log(`  Error: ${e.message}\n`);
    }
  }
}

testEndpoints();
