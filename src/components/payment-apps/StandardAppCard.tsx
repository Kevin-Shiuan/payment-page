import { useState } from 'react'
import { ExternalLink, Smartphone, Copy, Check } from 'lucide-react'
import { toast } from 'sonner'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import type { PaymentApp } from '@/constant/payment-methods'

interface StandardAppCardProps {
  app: PaymentApp
}

export function StandardAppCard({ app }: StandardAppCardProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    if (!app.accountNumber) return
    try {
      await navigator.clipboard.writeText(app.accountNumber)
      setCopied(true)
      toast.success('Account number copied!', {
        description: `${app.name} account number copied to clipboard`,
      })
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error('Failed to copy', {
        description: 'Please try again or copy manually',
      })
    }
  }

  const handleOpenApp = () => {
    if (!app.link) return
    window.open(app.link, '_blank', 'noopener,noreferrer')
  }

  return (
    <Card className="group relative flex flex-col h-full gap-1">
      <CardHeader className="pb-2">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary overflow-hidden shrink-0">
            {app.logo ? (
              <img src={app.logo} alt={app.name} className="h-full w-full object-contain" />
            ) : (
              <Smartphone className="h-5 w-5 text-secondary-foreground" />
            )}
          </div>
          <div>
            <CardTitle className="text-base">
              {app.bankCode ? `${app.bankCode} ${app.name}` : app.name}
            </CardTitle>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 flex-1 flex flex-col justify-end">
        {app.accountNumber && (
          <div className="flex items-center justify-between gap-4 rounded-lg bg-muted/50 p-3 mt-2">
            <div className="min-w-0 flex-1">
              <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider font-semibold">
                Account Number
              </p>
              <p className="font-mono text-sm font-medium tracking-wider truncate">{app.accountNumber}</p>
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
        )}
        
        {app.link && (
          <Button
            onClick={handleOpenApp}
            className="w-full gap-2 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <ExternalLink className="h-4 w-4" />
            開啟 {app.name}
          </Button>
        )}
      </CardContent>
    </Card>
  )
}

