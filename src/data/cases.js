// Fictional cases used by the prototype.
// Text wrapped in **double asterisks** is shown in bold.
// {AMT} is replaced with the current bonus amount, which the agent can edit.

export const CASES = {
  'CASE-101': {
    title: 'Missing bonus',
    from: 'Daniel Marsh',
    when: 'Today, 09:41',
    message: 'Hi, I deposited €20 on Saturday with the WEEKEND50 code but never got my bonus. Can you check?',
    player: {
      user: 'daniel.marsh', name: 'Daniel Marsh', id: '20591834', initials: 'DM',
      registered: '02 Mar 2024', location: 'Manchester, UK · 1h ago', tier: 'Silver', fraudFlags: 0,
      email: 'd.mar•••@mail.com', phone: '+44 7700 ••• 214', birth: '21 Jul 1991 (35)',
      country: 'United Kingdom · EUR', lastLogin: '09 Dec 2026, 08:57',
    },
    category: ['Promotions', 'Bonuses', 'Missing bonus'],
    transactions: [
      ['TX-101', '06 Dec 2026, 19:22', 'Deposit', 'Visa ••3381', '+€20.00', 'Completed'],
      ['TX-102', '06 Dec 2026, 19:40', 'Bet placed', 'Sportsbook', '−€20.00', 'Completed'],
      ['TX-103', '01 Dec 2026, 12:05', 'Withdrawal', 'Visa ••3381', '−€80.00', 'Completed'],
    ],
    bonuses: [
      ['WEEKEND50', '06 Dec 2026', '50% up to €25', 'Not credited', 'pend'],
      ['WELCOME100', '02 Mar 2024', '100% up to €100', 'Completed', 'ok'],
    ],
    summary: 'Player reports that the **WEEKEND50** bonus wasn’t credited after a **€20 deposit** on 6 Dec. The deposit qualifies; the bonus wasn’t triggered because of a delay in the promotions service.',
    artifacts: [
      '**Deposit TX-101** – €20.00 by Visa ••3381 · 6 Dec, 19:22',
      '**WEEKEND50 terms** – 50% up to €25 · min. deposit €20 · 5–7 Dec',
      '**Bonus status** – opted in, not credited',
      '**Bonus history** – no other bonus claimed this weekend',
    ],
    confidence: { label: 'High confidence', reason: 'All four checks agree with the promotion terms.' },
    steps: [
      { title: 'Confirm the deposit qualifies for WEEKEND50', detail: '€20 deposit within the promotion dates, meets the €20 minimum.', automatic: true },
      { title: 'Issue a {AMT} bonus to the player', detail: 'Credited with the standard 10× wagering.', automatic: true, isBonus: true },
      { title: 'Report the missed bonus to the promotions team', detail: 'Flags the delay so the cause can be fixed for other players.', automatic: true },
      {
        title: 'Reply to the player and resolve the ticket', detail: 'Uses the “Bonus credited” template.', automatic: true,
        reply: 'Hi Daniel,\nThanks for your patience. Your WEEKEND50 bonus of {AMT} has now been added to your account, with the usual 10× wagering.\nBest regards,\nCustomer Support',
      },
    ],
    sources: ['Wallet transactions', 'Bonus history', 'Promotion terms', 'Player profile', 'Promotions service log', 'Reply templates'],
    amount: 10,
    maxAmount: 25,
    doneMessage: 'The {AMT} bonus is issued to the player and the ticket is resolved.',
  },

  'CASE-102': {
    title: 'Missing VIP bonus',
    from: 'Sofia Laine',
    when: 'Today, 10:02',
    message: 'My VIP reload bonus for last week’s €1,000 deposit is missing. My manager said it would be there by now.',
    player: {
      user: 'sofia.laine', name: 'Sofia Laine', id: '31877402', initials: 'SL',
      registered: '14 Jan 2022', location: 'Helsinki, FI · 3h ago', tier: 'Gold – VIP', fraudFlags: 0,
      email: 's.lai•••@mail.com', phone: '+358 40 ••• 918', birth: '03 Nov 1986 (40)',
      country: 'Finland · EUR', lastLogin: '09 Dec 2026, 07:12',
    },
    category: ['Promotions', 'Bonuses', 'Missing bonus'],
    transactions: [
      ['TX-201', '04 Dec 2026, 21:10', 'Deposit', 'Bank transfer', '+€1,000.00', 'Completed'],
      ['TX-202', '05 Dec 2026, 18:30', 'Bet settled (win)', 'Sportsbook', '+€640.00', 'Completed'],
      ['TX-203', '28 Nov 2026, 10:44', 'Withdrawal', 'Bank transfer', '−€500.00', 'Completed'],
    ],
    bonuses: [
      ['VIPRELOAD20', '04 Dec 2026', '20% up to €200', 'Not credited', 'pend'],
      ['VIPRELOAD20', '20 Nov 2026', '20% up to €200', 'Completed', 'ok'],
    ],
    summary: 'VIP player reports that the **VIPRELOAD20** bonus for a **€1,000 deposit** on 4 Dec is missing. The deposit qualifies for €200, but bonuses above **€100** need approval from a VIP manager.',
    artifacts: [
      '**Deposit TX-201** – €1,000.00 by bank transfer · 4 Dec, 21:10',
      '**VIPRELOAD20 terms** – 20% up to €200 · VIP players only',
      '**Bonus status** – eligible, not credited',
      '**Approval rule** – bonuses above €100 need a VIP manager',
    ],
    confidence: { label: 'Medium confidence', reason: 'The deposit qualifies, but the promotion terms changed on 1 Dec. Check the current limit.' },
    steps: [
      { title: 'Confirm the deposit qualifies for VIPRELOAD20', detail: '€1,000 deposit, player is VIP Gold.', automatic: true },
      { title: 'Ask the VIP manager to approve a {AMT} bonus', detail: 'Bonuses above €100 can’t be issued automatically.', automatic: false },
      { title: 'Issue the {AMT} bonus after approval', detail: 'Use the bonus tool once approval is in Audit Notes.', automatic: false, isBonus: true },
      {
        title: 'Reply to the player', detail: 'Uses the “Bonus under review” template.', automatic: false,
        reply: 'Hi Sofia,\nThanks for letting us know. We’re checking your VIP reload bonus now, and it will be added to your account within 24 hours.\nBest regards,\nCustomer Support',
      },
    ],
    sources: ['Wallet transactions', 'Bonus history', 'Promotion terms', 'Player profile', 'Reply templates'],
    amount: 200,
    maxAmount: 200,
  },

  'CASE-103': {
    title: 'Disputed card deposit',
    from: 'Tom Becker',
    when: 'Today, 10:15',
    message: 'My bank says there’s a disputed payment on my card from your site. What happens to my account now?',
    player: {
      user: 'tom.becker', name: 'Tom Becker', id: '44102935', initials: 'TB',
      registered: '30 Aug 2025', location: 'Berlin, DE · 5h ago', tier: 'Bronze', fraudFlags: 1,
      email: 't.bec•••@mail.com', phone: '+49 151 ••• 7720', birth: '12 Feb 1995 (31)',
      country: 'Germany · EUR', lastLogin: '09 Dec 2026, 05:31',
    },
    category: ['Payments', 'Chargebacks', 'Disputed card deposit'],
    transactions: [
      ['TX-301', '02 Dec 2026, 22:47', 'Deposit', 'Mastercard ••5102', '+€300.00', 'Disputed'],
      ['TX-302', '02 Dec 2026, 23:05', 'Bet placed', 'Casino', '−€300.00', 'Completed'],
    ],
    bonuses: [
      ['WELCOME100', '30 Aug 2025', '100% up to €100', 'Completed', 'ok'],
    ],
    notCovered: true,
  },

  'CASE-104': {
    title: 'Missing cashback',
    from: 'Mia Novak',
    when: 'Today, 10:31',
    message: 'I should have got 10% cashback on last week’s casino losses, but nothing has arrived yet.',
    player: {
      user: 'mia.novak', name: 'Mia Novak', id: '52310987', initials: 'MN',
      registered: '11 May 2025', location: 'Ljubljana, SI · 30m ago', tier: 'Silver', fraudFlags: 0,
      email: 'm.nov•••@mail.com', phone: '+386 41 ••• 552', birth: '08 Sep 1993 (33)',
      country: 'Slovenia · EUR', lastLogin: '09 Dec 2026, 09:58',
    },
    category: ['Promotions', 'Bonuses', 'Missing bonus'],
    transactions: [
      ['TX-401', '05 Dec 2026, 22:10', 'Casino round', 'Casino', '−€80.00', 'Completed'],
      ['TX-402', '04 Dec 2026, 20:45', 'Casino round', 'Casino', '−€40.00', 'Completed'],
      ['TX-403', '02 Dec 2026, 18:20', 'Deposit', 'Mastercard ••8810', '+€150.00', 'Completed'],
    ],
    bonuses: [
      ['CASHBACK10', '08 Dec 2026', '10% weekly cashback', 'Not credited', 'pend'],
      ['WELCOME100', '11 May 2025', '100% up to €100', 'Completed', 'ok'],
    ],
    summary: 'Player reports that the **weekly cashback** for last week wasn’t credited. Net casino losses were **€120**, so she qualifies for **€12** under CASHBACK10.',
    artifacts: [
      '**Net losses 1–7 Dec** – €120.00 in casino rounds',
      '**CASHBACK10 terms** – 10% of net weekly losses · min. €50 losses',
      '**Cashback status** – opted in, not credited',
      '**Cashback history** – credited every week in November',
    ],
    confidence: { label: 'High confidence', reason: 'Losses, opt-in and promotion terms all match.' },
    steps: [
      { title: 'Confirm the player qualifies for CASHBACK10', detail: '€120 net losses last week, above the €50 minimum.', automatic: true },
      {
        title: 'Credit €12 cashback to the player', detail: 'Credited as cash, with no wagering.', automatic: true,
        // This step fails on purpose, to show how a failed step is handled.
        fails: true, failMessage: 'The bonus service didn’t respond, so no cashback was credited.',
      },
      { title: 'Report the missed payout to the promotions team', detail: 'Flags the delay so the cause can be fixed for other players.', automatic: true },
      {
        title: 'Reply to the player and resolve the ticket', detail: 'Uses the “Cashback credited” template.', automatic: true,
        reply: 'Hi Mia,\nThanks for your patience. Your weekly cashback of €12 has now been added to your account as cash.\nBest regards,\nCustomer Support',
      },
    ],
    sources: ['Wallet transactions', 'Bonus history', 'Promotion terms', 'Player profile', 'Reply templates'],
    afterFailure: 'credit the cashback with the bonus tool, report the missed payout and send the reply from the case tool.',
  },
};

export const CASE_IDS = Object.keys(CASES);

// Case types the assistant can analyse today (shown for cases it doesn't cover).
export const COVERED_CASE_TYPES = ['Missing bonus', 'Withdrawal pending', 'Documents requested', 'Login problems'];

// Reasons an agent can pick when giving negative feedback.
export const FEEDBACK_REASONS = ['Missing info', 'Wrong facts', 'Wrong plan', 'Unclear summary', 'Wrong case type'];

// Reasons an agent can pick when rejecting a plan ("What I'd add next").
export const REJECT_REASONS = ['The facts are wrong', 'The plan is wrong', 'I’ll handle it myself'];
