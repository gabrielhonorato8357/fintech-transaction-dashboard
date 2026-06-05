const metrics = [
  {
    label: "Total balance",
    value: "$2.48M",
    detail: "Across 12 operating accounts",
    tone: "border-emerald-200 bg-emerald-50 text-emerald-700",
  },
  {
    label: "Today volume",
    value: "$184.7K",
    detail: "1,284 processed payments",
    tone: "border-cyan-200 bg-cyan-50 text-cyan-700",
  },
  {
    label: "Pending review",
    value: "37",
    detail: "9 high-priority exceptions",
    tone: "border-amber-200 bg-amber-50 text-amber-700",
  },
  {
    label: "Chargeback rate",
    value: "0.42%",
    detail: "Down 0.08% from last week",
    tone: "border-rose-200 bg-rose-50 text-rose-700",
  },
];

const cashFlow = [
  { day: "Mon", inflow: 68, outflow: 42 },
  { day: "Tue", inflow: 74, outflow: 51 },
  { day: "Wed", inflow: 58, outflow: 47 },
  { day: "Thu", inflow: 86, outflow: 62 },
  { day: "Fri", inflow: 79, outflow: 55 },
  { day: "Sat", inflow: 46, outflow: 28 },
  { day: "Sun", inflow: 52, outflow: 31 },
];

const transactions: Transaction[] = [
  {
    id: "TX-90842",
    merchant: "Northstar Payroll",
    account: "Operating 4821",
    method: "ACH",
    amount: "$42,840.00",
    status: "Cleared",
    risk: "Low",
  },
  {
    id: "TX-90841",
    merchant: "Atlas Card Network",
    account: "Settlement 1104",
    method: "Card",
    amount: "$18,209.44",
    status: "Pending",
    risk: "Medium",
  },
  {
    id: "TX-90840",
    merchant: "Mercury Vendor Pay",
    account: "Treasury 7710",
    method: "Wire",
    amount: "$96,500.00",
    status: "Review",
    risk: "High",
  },
  {
    id: "TX-90839",
    merchant: "Brightline SaaS",
    account: "Revenue 2248",
    method: "Card",
    amount: "$7,480.18",
    status: "Cleared",
    risk: "Low",
  },
  {
    id: "TX-90838",
    merchant: "Harbor Logistics",
    account: "Operating 4821",
    method: "ACH",
    amount: "$13,925.60",
    status: "Cleared",
    risk: "Low",
  },
];

const accounts = [
  { name: "Operating", number: "4821", balance: "$842,920", utilization: "64%", color: "bg-emerald-500" },
  { name: "Settlement", number: "1104", balance: "$611,482", utilization: "48%", color: "bg-cyan-500" },
  { name: "Treasury", number: "7710", balance: "$1,028,100", utilization: "31%", color: "bg-slate-900" },
];

const alerts = [
  "Wire over approval limit needs second review",
  "ACH return rate increased in retail segment",
  "Card velocity spike from three new merchants",
];

const statusStyles: Record<TransactionStatus, string> = {
  Cleared: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  Pending: "bg-amber-50 text-amber-700 ring-amber-600/20",
  Review: "bg-rose-50 text-rose-700 ring-rose-600/20",
};

const riskStyles: Record<TransactionRisk, string> = {
  Low: "text-emerald-700",
  Medium: "text-amber-700",
  High: "text-rose-700",
};

export default function MainPage() {
  return (
    <main className="px-6 py-8 lg:px-8" id="overview">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <section className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-normal text-emerald-700">Fintech operations</p>
            <h1 className="mt-2 text-3xl font-bold tracking-normal text-slate-950 sm:text-4xl">
              Transaction monitoring dashboard
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
              Track money movement, account liquidity, settlement status, and review queues from one focused workspace.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <button
              type="button"
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
            >
              Export
            </button>
            <button
              type="button"
              className="rounded-lg bg-slate-950 px-3 py-2 font-semibold text-white shadow-sm transition-colors hover:bg-slate-800"
            >
              New transfer
            </button>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Financial metrics">
          {metrics.map((metric) => (
            <article key={metric.label} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-slate-500">{metric.label}</p>
                <span className={`rounded-full border px-2 py-1 text-xs font-semibold ${metric.tone}`}>Live</span>
              </div>
              <p className="mt-4 text-2xl font-bold tracking-normal text-slate-950">{metric.value}</p>
              <p className="mt-2 text-sm text-slate-500">{metric.detail}</p>
            </article>
          ))}
        </section>

        <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1.55fr_1fr]">
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-base font-semibold text-slate-950">Cash flow this week</h2>
                <p className="text-sm text-slate-500">Inflow and outflow by processing day</p>
              </div>
              <div className="flex gap-3 text-xs font-medium text-slate-500">
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Inflow
                </span>
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-slate-900" />
                  Outflow
                </span>
              </div>
            </div>

            <div className="mt-6 grid h-64 grid-cols-7 items-end gap-3 border-b border-slate-200 pb-3">
              {cashFlow.map((item) => (
                <div key={item.day} className="flex h-full flex-col justify-end gap-2">
                  <div className="flex flex-1 items-end justify-center gap-1">
                    <div
                      className="w-full max-w-5 rounded-t bg-emerald-500"
                      style={{ height: `${item.inflow}%` }}
                      aria-hidden="true"
                    />
                    <div
                      className="w-full max-w-5 rounded-t bg-slate-900"
                      style={{ height: `${item.outflow}%` }}
                      aria-hidden="true"
                    />
                  </div>
                  <span className="sr-only">
                    {item.day}: inflow {item.inflow} percent, outflow {item.outflow} percent
                  </span>
                  <p className="text-center text-xs font-medium text-slate-500">{item.day}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm" id="risk">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-slate-950">Risk queue</h2>
                <p className="text-sm text-slate-500">Exceptions needing attention</p>
              </div>
              <span className="rounded-full bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700 ring-1 ring-rose-600/20">
                9 high
              </span>
            </div>
            <div className="mt-5 space-y-3">
              {alerts.map((alert) => (
                <div key={alert} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <p className="text-sm font-medium text-slate-800">{alert}</p>
                  <p className="mt-1 text-xs text-slate-500">Assigned to payment operations</p>
                </div>
              ))}
            </div>
          </aside>
        </section>

        <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_1.4fr]">
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-base font-semibold text-slate-950">Account health</h2>
            <div className="mt-5 space-y-5">
              {accounts.map((account) => (
                <div key={account.number}>
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <div>
                      <p className="font-semibold text-slate-900">{account.name}</p>
                      <p className="text-slate-500">Account ending {account.number}</p>
                    </div>
                    <p className="font-semibold text-slate-950">{account.balance}</p>
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-slate-100">
                    <div className={`h-2 rounded-full ${account.color}`} style={{ width: account.utilization }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white shadow-sm" id="transactions">
            <div className="flex flex-col gap-3 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-base font-semibold text-slate-950">Recent transactions</h2>
                <p className="text-sm text-slate-500">Latest payment activity across connected accounts</p>
              </div>
              <button
                type="button"
                className="w-fit rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                Review all
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-normal text-slate-500">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-semibold">
                      Transaction
                    </th>
                    <th scope="col" className="px-5 py-3 font-semibold">
                      Account
                    </th>
                    <th scope="col" className="px-5 py-3 font-semibold">
                      Method
                    </th>
                    <th scope="col" className="px-5 py-3 font-semibold">
                      Amount
                    </th>
                    <th scope="col" className="px-5 py-3 font-semibold">
                      Status
                    </th>
                    <th scope="col" className="px-5 py-3 font-semibold">
                      Risk
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {transactions.map((transaction) => (
                    <tr key={transaction.id} className="hover:bg-slate-50">
                      <td className="whitespace-nowrap px-5 py-4">
                        <p className="font-semibold text-slate-950">{transaction.merchant}</p>
                        <p className="text-xs text-slate-500">{transaction.id}</p>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-slate-600">{transaction.account}</td>
                      <td className="whitespace-nowrap px-5 py-4 text-slate-600">{transaction.method}</td>
                      <td className="whitespace-nowrap px-5 py-4 font-semibold text-slate-950">{transaction.amount}</td>
                      <td className="whitespace-nowrap px-5 py-4">
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${statusStyles[transaction.status]}`}
                        >
                          {transaction.status}
                        </span>
                      </td>
                      <td className={`whitespace-nowrap px-5 py-4 font-semibold ${riskStyles[transaction.risk]}`}>
                        {transaction.risk}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
type TransactionStatus = "Cleared" | "Pending" | "Review";
type TransactionRisk = "Low" | "Medium" | "High";

interface Transaction {
  id: string;
  merchant: string;
  account: string;
  method: string;
  amount: string;
  status: TransactionStatus;
  risk: TransactionRisk;
}
