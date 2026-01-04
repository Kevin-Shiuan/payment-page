import { useState } from 'react'
import { Copy, Check, Building2 } from 'lucide-react'
import { toast } from 'sonner'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import type { BankAccount } from '@/constant/payment-methods'

interface BankAccountCardProps {
  bank: BankAccount
}

export function BankAccountCard({ bank }: BankAccountCardProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(bank.accountNumber)
      setCopied(true)
      toast.success('Account number copied!', {
        description: `${bank.name} account number copied to clipboard`,
      })
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error('Failed to copy', {
        description: 'Please try again or copy manually',
      })
    }
  }

  return (
    <Card className="group relative gap-1">
      <CardHeader className="pb-2">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary overflow-hidden">
            {bank.logo ? (
              <img src={bank.logo} alt={bank.name} className="h-full w-full object-contain" />
            ) : (
              <Building2 className="h-5 w-5 text-secondary-foreground" />
            )}
          </div>
          <div>
            <CardTitle className="text-base">{bank.bankCode} {bank.name}</CardTitle>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 gap-3 rounded-lg bg-muted/50 p-3">
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0 flex-1">
              <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider font-semibold">Account Number</p>
              <p className="font-mono text-sm font-medium tracking-wider truncate">{bank.accountNumber}</p>
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={handleCopy}
              className="shrink-0 transition-all duration-200 hover:scale-105 active:scale-95"
              aria-label={copied ? 'Copied' : 'Copy account number'}
            >
              {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
