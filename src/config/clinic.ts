import imageBlur from "./image-blur.json";

export const imageBlurs = imageBlur as Record<string, string>;

export const clinic = {
  name: "Ezhil Clinic",
  nameTamil: "எழில் மருத்துவமனை",
  tagline: "Child Health, Vaccination & Skin Care",
  taglineTamil: "குழந்தை மருத்துவம், தடுப்பூசி & தோல் மருத்துவம்",
  phone: "+919944501180",
  phoneDisplay: "09944501180",
  whatsapp: "919944501180",
  email: "meemuselva@gmail.com",
  address:
    "1A, Sriram Layout Rd, opp. Bharat Gas, Saibaba Colony, Coimbatore, Tamil Nadu - 641011",
  addressTamil:
    "1A, ஸ்ரீராம் லேஅவுட் சாலை, பாரத் கேஸ் எதிரில், சாய்பாபா காலனி, கோயம்புத்தூர், தமிழ்நாடு - 641011",
  mapUrl: "https://maps.app.goo.gl/8LocJXqZkdGaDsgv7",
  mapEmbed:
    "https://www.google.com/maps?q=1A+Sriram+Layout+Road+opp+Bharat+Gas+Saibaba+Colony+Coimbatore+641011&output=embed",
  hours: "Monday – Saturday: 10:30 AM – 1:00 PM & 5:30 PM – 10:00 PM",
  hoursTamil:
    "திங்கள் – சனி: காலை 10:30 – 1:00 & மாலை 5:30 – 10:00",
  doctor: {
    name: "Dr. M. Selvaraj",
    nameTamil: "டாக்டர். மு. செல்வராஜ்",
    credentials: "M.D. (Paed), D.C.H. — Child Specialist",
    credentialsTamil: "M.D. (Paed), D.C.H. — குழந்தை மருத்துவ நிபுணர்",
  },
  siteUrl: "https://ezhilclinic.com",
} as const;

export const skinServices = [
  { id: "chemical-peel", en: "Chemical Peel", ta: "கெமிக்கல் பீல்" },
  {
    id: "microdermabrasion",
    en: "Microdermabrasion",
    ta: "மைக்ரோடெர்மாப்ரேஷன்",
  },
  { id: "electrocautery", en: "Electrocautery", ta: "எலக்ட்ரோகாட்டரி" },
  { id: "dermaroller", en: "Dermaroller", ta: "டெர்மரோலர்" },
  {
    id: "ear-lobe",
    en: "Ear Lobe Correction / Repair",
    ta: "காது மடிப்பு சரிசெய்தல் / பழுதுபார்ப்பு",
  },
  {
    id: "piercing",
    en: "Ear & Nose Piercing",
    ta: "காது & மூக்கு குத்துதல்",
  },
  { id: "wart-removal", en: "Wart Removal", ta: "மருக்கட்டை அகற்றல்" },
  { id: "mole-removal", en: "Mole Removal", ta: "மச்சம் அகற்றல்" },
  { id: "nail-surgery", en: "Nail Surgery", ta: "நக அறுவை சிகிச்சை" },
  {
    id: "laser-hair",
    en: "Laser Hair Removal – Face",
    ta: "லேசர் முக முடி அகற்றல்",
  },
  {
    id: "acne",
    en: "Acne / Pimples Treatment",
    ta: "முகப்பரு / பரு சிகிச்சை",
  },
  {
    id: "hair-loss",
    en: "Hair Loss Treatment",
    ta: "முடி உதிர்தல் சிகிச்சை",
  },
  {
    id: "pigmentation",
    en: "Sun Spots, Age Spots & Pigmented Lesions",
    ta: "சூரிய புள்ளிகள், வயதுப் புள்ளிகள் & நிறமாற்றம்",
  },
  {
    id: "vitiligo",
    en: "Medical Vitiligo Treatment",
    ta: "வெள்ளை மறு மருத்துவ சிகிச்சை",
  },
] as const;

export const childServices = [
  {
    id: "vaccination",
    en: "Child Vaccination & Immunization",
    ta: "குழந்தை தடுப்பூசி",
  },
  {
    id: "checkup",
    en: "Well-child Checkups & Growth Monitoring",
    ta: "ஆரோக்கிய பரிசோதனை & வளர்ச்சி கண்காணிப்பு",
  },
  {
    id: "illness",
    en: "Fever, Cold & Common Childhood Illnesses",
    ta: "காய்ச்சல், சளி & பொதுவான குழந்தை நோய்கள்",
  },
  {
    id: "nutrition",
    en: "Nutrition & Development Guidance",
    ta: "ஊட்டச்சத்து & வளர்ச்சி வழிகாட்டுதல்",
  },
] as const;

export const galleryImages = [
  {
    src: "/images/clinic-exterior.webp",
    blurKey: "clinic-exterior",
    altEn: "Ezhil Clinic building exterior in Saibaba Colony, Coimbatore",
    altTa: "கோயம்புத்தூர் சாய்பாபா காலனியில் எழில் மருத்துவமனை வெளிப்புறம்",
    captionEn: "Our clinic building",
    captionTa: "மருத்துவமனை கட்டிடம்",
  },
  {
    src: "/images/signage.webp",
    blurKey: "signage",
    altEn: "Ezhil Clinic signage – child, skin and dental care",
    altTa: "எழில் மருத்துவமனை பலகை – குழந்தை, தோல் மருத்துவம்",
    captionEn: "Clinic signage",
    captionTa: "மருத்துவமனை பலகை",
  },
  {
    src: "/images/waiting-area.webp",
    blurKey: "waiting-area",
    altEn: "Clean waiting area at Ezhil Clinic",
    altTa: "எழில் மருத்துவமனையில் சுத்தமான காத்திருப்பு பகுதி",
    captionEn: "Patient waiting area",
    captionTa: "நோயாளி காத்திருப்பு பகுதி",
  },
  {
    src: "/images/treatment-room.webp",
    blurKey: "treatment-room",
    altEn: "Treatment room with examination table",
    altTa: "பரிசோதனை மேசையுடன் சிகிச்சை அறை",
    captionEn: "Treatment room",
    captionTa: "சிகிச்சை அறை",
  },
  {
    src: "/images/exam-room.webp",
    blurKey: "exam-room",
    altEn: "Examination room with vaccine refrigerator",
    altTa: "தடுப்பூசி குளிர்சாதனத்துடன் பரிசோதனை அறை",
    captionEn: "Examination & vaccination room",
    captionTa: "பரிசோதனை & தடுப்பூசி அறை",
  },
  {
    src: "/images/doctor.webp",
    blurKey: "doctor",
    altEn: "Dr. M. Selvaraj, Child Specialist at Ezhil Clinic",
    altTa: "டாக்டர். மு. செல்வராஜ், குழந்தை மருத்துவ நிபுணர்",
    captionEn: "Dr. M. Selvaraj",
    captionTa: "டாக்டர். மு. செல்வராஜ்",
  },
] as const;

export const seoKeywords = [
  "Ezhil Clinic Coimbatore",
  "pediatrician Saibaba Colony",
  "child vaccination Coimbatore",
  "skin care clinic Coimbatore",
  "dermatologist Saibaba Colony",
  "child specialist Coimbatore",
  "mole removal Coimbatore",
  "acne treatment Coimbatore",
  "laser hair removal face Coimbatore",
  "vitiligo treatment Coimbatore",
  "எழில் மருத்துவமனை கோயம்புத்தூர்",
  "குழந்தை மருத்துவம் சாய்பாபா காலனி",
  "தடுப்பூசி கோயம்புத்தூர்",
  "தோல் மருத்துவம் கோயம்புத்தூர்",
];
