// Seed script for hospital supply chain data
const mongoose = require("mongoose");
require("dotenv").config();

const User = require("./models/User");
const Supplier = require("./models/Supplier");
const Product = require("./models/Product");
const Order = require("./models/Order");
const Contract = require("./models/Contract");

const bcrypt = require("bcryptjs");

async function seedDatabase() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    // Clear existing data
    console.log("Clearing existing data...");
    await User.deleteMany({});
    await Supplier.deleteMany({});
    await Product.deleteMany({});
    await Order.deleteMany({});
    await Contract.deleteMany({});

    // Create test users
    console.log("Creating test users...");
    const users = await User.insertMany([
      {
        name: "Admin User",
        email: "admin@hospital.com",
        password: await bcrypt.hash("admin123", 10),
        role: "admin",
      },
      {
        name: "Procurement Manager",
        email: "procurement@hospital.com",
        password: await bcrypt.hash("pass123", 10),
        role: "user",
      },
      {
        name: "Inventory Manager",
        email: "inventory@hospital.com",
        password: await bcrypt.hash("pass123", 10),
        role: "user",
      },
      {
        name: "Finance Officer",
        email: "finance@hospital.com",
        password: await bcrypt.hash("pass123", 10),
        role: "user",
      },
    ]);
    console.log(`Created ${users.length} test users`);

    // Create suppliers
    console.log("Creating suppliers...");
    const suppliers = await Supplier.insertMany([
      {
        supplierId: "SUP001",
        name: "MedTech Solutions",
        contactPerson: "John Smith",
        email: "contact@medtech.com",
        phone: "+1-555-0101",
        address: "123 Medical Drive",
        city: "New York",
        country: "USA",
        certifications: ["ISO 13485", "FDA Approved"],
        onTimeRate: 95,
        delayRate: 5,
        qualityScore: 98,
        riskLevel: "Low",
        totalOrders: 45,
        successfulDeliveries: 43,
        averageLeadTime: 3,
        status: "Active",
      },
      {
        supplierId: "SUP002",
        name: "PharmaCare Supplies",
        contactPerson: "Sarah Johnson",
        email: "sales@pharmacare.com",
        phone: "+1-555-0102",
        address: "456 Pharma Street",
        city: "Chicago",
        country: "USA",
        certifications: ["ISO 9001", "GMP Certified"],
        onTimeRate: 88,
        delayRate: 12,
        qualityScore: 92,
        riskLevel: "Medium",
        totalOrders: 38,
        successfulDeliveries: 33,
        averageLeadTime: 5,
        status: "Active",
      },
      {
        supplierId: "SUP003",
        name: "Global Medical Devices",
        contactPerson: "Michael Chen",
        email: "info@globalmed.com",
        phone: "+1-555-0103",
        address: "789 Device Lane",
        city: "Los Angeles",
        country: "USA",
        certifications: ["CE Mark", "FDA Approved", "ISO 13485"],
        onTimeRate: 92,
        delayRate: 8,
        qualityScore: 95,
        riskLevel: "Low",
        totalOrders: 52,
        successfulDeliveries: 48,
        averageLeadTime: 4,
        status: "Active",
      },
      {
        supplierId: "SUP004",
        name: "Hospital Equipment Co.",
        contactPerson: "Emily Davis",
        email: "contact@hospequip.com",
        phone: "+1-555-0104",
        address: "321 Hospital Blvd",
        city: "Houston",
        country: "USA",
        certifications: ["ISO 9001"],
        onTimeRate: 75,
        delayRate: 25,
        qualityScore: 78,
        riskLevel: "High",
        totalOrders: 28,
        successfulDeliveries: 21,
        averageLeadTime: 7,
        status: "Active",
      },
    ]);
    console.log(`Created ${suppliers.length} suppliers`);

    // Create products/materials
    console.log("Creating products...");
    const products = await Product.insertMany([
      {
        materialCode: "MAT001",
        name: "Surgical Masks (N95)",
        category: "Consumables",
        warehouse: "Main Warehouse",
        stock: 5000,
        reorderLevel: 1000,
        maxStock: 15000,
        unit: "boxes",
        unitCost: 45,
        supplierId: suppliers[0]._id,
        usageHistory: [120, 150, 140, 180, 200, 220, 190],
      },
      {
        materialCode: "MAT002",
        name: "Disposable Syringes (10ml)",
        category: "Consumables",
        warehouse: "Main Warehouse",
        stock: 3500,
        reorderLevel: 500,
        maxStock: 10000,
        unit: "boxes",
        unitCost: 25,
        supplierId: suppliers[1]._id,
        usageHistory: [80, 95, 90, 110, 120, 130, 115],
      },
      {
        materialCode: "MAT003",
        name: "ECG Monitor",
        category: "Medical Devices",
        warehouse: "Equipment Room A",
        stock: 12,
        reorderLevel: 3,
        maxStock: 20,
        unit: "units",
        unitCost: 2500,
        supplierId: suppliers[2]._id,
        usageHistory: [2, 2, 1, 3, 2, 2, 1],
      },
      {
        materialCode: "MAT004",
        name: "Bed Rails (Adjustable)",
        category: "Equipment",
        warehouse: "Equipment Room B",
        stock: 25,
        reorderLevel: 5,
        maxStock: 50,
        unit: "units",
        unitCost: 180,
        supplierId: suppliers[3]._id,
        usageHistory: [3, 4, 2, 5, 3, 4, 2],
      },
      {
        materialCode: "MAT005",
        name: "IV Catheters (18G)",
        category: "Consumables",
        warehouse: "Main Warehouse",
        stock: 1200,
        reorderLevel: 300,
        maxStock: 5000,
        unit: "boxes",
        unitCost: 35,
        supplierId: suppliers[0]._id,
        usageHistory: [250, 280, 270, 310, 330, 350, 300],
      },
      {
        materialCode: "MAT006",
        name: "Antibiotic Tablets (500mg)",
        category: "Pharmaceuticals",
        warehouse: "Pharmacy",
        stock: 8000,
        reorderLevel: 1000,
        maxStock: 20000,
        unit: "bottles",
        unitCost: 15,
        supplierId: suppliers[1]._id,
        usageHistory: [500, 600, 550, 700, 750, 800, 700],
      },
      {
        materialCode: "MAT007",
        name: "Oxygen Cylinders (C Size)",
        category: "Medical Devices",
        warehouse: "Oxygen Storage",
        stock: 80,
        reorderLevel: 20,
        maxStock: 150,
        unit: "units",
        unitCost: 120,
        supplierId: suppliers[2]._id,
        usageHistory: [15, 18, 16, 22, 20, 25, 19],
      },
      {
        materialCode: "MAT008",
        name: "Hospital Beds (Electric)",
        category: "Equipment",
        warehouse: "Equipment Room B",
        stock: 8,
        reorderLevel: 2,
        maxStock: 15,
        unit: "units",
        unitCost: 4500,
        supplierId: suppliers[3]._id,
        usageHistory: [1, 1, 0, 2, 1, 1, 0],
      },
    ]);
    console.log(`Created ${products.length} products`);

    // Create contracts
    console.log("Creating contracts...");
    const contracts = await Contract.insertMany([
      {
        contractId: "CNT001",
        supplier: suppliers[0]._id,
        material: products[0]._id,
        startDate: new Date(2024, 0, 1),
        endDate: new Date(2025, 11, 31),
        unitPrice: 45,
        minimumOrderQuantity: 100,
        deliveryLeadDays: 3,
        status: "Active",
        paymentTerms: "Net 30",
        certifications: ["ISO 13485", "FDA"],
      },
      {
        contractId: "CNT002",
        supplier: suppliers[1]._id,
        material: products[1]._id,
        startDate: new Date(2024, 3, 1),
        endDate: new Date(2025, 2, 31),
        unitPrice: 25,
        minimumOrderQuantity: 50,
        deliveryLeadDays: 5,
        status: "Active",
        paymentTerms: "Net 45",
        certifications: ["GMP"],
      },
      {
        contractId: "CNT003",
        supplier: suppliers[2]._id,
        material: products[2]._id,
        startDate: new Date(2023, 6, 1),
        endDate: new Date(2025, 5, 31),
        unitPrice: 2500,
        minimumOrderQuantity: 1,
        deliveryLeadDays: 14,
        status: "Active",
        paymentTerms: "Net 60",
        certifications: ["CE Mark", "FDA"],
      },
    ]);
    console.log(`Created ${contracts.length} contracts`);

    // Create orders
    console.log("Creating orders...");
    const orders = await Order.insertMany([
      {
        orderId: "ORD001",
        product: products[0].name,
        quantity: 500,
        status: "Delivered",
        createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
      },
      {
        orderId: "ORD002",
        product: products[1].name,
        quantity: 300,
        status: "Delivered",
        createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      },
      {
        orderId: "ORD003",
        product: products[2].name,
        quantity: 5,
        status: "Shipped",
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      },
      {
        orderId: "ORD004",
        product: products[3].name,
        quantity: 8,
        status: "Shipped",
        createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
      },
      {
        orderId: "ORD005",
        product: products[0].name,
        quantity: 400,
        status: "Delayed",
        createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
      },
      {
        orderId: "ORD006",
        product: products[5].name,
        quantity: 2000,
        status: "Placed",
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      },
      {
        orderId: "ORD007",
        product: products[6].name,
        quantity: 50,
        status: "Delivered",
        createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
      },
    ]);
    console.log(`Created ${orders.length} orders`);

    console.log("\n✓ Database seeding completed successfully!");
    console.log("\nTest Users:");
    users.forEach((user) => {
      console.log(`  - ${user.email} (${user.role})`);
    });

    mongoose.connection.close();
  } catch (error) {
    console.error("Error seeding database:", error);
    mongoose.connection.close();
    process.exit(1);
  }
}

seedDatabase();
