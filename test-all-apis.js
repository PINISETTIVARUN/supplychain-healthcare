const http = require("http");

const endpoints = {
  "Test Endpoint": "http://localhost:5000/test",
  KPIs: "http://localhost:5000/api/kpis",
  Alerts: "http://localhost:5000/api/alerts",
  Inventory: "http://localhost:5000/api/inventory",
  Orders: "http://localhost:5000/api/orders",
  Suppliers: "http://localhost:5000/api/suppliers",
};

function makeRequest(url) {
  return new Promise((resolve, reject) => {
    http
      .get(url, { timeout: 5000 }, (res) => {
        let data = "";
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => {
          resolve({
            status: res.statusCode,
            headers: res.headers,
            data: data.substring(0, 200),
          });
        });
      })
      .on("error", (e) => {
        reject(e);
      })
      .setTimeout(5000, function () {
        this.abort();
      });
  });
}

async function testAllAPIs() {
  console.log("=== API TESTING RESULTS ===\n");

  for (const [name, url] of Object.entries(endpoints)) {
    try {
      const result = await makeRequest(url);
      console.log(`✓ ${name} (${url})`);
      console.log(`  Status Code: ${result.status}`);
      console.log(`  Content-Type: ${result.headers["content-type"]}`);
      console.log(`  Sample Response: ${result.data.substring(0, 80)}...`);
      console.log("");
    } catch (error) {
      console.log(`✗ ${name} (${url})`);
      console.log(`  Error: ${error.message}`);
      console.log("");
    }
  }
}

testAllAPIs()
  .then(() => {
    console.log("=== Testing Complete ===");
    process.exit(0);
  })
  .catch((err) => {
    console.error("Test failed:", err);
    process.exit(1);
  });
