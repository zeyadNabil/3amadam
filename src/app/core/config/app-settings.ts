export interface AppSettings {
  branchName: string;
  address: string;
  phone: string;
  deliveryFeeEgp: number;
  minimumOrderEgp: number;
  workingHours: string;
  whatsAppOrderEnabled: boolean;
}

export const APP_SETTINGS: AppSettings = {
  branchName: 'عم ادم للفول والفلافل',
  address:
    'المنطقة الصناعية الثالثة بجوار الموتوريل — مدينة 6 أكتوبر',
  phone: '01037877887',
  deliveryFeeEgp: 15,
  minimumOrderEgp: 50,
  workingHours: 'TODO: ساعات العمل من الإدارة',
  whatsAppOrderEnabled: false,
};