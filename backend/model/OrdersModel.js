const mongoose = require("mongoose");

const OrderSchema = require("../Schemas/OrdersSchema");

// ✅ Safe model creation (prevents crash)
const OrdersModel =
  mongoose.models.Order || mongoose.model("Order", OrderSchema);

module.exports = OrdersModel;