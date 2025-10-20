import nodemailer from 'nodemailer'

interface EmailOptions {
  to: string
  subject: string
  html: string
  text?: string
}

class EmailService {
  private transporter: nodemailer.Transporter

  constructor() {
    this.transporter = nodemailer.createTransporter({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })
  }

  async sendEmail({ to, subject, html, text }: EmailOptions) {
    try {
      const info = await this.transporter.sendMail({
        from: `"Membership Platform" <${process.env.SMTP_USER}>`,
        to,
        subject,
        html,
        text: text || this.htmlToText(html),
      })

      console.log('Email sent:', info.messageId)
      return { success: true, messageId: info.messageId }
    } catch (error) {
      console.error('Email sending failed:', error)
      return { success: false, error: error.message }
    }
  }

  private htmlToText(html: string): string {
    return html.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim()
  }

  // Email templates
  async sendWelcomeEmail(user: { name: string; email: string }) {
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Welcome to Membership Platform</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #2563eb; margin-bottom: 10px;">Welcome to Membership Platform!</h1>
            <p style="font-size: 18px; color: #666;">Hi ${user.name},</p>
          </div>
          
          <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin-bottom: 30px;">
            <h2 style="color: #1e293b; margin-top: 0;">Welcome aboard! 🎉</h2>
            <p>Thank you for joining our membership platform. You now have access to:</p>
            <ul style="color: #475569;">
              <li>Exclusive content library</li>
              <li>Member-only resources</li>
              <li>Community access</li>
              <li>Priority support</li>
            </ul>
          </div>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.NEXTAUTH_URL}/dashboard" 
               style="background: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
              Access Your Dashboard
            </a>
          </div>
          
          <div style="border-top: 1px solid #e2e8f0; padding-top: 20px; margin-top: 30px;">
            <p style="font-size: 14px; color: #64748b;">
              If you have any questions, feel free to reach out to our support team.
            </p>
            <p style="font-size: 14px; color: #64748b;">
              Best regards,<br>
              The Membership Platform Team
            </p>
          </div>
        </body>
      </html>
    `

    return this.sendEmail({
      to: user.email,
      subject: 'Welcome to Membership Platform!',
      html,
    })
  }

  async sendPaymentReceipt(order: {
    user: { name: string; email: string }
    amount: number
    currency: string
    description: string
  }) {
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Payment Receipt</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #2563eb; margin-bottom: 10px;">Payment Receipt</h1>
            <p style="font-size: 18px; color: #666;">Hi ${order.user.name},</p>
          </div>
          
          <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin-bottom: 30px;">
            <h2 style="color: #1e293b; margin-top: 0;">Payment Confirmed ✅</h2>
            <p>Thank you for your payment. Here are the details:</p>
            
            <div style="background: white; padding: 15px; border-radius: 6px; margin: 15px 0;">
              <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                <span><strong>Description:</strong></span>
                <span>${order.description}</span>
              </div>
              <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                <span><strong>Amount:</strong></span>
                <span><strong>${(order.amount / 100).toFixed(2)} ${order.currency.toUpperCase()}</strong></span>
              </div>
              <div style="display: flex; justify-content: space-between;">
                <span><strong>Date:</strong></span>
                <span>${new Date().toLocaleDateString()}</span>
              </div>
            </div>
          </div>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.NEXTAUTH_URL}/dashboard" 
               style="background: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
              View Your Account
            </a>
          </div>
          
          <div style="border-top: 1px solid #e2e8f0; padding-top: 20px; margin-top: 30px;">
            <p style="font-size: 14px; color: #64748b;">
              This receipt was automatically generated. Keep this email for your records.
            </p>
            <p style="font-size: 14px; color: #64748b;">
              If you have any questions about this payment, please contact our support team.
            </p>
          </div>
        </body>
      </html>
    `

    return this.sendEmail({
      to: order.user.email,
      subject: 'Payment Receipt - Membership Platform',
      html,
    })
  }

  async sendSubscriptionRenewalReminder(subscription: {
    user: { name: string; email: string }
    planName: string
    renewalDate: Date
    amount: number
    currency: string
  }) {
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Subscription Renewal Reminder</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #2563eb; margin-bottom: 10px;">Subscription Renewal Reminder</h1>
            <p style="font-size: 18px; color: #666;">Hi ${subscription.user.name},</p>
          </div>
          
          <div style="background: #fef3c7; padding: 20px; border-radius: 8px; margin-bottom: 30px; border-left: 4px solid #f59e0b;">
            <h2 style="color: #92400e; margin-top: 0;">Renewal Coming Up ⏰</h2>
            <p>Your ${subscription.planName} subscription will renew on <strong>${subscription.renewalDate.toLocaleDateString()}</strong>.</p>
            <p>Amount: <strong>${(subscription.amount / 100).toFixed(2)} ${subscription.currency.toUpperCase()}</strong></p>
          </div>
          
          <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin-bottom: 30px;">
            <h3 style="color: #1e293b; margin-top: 0;">What happens next?</h3>
            <ul style="color: #475569;">
              <li>Your subscription will automatically renew</li>
              <li>You'll continue to have access to all premium features</li>
              <li>You'll receive a payment receipt via email</li>
            </ul>
          </div>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.NEXTAUTH_URL}/dashboard" 
               style="background: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; margin-right: 10px;">
              Manage Subscription
            </a>
            <a href="${process.env.NEXTAUTH_URL}/pricing" 
               style="background: #64748b; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
              View Plans
            </a>
          </div>
          
          <div style="border-top: 1px solid #e2e8f0; padding-top: 20px; margin-top: 30px;">
            <p style="font-size: 14px; color: #64748b;">
              You can cancel or modify your subscription anytime from your dashboard.
            </p>
          </div>
        </body>
      </html>
    `

    return this.sendEmail({
      to: subscription.user.email,
      subject: 'Subscription Renewal Reminder - Membership Platform',
      html,
    })
  }
}

export const emailService = new EmailService()
