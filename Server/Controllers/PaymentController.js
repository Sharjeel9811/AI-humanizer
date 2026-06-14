import Stripe from 'stripe';
import User from '../Models/UserModel.js';

let stripe;
try {
  stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
} catch (e) {
  console.warn('Stripe not initialized:', e.message);
}

const PLAN_CONFIG = {
  pro: {
    name: 'Pro',
    amount: 1900,
    credits: 5000,
  },
  team: {
    name: 'Team',
    amount: 4900,
    credits: 10000,
  },
};

export const createCheckoutSession = async (req, res) => {
  const { planKey, email } = req.body;

  if (!planKey || !email) {
    return res.status(400).json({ message: 'Plan and email are required' });
  }

  const plan = PLAN_CONFIG[planKey];

  if (!plan) {
    return res.status(400).json({ message: 'Unsupported plan' });
  }

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      customer_email: email,
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `${plan.name} Plan`,
              description: `${plan.credits} credits for AI humanizing`,
            },
            unit_amount: plan.amount,
          },
          quantity: 1,
        },
      ],
      success_url: `${process.env.CLIENT_URL || 'http://localhost:5173'}/dashboard?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.CLIENT_URL || 'http://localhost:5173'}/#pricing`,
      metadata: {
        email,
        planKey,
        planName: plan.name,
        credits: String(plan.credits),
      },
    });

    return res.status(200).json({ url: session.url, sessionId: session.id });
  } catch (error) {
    console.error('createCheckoutSession error:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

export const verifyCheckoutSession = async (req, res) => {
  const { sessionId, email } = req.query;

  if (!sessionId || !email) {
    return res.status(400).json({ message: 'Session ID and email are required' });
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status !== 'paid') {
      return res.status(400).json({ message: 'Payment not completed yet' });
    }

    const sessionEmail = session.metadata?.email || session.customer_email;

    if (sessionEmail !== email) {
      return res.status(403).json({ message: 'Session email mismatch' });
    }

    const credits = Number(session.metadata?.credits || 1000);
    const planName = session.metadata?.planName || 'Pro';
    const user = await User.findOneAndUpdate(
      { email },
      {
        $set: {
          plan: planName,
          credits,
        },
      },
      { new: true },
    );

    return res.status(200).json({ message: 'Payment verified', user });
  } catch (error) {
    console.error('verifyCheckoutSession error:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};
