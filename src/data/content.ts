export const siteConfig = {
  brandName: 'Láng - Tiệm sữa chua',
  tagline: 'Sữa chua tươi lên men tự nhiên 12 giờ — Mịn mượt, thanh mát, chuẩn vị từ sữa tươi nông trại.',
  ctaPrimary: {
    label: 'Đặt giao lạnh ngay',
    href: '#contact',
  },
  ctaSecondary: {
    label: 'Khám phá hương vị',
    href: '#flavors',
  },
  navLinks: [
    { label: 'Hương vị', href: '#flavors' },
    { label: 'Điểm khác biệt', href: '#features' },
    { label: 'Đánh giá', href: '#reviews' },
    { label: 'Hỏi đáp', href: '#faq' },
    { label: 'Liên hệ', href: '#contact' },
  ],
  hero: {
    badge: '100% Sữa tươi sạch • Lên men tự nhiên 12 giờ',
    title: 'Vị sữa chua tươi mịn mượt, đánh thức năng lượng mỗi ngày',
    description:
      'Được ủ chậm từ nguồn sữa tươi nguyên chất và trái cây tươi tuyển chọn. Ít đường, giàu lợi khuẩn Probiotics, không chất bảo quản — ngon trọn vị, nhẹ nhàng cho vóc dáng.',
    image: '/images/hero.jpg',
    imageAlt: 'Láng - Tiệm sữa chua kèm dâu tây, việt quất và mật ong',
    floatingCard: {
      title: '10 Tỷ+ Lợi khuẩn sống',
      subtitle: 'Hỗ trợ tiêu hóa & đẹp da mỗi ngày',
    },
    stats: [
      { value: '100%', label: 'Sữa tươi nông trại' },
      { value: '12 Giờ', label: 'Ủ lên men tự nhiên' },
      { value: '4.9/5★', label: '12.000+ khách yêu thích' },
    ],
  },
  flavors: [
    {
      name: 'Nguyên Bản Organic',
      tag: 'Best Seller',
      price: '32.000đ',
      unit: 'Hũ 120g',
      calories: '95 kcal • Ít đường',
      description:
        'Kết cấu sánh mịn như kem, vị chua dịu thanh mát và hương thơm béo nhẹ tự nhiên từ sữa tươi thanh trùng.',
      image: '/images/flavor-natural.jpg',
    },
    {
      name: 'Dâu Rừng & Việt Quất',
      tag: 'Được yêu thích',
      price: '38.000đ',
      unit: 'Hũ 120g',
      calories: '110 kcal • Trái cây thật',
      description:
        'Hòa quyện sữa chua Hy Lạp mịn mượt cùng mứt dâu tây Đà Lạt và việt quất tươi nấu chậm, chua ngọt cân bằng.',
      image: '/images/flavor-berry.jpg',
    },
    {
      name: 'Xoài Cát & Mật Ong Granola',
      tag: 'Mới ra mắt',
      price: '42.000đ',
      unit: 'Hũ 140g',
      calories: '135 kcal • Giàu chất xơ',
      description:
        'Xoài chín mọng thơm lừng kết hợp mật ong hoa rừng và yến mạch granola giòn rụm — bữa phụ chuẩn healthy.',
      image: '/images/flavor-mango.jpg',
    },
  ],
  features: [
    {
      icon: 'Milk' as const,
      title: '100% Sữa tươi nguyên chất',
      description:
        'Thu hoạch trong ngày từ trang trại chuẩn VietGAP, không dùng sữa bột hoàn nguyên hay hương liệu tổng hợp.',
    },
    {
      icon: 'Clock' as const,
      title: 'Lên men tự nhiên 12 giờ',
      description:
        'Ủ chậm ở nhiệt độ chuẩn xác giúp sữa chua đạt độ sánh mịn tự nhiên, chua thanh dịu nhẹ, không gắt cổ.',
    },
    {
      icon: 'Sparkles' as const,
      title: 'Giàu lợi khuẩn Probiotics',
      description:
        'Bổ sung hơn 10 tỷ lợi khuẩn sống trong mỗi hũ, giúp cân bằng hệ tiêu hóa và tăng cường đề kháng.',
    },
    {
      icon: 'Leaf' as const,
      title: 'Ít đường, chuẩn Eat Clean',
      description:
        'Giảm 40% lượng đường so với sữa chua thông thường, phù hợp cho người tập gym, giữ dáng và cả trẻ nhỏ.',
    },
    {
      icon: 'ShieldCheck' as const,
      title: '3 Không an toàn tuyệt đối',
      description:
        'Không chất bảo quản, không chất tạo đặc công nghiệp, không phẩm màu — tươi mới mỗi ngày.',
    },
    {
      icon: 'Snowflake' as const,
      title: 'Giao lạnh giữ trọn vị tươi',
      description:
        'Đóng gói túi giữ nhiệt chuyên dụng, giao nhanh trong 2 giờ nội thành để sữa chua luôn mát lạnh hoàn hảo.',
    },
  ],
  reviews: [
    {
      name: 'Minh Anh',
      role: 'Nhân viên văn phòng, Hà Nội',
      quote:
        'Sữa chua mịn dẻo ăn mê cực kỳ, vị Dâu Việt Quất có miếng trái cây thật ăn không hề bị ngọt gắt. Tuần nào mình cũng đặt 1 combo để tủ lạnh.',
    },
    {
      name: 'Thu Hà',
      role: 'HLV Pilates, TP.HCM',
      quote:
        'Mình rất kỹ vụ thành phần khi ăn Eat Clean. Láng có dòng Nguyên Bản ít đường, giàu protein ăn kèm trái cây buổi sáng cực kỳ hợp.',
    },
    {
      name: 'Hoàng Nam',
      role: 'Phụ huynh bé Bông (5 tuổi)',
      quote:
        'Bé nhà mình thích mê vị Xoài Mật Ong. Giao hàng đóng đá gel rất cẩn thận, hộp thủy tinh sạch đẹp, yên tâm vì không chất bảo quản.',
    },
  ],
  faqs: [
    {
      question: 'Sữa chua nhà Láng bảo quản được bao lâu?',
      answer:
        'Vì không sử dụng chất bảo quản, sữa chua giữ ngon nhất trong 7–10 ngày khi bảo quản ngăn mát tủ lạnh ở nhiệt độ 2°C – 6°C.',
    },
    {
      question: 'Người ăn kiêng hoặc trẻ nhỏ có dùng được không?',
      answer:
        'Hoàn toàn phù hợp. Dòng Nguyên Bản Organic có hàm lượng đường rất thấp (và có phiên bản 0% đường), an toàn cho trẻ từ 1 tuổi trở lên và người theo chế độ Eat Clean.',
    },
    {
      question: 'Láng giao hàng trong bao lâu và có giữ lạnh không?',
      answer:
        'Đơn nội thành được giao hỏa tốc trong 2 giờ bằng túi giữ nhiệt kèm đá gel, đảm bảo sữa chua đến tay bạn vẫn mát lạnh và giữ nguyên độ sánh mịn.',
    },
  ],
  contact: {
    title: 'Thưởng thức vị sữa chua tươi mát ngay hôm nay!',
    description:
      'Ưu đãi giảm 15% cho combo 6 hũ dùng thử lần đầu. Nhắn Zalo hoặc gọi hotline để nhận giao lạnh trong 2 giờ.',
    phone: '0901 234 567',
    zaloUrl: 'https://zalo.me/0901234567',
    email: 'hello@langtiemsuachua.vn',
    address: 'Số 28 Phố Huế, Hai Bà Trưng, Hà Nội',
    hours: '08:00 – 21:00 (Tất cả các ngày trong tuần)',
  },
}
