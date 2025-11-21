export interface Product {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  inStock: boolean;
  quantity: number;
  prescription: boolean;
  manufacturer: string;
  activeIngredient?: string;
  dosage?: string;
  rating: number;
  reviews: number;
}

export const categories = [
  { id: 'medicines', nameAr: 'الأدوية', nameEn: 'Medicines', icon: '💊' },
  { id: 'vitamins', nameAr: 'الفيتامينات', nameEn: 'Vitamins', icon: '🏥' },
  { id: 'personalCare', nameAr: 'العناية الشخصية', nameEn: 'Personal Care', icon: '🧴' },
  { id: 'babyProducts', nameAr: 'منتجات الأطفال', nameEn: 'Baby Products', icon: '👶' },
  { id: 'medicalDevices', nameAr: 'الأجهزة الطبية', nameEn: 'Medical Devices', icon: '🩺' },
  { id: 'skinCare', nameAr: 'العناية بالبشرة', nameEn: 'Skin Care', icon: '✨' },
];

export const products: Product[] = [
  // Medicines
  {
    id: '1',
    name: 'Panadol Extra',
    nameAr: 'بانادول إكسترا',
    description: 'Effective pain relief for headache and fever',
    descriptionAr: 'مسكن فعال للصداع والحمى',
    price: 12.50,
    originalPrice: 15.00,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400',
    category: 'medicines',
    inStock: true,
    quantity: 50,
    prescription: false,
    manufacturer: 'GSK',
    activeIngredient: 'Paracetamol 500mg + Caffeine 65mg',
    dosage: '1-2 tablets every 4-6 hours',
    rating: 4.5,
    reviews: 234
  },
  {
    id: '2',
    name: 'Voltaren Gel',
    nameAr: 'فولتارين جل',
    description: 'Topical gel for muscle and joint pain relief',
    descriptionAr: 'جل موضعي لتسكين آلام العضلات والمفاصل',
    price: 35.00,
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400',
    category: 'medicines',
    inStock: true,
    quantity: 30,
    prescription: false,
    manufacturer: 'Novartis',
    activeIngredient: 'Diclofenac Sodium 1%',
    rating: 4.3,
    reviews: 189
  },
  {
    id: '3',
    name: 'Augmentin 625mg',
    nameAr: 'أوجمنتين 625 ملغ',
    description: 'Antibiotic for bacterial infections',
    descriptionAr: 'مضاد حيوي للعدوى البكتيرية',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b071?w=400',
    category: 'medicines',
    inStock: true,
    quantity: 25,
    prescription: true,
    manufacturer: 'GSK',
    activeIngredient: 'Amoxicillin 500mg + Clavulanic Acid 125mg',
    dosage: '1 tablet twice daily',
    rating: 4.6,
    reviews: 156
  },
  
  // Vitamins
  {
    id: '4',
    name: 'Centrum Multivitamin',
    nameAr: 'سنتروم متعدد الفيتامينات',
    description: 'Complete daily multivitamin supplement',
    descriptionAr: 'مكمل غذائي متعدد الفيتامينات يومي شامل',
    price: 85.00,
    originalPrice: 95.00,
    image: 'https://images.unsplash.com/photo-1550572017-4fcdbb59cc32?w=400',
    category: 'vitamins',
    inStock: true,
    quantity: 40,
    prescription: false,
    manufacturer: 'Pfizer',
    rating: 4.7,
    reviews: 312
  },
  {
    id: '5',
    name: 'Vitamin D3 5000 IU',
    nameAr: 'فيتامين د3 5000 وحدة',
    description: 'High strength Vitamin D supplement',
    descriptionAr: 'مكمل فيتامين د عالي القوة',
    price: 55.00,
    image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=400',
    category: 'vitamins',
    inStock: true,
    quantity: 60,
    prescription: false,
    manufacturer: 'Now Foods',
    rating: 4.8,
    reviews: 425
  },
  {
    id: '6',
    name: 'Omega-3 Fish Oil',
    nameAr: 'زيت السمك أوميغا 3',
    description: 'Premium quality fish oil supplement',
    descriptionAr: 'مكمل زيت السمك عالي الجودة',
    price: 75.00,
    image: 'https://images.unsplash.com/photo-1609045567763-1c6950b68783?w=400',
    category: 'vitamins',
    inStock: true,
    quantity: 35,
    prescription: false,
    manufacturer: 'Nordic Naturals',
    rating: 4.6,
    reviews: 289
  },
  
  // Personal Care
  {
    id: '7',
    name: 'Nivea Body Lotion',
    nameAr: 'لوشن نيفيا للجسم',
    description: 'Deep moisturizing body lotion',
    descriptionAr: 'لوشن مرطب عميق للجسم',
    price: 28.00,
    originalPrice: 32.00,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400',
    category: 'personalCare',
    inStock: true,
    quantity: 45,
    prescription: false,
    manufacturer: 'Nivea',
    rating: 4.4,
    reviews: 178
  },
  {
    id: '8',
    name: 'Oral-B Electric Toothbrush',
    nameAr: 'فرشاة أسنان أورال بي الكهربائية',
    description: 'Professional electric toothbrush',
    descriptionAr: 'فرشاة أسنان كهربائية احترافية',
    price: 250.00,
    image: 'https://images.unsplash.com/photo-1559013636-8a8174e7f4d4?w=400',
    category: 'personalCare',
    inStock: true,
    quantity: 15,
    prescription: false,
    manufacturer: 'Oral-B',
    rating: 4.7,
    reviews: 234
  },
  
  // Baby Products
  {
    id: '9',
    name: 'Pampers Diapers Size 3',
    nameAr: 'حفاضات بامبرز مقاس 3',
    description: 'Premium protection diapers',
    descriptionAr: 'حفاضات بحماية فائقة',
    price: 95.00,
    originalPrice: 110.00,
    image: 'https://images.unsplash.com/photo-1584839401758-c2ab47b9a0e8?w=400',
    category: 'babyProducts',
    inStock: true,
    quantity: 30,
    prescription: false,
    manufacturer: 'Procter & Gamble',
    rating: 4.6,
    reviews: 567
  },
  {
    id: '10',
    name: 'Johnson\'s Baby Shampoo',
    nameAr: 'شامبو جونسون للأطفال',
    description: 'No more tears formula',
    descriptionAr: 'تركيبة لا دموع بعد اليوم',
    price: 22.00,
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=400',
    category: 'babyProducts',
    inStock: true,
    quantity: 50,
    prescription: false,
    manufacturer: 'Johnson & Johnson',
    rating: 4.8,
    reviews: 345
  },
  
  // Medical Devices
  {
    id: '11',
    name: 'Digital Blood Pressure Monitor',
    nameAr: 'جهاز قياس ضغط الدم الرقمي',
    description: 'Automatic arm blood pressure monitor',
    descriptionAr: 'جهاز قياس ضغط الدم الأوتوماتيكي للذراع',
    price: 180.00,
    image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=400',
    category: 'medicalDevices',
    inStock: true,
    quantity: 20,
    prescription: false,
    manufacturer: 'Omron',
    rating: 4.5,
    reviews: 189
  },
  {
    id: '12',
    name: 'Digital Thermometer',
    nameAr: 'ميزان حرارة رقمي',
    description: 'Fast and accurate temperature measurement',
    descriptionAr: 'قياس سريع ودقيق لدرجة الحرارة',
    price: 35.00,
    image: 'https://images.unsplash.com/photo-1584483766114-2cea6facdf57?w=400',
    category: 'medicalDevices',
    inStock: true,
    quantity: 40,
    prescription: false,
    manufacturer: 'Braun',
    rating: 4.7,
    reviews: 234
  },
  
  // Skin Care
  {
    id: '13',
    name: 'La Roche-Posay Sunscreen SPF 50',
    nameAr: 'واقي شمس لاروش بوزيه SPF 50',
    description: 'High protection sunscreen for sensitive skin',
    descriptionAr: 'واقي شمس عالي الحماية للبشرة الحساسة',
    price: 125.00,
    originalPrice: 140.00,
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400',
    category: 'skinCare',
    inStock: true,
    quantity: 35,
    prescription: false,
    manufacturer: 'La Roche-Posay',
    rating: 4.9,
    reviews: 456
  },
  {
    id: '14',
    name: 'Cetaphil Moisturizing Cream',
    nameAr: 'كريم سيتافيل المرطب',
    description: 'Intensive moisturizer for dry skin',
    descriptionAr: 'مرطب مكثف للبشرة الجافة',
    price: 65.00,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400',
    category: 'skinCare',
    inStock: true,
    quantity: 40,
    prescription: false,
    manufacturer: 'Cetaphil',
    rating: 4.6,
    reviews: 289
  },
  {
    id: '15',
    name: 'Eucerin Face Cream',
    nameAr: 'كريم يوسيرين للوجه',
    description: 'Anti-aging face cream with hyaluronic acid',
    descriptionAr: 'كريم مضاد للشيخوخة بحمض الهيالورونيك',
    price: 85.00,
    image: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=400',
    category: 'skinCare',
    inStock: false,
    quantity: 0,
    prescription: false,
    manufacturer: 'Eucerin',
    rating: 4.7,
    reviews: 198
  }
];