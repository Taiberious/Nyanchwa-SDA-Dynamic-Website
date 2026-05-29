export const sendNotification = ({ type, message, userId = null }) => {
    const notification = {
        type, // e.g. "INFO", "WARNING", "DONATION"
        message,
        userId,
        timestamp: new Date(),
    };

    // For now we just log it (you can upgrade to DB or socket later)
    console.log("🔔 NOTIFICATION:", notification);

    return notification;
};