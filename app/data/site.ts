export type PhotoMedium = 'film' | 'digital'

export interface PhotoItem {
  id: string
  page?: number
  src: string
  width?: number
  height?: number
  title: string
  category: string
  alt: string
  demo?: boolean
  location?: string
  year?: string
  medium?: PhotoMedium
  camera?: string
  exif?: string
  palette?: string[]
}

export interface FilmComparePair {
  id: string
  title: string
  location: string
  year: string
  digitalId: string
  filmId: string
  digitalSrc: string
  filmSrc: string
  digitalWidth: number
  digitalHeight: number
  filmWidth: number
  filmHeight: number
  filmStock: string
}

export interface ProjectItem {
  name: string
  description: string
  language: string
  url: string
}

// 《Japan 2024》画册实拍档案（共 88 张，含 9 组《一半胶片一半数码》同景对照）。
// 如需新增照片，将图片放到 public/photos/（或填写 https:// 外链）并追加到 photos 数组即可。
export const photos: PhotoItem[] = [
  { id: '01', page: 2, src: 'photos/japan-2024/p02.jpg', width: 1440, height: 1138, title: '增上寺', category: '东京', location: 'Tokyo Minato City', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '增上寺，摄于 Tokyo Minato City 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '02', page: 3, src: 'photos/japan-2024/p03.jpg', width: 1440, height: 1095, title: '增上寺', category: '东京', location: 'Tokyo Minato City', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '增上寺，摄于 Tokyo Minato City 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '03', page: 4, src: 'photos/japan-2024/p04.jpg', width: 1151, height: 1440, title: '花判', category: '东京', location: 'Tokyo Minato City', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '花判，摄于 Tokyo Minato City 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '04', page: 5, src: 'photos/japan-2024/p05.jpg', width: 1151, height: 1440, title: 'Tokyo tower', category: '东京', location: 'Tokyo Minato City', year: '2024', medium: 'digital', camera: 'Digital', alt: 'Tokyo tower，摄于 Tokyo Minato City 2024（数码）', demo: false },
  { id: '05', page: 6, src: 'photos/japan-2024/p06.jpg', width: 1440, height: 1168, title: '国立新美术馆', category: '东京', location: 'Tokyo Minato City', year: '2024', medium: 'digital', camera: 'Digital', alt: '国立新美术馆，摄于 Tokyo Minato City 2024（数码）', demo: false },
  { id: '06', page: 7, src: 'photos/japan-2024/p07.jpg', width: 1440, height: 718, title: '国立新美术馆', category: '东京', location: 'Tokyo Minato City', year: '2024', medium: 'digital', camera: 'Digital', alt: '国立新美术馆，摄于 Tokyo Minato City 2024（数码）', demo: false },
  { id: '07', page: 8, src: 'photos/japan-2024/p08.jpg', width: 959, height: 1440, title: '庆应义塾大前', category: '东京', location: 'Tokyo Minato City', year: '2024', medium: 'digital', camera: 'Digital', alt: '庆应义塾大前，摄于 Tokyo Minato City 2024（数码）', demo: false },
  { id: '08', page: 9, src: 'photos/japan-2024/p09.jpg', width: 1440, height: 959, title: 'Toufuya Ukai', category: '东京', location: 'Tokyo Minato City', year: '2024', medium: 'digital', camera: 'Digital', alt: 'Toufuya Ukai，摄于 Tokyo Minato City 2024（数码）', demo: false },
  { id: '09', page: 10, src: 'photos/japan-2024/p10.jpg', width: 1151, height: 1440, title: '芝公园', category: '东京', location: 'Tokyo Minato City', year: '2024', medium: 'digital', camera: 'Digital', alt: '芝公园，摄于 Tokyo Minato City 2024（数码）', demo: false },
  { id: '10', page: 11, src: 'photos/japan-2024/p11.jpg', width: 1151, height: 1440, title: 'Tokyo towershita', category: '东京', location: 'Tokyo Minato City', year: '2024', medium: 'digital', camera: 'Digital', alt: 'Tokyo towershita，摄于 Tokyo Minato City 2024（数码）', demo: false },
  { id: '11', page: 12, src: 'photos/japan-2024/p12.jpg', width: 1151, height: 1440, title: 'Temarizaka Green Space', category: '东京', location: 'Tokyo Minato City', year: '2024', medium: 'digital', camera: 'Digital', alt: 'Temarizaka Green Space，摄于 Tokyo Minato City 2024（数码）', demo: false },
  { id: '12', page: 13, src: 'photos/japan-2024/p13.jpg', width: 1151, height: 1440, title: '荷兰王国大使馆', category: '东京', location: 'Tokyo Minato City', year: '2024', medium: 'digital', camera: 'Digital', alt: '荷兰王国大使馆，摄于 Tokyo Minato City 2024（数码）', demo: false },
  { id: '13', page: 14, src: 'photos/japan-2024/p14.jpg', width: 1440, height: 1382, title: '井之头恩赐公园', category: '东京', location: 'Tokyo Gotenyama', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '井之头恩赐公园，摄于 Tokyo Gotenyama 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '14', page: 15, src: 'photos/japan-2024/p15.jpg', width: 1440, height: 1082, title: '井之头恩赐公园', category: '东京', location: 'Tokyo Gotenyama', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '井之头恩赐公园，摄于 Tokyo Gotenyama 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '15', page: 16, src: 'photos/japan-2024/p16.jpg', width: 958, height: 1440, title: '公共电话', category: '东京', location: 'Tokyo Toshima City', year: '2024', medium: 'digital', camera: 'Digital', alt: '公共电话，摄于 Tokyo Toshima City 2024（数码）', demo: false },
  { id: '16', page: 17, src: 'photos/japan-2024/p17.jpg', width: 1151, height: 1440, title: '夜', category: '东京', location: 'Tokyo Toshima City', year: '2024', medium: 'digital', camera: 'Digital', alt: '夜，摄于 Tokyo Toshima City 2024（数码）', demo: false },
  { id: '17', page: 18, src: 'photos/japan-2024/p18.jpg', width: 1268, height: 1440, title: '锦寿司', category: '东京', location: 'Tokyo Toshima City', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '锦寿司，摄于 Tokyo Toshima City 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '18', page: 19, src: 'photos/japan-2024/p19.jpg', width: 1440, height: 1366, title: '午后花园', category: '东京', location: 'Tokyo Minato City', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '午后花园，摄于 Tokyo Minato City 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '19', page: 20, src: 'photos/japan-2024/p20.jpg', width: 1440, height: 1099, title: '斑马线', category: '东京', location: 'Tokyo', year: '2024', medium: 'digital', camera: 'Digital', alt: '斑马线，摄于 Tokyo 2024（数码）', demo: false },
  { id: '20', page: 21, src: 'photos/japan-2024/p21.jpg', width: 1011, height: 1440, title: '独自舞台', category: '东京', location: 'Tokyo Shinjuku City', year: '2024', medium: 'digital', camera: 'Digital', alt: '独自舞台，摄于 Tokyo Shinjuku City 2024（数码）', demo: false },
  { id: '21', page: 22, src: 'photos/japan-2024/p22.jpg', width: 1440, height: 1168, title: 'Tokyo bike', category: '东京', location: 'Tokyo Shinjuku City', year: '2024', medium: 'digital', camera: 'Digital', alt: 'Tokyo bike，摄于 Tokyo Shinjuku City 2024（数码）', demo: false },
  { id: '22', page: 23, src: 'photos/japan-2024/p23.jpg', width: 1440, height: 1074, title: 'Uonami Fish bar', category: '东京', location: 'Tokyo Toshima City', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: 'Uonami Fish bar，摄于 Tokyo Toshima City 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '23', page: 24, src: 'photos/japan-2024/p24.jpg', width: 1440, height: 1100, title: 'Boss Coffee', category: '东京', location: 'Tokyo Taito City', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: 'Boss Coffee，摄于 Tokyo Taito City 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '24', page: 25, src: 'photos/japan-2024/p25.jpg', width: 1440, height: 1168, title: '山手线', category: '东京', location: 'Tokyo Shibuya City', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '山手线，摄于 Tokyo Shibuya City 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '25', page: 26, src: 'photos/japan-2024/p26.jpg', width: 1440, height: 959, title: '夕阳', category: '东京', location: 'Tokyo Koto City', year: '2024', medium: 'digital', camera: 'Digital', alt: '夕阳，摄于 Tokyo Koto City 2024（数码）', demo: false },
  { id: '26', page: 27, src: 'photos/japan-2024/p27.jpg', width: 958, height: 1440, title: '东京天际线', category: '东京', location: 'Tokyo Koto City', year: '2024', medium: 'digital', camera: 'Digital', alt: '东京天际线，摄于 Tokyo Koto City 2024（数码）', demo: false },
  { id: '27', page: 28, src: 'photos/japan-2024/p28.jpg', width: 951, height: 1440, title: '雷门', category: '东京', location: 'Tokyo Taito City', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '雷门，摄于 Tokyo Taito City 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '28', page: 29, src: 'photos/japan-2024/p29.jpg', width: 958, height: 1440, title: '浅草寺', category: '东京', location: 'Tokyo Taito City', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '浅草寺，摄于 Tokyo Taito City 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '29', page: 30, src: 'photos/japan-2024/p30.jpg', width: 958, height: 1440, title: '浅草寺', category: '东京', location: 'Tokyo Taito City', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '浅草寺，摄于 Tokyo Taito City 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '30', page: 31, src: 'photos/japan-2024/p31.jpg', width: 958, height: 1440, title: '浅草寺', category: '东京', location: 'Tokyo Taito City', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '浅草寺，摄于 Tokyo Taito City 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '31', page: 32, src: 'photos/japan-2024/p32.jpg', width: 1440, height: 978, title: '天空树', category: '东京', location: 'Tokyo Taito City', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '天空树，摄于 Tokyo Taito City 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '32', page: 33, src: 'photos/japan-2024/p33.jpg', width: 1440, height: 1168, title: '大宫铁道博物馆', category: '东京', location: 'Tokyo Omiya Ward', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '大宫铁道博物馆，摄于 Tokyo Omiya Ward 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '33', page: 34, src: 'photos/japan-2024/p34.jpg', width: 958, height: 1440, title: 'Red and Blue', category: '东京', location: 'Tokyo Taito City', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: 'Red and Blue，摄于 Tokyo Taito City 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '34', page: 35, src: 'photos/japan-2024/p35.jpg', width: 1440, height: 1143, title: '浅草花屋敷', category: '东京', location: 'Tokyo Taito City', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '浅草花屋敷，摄于 Tokyo Taito City 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '35', page: 36, src: 'photos/japan-2024/p36.jpg', width: 1151, height: 1440, title: '粉色小屋', category: '湘南 · 江之岛', location: 'Kanagawa Fujisawa', year: '2024', medium: 'digital', camera: 'Digital', alt: '粉色小屋，摄于 Kanagawa Fujisawa 2024（数码）', demo: false },
  { id: '36', page: 37, src: 'photos/japan-2024/p37.jpg', width: 1440, height: 1168, title: '海边的梦', category: '湘南 · 江之岛', location: 'Kanagawa Fujisawa', year: '2024', medium: 'digital', camera: 'Digital', alt: '海边的梦，摄于 Kanagawa Fujisawa 2024（数码）', demo: false },
  { id: '37', page: 38, src: 'photos/japan-2024/p38.jpg', width: 1440, height: 1168, title: '见晴亭', category: '湘南 · 江之岛', location: 'Kanagawa Fujisawa', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '见晴亭，摄于 Kanagawa Fujisawa 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '38', page: 39, src: 'photos/japan-2024/p39.jpg', width: 1378, height: 1440, title: '瑞心门', category: '湘南 · 江之岛', location: 'Kanagawa Fujisawa', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '瑞心门，摄于 Kanagawa Fujisawa 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '39', page: 40, src: 'photos/japan-2024/p40.jpg', width: 1159, height: 1440, title: '江之岛岩洞', category: '湘南 · 江之岛', location: 'Kanagawa Fujisawa', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '江之岛岩洞，摄于 Kanagawa Fujisawa 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '40', page: 41, src: 'photos/japan-2024/p41.jpg', width: 1378, height: 1440, title: '路边小店', category: '湘南 · 江之岛', location: 'Kanagawa Fujisawa', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '路边小店，摄于 Kanagawa Fujisawa 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '41', page: 42, src: 'photos/japan-2024/p42.jpg', width: 1440, height: 1168, title: '片濑海岸', category: '湘南 · 江之岛', location: 'Kanagawa Fujisawa', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '片濑海岸，摄于 Kanagawa Fujisawa 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '42', page: 43, src: 'photos/japan-2024/p43.jpg', width: 1440, height: 1391, title: '海边甲壳虫', category: '湘南 · 江之岛', location: 'Kanagawa Fujisawa', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '海边甲壳虫，摄于 Kanagawa Fujisawa 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '43', page: 44, src: 'photos/japan-2024/p44.jpg', width: 1440, height: 1377, title: '江之岛站', category: '湘南 · 江之岛', location: 'Kanagawa Fujisawa', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '江之岛站，摄于 Kanagawa Fujisawa 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '44', page: 45, src: 'photos/japan-2024/p45.jpg', width: 1440, height: 1392, title: '江之岛站', category: '湘南 · 江之岛', location: 'Kanagawa Fujisawa', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '江之岛站，摄于 Kanagawa Fujisawa 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '45', page: 46, src: 'photos/japan-2024/p46.jpg', width: 1440, height: 1077, title: '片濑海岸', category: '湘南 · 江之岛', location: 'Kanagawa Fujisawa', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '片濑海岸，摄于 Kanagawa Fujisawa 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '46', page: 47, src: 'photos/japan-2024/p47.jpg', width: 1440, height: 1440, title: '富士山', category: '湘南 · 江之岛', location: 'Kanagawa Fujisawa', year: '2024', medium: 'digital', camera: 'Digital', alt: '富士山，摄于 Kanagawa Fujisawa 2024（数码）', demo: false },
  { id: '47', page: 48, src: 'photos/japan-2024/p48.jpg', width: 1440, height: 1168, title: '清水寺', category: '京都', location: 'Kyoto Higashiyama', year: '2024', medium: 'digital', camera: 'Digital', alt: '清水寺，摄于 Kyoto Higashiyama 2024（数码）', demo: false },
  { id: '48', page: 49, src: 'photos/japan-2024/p49.jpg', width: 1151, height: 1440, title: '八坂塔', category: '京都', location: 'Kyoto Higashiyama', year: '2024', medium: 'digital', camera: 'Digital', alt: '八坂塔，摄于 Kyoto Higashiyama 2024（数码）', demo: false },
  { id: '49', page: 50, src: 'photos/japan-2024/p50.jpg', width: 1440, height: 1168, title: '清水寺', category: '京都', location: 'Kyoto Higashiyama', year: '2024', medium: 'digital', camera: 'Digital', alt: '清水寺，摄于 Kyoto Higashiyama 2024（数码）', demo: false },
  { id: '50', page: 51, src: 'photos/japan-2024/p51.jpg', width: 1440, height: 1168, title: '童年秋千', category: '京都', location: 'Kyoto Shimogyo Ward', year: '2024', medium: 'digital', camera: 'Digital', alt: '童年秋千，摄于 Kyoto Shimogyo Ward 2024（数码）', demo: false },
  { id: '51', page: 52, src: 'photos/japan-2024/p52.jpg', width: 1088, height: 1440, title: '清水寺', category: '京都', location: 'Kyoto Higashiyama', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '清水寺，摄于 Kyoto Higashiyama 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '52', page: 53, src: 'photos/japan-2024/p53.jpg', width: 958, height: 1440, title: '二年坂', category: '京都', location: 'Kyoto Higashiyama', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '二年坂，摄于 Kyoto Higashiyama 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '53', page: 54, src: 'photos/japan-2024/p54.jpg', width: 1440, height: 1075, title: '千本鸟居', category: '京都', location: 'Kyoto Fushimi Ward', year: '2024', medium: 'digital', camera: 'Digital', alt: '千本鸟居，摄于 Kyoto Fushimi Ward 2024（数码）', demo: false },
  { id: '54', page: 55, src: 'photos/japan-2024/p55.jpg', width: 1151, height: 1440, title: '千本鸟居上色', category: '京都', location: 'Kyoto Fushimi Ward', year: '2024', medium: 'digital', camera: 'Digital', alt: '千本鸟居上色，摄于 Kyoto Fushimi Ward 2024（数码）', demo: false },
  { id: '55', page: 56, src: 'photos/japan-2024/p56.jpg', width: 1440, height: 1068, title: '鸟居一角', category: '京都', location: 'Kyoto Fushimi Ward', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '鸟居一角，摄于 Kyoto Fushimi Ward 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '56', page: 57, src: 'photos/japan-2024/p57.jpg', width: 1440, height: 1061, title: '稻荷大神', category: '京都', location: 'Kyoto Fushimi Ward', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '稻荷大神，摄于 Kyoto Fushimi Ward 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '57', page: 58, src: 'photos/japan-2024/p58.jpg', width: 1105, height: 1440, title: '三千院', category: '京都', location: 'Kyoto Sakyo Ward', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '三千院，摄于 Kyoto Sakyo Ward 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '58', page: 59, src: 'photos/japan-2024/p59.jpg', width: 1440, height: 1372, title: '三千院小径', category: '京都', location: 'Kyoto Sakyo Ward', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '三千院小径，摄于 Kyoto Sakyo Ward 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '59', page: 60, src: 'photos/japan-2024/p60.jpg', width: 1268, height: 1440, title: '三千院苔藓', category: '京都', location: 'Kyoto Sakyo Ward', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '三千院苔藓，摄于 Kyoto Sakyo Ward 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '60', page: 61, src: 'photos/japan-2024/p61.jpg', width: 1076, height: 1440, title: '永观堂', category: '京都', location: 'Kyoto Sakyo Ward', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '永观堂，摄于 Kyoto Sakyo Ward 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '61', page: 62, src: 'photos/japan-2024/p62.jpg', width: 1440, height: 959, title: '永观堂', category: '京都', location: 'Kyoto Sakyo Ward', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '永观堂，摄于 Kyoto Sakyo Ward 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '62', page: 63, src: 'photos/japan-2024/p63.jpg', width: 1440, height: 1088, title: '永观堂枯山水', category: '京都', location: 'Kyoto Sakyo Ward', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '永观堂枯山水，摄于 Kyoto Sakyo Ward 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '63', page: 64, src: 'photos/japan-2024/p64.jpg', width: 1335, height: 1440, title: '三千院红桥', category: '京都', location: 'Kyoto Sakyo Ward', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '三千院红桥，摄于 Kyoto Sakyo Ward 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '64', page: 65, src: 'photos/japan-2024/p65.jpg', width: 1440, height: 1401, title: '三千院红桥2', category: '京都', location: 'Kyoto Sakyo Ward', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '三千院红桥2，摄于 Kyoto Sakyo Ward 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '65', page: 66, src: 'photos/japan-2024/p66.jpg', width: 1440, height: 1168, title: '神户港塔', category: '神户 · 大阪', location: 'Kobe Chuo Ward', year: '2024', medium: 'digital', camera: 'Digital', alt: '神户港塔，摄于 Kobe Chuo Ward 2024（数码）', demo: false },
  { id: '66', page: 67, src: 'photos/japan-2024/p67.jpg', width: 1440, height: 1168, title: '神户港', category: '神户 · 大阪', location: 'Kobe Chuo Ward', year: '2024', medium: 'digital', camera: 'Digital', alt: '神户港，摄于 Kobe Chuo Ward 2024（数码）', demo: false },
  { id: '67', page: 68, src: 'photos/japan-2024/p68.jpg', width: 1440, height: 1168, title: '神户港', category: '神户 · 大阪', location: 'Kobe Chuo Ward', year: '2024', medium: 'digital', camera: 'Digital', alt: '神户港，摄于 Kobe Chuo Ward 2024（数码）', demo: false },
  { id: '68', page: 69, src: 'photos/japan-2024/p69.jpg', width: 1302, height: 1440, title: '神户港', category: '神户 · 大阪', location: 'Kobe Chuo Ward', year: '2024', medium: 'digital', camera: 'Digital', alt: '神户港，摄于 Kobe Chuo Ward 2024（数码）', demo: false },
  { id: '69', page: 70, src: 'photos/japan-2024/p70.jpg', width: 1440, height: 1168, title: '通天阁', category: '神户 · 大阪', location: 'Osaka Naniwa Ward', year: '2024', medium: 'digital', camera: 'Digital', alt: '通天阁，摄于 Osaka Naniwa Ward 2024（数码）', demo: false },
  { id: '70', page: 71, src: 'photos/japan-2024/p71.jpg', width: 1440, height: 1168, title: '道顿堀', category: '神户 · 大阪', location: 'Osaka Naniwa Ward', year: '2024', medium: 'digital', camera: 'Digital', alt: '道顿堀，摄于 Osaka Naniwa Ward 2024（数码）', demo: false },
  { id: '71', page: 74, src: 'photos/japan-2024/p74.jpg', width: 1440, height: 1168, title: 'Vines cottage', category: '一半胶片一半数码', location: 'Tokyo Minato City', year: '2024', medium: 'digital', camera: 'Digital', alt: 'Vines cottage，摄于 Tokyo Minato City 2024（数码）', demo: false },
  { id: '72', page: 75, src: 'photos/japan-2024/p75.jpg', width: 1440, height: 1168, title: 'Vines cottage', category: '一半胶片一半数码', location: 'Tokyo Minato City', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: 'Vines cottage，摄于 Tokyo Minato City 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '73', page: 76, src: 'photos/japan-2024/p76.jpg', width: 1440, height: 1168, title: '21_21设计视野', category: '一半胶片一半数码', location: 'Tokyo Minato City', year: '2024', medium: 'digital', camera: 'Digital', alt: '21_21设计视野，摄于 Tokyo Minato City 2024（数码）', demo: false },
  { id: '74', page: 77, src: 'photos/japan-2024/p77.jpg', width: 1440, height: 1168, title: '21_21设计视野', category: '一半胶片一半数码', location: 'Tokyo Minato City', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '21_21设计视野，摄于 Tokyo Minato City 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '75', page: 78, src: 'photos/japan-2024/p78.jpg', width: 1440, height: 1168, title: '24h Times', category: '一半胶片一半数码', location: 'Tokyo Minato City', year: '2024', medium: 'digital', camera: 'Digital', alt: '24h Times，摄于 Tokyo Minato City 2024（数码）', demo: false },
  { id: '76', page: 79, src: 'photos/japan-2024/p79.jpg', width: 1440, height: 1168, title: '24h Times', category: '一半胶片一半数码', location: 'Tokyo Minato City', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '24h Times，摄于 Tokyo Minato City 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '77', page: 80, src: 'photos/japan-2024/p80.jpg', width: 1419, height: 1440, title: '东京塔街景', category: '一半胶片一半数码', location: 'Tokyo Minato City', year: '2024', medium: 'digital', camera: 'Digital', alt: '东京塔街景，摄于 Tokyo Minato City 2024（数码）', demo: false },
  { id: '78', page: 81, src: 'photos/japan-2024/p81.jpg', width: 1324, height: 1440, title: '东京塔街景', category: '一半胶片一半数码', location: 'Tokyo Minato City', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '东京塔街景，摄于 Tokyo Minato City 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '79', page: 82, src: 'photos/japan-2024/p82.jpg', width: 1151, height: 1440, title: 'Tokyo tower', category: '一半胶片一半数码', location: 'Tokyo Minato City', year: '2024', medium: 'digital', camera: 'Digital', alt: 'Tokyo tower，摄于 Tokyo Minato City 2024（数码）', demo: false },
  { id: '80', page: 83, src: 'photos/japan-2024/p83.jpg', width: 1151, height: 1440, title: 'Tokyo tower', category: '一半胶片一半数码', location: 'Tokyo Minato City', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: 'Tokyo tower，摄于 Tokyo Minato City 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '81', page: 84, src: 'photos/japan-2024/p84.jpg', width: 1216, height: 1440, title: 'Church', category: '一半胶片一半数码', location: 'Tokyo Minato City', year: '2024', medium: 'digital', camera: 'Digital', alt: 'Church，摄于 Tokyo Minato City 2024（数码）', demo: false },
  { id: '82', page: 85, src: 'photos/japan-2024/p85.jpg', width: 1234, height: 1440, title: 'Church', category: '一半胶片一半数码', location: 'Tokyo Minato City', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: 'Church，摄于 Tokyo Minato City 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '83', page: 86, src: 'photos/japan-2024/p86.jpg', width: 1440, height: 1168, title: '海边小屋', category: '一半胶片一半数码', location: 'Kanagawa Fujisawa', year: '2024', medium: 'digital', camera: 'Digital', alt: '海边小屋，摄于 Kanagawa Fujisawa 2024（数码）', demo: false },
  { id: '84', page: 87, src: 'photos/japan-2024/p87.jpg', width: 1440, height: 1095, title: '海边小屋', category: '一半胶片一半数码', location: 'Kanagawa Fujisawa', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '海边小屋，摄于 Kanagawa Fujisawa 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '85', page: 88, src: 'photos/japan-2024/p88.jpg', width: 1440, height: 1168, title: '清水寺 · 其一', category: '一半胶片一半数码', location: 'Kyoto Higashiyama', year: '2024', medium: 'digital', camera: 'Digital', alt: '清水寺 · 其一，摄于 Kyoto Higashiyama 2024（数码）', demo: false },
  { id: '86', page: 89, src: 'photos/japan-2024/p89.jpg', width: 1440, height: 967, title: '清水寺 · 其一', category: '一半胶片一半数码', location: 'Kyoto Higashiyama', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '清水寺 · 其一，摄于 Kyoto Higashiyama 2024（Kodak Ektachrome 5294 胶片）', demo: false },
  { id: '87', page: 90, src: 'photos/japan-2024/p90.jpg', width: 1440, height: 1168, title: '清水寺 · 其二', category: '一半胶片一半数码', location: 'Kyoto Higashiyama', year: '2024', medium: 'digital', camera: 'Digital', alt: '清水寺 · 其二，摄于 Kyoto Higashiyama 2024（数码）', demo: false },
  { id: '88', page: 91, src: 'photos/japan-2024/p91.jpg', width: 1440, height: 1371, title: '清水寺 · 其二', category: '一半胶片一半数码', location: 'Kyoto Higashiyama', year: '2024', medium: 'film', camera: 'Kodak Ektachrome 5294', alt: '清水寺 · 其二，摄于 Kyoto Higashiyama 2024（Kodak Ektachrome 5294 胶片）', demo: false }
]

// 首页精选展示的 4 张代表作（富士山、Tokyo tower、千本鸟居、三千院红桥）
export const featuredPhotoIds = ['46', '04', '53', '63']

// 《一半胶片一半数码》9 组同景别数码 vs. Kodak Ektachrome 5294 胶片对照
export const filmPairs: FilmComparePair[] = [
  { id: '01', title: 'Vines cottage', location: 'Tokyo Minato City', year: '2024', digitalId: '71', filmId: '72', digitalSrc: 'photos/japan-2024/p74.jpg', filmSrc: 'photos/japan-2024/p75.jpg', digitalWidth: 1440, digitalHeight: 1168, filmWidth: 1440, filmHeight: 1168, filmStock: 'Kodak Ektachrome 5294' },
  { id: '02', title: '21_21设计视野', location: 'Tokyo Minato City', year: '2024', digitalId: '73', filmId: '74', digitalSrc: 'photos/japan-2024/p76.jpg', filmSrc: 'photos/japan-2024/p77.jpg', digitalWidth: 1440, digitalHeight: 1168, filmWidth: 1440, filmHeight: 1168, filmStock: 'Kodak Ektachrome 5294' },
  { id: '03', title: '24h Times', location: 'Tokyo Minato City', year: '2024', digitalId: '75', filmId: '76', digitalSrc: 'photos/japan-2024/p78.jpg', filmSrc: 'photos/japan-2024/p79.jpg', digitalWidth: 1440, digitalHeight: 1168, filmWidth: 1440, filmHeight: 1168, filmStock: 'Kodak Ektachrome 5294' },
  { id: '04', title: '东京塔街景', location: 'Tokyo Minato City', year: '2024', digitalId: '77', filmId: '78', digitalSrc: 'photos/japan-2024/p80.jpg', filmSrc: 'photos/japan-2024/p81.jpg', digitalWidth: 1419, digitalHeight: 1440, filmWidth: 1324, filmHeight: 1440, filmStock: 'Kodak Ektachrome 5294' },
  { id: '05', title: 'Tokyo tower', location: 'Tokyo Minato City', year: '2024', digitalId: '79', filmId: '80', digitalSrc: 'photos/japan-2024/p82.jpg', filmSrc: 'photos/japan-2024/p83.jpg', digitalWidth: 1151, digitalHeight: 1440, filmWidth: 1151, filmHeight: 1440, filmStock: 'Kodak Ektachrome 5294' },
  { id: '06', title: 'Church', location: 'Tokyo Minato City', year: '2024', digitalId: '81', filmId: '82', digitalSrc: 'photos/japan-2024/p84.jpg', filmSrc: 'photos/japan-2024/p85.jpg', digitalWidth: 1216, digitalHeight: 1440, filmWidth: 1234, filmHeight: 1440, filmStock: 'Kodak Ektachrome 5294' },
  { id: '07', title: '海边小屋', location: 'Kanagawa Fujisawa', year: '2024', digitalId: '83', filmId: '84', digitalSrc: 'photos/japan-2024/p86.jpg', filmSrc: 'photos/japan-2024/p87.jpg', digitalWidth: 1440, digitalHeight: 1168, filmWidth: 1440, filmHeight: 1095, filmStock: 'Kodak Ektachrome 5294' },
  { id: '08', title: '清水寺 · 其一', location: 'Kyoto Higashiyama', year: '2024', digitalId: '85', filmId: '86', digitalSrc: 'photos/japan-2024/p88.jpg', filmSrc: 'photos/japan-2024/p89.jpg', digitalWidth: 1440, digitalHeight: 1168, filmWidth: 1440, filmHeight: 967, filmStock: 'Kodak Ektachrome 5294' },
  { id: '09', title: '清水寺 · 其二', location: 'Kyoto Higashiyama', year: '2024', digitalId: '87', filmId: '88', digitalSrc: 'photos/japan-2024/p90.jpg', filmSrc: 'photos/japan-2024/p91.jpg', digitalWidth: 1440, digitalHeight: 1168, filmWidth: 1440, filmHeight: 1371, filmStock: 'Kodak Ektachrome 5294' }
]

export const projects: ProjectItem[] = [
  { name: 'Extremely-imbalanced-prediction', description: '极不平衡样本下的预测。', language: 'Jupyter Notebook', url: 'https://github.com/ManHins/Extremely-imbalanced-prediction' },
  { name: 'AutoBayesMed', description: 'GitHub 上的 Python 项目。', language: 'Python', url: 'https://github.com/ManHins/AutoBayesMed' }
]

// 提供真实简历后，把 PDF 放到 public/ 并填写路径，例如 'resume.pdf'。
export const resumeFile = ''
