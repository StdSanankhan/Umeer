const { getData, setData } = require("../config/localDb");
const nodemailer = require("nodemailer");

// @desc    Create new order
const createOrder = async (req, res) => {
  try {
    console.log("ORDER ATTEMPT RECEIVED:", req.body);
    const data = getData();
    const { customerName, email, phone, address, items, totalPrice, paymentMethod } = req.body;
    
    const newOrder = { 
      id: Date.now(), 
      customerName, 
      email,
      phone,
      address, 
      items, 
      totalPrice,
      paymentMethod: paymentMethod || "COD",
      status: "pending",
      created_at: new Date().toISOString()
    };
    
    data.orders.push(newOrder);
    setData(data);
    console.log("ORDER SAVED TO DB:", newOrder.id);

    // Send email to admin - keep it non-blocking
    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      sendOrderEmail(newOrder).catch(err => console.error("Background email error:", err));
    }

    return res.status(201).json(newOrder);
  } catch (error) {
    console.error("CRITICAL ORDER ERROR:", error);
    return res.status(500).json({ message: error.message || "Failed to place order" });
  }
};

// @desc    Get all orders
const getOrders = async (req, res) => {
  try {
    const { orders } = getData();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update order status
const updateOrder = async (req, res) => {
  try {
    const data = getData();
    const index = data.orders.findIndex(o => o.id == req.params.id);
    if (index !== -1) {
      data.orders[index].status = req.body.status;
      setData(data);
      res.json(data.orders[index]);
    } else {
      res.status(404).json({ message: "Order not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Email Helper Function
const sendOrderEmail = async (order) => {
  console.log("STARTING EMAIL SEND FOR ORDER:", order.id);
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const mailOptions = {
    from: `"FLEXORA" <${process.env.SMTP_USER}>`,
    to: process.env.ADMIN_EMAIL || process.env.SMTP_USER,
    subject: `New Order #${order.id} - ${order.customerName}`,
    html: `
      <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f9f9f9; padding: 40px 20px; color: #111;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 24px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.05); border: 1px solid #eeeeee;">
          
          <!-- Header -->
          <div style="background-color: #000000; padding: 40px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; letter-spacing: -2px; font-weight: 900; font-size: 32px; text-transform: uppercase;">FLEXORA</h1>
            <div style="width: 40px; height: 3px; background-color: #00e5ff; margin: 15px auto 0;"></div>
          </div>

          <!-- Body -->
          <div style="padding: 40px;">
            <h2 style="margin-top: 0; font-size: 24px; font-weight: 800; tracking: -0.5px;">New Order Received</h2>
            <p style="color: #666; line-height: 1.6;">You have received a new order from your store. Here are the details:</p>
            
            <div style="background-color: #f7f7f7; border-radius: 16px; padding: 25px; margin: 30px 0;">
              <h3 style="margin-top: 0; font-size: 14px; text-transform: uppercase; letter-spacing: 1px; color: #999;">Customer Details</h3>
              <p style="margin: 10px 0; font-weight: 700; font-size: 16px;">${order.customerName}</p>
              <p style="margin: 5px 0; color: #666;">${order.email}</p>
              <p style="margin: 5px 0; color: #666;">${order.phone}</p>
              <p style="margin: 5px 0; color: #666;">${order.address}</p>
            </div>

            <h3 style="font-size: 14px; text-transform: uppercase; letter-spacing: 1px; color: #999; margin-bottom: 15px;">Order Summary</h3>
            <table style="width: 100%; border-collapse: collapse;">
              <thead>
                <tr style="border-bottom: 2px solid #eee;">
                  <th style="text-align: left; padding: 10px 0; font-size: 12px; text-transform: uppercase; color: #999;">Item</th>
                  <th style="text-align: right; padding: 10px 0; font-size: 12px; text-transform: uppercase; color: #999;">Qty</th>
                  <th style="text-align: right; padding: 10px 0; font-size: 12px; text-transform: uppercase; color: #999;">Price</th>
                </tr>
              </thead>
              <tbody>
                ${Array.isArray(order.items) ? order.items.map(item => `
                  <tr style="border-bottom: 1px solid #f0f0f0;">
                    <td style="padding: 15px 0; font-weight: 700; font-size: 14px;">${item.name || 'Unknown Item'}</td>
                    <td style="padding: 15px 0; text-align: right; color: #666;">${item.quantity || 1}</td>
                    <td style="padding: 15px 0; text-align: right; font-weight: 700;">${item.price || 'N/A'}</td>
                  </tr>
                `).join('') : '<tr><td colspan="3" style="padding: 15px; text-align: center; color: #999;">No items found</td></tr>'}
              </tbody>
            </table>

            <div style="margin-top: 30px; text-align: right;">
              <p style="margin: 0; color: #999; text-transform: uppercase; font-size: 12px;">Total Amount</p>
              <p style="margin: 5px 0 0; font-size: 32px; font-weight: 900; color: #000;">${order.totalPrice}</p>
              <p style="margin: 5px 0 0; color: #00e5ff; font-weight: 700; font-size: 12px; text-transform: uppercase;">Payment Method: ${order.paymentMethod}</p>
            </div>
          </div>

          <!-- Footer -->
          <div style="background-color: #fafafa; padding: 30px; text-align: center; border-top: 1px solid #eee;">
            <p style="margin: 0; color: #bbb; font-size: 12px; font-weight: 600;">© 2026 FLEXORA PLATFORM. ALL RIGHTS RESERVED.</p>
          </div>
        </div>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Order email sent to admin successfully");
  } catch (error) {
    console.error("Error sending order email:", error);
  }
};

module.exports = { createOrder, getOrders, updateOrder };
