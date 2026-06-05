function Footer() {
  return (
    <footer className="mx-auto w-full max-w-7xl px-6 pb-8 pt-10 lg:px-8">
      <div className="border-t border-slate-900/5 py-8 md:flex md:items-center md:justify-between">
        <div className="flex justify-center gap-6 text-sm font-medium text-slate-500 md:order-2">
          <a
            href="https://github.com/gabriel/fintech-transaction-dashboard"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-slate-900"
          >
            GitHub
          </a>
          <a href="#transactions" className="transition-colors hover:text-slate-900">
            Transactions
          </a>
          <a href="#risk" className="transition-colors hover:text-slate-900">
            Risk review
          </a>
        </div>
        <div className="mt-8 md:order-1 md:mt-0">
          <p className="text-center text-xs leading-5 text-slate-500">LedgerOps transaction dashboard.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
