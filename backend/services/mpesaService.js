import axios from "axios";
import moment from "moment";

export const mpesaStkPush = async ({
    phone,
    amount,
    accountReference = "Church Donation",
    transactionDesc = "Donation",
}) => {
    try {
        const consumerKey = process.env.MPESA_CONSUMER_KEY;
        const consumerSecret = process.env.MPESA_CONSUMER_SECRET;
        const shortcode = process.env.MPESA_SHORTCODE;
        const passkey = process.env.MPESA_PASSKEY;

        const url =
            "https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials";

        // Get access token
        const auth = Buffer.from(`${consumerKey}:${consumerSecret}`).toString(
            "base64"
        );

        const tokenResponse = await axios.get(url, {
            headers: {
                Authorization: `Basic ${auth}`,
            },
        });

        const token = tokenResponse.data.access_token;

        const timestamp = moment().format("YYYYMMDDHHmmss");

        const password = Buffer.from(
            `${shortcode}${passkey}${timestamp}`
        ).toString("base64");

        // STK Push request
        const stkUrl =
            "https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest";

        const response = await axios.post(
            stkUrl,
            {
                BusinessShortCode: shortcode,
                Password: password,
                Timestamp: timestamp,
                TransactionType: "CustomerPayBillOnline",
                Amount: amount,
                PartyA: phone,
                PartyB: shortcode,
                PhoneNumber: phone,
                CallBackURL: "https://yourdomain.com/api/mpesa/callback",
                AccountReference: accountReference,
                TransactionDesc: transactionDesc,
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
            }
        );

        return response.data;
    } catch (error) {
        console.error("M-Pesa error:", error.response?.data || error.message);
        throw new Error("M-Pesa payment failed");
    }
};