// Nhựa Style's price list, copied from the shop's printed menu (pages 1–2). This file is the
// only source of services, prices and combo contents: change it when the paper menu changes.
// English, Korean and Chinese names follow the printed menu; Vietnamese, Japanese and Russian
// are translations of the same lines. Durations are not printed, so none are given.
import type { Lang } from '../i18n/langs';

type Names = Record<Lang, string>;
export interface MenuItem {
  key: string;
  group: 'signature' | 'single';
  price: number;
  priceTo?: number;
  image: string;
  name: Names;
  /** Combo contents, in the order printed. */
  includes?: Names[];
}

// Items printed inside the combos.
const I = {
  shave: { vi: 'Cạo mặt & tỉa râu', en: 'Shaving & Beard Grooming', ja: '顔剃り・ヒゲの手入れ', ko: '면도 및 수염 손질', zh: '剃脸与修胡须', ru: 'Бритьё и уход за бородой' },
  wash: { vi: 'Gội đầu thư giãn', en: 'Relaxing Hair Wash', ja: 'リラックスシャンプー', ko: '편안한 두피 샴푸', zh: '放松洗头服务', ru: 'Расслабляющее мытьё головы' },
  hand: { vi: 'Massage tay', en: 'Hand Massage', ja: 'ハンドマッサージ', ko: '손 마사지', zh: '手部按摩', ru: 'Массаж рук' },
  fingernails: { vi: 'Cắt móng tay', en: 'Trim Fingernails', ja: '手の爪切り', ko: '손톱 정리', zh: '修剪指甲', ru: 'Стрижка ногтей на руках' },
  machine: { vi: 'Massage toàn thân bằng máy', en: 'Machine Body Massage', ja: 'マッサージチェア（全身）', ko: '기계식 전신 마사지', zh: '机器全身按摩', ru: 'Массаж тела в массажном кресле' },
  ear: { vi: 'Lấy ráy tai nhẹ nhàng', en: 'Gentle Ear Cleaning', ja: 'やさしい耳掃除', ko: '귀 청소', zh: '温和掏耳服务', ru: 'Деликатная чистка ушей' },
  mask: { vi: 'Đắp mặt nạ cao cấp', en: 'Premium Facial Mask', ja: 'プレミアムフェイスマスク', ko: '프리미엄 얼굴 마스크팩', zh: '高级面膜护理', ru: 'Премиальная маска для лица' },
  eye: { vi: 'Thư giãn mắt', en: 'Eye Relaxation', ja: 'アイリラクゼーション', ko: '눈 피로 완화', zh: '眼部护理', ru: 'Расслабление для глаз' },
  foot: { vi: 'Massage chân', en: 'Foot Massage', ja: 'フットマッサージ', ko: '발 마사지', zh: '足部按摩', ru: 'Массаж стоп' },
  heel: { vi: 'Chà gót chân', en: 'Heel Scrubbing', ja: 'かかとの角質ケア', ko: '뒤꿈치 각질 제거', zh: '去脚跟角质', ru: 'Пилинг пяток' },
  toenails: { vi: 'Cắt móng chân', en: 'Trim Toenails', ja: '足の爪切り', ko: '발톱 정리', zh: '修剪脚趾甲', ru: 'Стрижка ногтей на ногах' },
} satisfies Record<string, Names>;

const same = (name: string): Names => ({ vi: name, en: name, ja: name, ko: name, zh: name, ru: name });

export const menu: MenuItem[] = [
  // Page 1: haircut box and the four combos.
  { key: 'cat-toc', group: 'single', price: 85000, image: 'barber-work.jpg',
    name: { vi: 'Cắt tóc', en: 'Haircut', ja: 'ヘアカット', ko: '머리 자르기', zh: '剪头发', ru: 'Стрижка' } },
  { key: 'combo-basic', group: 'signature', price: 215000, image: 'combo-basic.webp', name: same('Combo Basic'),
    includes: [I.shave, I.wash] },
  { key: 'combo-gentleman', group: 'signature', price: 405000, image: 'combo-2.webp', name: same('Combo Gentleman'),
    includes: [I.shave, I.wash, I.hand, I.fingernails, I.machine] },
  { key: 'combo-bestseller', group: 'signature', price: 465000, image: 'combo-3.webp', name: same('Combo Bestseller'),
    includes: [I.shave, I.wash, I.ear, I.hand, I.fingernails, I.machine] },
  { key: 'combo-top-class', group: 'signature', price: 865000, image: 'combo-full-vietnamese-experience.webp', name: same('Combo Top Class'),
    includes: [I.shave, I.wash, I.mask, I.ear, I.hand, I.fingernails, I.eye, I.foot, I.heel, I.toenails, I.machine] },

  // Page 2: single services, in the printed order.
  { key: 'cao-mat-lam-rau', group: 'single', price: 100000, image: 'nhua-pro-grooming.png',
    name: { vi: 'Cạo mặt – Tỉa râu', en: 'Shave your face – Beard trim', ja: '顔剃り・ヒゲ整え', ko: '면도 – 수염 다듬기', zh: '刮脸 – 修胡子', ru: 'Бритьё лица и стрижка бороды' } },
  { key: 'goi-dau-duong', group: 'single', price: 140000, image: 'nhua-pro-hair-spa.png',
    name: { vi: 'Gội đầu dưỡng', en: 'Nourishing shampoo', ja: '栄養シャンプー', ko: '영양 샴푸', zh: '滋养洗发水', ru: 'Питательное мытьё головы' } },
  { key: 'nhuom-den', group: 'single', price: 300000, image: 'nhua-pro-nhuom-den-1.png',
    name: { vi: 'Nhuộm đen', en: 'Dyed black', ja: '黒染め', ko: '흑발 염색', zh: '染黑', ru: 'Окрашивание в чёрный' } },
  { key: 'nhuom-toc-co-ban', group: 'single', price: 420000, image: 'cut-color.jpg',
    name: { vi: 'Nhuộm tóc', en: 'Hair dyeing', ja: 'ヘアカラー', ko: '헤어 염색', zh: '头发染色', ru: 'Окрашивание волос' } },
  { key: 'tay-toc', group: 'single', price: 720000, priceTo: 960000, image: 'cut-blonde.jpg',
    name: { vi: 'Tẩy tóc (1x2x – 2x2)', en: 'Hair bleaching (1x2x – 2x2)', ja: 'ブリーチ（1x2x – 2x2）', ko: '헤어 탈색 (1x2x – 2x2)', zh: '漂白头发（1x2x – 2x2）', ru: 'Осветление волос (1x2x – 2x2)' } },
  { key: 'uon-toc', group: 'single', price: 420000, priceTo: 480000, image: 'nhua-pro-uon-texture-duoi-toc-1.png',
    name: { vi: 'Uốn tóc', en: 'Curl hair', ja: 'パーマ', ko: '파마(컬링)', zh: '卷发', ru: 'Завивка' } },
  { key: 'massage-chan', group: 'single', price: 140000, image: 'nhua-pro-massage-chan-1.png',
    name: { vi: 'Massage chân', en: 'Foot massage', ja: 'フットマッサージ', ko: '발 마사지', zh: '足部按摩', ru: 'Массаж стоп' } },
  { key: 'massage-tay', group: 'single', price: 100000, image: 'nhua-pro-massage-tay-1.png',
    name: { vi: 'Massage tay', en: 'Hand massage', ja: 'ハンドマッサージ', ko: '손 마사지', zh: '手部按摩', ru: 'Массаж рук' } },
  { key: 'cat-mong-tay', group: 'single', price: 40000, image: 'nhua-pro-nail-care.png',
    name: { vi: 'Cắt móng tay', en: 'Manicure', ja: 'マニキュア（爪切り）', ko: '매니큐어', zh: '美甲', ru: 'Маникюр' } },
  { key: 'cat-mong-chan', group: 'single', price: 40000, image: 'nhua-pro-nail-spa.png',
    name: { vi: 'Cắt móng chân', en: 'Cut toenails', ja: '足の爪切り', ko: '발톱 깎기', zh: '剪脚趾甲', ru: 'Стрижка ногтей на ногах' } },
  { key: 'lay-ray-tai', group: 'single', price: 100000, image: 'ear.jpg',
    name: { vi: 'Lấy ráy tai', en: 'Ear cleaning', ja: '耳掃除', ko: '귀 청소', zh: '掏耳朵', ru: 'Чистка ушей' } },
  { key: 'nho-toc-bac', group: 'single', price: 60000, image: 'tools.jpg',
    name: { vi: 'Nhổ tóc bạc', en: 'Pull out gray hair', ja: '白髪抜き', ko: '새치 제거', zh: '拔掉白发', ru: 'Удаление седых волос' } },
  { key: 'danh-mi-mat', group: 'single', price: 60000, image: 'eye-cleaning.webp',
    name: { vi: 'Vệ sinh mắt', en: 'Ocular hygiene', ja: '目の洗浄', ko: '눈 세정', zh: '洗眼睛', ru: 'Гигиена глаз' } },
  { key: 'nan-mun', group: 'single', price: 60000, image: 'spa-face.jpg',
    name: { vi: 'Lấy mụn', en: 'Acne removal', ja: 'ニキビ取り', ko: '여드름 제거', zh: '去痘痘', ru: 'Удаление акне' } },
  { key: 'massage-may', group: 'single', price: 50000, image: 'nhua-pro-massage-body.png',
    name: { vi: 'Massage toàn thân bằng máy', en: 'Full body massage machine', ja: '全身マッサージチェア', ko: '전신 마사지 기계', zh: '全身按摩机', ru: 'Массажное кресло для всего тела' } },
  { key: 'dap-mat-na-cao-cap', group: 'single', price: 50000, image: 'premium-facial-mask.webp',
    name: { vi: 'Đắp mặt nạ cao cấp', en: 'Premium Facial Mask', ja: 'プレミアムフェイスマスク', ko: '프리미엄 얼굴 마스크팩', zh: '高级面膜护理', ru: 'Премиальная маска для лица' } },
  { key: 'cha-got-chan', group: 'single', price: 110000, image: 'nhua-pro-cha-got-chan-1.png',
    name: { vi: 'Chà gót chân', en: 'Heel Scrubbing', ja: 'かかとの角質ケア', ko: '뒤꿈치 각질 제거', zh: '去脚跟角质', ru: 'Пилинг пяток' } },
];
