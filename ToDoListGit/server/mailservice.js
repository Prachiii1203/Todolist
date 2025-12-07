const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "yourmail@gmail.com",
        pass: "your gmail app passowrd"
    }
})

//to send mail
const sendMail = async (to, subject, message) => {
    try {
        await transporter.sendMail({
            from: "demoprojectprachi03@gmail.com",
            to: to,
            subject: subject,
            html: message
        });
        console.log("Mail sent successfully");

    } catch (e) {
        console.log("send mail error : " + e);

    }
}

module.exports = sendMail;