import type { PartId } from "./carParts";

export type ListingType = "Takas" | "Satılık" | "Yarış Desteği / Ödünç";
export type PartCondition = "Sıfır" | "Test Kullanımlı" | "Yedek";

export interface Listing {
  id: string;
  partId: PartId;
  title: string;
  type: ListingType;
  condition: PartCondition;
  priceOrSwap: string;
  teamName: string;
  city: string;
  description: string;
  specs: string[];
  postedAt: string;
  contactHandle: string;
}

export const LISTING_TYPES: ListingType[] = [
  "Takas",
  "Satılık",
  "Yarış Desteği / Ödünç",
];

export const PART_CONDITIONS: PartCondition[] = [
  "Sıfır",
  "Test Kullanımlı",
  "Yedek",
];

export const INITIAL_LISTINGS: Listing[] = [
  // ---------- GÜÇ AKTARMA & HV/LV ----------
  {
    id: "lst-emrax-228",
    partId: "electric_motor",
    title: "Emrax 228 MV (Sıvı Soğutmalı) Aksiyel Akılı Motor",
    type: "Takas",
    condition: "Test Kullanımlı",
    priceOrSwap: "Takas: Bamocar D3 veya 2x AMK Motor",
    teamName: "TU Istanbul Racing",
    city: "İstanbul",
    description:
      "2025 sezonunda yalnızca dyno ve 40 km pist testinde kullanıldı. Yalıtım testi (Megger 1000V) ve rulman kontrolü yapılmış, faz uçları temiz durumdadır.",
    specs: ["228 MV · LC", "124 kW Pik", "12.4 kg", "Resolver Dahil"],
    postedAt: "2 saat önce",
    contactHandle: "@tuistanbulracing",
  },
  {
    id: "lst-bamocar-d3",
    partId: "inverter",
    title: "Bamocar D3-700-400 RS İnverter",
    type: "Satılık",
    condition: "Test Kullanımlı",
    priceOrSwap: "145.000 ₺",
    teamName: "DU Racing",
    city: "Düzce",
    description:
      "NDrive yazılım ayarları ve CAN-Bus DBC dosyası ile birlikte teslim edilir. Hiç yüksek akım hatası almadı, su ceketi sızdırmazlık testinden geçti.",
    specs: ["700V DC", "400A Pik", "CAN-Bus", "Sıvı Soğutmalı"],
    postedAt: "4 saat önce",
    contactHandle: "@duracing",
  },
  {
    id: "lst-melasta-lipo",
    partId: "accumulator",
    title: "Melasta LiPo Hücre Paketi (16s2p Test Modülü)",
    type: "Satılık",
    condition: "Yedek",
    priceOrSwap: "62.000 ₺",
    teamName: "YTU Racing",
    city: "İstanbul",
    description:
      "FST '26 yedek segmenti olarak depolanmış, %40 storage geriliminde tutulmuş Melasta SLPB hücre grubu. İç direnç (IR) ölçüm tablosu paylaşılır.",
    specs: ["Melasta 10.5Ah", "İç Direnç Dengeli", "NTC Sensörlü", "Storage Modda"],
    postedAt: "6 saat önce",
    contactHandle: "@yturacing",
  },
  {
    id: "lst-bender-imd",
    partId: "bms_imd",
    title: "Bender IMD IR155-3204 (Orijinal, Kutusunda)",
    type: "Yarış Desteği / Ödünç",
    condition: "Yedek",
    priceOrSwap: "FST '26 Süresince Ödünç",
    teamName: "TGU Racing",
    city: "İstanbul",
    description:
      "Yarış scrutineering öncesi IMD arızası yaşayan FST '26 takımları için hızlı destek. Sadece test edilip tekrar kutusuna konuldu; depozitolu ödünç verilebilir.",
    specs: ["IR155-3204", "0-1000V DC", "M_HS / OK çıkışı", "Test Belgeli"],
    postedAt: "1 saat önce",
    contactHandle: "@tguracing",
  },
  {
    id: "lst-tsal-kit",
    partId: "tsal_safety",
    title: "FSG Uyumlu TSAL Lamba Kiti & Gigavac GX14 AIR Seti",
    type: "Satılık",
    condition: "Sıfır",
    priceOrSwap: "28.500 ₺",
    teamName: "NUST Formula Student Team",
    city: "İslamabad",
    description:
      "Yüksek görünürlüklü yeşil/kırmızı TSAL tepe modülü, latch devresi ve 2 adet sıfır Gigavac GX14 yüksek voltaj kontaktörü. FST '26 padokunda elden teslim edilebilir.",
    specs: ["Gigavac GX14", "12V/24V LV", "IP65 Muhafaza", "FSG 2026 Uyumlu"],
    postedAt: "1 gün önce",
    contactHandle: "@nustfst",
  },
  {
    id: "lst-orion-bms",
    partId: "bms_imd",
    title: "Orion BMS 2 (108 Hücre) + Akım Sensörü",
    type: "Takas",
    condition: "Test Kullanımlı",
    priceOrSwap: "Takas: Öhlins TTX25 veya Karbon Jant",
    teamName: "1.5 Adana Formula Student Team",
    city: "Adana",
    description:
      "Özel BMS kartına geçtiğimiz için boşa çıktı. 3 adet konnektör kablolaması ve CAN USB adaptörü yanında verilecektir.",
    specs: ["108 Hücre", "CAN 2.0B", "Thermistor Modülü", "Kablo Seti Dahil"],
    postedAt: "2 gün önce",
    contactHandle: "@15adanafs",
  },
  {
    id: "lst-emrax-adapter",
    partId: "electric_motor",
    title: "Emrax 228 / 208 CNC Alüminyum Motor Bağlantı Flanşı",
    type: "Satılık",
    condition: "Sıfır",
    priceOrSwap: "9.800 ₺",
    teamName: "Uludag Racing Formula SAE Team",
    city: "Bursa",
    description:
      "7075-T6 alüminyumdan işlenmiş hafifletilmiş arka flanş. Çift adet üretildi, yedek olanı uyguna veriyoruz. STEP dosyası paylaşılır.",
    specs: ["7075-T6", "820 gr", "Siyah Eloksal", "CAD Dahil"],
    postedAt: "3 gün önce",
    contactHandle: "@uludagracing",
  },
  {
    id: "lst-hv-busbar",
    partId: "accumulator",
    title: "Lazer Kesim Bakır-Nikel Batarya Busbar & HV Sigorta (Bussmann)",
    type: "Yarış Desteği / Ödünç",
    condition: "Sıfır",
    priceOrSwap: "Acil Yarış Desteği (İade/Değişim)",
    teamName: "IKC Racing",
    city: "İzmir",
    description:
      "Scrutineering veya pist testinde sigorta atan takımlara Bussmann 300A/600V HV sigorta ve izoleli busbar kiti hızlı kargo ile ulaştırılır.",
    specs: ["300A · 600V DC", "Kalay Kaplı", "Isı Daralanlı", "Aynı Gün Kargo"],
    postedAt: "5 saat önce",
    contactHandle: "@ikcracing",
  },

  // ---------- DIŞ KAPLAMA & AERO ----------
  {
    id: "lst-fw-endplate",
    partId: "front_wing",
    title: "Karbon Fiber Ön Kanat Endplate Çifti (Vakum İnfüzyon)",
    type: "Satılık",
    condition: "Sıfır",
    priceOrSwap: "11.500 ₺",
    teamName: "ESTU Racing",
    city: "Eskişehir",
    description:
      "200 gr twill karbon fiber ve Rohacell çekirdek ile üretilmiştir. Kenar radyusları FSG 2026 kuralına uygun minimum 3 mm pahlıdır.",
    specs: ["2x2 Twill Karbon", "Rohacell Çekirdek", "380 gr/çift", "FSG Kurallarına Uygun"],
    postedAt: "3 saat önce",
    contactHandle: "@esturacing",
  },
  {
    id: "lst-fw-assembly",
    partId: "front_wing",
    title: "Komple 3 Elemanlı Ön Kanat & Alüminyum Askı Braketi",
    type: "Takas",
    condition: "Test Kullanımlı",
    priceOrSwap: "Takas: Hoosier Slick Seti veya AP Kaliper",
    teamName: "ATU Racing",
    city: "Adana",
    description:
      "Yeni aero pakete geçildiğinden dolayı temiz durumdaki ön kanat komple set halinde takaslıktır. Küçük taş izleri vernikle giderildi.",
    specs: ["1360 mm Genişlik", "3 Eleman", "Hızlı Söküm Pim", "6.1 kg"],
    postedAt: "1 gün önce",
    contactHandle: "@aturacing",
  },
  {
    id: "lst-rear-wing",
    partId: "rear_wing",
    title: "Kuğu Boynu (Swan-Neck) Karbon Arka Kanat Seti",
    type: "Satılık",
    condition: "Test Kullanımlı",
    priceOrSwap: "34.000 ₺",
    teamName: "TOBB ETU Racing",
    city: "Ankara",
    description:
      "3 profilli yüksek downforce paketi, CNC 7075 dikmeler ve ayarlanabilir flap açısı delikleri mevcuttur. 120 km/s üzeri stabilite testi yapıldı.",
    specs: ["3 Profil", "Swan-Neck Pylon", "Ayarlı Hücum Açısı", "4.8 kg"],
    postedAt: "2 gün önce",
    contactHandle: "@tobbeturacing",
  },
  {
    id: "lst-sidepods",
    partId: "sidepods",
    title: "Radyatör Kanallı Sağ/Sol Sidepod Kabuk Takımı",
    type: "Takas",
    condition: "Yedek",
    priceOrSwap: "Takas: Karbon Koltuk Kalıbı veya Prepreg Rulo",
    teamName: "OzU Racing",
    city: "İstanbul",
    description:
      "Boyasız ham karbon/kevlar hibrit üretim, sağ ve sol olarak eksiksiz. İnverter ve motor soğutma radyatörlerine uyumlu geniş hava girişli.",
    specs: ["Karbon/Aramid", "Çift Kanal", "Ham Yüzey", "2.9 kg"],
    postedAt: "4 gün önce",
    contactHandle: "@ozuracing",
  },
  {
    id: "lst-diffuser",
    partId: "diffuser",
    title: "4 Kanatçıklı Venturi Arka Difüzör (Prepreg)",
    type: "Satılık",
    condition: "Sıfır",
    priceOrSwap: "19.500 ₺",
    teamName: "TU Istanbul Racing",
    city: "İstanbul",
    description:
      "Otoklav kürlemeli prepreg karbon difüzör. Çarpışma emici ve arka süspansiyon alt bağlantılarına uyumlu kesim şablonu ile birlikte gelir.",
    specs: ["Otoklav Prepreg", "4 Strake", "1.7 kg", "Kalıptan Yeni"],
    postedAt: "1 gün önce",
    contactHandle: "@tuistanbulracing",
  },
  {
    id: "lst-nose-cone",
    partId: "nose_cone",
    title: "Karbon Burun Konisi & Alüminyum Bal Peteği Darbe Emici",
    type: "Yarış Desteği / Ödünç",
    condition: "Yedek",
    priceOrSwap: "Kırılan Burun İçin Geçici Destek",
    teamName: "YTU Racing",
    city: "İstanbul",
    description:
      "Test veya yarış kazalarında ön bölgesi hasar alan EV takımları için standart IA (Impact Attenuator) uyumlu yedek burun konisi.",
    specs: ["IA Standart Uyumlu", "Sök-Tak Klips", "Hafif Kompozit", "Mat Siyah"],
    postedAt: "3 gün önce",
    contactHandle: "@yturacing",
  },

  // ---------- SÜSPANSİYON & YÜRÜYEN ----------
  {
    id: "lst-ohlins-ttx25",
    partId: "coilovers",
    title: "Öhlins TTX25 MkII Formula Student Amortisör Seti (4 Adet)",
    type: "Takas",
    condition: "Test Kullanımlı",
    priceOrSwap: "Takas: Bamocar İnverter veya LiPo Paket",
    teamName: "EMUFSC",
    city: "Gazimağusa / KKTC",
    description:
      "Düzenli yağ ve nitrojen bakımı yapılmış 4'lü TTX25 seti. 200 lbs ve 250 lbs Eibach yay çiftleri hediye olarak verilecektir.",
    specs: ["TTX25 MkII", "4-Way Ayar", "Eibach Yaylı", "Yeni Bakımlı"],
    postedAt: "5 saat önce",
    contactHandle: "@emufsc",
  },
  {
    id: "lst-hoosier-slick",
    partId: "wheels_tires",
    title: "Hoosier 16x7.5-10 LC0 Slick Lastik + Keizer Jant (4'lü Set)",
    type: "Satılık",
    condition: "Test Kullanımlı",
    priceOrSwap: "58.000 ₺",
    teamName: "BAU Racing",
    city: "İstanbul",
    description:
      "Yalnızca 2 ısı döngüsü (skidpad ve kısa autocross) görmüş yumuşak hamur slickler ve merkez kilitli hafif alüminyum Keizer jantlar.",
    specs: ["16x7.5-10 LC0", "Keizer 3 Parça", "2 Heat Cycle", "Centerlock"],
    postedAt: "8 saat önce",
    contactHandle: "@bauracing",
  },
  {
    id: "lst-ap-calipers",
    partId: "brake_calipers",
    title: "AP Racing CP4226 4 Pistonlu Ön Fren Kaliperi (Çift)",
    type: "Satılık",
    condition: "Test Kullanımlı",
    priceOrSwap: "39.000 ₺",
    teamName: "Karatay Racing",
    city: "Konya",
    description:
      "Orijinal balata seti %80 ömürde. Piston keçeleri geçtiğimiz ay yenilendi, DOT 5.1 uyumlu ve sızdırmazlık testi yapılmış durumda.",
    specs: ["CP4226", "4 Piston", "DOT 5.1", "Balata Dahil"],
    postedAt: "2 gün önce",
    contactHandle: "@karatayracing",
  },
  {
    id: "lst-wishbones",
    partId: "wishbones",
    title: "4130 CrMo Ön Üst/Alt Salıncak & Fluro Uniball Seti",
    type: "Yarış Desteği / Ödünç",
    condition: "Yedek",
    priceOrSwap: "Yarış Haftası Yedek Parça Desteği",
    teamName: "Şart",
    city: "Gaziantep",
    description:
      "TIG kaynaklı ve penetran testi yapılmış ön salıncak takımı. Ölçü uyumu için CAD STEP dosyasını gönderebiliriz.",
    specs: ["4130 CrMo", "Fluro Uniball", "TIG Kaynaklı", "NDT Belgeli"],
    postedAt: "1 gün önce",
    contactHandle: "@sartgibtu",
  },
  {
    id: "lst-hub-upright",
    partId: "hub_upright",
    title: "CNC 7075-T6 Ön Dikme (Upright) & Porya Mili Çifti",
    type: "Satılık",
    condition: "Sıfır",
    priceOrSwap: "24.500 ₺",
    teamName: "ESTU Racing",
    city: "Eskişehir",
    description:
      "10 inç jant uyumlu, entegre fren kaliperi bağlantı kulaklı. SKF eğik bilyalı rulman yuvaları hassas taşlanmıştır.",
    specs: ["7075-T6 CNC", "10\" Jant Uyumlu", "SKF Rulmanlı", "Çift Satılık"],
    postedAt: "3 gün önce",
    contactHandle: "@esturacing",
  },
  {
    id: "lst-wet-tires",
    partId: "wheels_tires",
    title: "Hoosier Wet 16x6.0-10 Yağmur Lastiği Takımı",
    type: "Yarış Desteği / Ödünç",
    condition: "Yedek",
    priceOrSwap: "Islak Pist Durumunda Paylaşımlı Ödünç",
    teamName: "Brawijaya Formula Team",
    city: "Malang / Endonezya",
    description:
      "Yağmur testine girmesi gereken fakat wet seti olmayan FST '26 takımları için padok içi paylaşımlı ödünç set. Diş derinliği sıfıra yakındır.",
    specs: ["Hoosier W3", "10 inç", "%95 Diş", "Kuru Depolama"],
    postedAt: "5 gün önce",
    contactHandle: "@brawijayafs",
  },

  // ---------- ŞASİ & KOKPİT ----------
  {
    id: "lst-monocoque-panel",
    partId: "monocoque",
    title: "Alüminyum Bal Peteği Sandviç Test Paneli & Prepreg Artık Rulo",
    type: "Takas",
    condition: "Sıfır",
    priceOrSwap: "Takas: CNC İşleme veya Karbon Tüp",
    teamName: "Kou Formula",
    city: "Kocaeli",
    description:
      "SES (Structural Equivalency Spreadsheet) 3 nokta eğilme testi için hazırlanmış fazla malzeme. 20 mm bal peteği + T700 karbon yüzler.",
    specs: ["T700 Karbon", "20 mm Honeycomb", "SES Uyumlu", "2 m² Rulo"],
    postedAt: "1 gün önce",
    contactHandle: "@kouformula",
  },
  {
    id: "lst-steering-wheel",
    partId: "steering_wheel",
    title: "Nextion Ekranlı Karbon EV Direksiyon + Lifelines Quick Release",
    type: "Satılık",
    condition: "Test Kullanımlı",
    priceOrSwap: "21.000 ₺",
    teamName: "Uludag Racing Formula SAE Team",
    city: "Bursa",
    description:
      "SoC, inverter sıcaklığı, hücre min/max voltajı ve rejeneratif fren seviyesini anlık gösteren CAN-Bus arayüzü yüklüdür.",
    specs: ["Quick Release", "CAN Ekran", "Tork/Rejen Tuşlu", "Süet Elcik"],
    postedAt: "9 saat önce",
    contactHandle: "@uludagracing",
  },
  {
    id: "lst-seat-shell",
    partId: "seat",
    title: "Ergonomik Karbon Kova Koltuk + Schroth 6 Nokta Kemer",
    type: "Satılık",
    condition: "Test Kullanımlı",
    priceOrSwap: "16.500 ₺",
    teamName: "Konrul",
    city: "Konya",
    description:
      "Sürücü boyu 170-185 cm aralığına uygundur. FIA onaylı tarihi geçerli 6 nokta yarış emniyet kemeri setiyle birlikte verilecektir.",
    specs: ["Karbon Kabuk", "Schroth 6 Nokta", "1.4 kg Koltuk", "Kokpit Uyumlu"],
    postedAt: "2 gün önce",
    contactHandle: "@konrulfs",
  },
  {
    id: "lst-pedal-box",
    partId: "pedal_box",
    title: "Tilton Çift Pedallı EV Pedal Seti (Çift APPS + BSE Sensörlü)",
    type: "Takas",
    condition: "Sıfır",
    priceOrSwap: "Takas: Inverter Soğutma Pompası + Radyatör",
    teamName: "TOBB ETU Racing",
    city: "Ankara",
    description:
      "Sadece gaz ve fren pedalı (EV kurallarına tam uygun). Ön/arka fren denge çubuğu, çift yedekli APPS Hall-effect sensörü ve BSE basınç sensörü hazır.",
    specs: ["Sadece Gaz + Fren", "Çift APPS", "Balans Çubuklu", "Tilton Master Silindir"],
    postedAt: "6 saat önce",
    contactHandle: "@tobbeturacing",
  },
  {
    id: "lst-rollbar-kit",
    partId: "rollbar",
    title: "Bükülmüş 25x2.5 mm Main Hoop & Front Hoop Boru Seti",
    type: "Satılık",
    condition: "Sıfır",
    priceOrSwap: "14.200 ₺",
    teamName: "SUAS",
    city: "Sakarya",
    description:
      "Sertifikalı soğuk çekme dikişsiz çelik borudan mandrel büküm. SES malzeme sertifikası ve büküm tolerans raporu eklenir.",
    specs: ["25x2.5 mm Çelik", "Mandrel Büküm", "Sertifikalı", "Kaynak Hazır"],
    postedAt: "4 gün önce",
    contactHandle: "@suasfs",
  },

  // ---------- OTONOM (DV) ----------
  {
    id: "lst-dv-lidar",
    partId: "dv_lidar",
    title: "Ouster OS0-64 LiDAR Sensörü + Karbon Burun Montaj Braketi",
    type: "Takas",
    condition: "Test Kullanımlı",
    priceOrSwap: "Takas: Emrax Motor veya High-Voltage Paket",
    teamName: "EVR Tuiasi",
    city: "Yaş / Romanya",
    description:
      "90° dikey görüş açısı ile yakın mesafe mavi/sarı koni tespitinde çok başarılı. ROS2 Humble sürücüsü ve kalibrasyon dosyaları ile teslim edilir.",
    specs: ["64 Kanal", "90° Dikey FOV", "ROS2 Uyumlu", "IP68/69K"],
    postedAt: "3 saat önce",
    contactHandle: "@evrtuiasi",
  },
  {
    id: "lst-dv-zed",
    partId: "dv_stereo_camera",
    title: "Stereolabs ZED 2i Polarize Lensli Stereo Kamera",
    type: "Satılık",
    condition: "Test Kullanımlı",
    priceOrSwap: "27.500 ₺",
    teamName: "OzU Racing",
    city: "İstanbul",
    description:
      "Güneş parlamasına karşı polarize filtreli sürüm. Main Hoop üzerine tak-çalıştır titreşim sönümleyici ayaklarıyla birlikte gönderilir.",
    specs: ["ZED 2i Polarize", "120° Görüş", "Dahili IMU", "USB3 Kilitli"],
    postedAt: "1 gün önce",
    contactHandle: "@ozuracing",
  },
  {
    id: "lst-dv-assi",
    partId: "dv_assi",
    title: "FSG Otonom Sistem Durum Göstergesi (ASSI) 3'lü LED Seti",
    type: "Satılık",
    condition: "Sıfır",
    priceOrSwap: "6.400 ₺",
    teamName: "YTU Racing",
    city: "İstanbul",
    description:
      "Gün ışığında net görünür mavi/sarı renkli, CAN kontrollü 3 nokta ASSI modülleri. Bağlantı konnektörleri su geçirmez Deutsch tipidir.",
    specs: ["Mavi / Sarı LED", "Deutsch Konnektör", "CAN / PWM", "3'lü Set"],
    postedAt: "2 gün önce",
    contactHandle: "@yturacing",
  },
  {
    id: "lst-dv-ebs",
    partId: "dv_ebs",
    title: "Çift Devreli Pnömatik EBS Aktüatör & Festo Valf Bloğu",
    type: "Yarış Desteği / Ödünç",
    condition: "Yedek",
    priceOrSwap: "DV Teknik Kontrol Öncesi Ödünç",
    teamName: "TGU Racing",
    city: "İstanbul",
    description:
      "RES (Remote Emergency System) testlerinde basınç düşümü yaşayan otonom takımlara destek amaçlı komple pnömatik valf ve silindir seti.",
    specs: ["Çift Devre", "Festo 5/2 Valf", "Basınç Sensörlü", "FSG DV Uyumlu"],
    postedAt: "12 saat önce",
    contactHandle: "@tguracing",
  },
];
