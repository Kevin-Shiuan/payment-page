export interface BankAccount {
  id: string
  name: string
  bankCode: string
  accountNumber: string
  logo?: string
}

export interface PaymentApp {
  id: string
  name: string
  bankCode?: string
  accountNumber?: string
  link?: string
  friendLink?: string
  fallbackUrl?: string
  logo?: string
}

// Sample bank accounts - replace with your actual bank details
export const bankAccounts: BankAccount[] = [
  {
    id: 'ctbc',
    name: '中國信託',
    logo: '/logos/ctbc.webp',
    bankCode: '822',
    accountNumber: '705540182233',
  },
  {
    id: 'esun',
    name: '玉山銀行',
    logo: '/logos/esun.png',
    bankCode: '808',
    accountNumber: '0266979298461',
  },
  {
    id: 'yuanta',
    name: '元大銀行',
    logo: '/logos/yuanta.webp',
    bankCode: '806',
    accountNumber: '20362709980373',
  },
]

// Sample payment apps - replace with your actual app links
export const paymentApps: PaymentApp[] = [
  {
    id: 'jko-pay',
    name: '街口支付',
    logo: '/logos/jko.jpeg',
    bankCode: '396',
    accountNumber: '904977901',
    link: 'https://www.jkopay.com/transfer?j=Transfer:904977901',
  },
  {
    id: 'line-pay',
    name: 'LINE Pay',
    logo: '/logos/linepay.webp',
    friendLink: 'https://line.me/ti/p/L9FBVWjZGK',
  },
  {
    id: 'ipass',
    name: 'iPass MONEY',
    logo: '/logos/ipass.webp',
    bankCode: '391',
    accountNumber: '5018106614',
  },
]
