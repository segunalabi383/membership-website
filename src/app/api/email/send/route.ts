import { NextRequest, NextResponse } from 'next/server'
import { emailService } from '@/lib/email'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const { type, userId, orderId } = await request.json()

    if (!type || !userId) {
      return NextResponse.json(
        { error: 'Type and userId are required' },
        { status: 400 }
      )
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
    })

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    let result

    switch (type) {
      case 'welcome':
        result = await emailService.sendWelcomeEmail({
          name: user.name || 'User',
          email: user.email,
        })
        break

      case 'payment_receipt':
        if (!orderId) {
          return NextResponse.json(
            { error: 'Order ID is required for payment receipt' },
            { status: 400 }
          )
        }

        const order = await prisma.order.findUnique({
          where: { id: orderId },
          include: { user: true },
        })

        if (!order) {
          return NextResponse.json(
            { error: 'Order not found' },
            { status: 404 }
          )
        }

        result = await emailService.sendPaymentReceipt({
          user: { name: order.user.name || 'User', email: order.user.email },
          amount: order.amount,
          currency: order.currency,
          description: 'Membership Subscription',
        })
        break

      case 'renewal_reminder':
        const subscription = await prisma.subscription.findFirst({
          where: { userId },
          include: { user: true },
        })

        if (!subscription) {
          return NextResponse.json(
            { error: 'Subscription not found' },
            { status: 404 }
          )
        }

        result = await emailService.sendSubscriptionRenewalReminder({
          user: { name: subscription.user.name || 'User', email: subscription.user.email },
          planName: 'Pro Plan', // This should be determined from the subscription
          renewalDate: subscription.currentPeriodEnd,
          amount: 2900, // This should be fetched from Stripe
          currency: 'usd',
        })
        break

      default:
        return NextResponse.json(
          { error: 'Invalid email type' },
          { status: 400 }
        )
    }

    if (result.success) {
      return NextResponse.json({ success: true, messageId: result.messageId })
    } else {
      return NextResponse.json(
        { error: 'Failed to send email', details: result.error },
        { status: 500 }
      )
    }
  } catch (error) {
    console.error('Send email error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
