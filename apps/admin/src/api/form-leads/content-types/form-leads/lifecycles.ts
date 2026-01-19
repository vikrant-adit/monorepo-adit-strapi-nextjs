import { sendGoogleChatMessage } from "../../../../utils/googleChat";

export default {
  async afterCreate(event: any) {
    const entry = event?.result;

    const name = entry?.full_name || entry?.form_data?.full_name || "N/A";
    const email = entry?.email || entry?.form_data?.email || "N/A";
    const phone = entry?.phone || entry?.form_data?.phone || "N/A";

    const leadSource = entry?.lead_source || "Website";
    const pageUrl = entry?.page_url || "N/A";

    const utm = entry?.utms || {};
    const utmCampaign = utm?.utm_campaign || "N/A";
    const utmSource = utm?.utm_source || "direct";
    const utmMedium = utm?.utm_medium || "N/A";

    const msg = `📩 *New Lead Received*
👤 Name: ${name}
📧 Email: ${email}
📞 Phone: ${phone}

🎯 Lead Source: ${leadSource}
🔗 Page: ${pageUrl}

📌 UTM Source: ${utmSource}
📌 UTM Medium: ${utmMedium}
📌 UTM Campaign: ${utmCampaign}
`;
return console.log('CHat generated message:✌️')
    // await sendGoogleChatMessage(msg);
  },
};
