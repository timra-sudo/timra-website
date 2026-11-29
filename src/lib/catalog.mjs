import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

export const services = [
  {
    slug: 'lead-response-automation', symbol: '↳', short: 'Lead response & booking',
    title: 'Lead Response & Booking Automation',
    description: 'Reply to new enquiries, route them to the right person and help prospects book without chasing them across inboxes.',
    pain: 'A lead comes in while you’re with a client. By the time you find it, someone else has replied.',
    summary: 'Connect your intake, first reply and calendar so new enquiries get a clear next step. Timra builds and tests one workflow around the tools your team already uses.',
    flow: ['Capture enquiries from an agreed channel', 'Check for incomplete or duplicate requests', 'Send an approved acknowledgement and booking step', 'Route exceptions to a named person'],
    checks: ['Duplicate enquiries across channels', 'After-hours arrivals and unavailable time slots', 'Missing details and unusual requests'],
    measures: ['Time to first acknowledgement', 'Hands-on minutes per standard enquiry', 'Exceptions that need a person'],
    article: 'automate-lead-follow-up',
  },
  {
    slug: 'invoice-follow-up-automation', symbol: '≡', short: 'Invoice follow-up',
    title: 'Invoice Follow-Up Automation',
    description: 'Send timely overdue invoice reminders and route disputes, partial payments and mismatches to your team.',
    pain: 'Your team opens the same spreadsheet every week to find out who still needs a reminder.',
    summary: 'Turn routine invoice chasing into a defined reminder process. Timra checks payment status, approval rules and reply handling before automating any sends.',
    flow: ['Read open invoices from your agreed source', 'Check due dates, payment status and exclusions', 'Prepare or send approved reminders on a schedule', 'Pause reminders when an exception needs review'],
    checks: ['Paid and partly paid invoices', 'Disputed invoices and do-not-contact cases', 'Wrong billing contacts and duplicate reminders'],
    measures: ['Hands-on time preparing each reminder batch', 'Skipped, paused and approved exceptions', 'Reminders sent against the right invoice'],
    article: 'automate-invoice-reminders',
  },
  {
    slug: 'client-onboarding-automation', symbol: '⇥', short: 'Client onboarding',
    title: 'Client Onboarding Automation',
    description: 'Gather intake details, create handover tasks and show new clients what happens next.',
    pain: 'A client signs, then someone has to remember which form, file and welcome message go out next.',
    summary: 'Give each new client a consistent start. Timra connects the handoff from signed agreement to intake, internal tasks and next steps, with a clear review path for anything unusual.',
    flow: ['Trigger from your approved new-client event', 'Collect the required information in one place', 'Create internal tasks and assign owners', 'Flag missing information and hand off exceptions'],
    checks: ['Incomplete forms and duplicate client records', 'Multi-contact accounts and permission boundaries', 'Failed handoffs and late forms'],
    measures: ['Manual steps per onboarded client', 'Time to reach a ready-to-start handover', 'Incomplete or incorrectly routed records'],
    article: 'what-to-automate-first',
  },
];

export const markets = [
  {
    slug: 'south-africa', name: 'South Africa', price: 'R6,500', currency: 'ZAR',
    description: 'Workflow automation for South African service businesses, from WhatsApp enquiries to booking and invoice follow-up. Fixed-scope sprint at R6,500.',
    intro: 'Timra helps small South African service teams spend less time moving enquiries, bookings and invoice updates between tools.',
    advice: [
      ['Bring WhatsApp and web enquiries into one queue', 'Agree what information belongs in the handoff, how duplicates are recognised, and when a team member should reply personally.'],
      ['Make proof of payment an explicit review step', 'Decide how you confirm a payment, what happens when a reference is unclear and when to pause an invoice reminder.'],
      ['Start with the tools your team already checks', 'Map the job across your shared inbox, calendar and accounting records before adding a subscription.'],
    ],
    service: services[0],
  },
  {
    slug: 'united-kingdom', name: 'the UK', label: 'United Kingdom', price: '£350', currency: 'GBP',
    description: 'Workflow automation for UK service businesses. Test and build one admin process for a fixed £350 sprint.',
    intro: 'Timra helps UK service businesses make routine admin more predictable, from chasing overdue invoices to handing over new clients.',
    advice: [
      ['Route invoice disputes before reminders go out', 'Use agreed payment terms and suppression rules. Test partial payments and disputed items with a review step before sending any reminder.'],
      ['Map responsibilities in a shared inbox', 'Decide who picks up enquiries on busy days, what happens outside working hours and where exceptions are recorded.'],
      ['Measure the review time', 'Include approvals and changes in your manual baseline so the business case reflects the work your team still does.'],
    ],
    service: services[1],
  },
  {
    slug: 'united-states', name: 'the US', label: 'United States', price: '$450', currency: 'USD',
    description: 'Workflow automation for US small businesses. Fix one repetitive lead, scheduling or onboarding workflow in a fixed $450 sprint.',
    intro: 'Timra helps US service businesses connect web enquiries, scheduling and client intake so small teams can follow up consistently.',
    advice: [
      ['Test the handoff for all the time zones you serve', 'Check that appointment confirmations show the intended local time and that requests reaching you after hours have an owner.'],
      ['Start with inbound requests', 'Map what comes from your website, how records reach your CRM and how the team identifies duplicates before sending a response.'],
      ['Keep unusual requests visible', 'Route out-of-area enquiries, incomplete records and scheduling exceptions to a named person.'],
    ],
    service: services[2],
  },
];

const insightsDirectory = join(process.cwd(), 'src', 'content', 'insights');
export const articles = readdirSync(insightsDirectory)
  .filter((filename) => filename.endsWith('.json'))
  .map((filename) => JSON.parse(readFileSync(join(insightsDirectory, filename), 'utf8')))
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
export const articlePath = (slug) => '/insights/' + slug + '/';
export const servicePath = (slug) => '/services/' + slug + '/';
export const marketPath = (slug) => '/markets/' + slug + '/';
