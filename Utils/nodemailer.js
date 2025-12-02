const nodemailer = require("nodemailer");


const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true, // true for 465, false for other ports
  auth: {
    user: "sohailkhattana21@gmail.com",
    pass: "bmvwfedhmdflpgeo",
  },
});

module.exports = {transporter}