import {
  BoltIcon,
  BanknotesIcon,
  DevicePhoneMobileIcon,
  ChartBarIcon,
  ShieldCheckIcon,
  UserGroupIcon,
  WifiIcon,
  CreditCardIcon,
  ClockIcon,
  BellAlertIcon,
  Cog6ToothIcon,
  ChatBubbleLeftRightIcon,
} from '@heroicons/vue/24/outline'

export const coreFeatures = [
  {
    icon: WifiIcon,
    title: 'Hotspot billing with just a till number',
    description:
      'No paybills, no vouchers to print. Customers pay straight to your M-Pesa till and are connected automatically the moment payment lands.',
  },
  {
    icon: UserGroupIcon,
    title: 'PPPoE subscriber management',
    description:
      'Onboard, suspend, and reconnect PPPoE subscribers automatically based on payment status, with full visibility into every account.',
  },
  {
    icon: BanknotesIcon,
    title: 'Automatic M-Pesa reconciliation',
    description:
      'Every payment is matched to the right subscriber automatically, ending the spreadsheet reconciliation grind at month end.',
  },
  {
    icon: BellAlertIcon,
    title: 'Smart payment reminders',
    description:
      'SMS and email reminders go out before and after due dates, so your team spends less time chasing overdue accounts.',
  },
  {
    icon: ChartBarIcon,
    title: 'Real-time revenue dashboard',
    description:
      'See collections, active subscribers, and outstanding balances across your whole network the moment they happen.',
  },
  {
    icon: Cog6ToothIcon,
    title: 'Router integration',
    description:
      'Connects to your existing network gear to activate and suspend subscribers automatically, with no manual intervention.',
  },
  {
    icon: ShieldCheckIcon,
    title: 'Reliable, secure billing',
    description:
      'Built specifically for the way Kenyan ISPs collect revenue, with your subscriber and payment data kept secure at every step.',
  },
  {
    icon: ChatBubbleLeftRightIcon,
    title: 'Responsive local support',
    description:
      'A team that understands ISP operations in Kenya, ready to help you get set up and stay running.',
  },
] as const

export const pppoeIncludes = [
  'Unlimited subscriber accounts',
  'Automatic activation & suspension',
  'M-Pesa STK Push & Paybill collection',
  'SMS & email invoice reminders',
  'Revenue & subscriber reports',
  'Router / NAS integration',
]

export const hotspotIncludes = [
  'Just one M-Pesa till number required',
  'Instant auto-connect on payment',
  'No vouchers or PIN cards to manage',
  'Real-time revenue reporting',
  'Flexible time & data bundles',
  'Zero hardware lock-in',
]

export const faqs = [
  {
    question: 'Do I need a paybill number to collect hotspot payments?',
    answer:
      'No. With Tandaza, a single M-Pesa till number is all that is required to start collecting hotspot payments. Customers pay directly to the till and are connected automatically — no vouchers, no paybill setup.',
  },
  {
    question: 'How is PPPoE billing calculated?',
    answer:
      'PPPoE billing is Kshs. 25 per active user per month, with a monthly minimum of Kshs. 1,000. You are only charged for the subscribers you actively bill through the platform.',
  },
  {
    question: 'How is hotspot billing calculated?',
    answer:
      'Hotspot billing is 3% of the revenue collected through your till, with a monthly minimum of Kshs. 500. There is no separate charge per hotspot user.',
  },
  {
    question: 'Can I run both PPPoE and hotspot billing together?',
    answer:
      'Yes. Most ISPs on Tandaza run PPPoE and hotspot billing side by side from the same dashboard, with each billed according to its own pricing.',
  },
  {
    question: 'What routers does Tandaza work with?',
    answer:
      'Tandaza integrates with the router and network equipment most Kenyan ISPs already run, so you can connect your existing setup without replacing hardware.',
  },
  {
    question: 'Is there a setup or onboarding fee?',
    answer:
      'There is no separate setup fee. You only pay the standard PPPoE or hotspot billing rates once you are live and collecting payments.',
  },
] as const

export const testimonials = [
  {
    quote:
      'Switching our hotspot collections to a single till number was the single biggest operational fix we made this year. No more vouchers, no more disputes over who paid.',
    name: 'Operations Manager',
    role: 'Wireless ISP, Nairobi',
    rating: 5,
  },
  {
    quote:
      'Our PPPoE suspensions and reconnections used to be a manual, error-prone job. Now it happens automatically the moment a subscriber pays, and our team spends that time on network growth instead.',
    name: 'Network Administrator',
    role: 'Fibre ISP, Nakuru',
    rating: 5,
  },
  {
    quote:
      'Reconciling M-Pesa payments against subscriber accounts used to take our finance team days every month. With Tandaza it is automatic, and the reports are ready whenever we need them.',
    name: 'Finance Lead',
    role: 'Broadband Provider, Kisumu',
    rating: 5,
  },
  {
    quote:
      'The minimum billing structure means it makes sense for us even as a growing provider, and it scales cleanly as we add more subscribers every month.',
    name: 'Founder & Director',
    role: 'Community WiFi Network, Eldoret',
    rating: 5,
  },
  {
    quote:
      'Support actually understands how ISPs in Kenya operate. Setup was fast, and questions get answered by people who know the industry.',
    name: 'General Manager',
    role: 'Regional ISP, Mombasa',
    rating: 5,
  },
  {
    quote:
      'Tandaza is, without question, the most complete ISP billing system we have used in Kenya. Hotspot and PPPoE billing finally live in one place.',
    name: 'Managing Director',
    role: 'Metro ISP, Nairobi',
    rating: 5,
  },
] as const

export { BoltIcon, DevicePhoneMobileIcon, CreditCardIcon, ClockIcon }

export function formatKsh(amount: number) {
  return `Kshs ${Math.round(amount).toLocaleString('en-KE')}`
}
