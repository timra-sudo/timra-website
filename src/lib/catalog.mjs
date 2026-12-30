import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

export const services = [
  {
    slug: 'lead-response-automation', symbol: '↳', short: 'Lead response & booking',
    title: 'Lead Response & Booking Automation',
    description: 'Reply to leads, route enquiries and help prospects book.',
    pain: 'Give a lead a clear next step while your team is busy.',
    summary: 'Connect your inbox, first reply and calendar so leads can book sooner.',
    flow: ['Capture enquiries from an agreed channel', 'Check for incomplete or duplicate requests', 'Send an approved acknowledgement and booking step', 'Route exceptions to a named person'],
    checks: ['Duplicate enquiries across channels', 'After-hours arrivals and unavailable time slots', 'Missing details and unusual requests'],
    measures: ['Time to first acknowledgement', 'Hands-on minutes per standard enquiry', 'Exceptions that need a person'],
    article: 'automate-lead-follow-up',
  },
  {
    slug: 'invoice-follow-up-automation', symbol: '≡', short: 'Invoice follow-up',
    title: 'Invoice Follow-Up Automation',
    description: 'Send timely overdue invoice reminders and route disputes, partial payments and mismatches to your team.',
    pain: 'Send reminders based on the latest payment status.',
    summary: 'Fewer manual reminders. Keep payment checks and approvals in the workflow.',
    flow: ['Read open invoices from your agreed source', 'Check due dates, payment status and exclusions', 'Prepare or send approved reminders on a schedule', 'Pause reminders when an exception needs review'],
    checks: ['Paid and partly paid invoices', 'Disputed invoices and do-not-contact cases', 'Wrong billing contacts and duplicate reminders'],
    measures: ['Hands-on time preparing each reminder batch', 'Skipped, paused and approved exceptions', 'Reminders sent against the right invoice'],
    article: 'automate-invoice-reminders',
  },
  {
    slug: 'client-onboarding-automation', symbol: '⇥', short: 'Client onboarding',
    title: 'Client Onboarding Automation',
    description: 'Gather intake details, create handover tasks and show new clients what happens next.',
    pain: 'Give clients a clear next step as soon as they sign.',
    summary: 'Connect the signed agreement to intake, task owners and review.',
    flow: ['Trigger from your approved new-client event', 'Collect the required information in one place', 'Create internal tasks and assign owners', 'Flag missing information and hand off exceptions'],
    checks: ['Incomplete forms and duplicate client records', 'Multi-contact accounts and permission boundaries', 'Failed handoffs and late forms'],
    measures: ['Manual steps per onboarded client', 'Time to reach a ready-to-start handover', 'Incomplete or incorrectly routed records'],
    article: 'what-to-automate-first',
  },
];

export const workflowSprintPrice = 'US$149–$299';

export const markets = [
  {
    slug: 'south-africa', name: 'South Africa',
    description: 'Workflow automation for South African service businesses, from WhatsApp enquiries to booking and invoice follow-up. A custom workflow with launch pricing of US$149–$299, depending on scope.',
    intro: 'Spend less time moving enquiries, bookings and invoices between tools.',
    advice: [
      ['Bring WhatsApp and web enquiries into one queue', 'Agree what to hand over, how to spot duplicates and when a person should reply.'],
      ['Make proof of payment an explicit review step', 'Agree how to check payments and when to pause a reminder.'],
      ['Start with the tools your team already checks', 'Map the job across your shared inbox, calendar and accounting records before adding a subscription.'],
    ],
    service: services[0],
  },
  {
    slug: 'united-kingdom', name: 'the UK', label: 'United Kingdom',
    description: 'Workflow automation for UK service businesses. Build one admin workflow with launch pricing of US$149–$299, depending on scope.',
    intro: 'Make invoice follow-up, inbox triage and client handovers more predictable.',
    advice: [
      ['Route invoice disputes before reminders go out', 'Check terms, partial payments and disputes before sending reminders.'],
      ['Map responsibilities in a shared inbox', 'Assign an owner for busy days, after-hours enquiries and exceptions.'],
      ['Measure the review time', 'Include approvals and edits when you measure hands-on time.'],
    ],
    service: services[1],
  },
  {
    slug: 'united-states', name: 'the US', label: 'United States',
    description: 'Workflow automation for US small businesses. Build a lead, scheduling or onboarding workflow with launch pricing of US$149–$299, depending on scope.',
    intro: 'Connect web enquiries, scheduling and client intake.',
    advice: [
      ['Test the handoff for all the time zones you serve', 'Show the right local time and assign after-hours requests.'],
      ['Start with inbound requests', 'Trace leads from your site to your CRM. Check for duplicates before replying.'],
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

