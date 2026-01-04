import { Smartphone } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import type { PaymentApp } from '@/constant/payment-methods'

interface LinePayCardProps {
  app: PaymentApp
}

export function LinePayCard({ app }: LinePayCardProps) {
  const handleAddFriend = () => {
    if (!app.friendLink) return
    window.open(app.friendLink, '_blank', 'noopener,noreferrer')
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
        <p className="text-sm text-muted-foreground leading-relaxed px-1">加入 LINE 好友即可轉帳</p>

        <Button
          onClick={handleAddFriend}
          className="w-full gap-2 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
        >
          <Smartphone className="h-4 w-4" />
          加 LINE 好友
        </Button>
      </CardContent>
    </Card>
  )
}

