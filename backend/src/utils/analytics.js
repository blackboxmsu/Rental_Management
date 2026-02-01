import RentalOrder from '../models/RentalOrder.js';
import Product from '../models/Product.js';
import Invoice from '../models/Invoice.js';
import Reservation from '../models/Reservation.js';

export const calculateRevenue = async (vendorId, startDate, endDate) => {
  let orders = await RentalOrder.find({
    status: { $in: ["completed", "picked-up", "partially-returned"] }
  });

  if (vendorId) {
    orders = orders.filter(o => o.vendor.toString() === vendorId.toString());
  }

  if (startDate && endDate) {
    orders = orders.filter(o =>
      o.createdAt >= startDate && o.createdAt <= endDate
    );
  }

  let totalRevenue = 0;
  let totalOrders = 0;
  let totalLateFees = 0;
  let totalDamageCharges = 0;

  for (const order of orders) {
    totalOrders += 1;
    totalRevenue += order.total || 0;
    totalLateFees += order.lateReturnFees || 0;
    totalDamageCharges += order.damageCharges || 0;
  }

  const avgOrderValue =
    totalOrders === 0 ? 0 : totalRevenue / totalOrders;

  return {
    totalRevenue,
    totalOrders,
    avgOrderValue,
    totalLateFees,
    totalDamageCharges
  };
};

export const getMostRentedProducts = async (vendorId, limit = 10) => {
  const orders = await RentalOrder.find({
    status: { $in: ["confirmed", "picked-up", "completed"] }
  });

  const map = {};

  for (const order of orders) {
    if (vendorId && order.vendor.toString() !== vendorId.toString()) {
      continue;
    }

    for (const item of order.items) {
      const key = item.product.toString();

      if (!map[key]) {
        map[key] = {
          productId: item.product,
          name: item.name,
          timesRented: 0,
          totalQuantity: 0,
          totalRevenue: 0
        };
      }

      map[key].timesRented += 1;
      map[key].totalQuantity += item.quantity;
      map[key].totalRevenue += item.totalPrice;
    }
  }

  return Object.values(map)
    .sort((a, b) => b.timesRented - a.timesRented)
    .slice(0, limit);
};

export const getRentalTrends = async (vendorId) => {
  const orders = await RentalOrder.find();
  const map = {};

  for (const order of orders) {
    if (vendorId && order.vendor.toString() !== vendorId.toString()) {
      continue;
    }

    const date = new Date(order.createdAt);
    const key = `${date.getFullYear()}-${date.getMonth() + 1}`;

    if (!map[key]) {
      map[key] = { period: key, orders: 0, revenue: 0 };
    }

    map[key].orders += 1;
    map[key].revenue += order.total;
  }

  return Object.values(map);
};



export const getProductUtilization = async (productId, startDate, endDate) => {
  const product = await Product.findById(productId);
  if (!product) throw new Error("Product not found");

  const reservations = await Reservation.find({ product: productId });

  let rentedDays = 0;

  for (const r of reservations) {
    const start = new Date(r.startDate);
    const end = new Date(r.endDate);
    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    rentedDays += days * r.quantity;
  }

  return {
    productId,
    productName: product.name,
    rentedDays
  };
};


export const getRevenueByCategory = async (vendorId) => {
  const orders = await RentalOrder.find();
  const map = {};

  for (const order of orders) {
    if (vendorId && order.vendor.toString() !== vendorId.toString()) {
      continue;
    }

    for (const item of order.items) {
      const product = await Product.findById(item.product);
      if (!product) continue;

      const category = product.category || "Unknown";

      if (!map[category]) {
        map[category] = { category, revenue: 0 };
      }

      map[category].revenue += item.totalPrice;
    }
  }

  return Object.values(map);
};


export const getPaymentAnalytics = async () => {
  const invoices = await Invoice.find();
  const map = {};

  for (const inv of invoices) {
    const status = inv.paymentStatus;

    if (!map[status]) {
      map[status] = { status, count: 0, amount: 0 };
    }

    map[status].count += 1;
    map[status].amount += inv.total;
  }

  return Object.values(map);
};



export const getCustomerAnalytics = async () => {
  const orders = await RentalOrder.find();
  const map = {};

  for (const order of orders) {
    const customerId = order.customer.toString();

    if (!map[customerId]) {
      map[customerId] = {
        customerId,
        totalOrders: 0,
        totalSpent: 0
      };
    }

    map[customerId].totalOrders += 1;
    map[customerId].totalSpent += order.total;
  }

  return Object.values(map);
};
export const getDashboardData = async (vendorId) => {
  const revenue = await calculateRevenue(vendorId);
  const mostRented = await getMostRentedProducts(vendorId);
  const trends = await getRentalTrends(vendorId);

  return {
    revenue,
    mostRentedProducts: mostRented,
    trends
  };
};


export default {
  calculateRevenue,
  getMostRentedProducts,
  getRentalTrends,
  getProductUtilization,
  getRevenueByCategory,
  getPaymentAnalytics,
  getCustomerAnalytics,
  getDashboardData
};
