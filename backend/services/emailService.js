import nodemailer from "nodemailer";

export const sendEmail = async ({ to, subject, message }) => {
    const host = process.env.EMAIL_HOST || "smtp.gmail.com";
    const port = parseInt(process.env.EMAIL_PORT) || 587;
    const secure = process.env.EMAIL_SECURE === "true"; // false for port 587

    const transporter = nodemailer.createTransport({
        host,
        port,
        secure,
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
        connectionTimeout: 5000,
        greetingTimeout: 5000,
        socketTimeout: 5000,
    });

    try {
        await transporter.sendMail({
            from: process.env.EMAIL_USER || "noreply@nyanchwachurch.org",
            to,
            subject,
            text: message,
        });

        console.log("Email sent successfully");
    } catch (error) {
        console.error("Email error:", error.message);
        throw new Error("Email could not be sent");
    }
};