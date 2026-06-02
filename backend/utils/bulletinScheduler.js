import Announcement from "../models/Announcement.js";
import NewsletterSubscription from "../models/NewsletterSubscription.js";
import { sendEmail } from "./sendEmail.js";

let lastSentWeek = null;

export const startBulletinScheduler = () => {
  console.log("📅 Weekly Bulletin Scheduler started.");

  // Check every 10 minutes
  setInterval(async () => {
    try {
      const now = new Date();
      // Friday is day 5. Dispatch bulletin between 3:00 PM and 4:00 PM
      const isFridayAfternoon = now.getDay() === 5 && now.getHours() === 15;

      const getWeekNumber = (d) => {
        const oneJan = new Date(d.getFullYear(), 0, 1);
        const numberOfDays = Math.floor((d - oneJan) / (24 * 60 * 60 * 1000));
        return Math.ceil((d.getDay() + 1 + numberOfDays) / 7);
      };

      const currentWeek = `${now.getFullYear()}-W${getWeekNumber(now)}`;

      if (isFridayAfternoon && lastSentWeek !== currentWeek) {
        console.log(`Sending weekly bulletin email for week ${currentWeek}...`);

        // Fetch announcements created in the last 7 days
        const lastWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        const announcements = await Announcement.find({
          createdAt: { $gte: lastWeek },
        }).sort({ pinned: -1, createdAt: -1 });

        if (announcements.length === 0) {
          console.log("No announcements to send for the weekly bulletin.");
          lastSentWeek = currentWeek;
          return;
        }

        const subscribers = await NewsletterSubscription.find();
        if (subscribers.length === 0) {
          console.log("No active subscribers found.");
          lastSentWeek = currentWeek;
          return;
        }

        // Compile email content
        let emailText = `Blessed Sabbath ahead! Here is your weekly Nyanchwa SDA Church bulletin:\n\n`;
        announcements.forEach((ann, idx) => {
          emailText += `${idx + 1}. ${ann.title.toUpperCase()}\n${ann.content}\n\n`;
        });
        emailText += `Have a peaceful Sabbath day!\nNyanchwa SDA Church Secretariat`;

        const emails = subscribers.map((sub) => sub.email);
        console.log(`Dispatching bulletin to ${emails.length} subscribers...`);

        for (const email of emails) {
          try {
            await sendEmail(email, "Weekly Church Notice & Bulletin", emailText);
          } catch (err) {
            console.error(`Failed to send bulletin to ${email}:`, err.message);
          }
        }

        lastSentWeek = currentWeek;
        console.log(`Weekly bulletin dispatch completed.`);
      }
    } catch (error) {
      console.error("Error in Weekly Bulletin Scheduler:", error.message);
    }
  }, 10 * 60 * 1000); // 10 minutes interval
};
