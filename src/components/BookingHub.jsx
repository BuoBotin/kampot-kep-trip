import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MapPin } from 'lucide-react';
import { CONFIRMED_BOOKINGS } from '../data/tripData';
import {
  EASE_OUT,
  FADE_UP_INITIAL,
  FADE_UP_VISIBLE,
  IOS_SPRING,
  REVEAL_VIEWPORT,
  TAP_SPRING,
} from '../lib/motion';
import SectionHeading from './SectionHeading';

const usd = (n) => `$${n.toFixed(2)}`;

function Row({ label, children, strong }) {
  return (
    <div className="hairline flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-3">
      <dt className="text-sm text-slate-600 dark:text-slate-300 shrink-0">{label}</dt>
      <dd
        className={`ml-auto flex flex-wrap items-baseline justify-end gap-x-1.5 text-sm text-right tabular-nums text-slate-900 dark:text-slate-50 ${
          strong ? 'font-heading font-semibold' : ''
        }`}
      >
        {children}
      </dd>
    </div>
  );
}

function Badge({ children }) {
  return (
    <span className="shrink-0 text-xs font-heading font-semibold text-emerald-800 dark:text-emerald-200 bg-emerald-500/15 dark:bg-emerald-400/15 px-3 py-1 rounded-full">
      {children}
    </span>
  );
}

const pillCls =
  'glass-tile inline-flex items-center justify-center gap-1.5 min-h-[44px] px-2.5 sm:px-4 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap text-slate-900 dark:text-slate-50 hover:bg-white/80 dark:hover:bg-white/15 transition-colors';

export default function BookingHub() {
  const { accommodation: a, motorbikes: m, summary: s } = CONFIRMED_BOOKINGS;

  return (
    <section id="bookings" className="py-10 sm:py-14 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          title="Bookings"
          subtitle="កក់រួចរាល់ហើយសម្រាប់ថ្ងៃ ១២–១៣ ធ្នូ នៅ Kampot River Bungalow។"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
          <motion.article
            initial={FADE_UP_INITIAL}
            whileInView={FADE_UP_VISIBLE}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.4, delay: 0, ease: EASE_OUT }}
            className="glass-card p-5 sm:p-7 flex flex-col min-w-0"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-muol font-bold text-lg sm:text-xl leading-[1.55] text-slate-900 dark:text-slate-50">
                {a.title}
              </h3>
              <Badge>{a.badge}</Badge>
            </div>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {a.location}
            </p>

            <dl className="mt-4">
              <Row label="បន្ទប់">{a.roomType}</Row>
              <Row label="ថែមជូន">{a.perks}</Row>
              <Row label="Check-in / Check-out">
                {a.checkIn} / {a.checkOut}
              </Row>
              <Row label="តម្លៃសរុប" strong>
                <span>{usd(a.payment.total)}</span>
                <span className="font-normal text-slate-600 dark:text-slate-300">
                  (${Number.isInteger(a.payment.perPerson) ? a.payment.perPerson : a.payment.perPerson.toFixed(2)}/នាក់)
                </span>
              </Row>
              <Row label="កក់មុន">{usd(a.payment.depositPaid)}</Row>
              <Row label="នៅខ្វះ">{usd(a.payment.receiptBalance)}</Row>
            </dl>

            <div className="mt-auto pt-5 grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:items-center">
              <motion.a
                href={a.contacts.phoneHref}
                whileTap={TAP_SPRING}
                transition={IOS_SPRING}
                aria-label={`Call ${a.contacts.phoneDisplay}`}
                className={pillCls}
              >
                <Phone strokeWidth={1.6} className="w-4 h-4 shrink-0" />
                <span className="sm:hidden">Call</span>
                <span className="hidden sm:inline">{a.contacts.phoneDisplay}</span>
              </motion.a>
              <motion.a
                href={a.contacts.telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={TAP_SPRING}
                transition={IOS_SPRING}
                aria-label={`Telegram ${a.contacts.telegramDisplay}`}
                className={pillCls}
              >
                <span className="sm:hidden">Telegram</span>
                <span className="hidden sm:inline">
                  Telegram {a.contacts.telegramDisplay}
                </span>
              </motion.a>
              <motion.a
                href={a.contacts.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={TAP_SPRING}
                transition={IOS_SPRING}
                aria-label="Open Kampot River Bungalow in Google Maps"
                className={pillCls}
              >
                <MapPin strokeWidth={1.6} className="w-4 h-4 shrink-0" />
                <span className="sm:hidden">Maps</span>
                <span className="hidden sm:inline">Google Maps</span>
              </motion.a>
            </div>
          </motion.article>

          <motion.article
            initial={FADE_UP_INITIAL}
            whileInView={FADE_UP_VISIBLE}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.4, delay: 0.06, ease: EASE_OUT }}
            className="glass-card p-5 sm:p-7 flex flex-col min-w-0"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-muol font-bold text-lg sm:text-xl leading-[1.55] text-slate-900 dark:text-slate-50">
                {m.title}
              </h3>
              <Badge>{m.badge}</Badge>
            </div>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {m.arrangement}
            </p>

            <dl className="mt-4">
              <Row label="ចំនួនម៉ូតូ">{m.quantity}</Row>
              <Row label="ទទួល / សង">
                {m.pickupTime} / {m.returnTime}
              </Row>
              <Row label="តម្លៃសរុប" strong>
                <span>{usd(m.payment.total)}</span>
                <span className="font-normal text-slate-600 dark:text-slate-300">
                  ({usd(m.payment.perPerson)}/នាក់)
                </span>
              </Row>
              <Row label="កក់មុន">{usd(m.payment.depositPaid)}</Row>
              <Row label="នៅខ្វះ">{usd(m.payment.balanceDue)}</Row>
            </dl>

            <p className="mt-auto pt-5 text-sm text-slate-600 dark:text-slate-300">
              {m.note}
            </p>
          </motion.article>
        </div>

        {/* Payment summary */}
        <motion.div
          initial={FADE_UP_INITIAL}
          whileInView={FADE_UP_VISIBLE}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.4, delay: 0.1, ease: EASE_OUT }}
          className="glass-well mt-4 lg:mt-6 rounded-[20px] sm:rounded-[22px] px-4 sm:px-6 py-4 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 sm:gap-3"
        >
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm text-slate-800 dark:text-slate-100 tabular-nums leading-relaxed">
            <span>
              <span className="text-slate-600 dark:text-slate-300">កក់មុនសរុប</span>{' '}
              <strong className="font-heading font-bold">{usd(s.totalDepositPaid)}</strong>{' '}
              <span className="text-slate-600 dark:text-slate-300">
                ({usd(s.depositPerPerson)}/នាក់)
              </span>
            </span>
            <span className="hidden sm:inline mx-1 text-slate-300 dark:text-slate-600">|</span>
            <span>
              <span className="text-slate-600 dark:text-slate-300">
                នៅខ្វះត្រូវបង់ពេលទៅដល់
              </span>{' '}
              <strong className="font-heading font-bold">{usd(s.receiptBalanceDue)}</strong>{' '}
              <span className="text-slate-600 dark:text-slate-300">
                ({usd(s.balancePerPerson)}/នាក់)
              </span>
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">{s.tip}</p>
        </motion.div>
      </div>
    </section>
  );
}
