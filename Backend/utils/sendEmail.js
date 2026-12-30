const nodemailer = require("nodemailer");

const sendEmail = async (to, subject, text) => {
    try {
        const emailUser = process.env.EMAIL_USER?.trim();
        const emailPass = process.env.EMAIL_PASS?.replace(/\s/g, '');

        if (!emailUser || !emailPass || emailUser === 'gmail@gmail.com' || emailPass === '16digitpassword') {
            throw new Error('Set your real Gmail address and Gmail App Password in Backend/.env.');
        }

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: emailUser,
                pass: emailPass,
            },
        });

        const mailOptions = {
            from: `GadgetGrid <${emailUser}>`,
            to,
            subject,
            text,
        };

        await transporter.sendMail(mailOptions);

    } catch (error) {
        console.error("Error sending email:", error.message);
        throw new Error(error.message || "Email could not be sent");
    }
};

module.exports = sendEmail;