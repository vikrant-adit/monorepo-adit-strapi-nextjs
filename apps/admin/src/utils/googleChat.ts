export async function sendGoogleChatMessage(text: string) {
  const webhookUrl = process.env.GOOGLE_CHAT_WEBHOOK_URL;

  if (!webhookUrl) {
    console.log("⚠️ GOOGLE_CHAT_WEBHOOK_URL not set, skipping message.");
    return;
  }

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("❌ Google Chat webhook failed:", res.status, errText);
    } else {
      console.log("✅ Google Chat message sent");
    }
  } catch (err) {
    console.error("❌ Google Chat webhook error:", err);
  }
}
