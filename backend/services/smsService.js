import twilio from 'twilio';

// Twilio credentials
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const twilioPhoneNumber = process.env.TWILIO_PHONE_NUMBER;

const client = twilio(accountSid, authToken);

/**
 * Send SMS notification
 * @param {string} to - Recipient phone number (e.g., '+254700000000')
 * @param {string} message - Message content
 * @returns {Promise<boolean>} - Whether SMS was sent successfully
 */
export const sendSMS = async (to, message) => {
    try {
        if (!accountSid || !authToken || !twilioPhoneNumber) {
            console.log(`⚠️ [SMS] Missing Twilio credentials, skipping`);
            return false;
        }

        await client.messages.create({
            body: message,
            from: twilioPhoneNumber,
            to: to
        });

        console.log(`✅ SMS sent to ${to}`);
        return true;
    } catch (error) {
        console.error(`❌ Error sending SMS to ${to}:`, error);
        return false;
    }
};
