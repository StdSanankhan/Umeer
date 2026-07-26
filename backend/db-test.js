const { getData, setData } = require("./config/localDb");
try {
  const data = getData();
  console.log("Read success, orders count:", data.orders.length);
  setData(data);
  console.log("Write success");
} catch (err) {
  console.error("DB TEST FAILED:", err);
}
