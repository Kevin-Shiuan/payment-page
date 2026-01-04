import { BankAccountCard } from '@/components/BankAccountCard'
import { StandardAppCard } from '@/components/payment-apps/StandardAppCard'
import { LinePayCard } from '@/components/payment-apps/LinePayCard'
import { ModeToggle } from '@/components/mode-toggle'
import { bankAccounts, paymentApps } from '@/constant/payment-methods'

export function PaymentPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
        <div className="container mx-auto max-w-6xl flex h-16 items-center justify-between px-4 md:px-8">
          <div className="flex flex-col">
            <h1 className="text-base font-bold tracking-tight md:text-lg">Payment Methods</h1>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">to Kevin Shiuan</p>
          </div>
          <div className="flex items-center gap-4">
            <ModeToggle />
          </div>
        </div>
      </header>

      <main className="container mx-auto max-w-6xl px-4 py-8 md:px-8 md:py-12">
        {/* Bank Accounts Section */}
        <section className="space-y-6 mb-16">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-semibold tracking-tight first:mt-0">銀行帳號</h2>
            <p className="text-sm text-muted-foreground">轉帳至已驗證的銀行帳號</p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {bankAccounts.map((bank) => (
              <BankAccountCard key={bank.id} bank={bank} />
            ))}
          </div>
        </section>

        {/* Payment Apps Section */}
        <section className="space-y-6">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-semibold tracking-tight">Apps</h2>
            <p className="text-sm text-muted-foreground">使用行動支付應用程式轉帳</p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {paymentApps.map((app) =>
              app.id === 'line-pay' ? (
                <LinePayCard key={app.id} app={app} />
              ) : (
                <StandardAppCard key={app.id} app={app} />
              )
            )}
          </div>
        </section>
      </main>
    </div>
  )
}
