'use server'

import nodemailer from 'nodemailer'

export async function sendContactMessage(name: string, email: string, message: string) {
  if (!name || !email || !message) {
    return { success: false, message: 'All fields are required.' }
  }

  // Telegram alert
  const telegramBotToken = process.env.TELEGRAM_BOT_TOKEN
  const telegramChatId = process.env.TELEGRAM_CHAT_ID

  if (telegramBotToken && telegramChatId) {
    const text = `📬 *New Contact Message*\n\n*Name:* ${name}\n*Email:* ${email}\n*Message:*\n${message}`
    try {
      await fetch(`https://api.telegram.org/bot${telegramBotToken}/sendMessage`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: telegramChatId,
          text: text,
          parse_mode: 'Markdown',
        }),
      })
    } catch (e) {
      console.error('Error sending Telegram alert:', e)
    }
  } else {
    console.warn('Telegram credentials not set in environment variables.')
  }

  // Email sending
  const emailUser = process.env.EMAIL_USER
  const emailPass = process.env.EMAIL_PASS

  if (emailUser && emailPass) {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    })

    try {
      await transporter.sendMail({
        from: `"${name}" <${emailUser}>`,
        to: 'soksanphork@gmail.com', // destination email
        replyTo: email,
        subject: `Portfolio Contact: Message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Message:</strong><br/>${message.replace(/\n/g, '<br/>')}</p>`,
      })
    } catch (error) {
      console.error('Error sending email:', error)
      return { success: false, message: 'Failed to send email. Please try again later.' }
    }
  } else {
    console.warn('Email credentials not set in environment variables.')
  }

  return { success: true, message: 'Message sent successfully!' }
}
