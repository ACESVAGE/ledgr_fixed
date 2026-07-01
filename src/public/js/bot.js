// LEDGR Guide Bot
const botResponses = {
  dashboard: {
    msg: "📊 The dashboard shows your key numbers at a glance — income, expenses, net income, and savings for the current month. The cards update as you log entries. The right column shows your upcoming bills and team summary.",
    options: [
      { label: '💰 How do I record income?', key: 'income' },
      { label: '👥 How do I add employees?', key: 'employees' },
      { label: '🤖 What is auto-billing?', key: 'billing' },
    ]
  },
  income: {
    msg: "💰 Go to Income → click 'Record Income'. Enter the date, amount, payment method (Cash, M-Pesa, Card) and an optional description. LEDGR keeps a running total and shows trends in Analytics.",
    options: [
      { label: '🔁 Can it be automated?', key: 'income_auto' },
      { label: '📊 Where do I see trends?', key: 'analytics' },
    ]
  },
  income_auto: {
    msg: "🔁 Currently income is entered manually — this is intentional so you verify each day's figures. A future update will allow M-Pesa transaction imports to auto-populate income entries.",
    options: [{ label: '← Back', key: 'income' }]
  },
  billing: {
    msg: "🤖 Go to Billing → Add Schedule. Set the utility name (Electricity, Water, Wi-Fi etc.), amount, day of month, and the M-Pesa paybill or account number. LEDGR will trigger the STK Push automatically on that day.",
    options: [
      { label: '📱 How does M-Pesa work here?', key: 'mpesa' },
      { label: '📊 Where do I see past payments?', key: 'statements' },
    ]
  },
  mpesa: {
    msg: "📱 LEDGR uses Safaricom's Daraja API. When a bill is due, it sends an STK Push to your M-Pesa number — you just enter your PIN to confirm. You'll also get an SMS and email confirmation.",
    options: [{ label: '← Back to billing', key: 'billing' }]
  },
  employees: {
    msg: "👥 Go to Employees → Add Employee. Fill in name, department (Sales, Delivery, Front Desk, Security), salary, and payment method (M-Pesa number or bank account). Payroll runs automatically at end of month.",
    options: [
      { label: '💸 How does payroll work?', key: 'payroll' },
      { label: '🏢 What departments are available?', key: 'departments' },
    ]
  },
  payroll: {
    msg: "💸 Go to Payroll → Run Payroll. LEDGR calculates gross pay, PAYE, NHIF, NSSF, and net pay for each employee. Admin approves the run, then M-Pesa payments are sent to each employee's number.",
    options: [{ label: '← Back', key: 'employees' }]
  },
  departments: {
    msg: "🏢 Default departments created for you: Sales, Deliveries, Front Desk, Security, Management. You can add custom departments under Employees → Departments.",
    options: [{ label: '← Back', key: 'employees' }]
  },
  analytics: {
    msg: "📈 The Analytics section shows income vs expenses trend lines, weekly bar charts, category breakdowns (utilities vs payroll vs suppliers), and month-over-month comparisons. All charts update in real time.",
    options: [
      { label: '📄 Can I download reports?', key: 'statements' },
      { label: '💰 What about savings?', key: 'savings' },
    ]
  },
  savings: {
    msg: "🐷 Go to Settings to set your savings rate (default 10%). LEDGR automatically calculates your savings allocation from net income each month and logs it in the Savings section. You can track transfers to your savings account.",
    options: [{ label: '← Back', key: 'analytics' }]
  },
  statements: {
    msg: "📄 Go to Statements to download PDF or Excel reports — monthly P&L, payroll summaries, billing receipts, and tax summaries. All auto-generated from your logged data.",
    options: [{ label: '← Main menu', key: 'main' }]
  },
  tax: {
    msg: "🧾 LEDGR tracks VAT (16%), PAYE for payroll, and generates monthly tax summaries. Go to Tax → View Period to see what's owed. Reports are formatted for KRA compliance.",
    options: [{ label: '← Main menu', key: 'main' }]
  },
  start: {
    msg: "🚀 Ready to get started? Click 'Create your free account' to set up your business. It takes under 5 minutes — you'll get default departments, expense categories, and billing slots pre-configured.",
    options: [{ label: '← Show me features first', key: 'main' }]
  },
  main: {
    msg: "What would you like to know about LEDGR?",
    options: [
      { label: '📊 Dashboard overview', key: 'dashboard' },
      { label: '💰 Income tracking', key: 'income' },
      { label: '🤖 Auto-billing', key: 'billing' },
      { label: '👥 Employees & payroll', key: 'employees' },
      { label: '📈 Analytics & reports', key: 'analytics' },
      { label: '🧾 Tax management', key: 'tax' },
    ]
  }
};

function openBot() {
  document.getElementById('botPanel').classList.add('open');
  const overlay = document.getElementById('botOverlay');
  if (overlay) overlay.classList.add('open');
}

function closeBot() {
  document.getElementById('botPanel').classList.remove('open');
  const overlay = document.getElementById('botOverlay');
  if (overlay) overlay.classList.remove('open');
}

function showBotOptions(options) {
  const container = document.getElementById('botOptions');
  if (!container) return;
  container.innerHTML = '';
  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'bot-option';
    btn.textContent = opt.label;
    btn.onclick = () => handleBotOption(opt);
    container.appendChild(btn);
  });
}

function addBotMessage(text, role = 'bot') {
  const container = document.getElementById('botMessages');
  const div = document.createElement('div');
  div.className = `bot-msg ${role}`;
  div.innerHTML = text;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function handleBotOption(opt) {
  addBotMessage(opt.label, 'user');
  document.getElementById('botOptions').innerHTML = '';
  setTimeout(() => {
    const response = botResponses[opt.key] || botResponses.main;
    addBotMessage(response.msg, 'bot');
    if (response.options) showBotOptions(response.options);
  }, 400);
}

function sendBotMsg() {
  const input = document.getElementById('botInput');
  const text = input.value.trim();
  if (!text) return;
  addBotMessage(text, 'user');
  input.value = '';
  document.getElementById('botOptions').innerHTML = '';

  // Simple keyword matching
  const lower = text.toLowerCase();
  let key = 'main';
  if (lower.includes('income') || lower.includes('sales') || lower.includes('revenue')) key = 'income';
  else if (lower.includes('bill') || lower.includes('electricit') || lower.includes('water') || lower.includes('wifi')) key = 'billing';
  else if (lower.includes('mpesa') || lower.includes('m-pesa') || lower.includes('payment')) key = 'mpesa';
  else if (lower.includes('employ') || lower.includes('staff') || lower.includes('worker')) key = 'employees';
  else if (lower.includes('payroll') || lower.includes('salary') || lower.includes('salaries')) key = 'payroll';
  else if (lower.includes('analytic') || lower.includes('chart') || lower.includes('graph') || lower.includes('trend')) key = 'analytics';
  else if (lower.includes('sav')) key = 'savings';
  else if (lower.includes('statement') || lower.includes('report') || lower.includes('pdf')) key = 'statements';
  else if (lower.includes('tax') || lower.includes('vat') || lower.includes('paye') || lower.includes('kra')) key = 'tax';
  else if (lower.includes('start') || lower.includes('register') || lower.includes('sign up')) key = 'start';
  else if (lower.includes('dashboard')) key = 'dashboard';
  else if (lower.includes('department')) key = 'departments';

  setTimeout(() => {
    const response = botResponses[key];
    addBotMessage(response.msg, 'bot');
    if (response.options) showBotOptions(response.options);
  }, 500);
}
