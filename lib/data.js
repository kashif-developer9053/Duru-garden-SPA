import { img } from "./images";

export const brand = {
  name: "Duru Garden",
  tagline: "Botanik Sığınak",
  est: "2019",
  address: ["İcadiye Caddesi No. 14", "Kuzguncuk, Üsküdar", "İstanbul 34674"],
  coords: "41°02′K · 29°02′D",
  phone: "+90 216 555 01 14",
  phoneHref: "tel:+902165550114",
  email: "merhaba@durugarden.com.tr",
  instagram: "@durugarden",
  hours: [
    { day: "Salı — Cuma", time: "10:00 — 21:00" },
    { day: "Cumartesi — Pazar", time: "09:00 — 22:00" },
    { day: "Pazartesi", time: "Bahçe dinleniyor" },
  ],
};

export const navLinks = [
  { href: "/", label: "Ana Sayfa", note: "Sığınağa giriş", image: img.fern },
  { href: "/hizmetler", label: "Ritüeller", note: "Masaj, yüz & arınma", image: img.oilCandle },
  { href: "/galeri", label: "Galeri", note: "Sessizliğin arşivi", image: img.stoneBath },
  { href: "/iletisim", label: "İletişim", note: "Yol tarifi & sorular", image: img.soapEucalyptus },
  { href: "/randevu", label: "Randevu", note: "Zamanınızı ayırın", image: img.candle },
];

export const categories = {
  ozel: "Özel Ritüeller",
  masaj: "Masaj",
  yuz: "Yüz & Cilt",
  arinma: "Hamam & Arınma",
};

export const services = [
  {
    id: "imza-rituel",
    no: "01",
    title: "Duru İmza Ritüeli",
    category: "ozel",
    duration: 120,
    price: 4200,
    image: img.candle,
    short:
      "Sıcak taş, botanik yağlar ve yüz bakımından oluşan, evimizin imzası olan iki saatlik yolculuk.",
    description:
      "Ritüel, ılık suyla yapılan bir ayak arınmasıyla başlar; volkanik bazalt taşlarla süren tüm vücut masajıyla derinleşir ve soğuk sıkım bitki özleriyle hazırlanan bir yüz maskesiyle tamamlanır. Seans, bahçe terasında demlenen mevsim çayıyla kapanır.",
    includes: ["Ayak arınma seremonisi", "Sıcak taş tüm vücut masajı", "Botanik yüz maskesi", "Terasta mevsim çayı"],
  },
  {
    id: "aromaterapi",
    no: "02",
    title: "Aromaterapi Masajı",
    category: "masaj",
    duration: 60,
    price: 2400,
    image: img.lavender,
    short: "Size özel harmanlanan uçucu yağlarla, sinir sistemini yatıştıran akışkan dokunuşlar.",
    description:
      "Seans öncesinde terapistiniz ruh halinize göre lavanta, sedir, bergamot ve okaliptüs arasından kişisel bir yağ harmanı hazırlar. Uzun, ritmik vuruşlar nefesi yavaşlatır ve zihni sessizliğe davet eder.",
    includes: ["Koku danışmanlığı", "Kişisel yağ harmanı", "Tüm vücut masajı"],
  },
  {
    id: "sicak-tas",
    no: "03",
    title: "Sıcak Taş Terapisi",
    category: "masaj",
    duration: 75,
    price: 2800,
    image: img.stonesHand,
    short: "Volkanik bazalt taşların derin ısısı, kas dokusunu katman katman çözer.",
    description:
      "Pürüzsüz bazalt taşlar enerji hatları boyunca yerleştirilir ve masajın bir uzantısı olarak kullanılır. Isı kaslara derinlemesine işlerken beden, toprağın ağırlığını ve sükûnetini hisseder.",
    includes: ["Isıtılmış bazalt taşlar", "Sırt & bacak odaklı çalışma", "Kapanışta soğuk taş dokunuşu"],
  },
  {
    id: "derin-doku",
    no: "04",
    title: "Derin Doku Masajı",
    category: "masaj",
    duration: 60,
    price: 2600,
    image: img.backMassageDark,
    short: "Kronik gerginliğe odaklanan, yavaş ve bilinçli baskı teknikleri.",
    description:
      "Omuz, boyun ve bel bölgesindeki birikmiş gerginliğe odaklanan bu çalışma, kasların derin katmanlarına yavaş ve kararlı baskıyla ulaşır. Yoğun çalışan ve sporla ilgilenenler için idealdir.",
    includes: ["Ön değerlendirme", "Hedefli bölge çalışması", "Esneme ve nefes rehberi"],
  },
  {
    id: "botanik-yuz",
    no: "05",
    title: "Botanik Yüz Bakımı",
    category: "yuz",
    duration: 60,
    price: 2200,
    image: img.faceCloth,
    short: "Bitki özleri ve kil maskelerle cildin doğal dengesini geri kazandıran bakım.",
    description:
      "Cilt analiziyle başlayan bakım; enzim peelingi, buharlı temizlik, mevsimin bitkilerinden hazırlanan kil maskesi ve yüz masajıyla ilerler. Kimyasal içermeyen formüller hassas ciltlere de uygundur.",
    includes: ["Cilt analizi", "Enzim peelingi", "Kil & bitki maskesi", "Lenf drenaj yüz masajı"],
  },
  {
    id: "hamam",
    no: "06",
    title: "Hamam & Köpük Ritüeli",
    category: "arinma",
    duration: 50,
    price: 1900,
    image: img.bathWoman,
    short: "Göbek taşında ısınma, kese ve ipeksi köpükle geleneksel bir arınma.",
    description:
      "Mermer göbek taşında gevşeyen beden, ipek kese ile yenilenir ve zeytinyağı sabununun yoğun köpüğüyle sarılır. Geleneksel hamam kültürünün sakin, çağdaş bir yorumu.",
    includes: ["Göbek taşında ısınma", "Geleneksel kese", "Köpük masajı", "Şerbet ikramı"],
  },
  {
    id: "cift-rituel",
    no: "07",
    title: "Çift Ritüeli",
    category: "ozel",
    duration: 90,
    price: 6800,
    image: img.handsMassage,
    short: "Özel süitte yan yana masaj ve paylaşılan bir sessizlik.",
    description:
      "Bahçeye bakan özel süitte iki terapistle eşzamanlı uygulanan aromaterapi masajı. Ritüel, özel dinlenme odasında bitki çayı ve mevsim meyveleriyle sona erer.",
    includes: ["Özel bahçe süiti", "Eşzamanlı aromaterapi masajı", "Özel dinlenme odası"],
  },
  {
    id: "refleksoloji",
    no: "08",
    title: "Refleksoloji",
    category: "masaj",
    duration: 45,
    price: 1600,
    image: img.footMassage,
    short: "Ayak tabanındaki refleks noktalarıyla bütün bedene uzanan bir denge çalışması.",
    description:
      "Ayak ve alt bacaklardaki refleks noktalarına uygulanan hassas baskı, bedenin bütününde rahatlama sağlar. Uzun ayakta kalan ve yorgun hissedenler için hafif bir başlangıç.",
    includes: ["Ilık ayak banyosu", "Refleks noktası çalışması", "Alt bacak masajı"],
  },
];

export const journey = [
  {
    no: "I",
    time: "00:00",
    title: "Varış",
    text: "Kapıdan girdiğiniz anda şehir susar. Ayakkabılarınızı bırakır, ılık bir bitki çayıyla nefesinizi yavaşlatırsınız.",
    image: img.soapEucalyptus,
    alt: "Ahşap sehpada zeytinyağı sabunu ve okaliptüs dalı",
    detail: img.eucalyptusOil,
    caption: "Resepsiyon, sabah ışığı",
  },
  {
    no: "II",
    time: "00:15",
    title: "Arınma",
    text: "Buhar, su ve taş. Bedeniniz ısındıkça günün ağırlığı yavaşça çözülür.",
    image: img.darkBath,
    alt: "Koyu taş duvarlı sessiz banyo ve küvet",
    detail: img.pebbles,
    caption: "Arınma odası",
  },
  {
    no: "III",
    time: "00:45",
    title: "Derinleşme",
    text: "Terapistinizin elleri, size özel harmanlanmış yağlarla kasların en derin sessizliğine ulaşır.",
    image: img.warmMassage,
    alt: "Loş ışıkta sırt masajı yapan terapist",
    detail: img.amberBottles,
    caption: "Ritüel süiti",
  },
  {
    no: "IV",
    time: "01:45",
    title: "Uyanış",
    text: "Mum ışığında, yaprakların gölgesinde yavaşça yeniden kendinize dönersiniz.",
    image: img.candleMeditation,
    alt: "Mum ışığında meditasyon yapan kadın",
    detail: img.magnolia,
    caption: "Meditasyon odası, akşamüstü",
  },
];

export const galleryCategories = ["Tümü", "Mekân", "Ritüel", "Bahçe"];

export const gallery = [
  { id: "g01", image: img.fern, title: "Eğrelti", place: "Kuzey bahçesi", category: "Bahçe" },
  { id: "g02", image: img.stoneBath, title: "Taş Küvet", place: "Arınma odası", category: "Mekân" },
  { id: "g03", image: img.stonesHand, title: "Bazalt", place: "Ritüel süiti", category: "Ritüel" },
  { id: "g04", image: img.oilShadow, title: "Gölge & Yağ", place: "Koku atölyesi", category: "Ritüel" },
  { id: "g05", image: img.calathea, title: "Calathea", place: "Sera koridoru", category: "Bahçe" },
  { id: "g06", image: img.handsMassage, title: "Akış", place: "Ritüel süiti", category: "Ritüel" },
  { id: "g07", image: img.candleMeditation, title: "Akşamüstü", place: "Meditasyon odası", category: "Mekân" },
  { id: "g08", image: img.magnolia, title: "Manolya", place: "Avlu", category: "Bahçe" },
  { id: "g09", image: img.oilCandle, title: "Hazırlık", place: "Ritüel süiti", category: "Ritüel" },
  { id: "g10", image: img.darkBath, title: "Sessiz Banyo", place: "Özel süit", category: "Mekân" },
  { id: "g11", image: img.lavender, title: "Lavanta", place: "Koku atölyesi", category: "Ritüel" },
  { id: "g12", image: img.monstera, title: "Monstera", place: "Dinlenme salonu", category: "Bahçe" },
  { id: "g13", image: img.faceCloth, title: "Dokunuş", place: "Yüz atölyesi", category: "Ritüel" },
  { id: "g14", image: img.pottedTree, title: "Sessiz Ağaç", place: "Giriş holü", category: "Mekân" },
  { id: "g15", image: img.lakeMist, title: "Su", place: "Belgrad Ormanı yolculuğu", category: "Bahçe" },
  { id: "g16", image: img.footMassage, title: "Denge", place: "Refleksoloji odası", category: "Ritüel" },
  { id: "g17", image: img.eucalyptusOil, title: "Okaliptüs", place: "Resepsiyon", category: "Mekân" },
  { id: "g18", image: img.lotus, title: "Lotus", place: "Su bahçesi", category: "Bahçe" },
  { id: "g19", image: img.backMassageDark, title: "Derinlik", place: "Ritüel süiti", category: "Ritüel" },
  { id: "g20", image: img.candle, title: "Mum Işığı", place: "Dinlenme salonu", category: "Mekân" },
  { id: "g21", image: img.garden, title: "Bahçe", place: "Arka avlu", category: "Bahçe" },
  { id: "g22", image: img.soapEucalyptus, title: "Sabun", place: "Hamam", category: "Mekân" },
  { id: "g23", image: img.pebbles, title: "Çakıl", place: "Su bahçesi", category: "Bahçe" },
  { id: "g24", image: img.facialCalm, title: "Nefes", place: "Yüz atölyesi", category: "Ritüel" },
];

export const testimonials = [
  {
    quote:
      "Şehrin tam ortasında böyle bir sessizlik olabileceğini bilmiyordum. İmza ritüelinden çıktığımda zaman yavaşlamıştı.",
    name: "Elif Y.",
    image: img.darkBath,
    detail: "Duru İmza Ritüeli",
  },
  {
    quote:
      "Mekânın her köşesi düşünülmüş: taşın sıcaklığı, bitkilerin kokusu, ışığın düşüşü. Burası bir spa değil, bir bahçe.",
    name: "Mert A.",
    image: img.stonesHand,
    detail: "Sıcak Taş Terapisi",
  },
  {
    quote:
      "Terapistim kullandığı her yağı tek tek anlattı. Hiç bu kadar dinlenmiş ve dinlenilmiş hissetmemiştim.",
    name: "Selin K.",
    image: img.amberBottles,
    detail: "Aromaterapi Masajı",
  },
  {
    quote: "Eşimle çift ritüelinden sonra terasta oturduk ve bir saat boyunca hiç konuşmadık. En güzel hediyeydi.",
    name: "Deniz & Can",
    image: img.warmMassage,
    detail: "Çift Ritüeli",
  },
];

export const social = [
  { image: img.skincareFlat, caption: "Mevsimin formülleri" },
  { image: img.pebbles, caption: "Su bahçesinden" },
  { image: img.eucalyptusOil, caption: "Okaliptüs yağı" },
  { image: img.candle, caption: "Kış akşamları" },
  { image: img.garden, caption: "Arka avlu, mayıs" },
  { image: img.soapEucalyptus, caption: "Zeytinyağı sabunu" },
  { image: img.magnolia, caption: "Manolya" },
  { image: img.facialCalm, caption: "Yüz atölyesi" },
];

export const faqs = [
  {
    q: "Randevuma ne kadar erken gelmeliyim?",
    a: "Ritüelinizden 20 dakika önce gelmenizi öneririz. Bu süre, karşılama çayı ve kısa bir danışma için ayrılmıştır.",
  },
  {
    q: "Randevumu nasıl iptal edebilirim?",
    a: "24 saat öncesine kadar telefonla ya da e-posta ile ücretsiz iptal edebilirsiniz. Daha geç iptallerde ritüel ücretinin yarısı tahsil edilir.",
  },
  {
    q: "Yanımda ne getirmeliyim?",
    a: "Hiçbir şey. Bornoz, terlik, havlu ve tüm bakım ürünleri tarafımızdan sağlanır.",
  },
  {
    q: "Hamilelik döneminde ritüellerden yararlanabilir miyim?",
    a: "İkinci trimesterden itibaren size özel uyarlanmış bir masaj sunuyoruz. Lütfen randevu sırasında not olarak belirtiniz.",
  },
];

export const formatPrice = (n) => `₺${n.toLocaleString("tr-TR")}`;
export const formatDuration = (m) => `${m} dk`;
