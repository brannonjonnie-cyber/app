import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export async function POST(request: NextRequest) {
  try {
    // Get IP address from headers
    const forwarded = request.headers.get("x-forwarded-for")
    const ip = forwarded ? forwarded.split(",")[0] : request.headers.get("x-real-ip") || "Unknown"

    // Get location data from IP
    let city = "Unknown"
    let country = "Unknown"

    try {
      // Use ipapi.co for geolocation (free tier available)
      const geoResponse = await fetch(`https://ipapi.co/${ip}/json/`)
      if (geoResponse.ok) {
        const geoData = await geoResponse.json()
        city = geoData.city || "Unknown"
        country = geoData.country_name || "Unknown"
      }
    } catch (geoError) {
      console.error("Geolocation error:", geoError)
    }

    // Send to Telegram
    const botToken = process.env.TELEGRAM_BOT_TOKEN
    const chatId = process.env.TELEGRAM_CHAT_ID

    if (!botToken || !chatId) {
      return NextResponse.json({ error: "Telegram credentials not configured" }, { status: 500 })
    }

    const message = `🔔 <b>New Visitor</b>

<b>IP Address:</b> <code>${ip}</code>
<b>Location:</b> <code>${city}, ${country}</code>
<b>Time:</b> <code>${new Date().toLocaleString()}</code>`

    await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: "HTML",
      }),
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error sending visitor notification:", error)
    return NextResponse.json({ error: "Failed to send notification" }, { status: 500 })
  }
}
