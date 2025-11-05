// routes/adminRoutes.js
const express = require("express");
const basicAuth = require("express-basic-auth");
const Message = require("../models/Message");

module.exports = function (adminUser, adminPass) {
  const router = express.Router();

  // Basic auth middleware
  const authMiddleware = basicAuth({
    users: { [adminUser]: adminPass },
    challenge: true,
  });

  // View all messages
  router.get("/admin", authMiddleware, async (req, res) => {
    try {
      const messages = await Message.find().sort({ createdAt: -1 });
      let html = `
        <h1>Admin Panel - User Messages</h1>
        <table border="1" cellpadding="10">
          <tr>
            <th>Name</th><th>Email</th><th>Subject</th>
            <th>Message</th><th>Status</th><th>Action</th>
          </tr>
      `;
      messages.forEach(msg => {
        html += `
          <tr>
            <td>${msg.name}</td>
            <td>${msg.email}</td>
            <td>${msg.subject || '-'}</td>
            <td>${msg.message}</td>
            <td>${msg.status}</td>
            <td>
              ${
                msg.status === "Pending"
                  ? `<form method="POST" action="/admin/approve/${msg._id}">
                      <button type="submit">Approve</button>
                    </form>`
                  : "✅ Approved"
              }
            </td>
          </tr>
        `;
      });
      html += "</table>";
      res.send(html);
    } catch (err) {
      res.status(500).send("Error fetching messages.");
    }
  });

  // Approve a message
  router.post("/admin/approve/:id", authMiddleware, async (req, res) => {
    try {
      await Message.findByIdAndUpdate(req.params.id, { status: "Approved" });
      res.redirect("/admin");
    } catch (err) {
      res.status(500).send("Error approving message.");
    }
  });

  return router;
};