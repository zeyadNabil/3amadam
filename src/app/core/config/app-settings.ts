export interface AppSettings {
  branchName: string;
  address: string;
  phone: string;
  deliveryFeeEgp: number;
  workingHours: string;
  whatsAppOrderEnabled: boolean;
  /** WhatsApp number in international format without "+" (Egypt: 20 + number without leading 0). */
  whatsAppNumber: string;
  /** Talabat link. On phones with the Talabat app installed, this https link opens the app. */
  talabatUrl: string;
}

export const APP_SETTINGS: AppSettings = {
  branchName: 'عم ادم للفول والفلافل',
  address:
    'المنطقة الصناعية الثالثة بجوار الموتوريل — مدينة 6 أكتوبر',
  phone: '01037877887',
  deliveryFeeEgp: 15,
  workingHours: '',
  whatsAppOrderEnabled: true,
  whatsAppNumber: '201037877887',
  talabatUrl: 'https://www.talabat.com/egypt',
};