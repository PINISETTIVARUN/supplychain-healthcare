const express = require("express");
const PDFDocument = require("pdfkit");
const Product = require("../models/Product");
const Order = require("../models/Order");

const router = express.Router();

router.get("/monthly", async (req, res) => {
  const products = await Product.find();
  const orders = await Order.find();

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    "attachment; filename=monthly-report.pdf",
  );

  const doc = new PDFDocument({ margin: 40 });
  doc.pipe(res);

  doc.fontSize(20).text("Supply Chain Monthly Report", { align: "center" });
  doc.moveDown();

  doc.fontSize(14).text("Inventory Summary", { underline: true });
  doc.moveDown(0.5);

  products.forEach((p) => {
    doc.text(`${p.name} | ${p.warehouse} | Stock: ${p.stock}`);
  });

  doc.moveDown();
  doc.text("Orders Summary", { underline: true });
  doc.moveDown(0.5);

  orders.forEach((o) => {
    doc.text(`${o.orderId} | ${o.product} | Status: ${o.status}`);
  });

  doc.end();
});

module.exports = router;
