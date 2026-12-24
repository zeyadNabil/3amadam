export interface AppSettings {
  branchName: string;
  /** Latin spelling people type into Google. Added to every page title and the structured data. */
  searchName: string;
  address: string;
  phone: string;
  deliveryFeeEgp: number;
  workingHours: string;
  whatsAppOrderEnabled: boolean;
  /** WhatsApp number in international format without "+" (Egypt: 20 + number without leading 0). */
  whatsAppNumber: string;
  /** Talabat link. On phones with the Talabat app installed, this https link opens the app. */
  talabatUrl: string;
  /** Public site origin (no trailing slash), used for absolute share/OG URLs. Keep index.html in sync. */
  siteUrl: string;
  /**
   * Online ordering (add to cart, cart drawer/page, checkout). Hidden for now;
   * all the code is kept, so flipping this to true brings everything back.
   */
  cartEnabled: boolean;
  /**
   * Food photos on cards, categories and tabs. Off until real photos of the dishes exist;
   * the files and mapping stay in the project, so flipping this to true brings them back.
   */
  foodImagesEnabled: boolean;
}

export const APP_SETTINGS: AppSettings = {
  branchName: 'عم ادم للفول والفلافل',
  searchName: '3amadam',
  address:
    'بنزينة وطنية — المنطقة الصناعية الثالثة بجوار الموتوريل — مدينة 6 أكتوبر',
  phone: '01037877887',
  deliveryFeeEgp: 15,
  workingHours: '',
  whatsAppOrderEnabled: true,
  whatsAppNumber: '201037877887',
  talabatUrl: 'https://www.talabat.com/egypt',
  siteUrl: 'https://www.3amadam.com',
  cartEnabled: false,
  foodImagesEnabled: false,
};