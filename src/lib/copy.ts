export const WEDDING_AT = "2027-01-17T17:30:00+09:00";

export const MAPS_URL = "https://maps.app.goo.gl/39XK2s8GbMBTCrpHA?g_st=ic";

export const VENUE = "Batur Tokyo";

export const ADDRESS = "〒160-0021 東京都新宿区歌舞伎町2丁目4-10 Kdx Higashi Shinjuku, 1 F";

export const FORMAL_MY = `မကွေးတိုင်းဒေသကြီး၊ ပခုက္ကူမြို့နယ်
ဦးဇော်လင်း + ဒေါ်ရီရီဝင်း တို့၏သား
မောင်သောင်းမြင့်လင်း
ကရင်ပြည်နယ်၊ ဘားအံမြို့နယ်
ဦးသန်းထိုက်စိုး + ဒေါ်မြင့်မြင့်လှိုင် တို့၏သမီး
မဟန်နီထွန်း
တို့၏
မင်္ဂလာပွဲသို့ ကြွရောက်
ချီးမြှင့်ပေးပါရန်
ခင်မင်ရင်းနှီးစွာ
ဖိတ်ကြားအပ်ပါသည်။`;

export const FORMAL_JA = `謹啓

皆様におかれましては
ますますご清祥のこととお慶び申し上げます

このたび　私たちは結婚をすることになりました
つきましては　日頃お世話になっております皆様に
感謝を込めて　ささやかな小宴を催したく存じます

ご多用中　誠に恐縮ではございますが
ぜひご出席をいただきたく　ご案内申し上げます

謹白
LIN & HANNI`;

export const FORMAL_EN = `Together with their families,
U Zaw Lin & Daw Yi Yi Win (Pakokku Township, Magway Region)
and
U Than Htike Soe & Daw Myint Myint Hlaing (Hpa-An Township, Kayin State)
cordially request the honor of your presence at the wedding celebration of
LIN & HANNI`;

export const PALETTE = [
  { id: "champagne", hex: "#E5D1B8", en: "Champagne", my: "ရှန်ပိန်", ja: "シャンパン" },
  { id: "gold", hex: "#C5A059", en: "Gold", my: "ရွှေ", ja: "ゴールド" },
  { id: "slate", hex: "#9BB0C1", en: "Slate Blue", my: "စလိတ်အပြာ", ja: "スレートブルー" },
  { id: "sage", hex: "#B5C0B7", en: "Sage", my: "ဆေ့ဂျ်", ja: "セージ" },
] as const;

export type Language = "en" | "my" | "ja";

export const copy = {
  en: {
    kicker: "The Wedding of",
    couple: "LIN & HANNI",
    dateLine: "17 Jan 2027",
    placeLine: "Tokyo",
    units: ["Days", "Hours", "Min", "Sec"] as const,
    scroll: "Open the invitation",
    formalTitle: "Formal Invitation",
    formal: FORMAL_EN,
    venueTitle: "Timeline & Venue",
    schedule: `17:30 Reception • 18:00 - 21:00 Ceremony & Party`,
    beats: [
      { time: "17:30", title: "Reception", detail: "Doors open for the celebration" },
      { time: "18:00 - 21:00", title: "Ceremony & Party", detail: "Ceremony and dinner" },
      { time: "Venue", title: VENUE, detail: "Kabukicho, Shinjuku-ku" },
    ],
    addressLabel: "Address",
    address: ADDRESS,
    maps: "Open in Google Maps",
    galleryTitle: "Our Precious Moments",
    galleryPrev: "Previous photograph",
    galleryNext: "Next photograph",
    galleryOpen: "View photograph",
    galleryClose: "Close photograph",
    rsvpDeadline: "Kindly RSVP by 2 Jan 2027",
    rsvpTitle: "Kindly reply",
    rsvpLead: "Tell us whether you will be with us on the seventeenth.",
    fullName: "Guest Full Name",
    phone: "Phone / LINE ID",
    phoneHint: "Phone number or LINE ID",
    email: "Email Address (Gmail)",
    emailHint: "example@gmail.com",
    groom: "Groom's Side",
    bride: "Bride's Side",
    accept: "Joyfully Accepts",
    decline: "Regretfully Declines",
    accompanying: "Accompanying Guest Name(s)",
    accompanyingHint: "e.g. Alex, May",
    children: "Children Attending?",
    childrenNo: "No",
    childrenYes: "Yes",
    childDetails: "Child's Name & Age",
    childDetailsHint: "e.g. Alex (3 years)",
    guestCount: "Total Guests",
    diet: "Dietary Preferences / Allergies",
    dietHint: "e.g., No Pork, Halal, Vegetarian, None",
    wishes: "Wishes & Blessings for the Couple",
    send: "Send reply",
    arrivalNote: "We kindly request your arrival by 5:30 PM\nfor the wedding celebration",
    thanks: "Your reply is sealed with the golden key.",
    thanksLead: "LIN & HANNI will be so glad to know.",
    mute: "Mute music",
    unmute: "Unmute music",
  },
  my: {
    kicker: "မင်္ဂလာပွဲ",
    couple: "မောင်သောင်းမြင့်လင်း နှင့် မဟန်နီထွန်း",
    dateLine: "၂၀၂၇ ခုနှစ်၊ ဇန်နဝါရီလ ၁၇ ရက် (တနင်္ဂနွေနေ့)",
    placeLine: "တိုကျို",
    units: ["ရက်", "နာရီ", "မိနစ်", "စက္ကန့်"] as const,
    scroll: "ဖိတ်ကြားလွှာကို ဖွင့်ပါ",
    formalTitle: "မင်္ဂလာဖိတ်ကြားလွှာ",
    formal: FORMAL_MY,
    venueTitle: "အချိန်ဇယားနှင့် နေရာ",
    schedule: `17:30 ဧည့်ခံပွဲ • 18:00 - 21:00 မင်္ဂလာအခမ်းအနားနှင့် ညစာစားပွဲ`,
    beats: [
      { time: "17:30", title: "ဧည့်ခံပွဲ", detail: "မင်္ဂလာပွဲခန်းမသို့ ကြိုဆိုပါသည်" },
      { time: "18:00 - 21:00", title: "မင်္ဂလာအခမ်းအနားနှင့် ညစာစားပွဲ", detail: "အခမ်းအနားနှင့် ညစာ" },
      { time: "နေရာ", title: VENUE, detail: "新宿区歌舞伎町" },
    ],
    addressLabel: "လိပ်စာ",
    address: ADDRESS,
    maps: "Google Maps တွင် ဖွင့်ရန်",
    galleryTitle: "အမှတ်တရ ပုံရိပ်များ",
    galleryPrev: "ယခင်ပုံ",
    galleryNext: "နောက်ပုံ",
    galleryOpen: "ပုံကို ကြည့်ရန်",
    galleryClose: "ပုံကို ပိတ်ရန်",
    rsvpDeadline: "၂၀၂၇ ခုနှစ်၊ ဇန်နဝါရီလ ၂ ရက်နေ့ နောက်ဆုံးထား၍ ဖြည့်သွင်းပေးပါရန်",
    rsvpTitle: "တက်ရောက်ရန် အကြောင်းပြန်ပါ",
    rsvpLead: "ဇန်နဝါရီလ ၁၇ ရက်နေ့တွင် အတူရှိမည်လား ပြောပြပါ။",
    fullName: "ဧည့်သည်အမည်အပြည့်အစုံ",
    phone: "ဖုန်း / LINE ID",
    phoneHint: "ဖုန်းနံပါတ် သို့မဟုတ် LINE ID",
    email: "Gmail / အီးမေးလ်",
    emailHint: "example@gmail.com",
    groom: "သတို့သားဘက်",
    bride: "သတို့သမီးဘက်",
    accept: "တက်ရောက်ပါမည်",
    decline: "မတက်ရောက်နိုင်ပါ",
    accompanying: "အတူတူ ပွဲတက်ရောက်မည့်သူ အမည်",
    accompanyingHint: "ဥပမာ - မောင်--- (သို့မဟုတ်) မောင်---၊ မ---",
    children: "ကလေးငယ် ပါဝင်ပါသလား?",
    childrenNo: "မပါပါ",
    childrenYes: "ပါဝင်ပါသည်",
    childDetails: "ကလေးအမည်နှင့် အသက်",
    childDetailsHint: "ဥပမာ - မောင်--- (၃ နှစ်)",
    guestCount: "ဧည့်သည်ဦးရေ",
    diet: "အစားအသောက် / ဓာတ်မတည့်မှု",
    dietHint: "ဥပမာ ဝက်သားမစား၊ ဟလာလ်၊ သက်သက်လွတ်၊ မရှိ",
    wishes: "စုံတွဲအတွက် ဆုတောင်းစကား",
    send: "အကြောင်းပြန်မည်",
    arrivalNote: "မင်္ဂလာပွဲသို့ ညနေ ၅:၃၀ အရောက် တက်ရောက်ပေးပါရန်\nလေးစားစွာဖြင့် မေတ္တာရပ်ခံအပ်ပါတယ် ခင်ဗျာ/ရှင်",
    thanks: "ရွှေသော့ဖြင့် အကြောင်းပြန်စာကို တံဆိပ်ခတ်ပြီးပါပြီ။",
    thanksLead: "မောင်သောင်းမြင့်လင်း နှင့် မဟန်နီထွန်း ဝမ်းသာကြပါလိမ့်မည်။",
    mute: "တေးကို ပိတ်ရန်",
    unmute: "တေးကို ဖွင့်ရန်",
  },
  ja: {
    kicker: "ご婚礼",
    couple: "LIN & HANNI",
    dateLine: "2027年1月17日（日）",
    placeLine: "東京",
    units: ["日", "時間", "分", "秒"] as const,
    scroll: "招待状を開く",
    formalTitle: "ご婚礼のご案内",
    formal: FORMAL_JA,
    venueTitle: "日程と会場",
    schedule: `17:30 受付開始 • 18:00 - 21:00 挙式・披露宴`,
    beats: [
      { time: "17:30", title: "受付開始", detail: "お祝いの席へ" },
      { time: "18:00 - 21:00", title: "挙式・披露宴", detail: "挙式とお食事会" },
      { time: "会場", title: VENUE, detail: "歌舞伎町・新宿区" },
    ],
    addressLabel: "住所",
    address: ADDRESS,
    maps: "Google マップで開く",
    galleryTitle: "ふたりの思い出",
    galleryPrev: "前の写真",
    galleryNext: "次の写真",
    galleryOpen: "写真を見る",
    galleryClose: "写真を閉じる",
    rsvpDeadline: "2027年1月2日までにご返信ください",
    rsvpTitle: "ご出欠のお願い",
    rsvpLead: "1月17日、ご一緒いただけますでしょうか。",
    fullName: "ご出席者名",
    phone: "電話 / LINE ID",
    phoneHint: "電話番号または LINE ID",
    email: "メールアドレス (Gmail)",
    emailHint: "example@gmail.com",
    groom: "新郎側",
    bride: "新婦側",
    accept: "ご出席",
    decline: "ご欠席",
    accompanying: "同伴者様のお名前",
    accompanyingHint: "例：山田様、佐藤様",
    children: "お子様のご同伴",
    childrenNo: "なし",
    childrenYes: "あり",
    childDetails: "お子様のお名前・ご年齢",
    childDetailsHint: "例：太郎（3歳）",
    guestCount: "ご出席人数",
    diet: "食事のご要望 / アレルギー",
    dietHint: "例：豚肉なし、ハラル、ベジタリアン、なし",
    wishes: "お二人へのお祝いの言葉",
    send: "返事を送る",
    arrivalNote: "当日は午後5時30分までにお越しくださいますよう\n心よりお願い申し上げます",
    thanks: "金の鍵にてご返事を承りました。",
    thanksLead: "LIN & HANNI が喜んでおります。",
    mute: "音楽を消す",
    unmute: "音楽を鳴らす",
  },
} as const;
