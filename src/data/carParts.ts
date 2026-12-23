/**
 * PitSwap FS — Merkezi 3D Parça Tanımları (Saf EV + Opsiyonel Otonom DV)
 *
 * Blender .glb Geçiş Rehberi:
 * Prosedürel 3D geometriler yerine ileride bir Blender `.glb` modeli kullanmak için
 * `@react-three/drei` içindeki `useGLTF('/models/fs-ev-car.glb')` çağrısı ile `nodes`
 * objesi okunup her parçanın `<mesh>`/`<group>` düğümü `part.meshName` adıyla eşleştirilebilir.
 * Patlatılmış görünüm vektörleri (`explodeOffset`, `symmetricExplodeX`), kamera odak
 * noktaları (`cameraPosition`, `cameraTarget`), rozet konumları (`badgeOffset`) ve
 * X-Ray davranışları (`isExteriorShell`, `ghostInPowertrain`) doğrudan bu dosyadan yönetilir.
 */

export type ZoneId =
  | "overview"
  | "aero"
  | "powertrain"
  | "suspension"
  | "chassis";

export type PartZoneId = "aero" | "powertrain" | "suspension" | "chassis" | "dv";

export type PartId =
  | "front_wing"
  | "rear_wing"
  | "sidepods"
  | "diffuser"
  | "nose_cone"
  | "accumulator"
  | "inverter"
  | "electric_motor"
  | "bms_imd"
  | "tsal_safety"
  | "wishbones"
  | "coilovers"
  | "hub_upright"
  | "wheels_tires"
  | "brake_calipers"
  | "monocoque"
  | "steering_wheel"
  | "seat"
  | "pedal_box"
  | "rollbar"
  | "dv_lidar"
  | "dv_stereo_camera"
  | "dv_assi"
  | "dv_ebs";

export interface ZoneDefinition {
  id: ZoneId;
  label: string;
  shortDesc: string;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  autoXRay: boolean;
}

export interface CarPartDefinition {
  id: PartId;
  /** Blender .glb mesh/group adı ile birebir eşleşen tanımlayıcı */
  meshName: string;
  name: string;
  shortDesc: string;
  zone: PartZoneId;
  /** Hover/seçim durumunda parçanın kayacağı patlatılmış görünüm vektörü [x, y, z] */
  explodeOffset: [number, number, number];
  /** Simetrik sol/sağ alt grupları (sidepod, jant, salıncak vb.) X ekseninde dışa açar */
  symmetricExplodeX?: number;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  badgeOffset: [number, number, number];
  /** X-Ray modunda saydam wireframe (~%12 opaklık) ve tıklama geçirgen olur */
  isExteriorShell: boolean;
  /** Güç Aktarma & HV/LV veya manuel X-Ray modunda monokok şasiyi şeffaflaştırır */
  ghostInPowertrain?: boolean;
  /** Otonom (DV) katmanına ait opsiyonel donanım */
  isDV?: boolean;
  specsHint: string;
}

export const ZONES: ZoneDefinition[] = [
  {
    id: "overview",
    label: "Genel Bakış",
    shortDesc: "Tüm araç & ana alt sistemler",
    cameraPosition: [4.6, 2.25, 4.3],
    cameraTarget: [0, 0.42, 0.05],
    autoXRay: false,
  },
  {
    id: "aero",
    label: "Dış Kaplama & Aero",
    shortDesc: "Kanatlar, sidepod ve difüzör",
    cameraPosition: [4.0, 1.65, 3.6],
    cameraTarget: [0.05, 0.42, 0.1],
    autoXRay: false,
  },
  {
    id: "powertrain",
    label: "Güç Aktarma & HV/LV",
    shortDesc: "Akümülatör, inverter, motor & HV güvenlik",
    cameraPosition: [-3.1, 1.85, -2.5],
    cameraTarget: [0, 0.42, -0.5],
    autoXRay: true,
  },
  {
    id: "suspension",
    label: "Süspansiyon & Yürüyen",
    shortDesc: "Salıncak, coilover, porya, lastik & fren",
    cameraPosition: [2.7, 1.1, 2.3],
    cameraTarget: [0.35, 0.3, 0.65],
    autoXRay: false,
  },
  {
    id: "chassis",
    label: "Şasi & Kokpit",
    shortDesc: "Monokok, direksiyon, koltuk, pedal & rollbar",
    cameraPosition: [2.45, 2.15, 1.45],
    cameraTarget: [0, 0.56, 0.18],
    autoXRay: true,
  },
];

export const ZONE_LABEL_MAP: Record<PartZoneId, string> = {
  aero: "Dış Kaplama & Aero",
  powertrain: "Güç Aktarma & HV/LV",
  suspension: "Süspansiyon & Yürüyen",
  chassis: "Şasi & Kokpit",
  dv: "Otonom (DV)",
};

export const CAR_PARTS: CarPartDefinition[] = [
  // ======================== DIŞ KAPLAMA & AERO ========================
  {
    id: "front_wing",
    meshName: "FS_FrontWing",
    name: "Ön Kanat",
    shortDesc: "Çok elemanlı karbon ön kanat ve endplate seti",
    zone: "aero",
    explodeOffset: [0, 0.08, 0.55],
    cameraPosition: [1.85, 0.85, 3.15],
    cameraTarget: [0, 0.18, 1.32],
    badgeOffset: [0, 0.5, 1.38],
    isExteriorShell: true,
    specsHint: "Karbon fiber prepreg · Çift flap · FSG kurallarına uygun",
  },
  {
    id: "rear_wing",
    meshName: "FS_RearWing",
    name: "Arka Kanat",
    shortDesc: "Kuğu boynu bağlantılı yüksek downforce arka kanat",
    zone: "aero",
    explodeOffset: [0, 0.38, -0.45],
    cameraPosition: [2.15, 1.65, -2.9],
    cameraTarget: [0, 0.82, -1.16],
    badgeOffset: [0, 1.28, -1.16],
    isExteriorShell: true,
    specsHint: "3 elemanlı profil · Slotlu endplate · DRS uyumlu",
  },
  {
    id: "sidepods",
    meshName: "FS_Sidepods",
    name: "Sidepodlar",
    shortDesc: "Sağ/sol soğutma kanallı karbon sidepod kabukları",
    zone: "aero",
    explodeOffset: [0, 0.06, 0],
    symmetricExplodeX: 0.42,
    cameraPosition: [3.2, 1.1, 0.55],
    cameraTarget: [0, 0.3, -0.05],
    badgeOffset: [0.58, 0.58, -0.05],
    isExteriorShell: true,
    specsHint: "Radyatör hava girişi · Bargeboard entegreli · Kevlar/Karbon",
  },
  {
    id: "diffuser",
    meshName: "FS_Diffuser",
    name: "Difüzör",
    shortDesc: "Venturi tünelli arka difüzör ve akış kanatçıkları",
    zone: "aero",
    explodeOffset: [0, -0.04, -0.48],
    cameraPosition: [-1.85, 0.72, -2.9],
    cameraTarget: [0, 0.16, -0.95],
    badgeOffset: [0, 0.44, -1.05],
    isExteriorShell: true,
    specsHint: "Taban altı vakum · 4 strake · Arka çarpışma uyumlu",
  },
  {
    id: "nose_cone",
    meshName: "FS_NoseCone",
    name: "Burun Konisi",
    shortDesc: "Aerodinamik burun kabuğu ve darbe emici (IA) yuvası",
    zone: "aero",
    explodeOffset: [0, 0.16, 0.44],
    cameraPosition: [1.95, 1.0, 2.55],
    cameraTarget: [0, 0.32, 1.05],
    badgeOffset: [0, 0.62, 1.12],
    isExteriorShell: true,
    specsHint: "Hafif kompozit · Alüminyum bal peteği IA uyumlu",
  },

  // ======================== GÜÇ AKTARMA & HV/LV ========================
  {
    id: "accumulator",
    meshName: "FS_Accumulator",
    name: "Akümülatör / Hücre Modülü",
    shortDesc: "TSAC yüksek voltaj batarya kutusu ve hücre segmentleri",
    zone: "powertrain",
    explodeOffset: [0, 0.48, 0],
    cameraPosition: [-2.1, 1.65, -1.25],
    cameraTarget: [0, 0.35, -0.36],
    badgeOffset: [0, 0.84, -0.36],
    isExteriorShell: false,
    specsHint: "Maks. 600V DC · LiPo / 18650-21700 · Modüler segment",
  },
  {
    id: "inverter",
    meshName: "FS_Inverter",
    name: "İnverter",
    shortDesc: "Sıvı soğutmalı motor sürücü / HV inverter ünitesi",
    zone: "powertrain",
    explodeOffset: [0, 0.36, -0.18],
    cameraPosition: [1.9, 1.5, -1.9],
    cameraTarget: [0, 0.48, -0.68],
    badgeOffset: [0, 0.82, -0.68],
    isExteriorShell: false,
    specsHint: "400-600V · CAN-Bus · 80 kW FSG güç sınırı uyumlu",
  },
  {
    id: "electric_motor",
    meshName: "FS_ElectricMotor",
    name: "Elektrik Motoru",
    shortDesc: "Aksiyel akılı elektrik motoru ve arka tahrik mili",
    zone: "powertrain",
    explodeOffset: [0, 0.2, -0.34],
    cameraPosition: [-1.75, 1.05, -2.35],
    cameraTarget: [0, 0.25, -0.78],
    badgeOffset: [0, 0.62, -0.78],
    isExteriorShell: false,
    specsHint: "Emrax / AMK sınıfı · Sıvı soğutmalı · Rejeneratif fren",
  },
  {
    id: "bms_imd",
    meshName: "FS_BMS_IMD",
    name: "BMS & IMD",
    shortDesc: "Batarya Yönetim Sistemi ve İzolasyon İzleme Cihazı",
    zone: "powertrain",
    explodeOffset: [0.34, 0.35, 0],
    cameraPosition: [2.05, 1.35, -0.95],
    cameraTarget: [0.24, 0.32, -0.36],
    badgeOffset: [0.32, 0.62, -0.36],
    isExteriorShell: false,
    specsHint: "Hücre gerilim/sıcaklık takibi · Bender IR155 standardı",
  },
  {
    id: "tsal_safety",
    meshName: "FS_TSAL_Safety",
    name: "TSAL & Güvenlik Röleleri",
    shortDesc: "AIR kontaktörleri, HVIL hattı, E-stop ve TSAL ikaz lambası",
    zone: "powertrain",
    explodeOffset: [-0.28, 0.36, 0],
    cameraPosition: [-2.15, 1.6, -0.75],
    cameraTarget: [-0.18, 0.6, -0.26],
    badgeOffset: [-0.22, 1.24, -0.18],
    isExteriorShell: false,
    specsHint: "Yeşil/Kırmızı TSAL · Gigavac GX/GV AIR · BSPD uyumlu",
  },

  // ======================== SÜSPANSİYON & YÜRÜYEN ========================
  {
    id: "wishbones",
    meshName: "FS_Wishbones",
    name: "Salıncaklar",
    shortDesc: "Çift salıncaklı karbon/CrMo tüp ve pushrod bağlantıları",
    zone: "suspension",
    explodeOffset: [0, 0.12, 0],
    symmetricExplodeX: 0.2,
    cameraPosition: [1.8, 0.9, 1.65],
    cameraTarget: [0.38, 0.26, 0.78],
    badgeOffset: [0.46, 0.56, 0.78],
    isExteriorShell: false,
    specsHint: "4130 CrMo veya karbon tüp · Küresel mafsal (Uniball)",
  },
  {
    id: "coilovers",
    meshName: "FS_Coilovers",
    name: "Amortisör / Coilover",
    shortDesc: "Ayarlanabilir yarış amortisörleri, yaylar ve bellcrank",
    zone: "suspension",
    explodeOffset: [0, 0.34, 0.06],
    cameraPosition: [1.65, 1.25, 1.55],
    cameraTarget: [0.22, 0.42, 0.74],
    badgeOffset: [0.22, 0.78, 0.74],
    isExteriorShell: false,
    specsHint: "Öhlins / Kaztech tipi · Sıkıştırma & geri tepme ayarlı",
  },
  {
    id: "hub_upright",
    meshName: "FS_HubUpright",
    name: "Porya & Dikme",
    shortDesc: "CNC 7075 alüminyum dikme (upright) ve merkez somun porya",
    zone: "suspension",
    explodeOffset: [0, 0.08, 0],
    symmetricExplodeX: 0.24,
    cameraPosition: [1.85, 0.7, 1.4],
    cameraTarget: [0.55, 0.24, 0.78],
    badgeOffset: [0.58, 0.52, 0.78],
    isExteriorShell: false,
    specsHint: "7075-T6 CNC · Merkez kilit (Centerlock) · Düşük yayaltı kütle",
  },
  {
    id: "wheels_tires",
    meshName: "FS_WheelsTires",
    name: "Lastik & Jant",
    shortDesc: "10/13 inç yarış jantı ve slick kuru/ıslak zemin lastikleri",
    zone: "suspension",
    explodeOffset: [0, 0, 0],
    symmetricExplodeX: 0.4,
    cameraPosition: [2.55, 0.75, 1.85],
    cameraTarget: [0.62, 0.24, 0.78],
    badgeOffset: [0.76, 0.58, 0.78],
    isExteriorShell: false,
    specsHint: "Hoosier R20/LC0 · Keizer/OZ jant · 4x100 veya centerlock",
  },
  {
    id: "brake_calipers",
    meshName: "FS_BrakeCalipers",
    name: "Fren Kaliperleri",
    shortDesc: "4 pistonlu hafif kaliperler ve yüzer fren diskleri",
    zone: "suspension",
    explodeOffset: [0, 0.1, 0],
    symmetricExplodeX: 0.3,
    cameraPosition: [1.95, 0.68, 1.5],
    cameraTarget: [0.54, 0.24, 0.78],
    badgeOffset: [0.56, 0.54, 0.7],
    isExteriorShell: false,
    specsHint: "AP Racing / ISR / Brembo · 4 tekerlek kilitleme standardı",
  },

  // ======================== ŞASİ & KOKPİT ========================
  {
    id: "monocoque",
    meshName: "FS_Monocoque",
    name: "Şasi / Monokok",
    shortDesc: "Karbon kompozit monokok gövde ve arka taşıyıcı alt şasi",
    zone: "chassis",
    explodeOffset: [0, 0.22, 0],
    cameraPosition: [2.65, 1.95, 1.85],
    cameraTarget: [0, 0.36, 0.15],
    badgeOffset: [0, 0.8, 0.2],
    isExteriorShell: false,
    ghostInPowertrain: true,
    specsHint: "Sandviç panel karbon/alüminyum bal peteği · SES uyumlu",
  },
  {
    id: "steering_wheel",
    meshName: "FS_SteeringWheel",
    name: "Direksiyon",
    shortDesc: "Hızlı sökülebilir (Quick Release) telemetri ekranlı direksiyon",
    zone: "chassis",
    explodeOffset: [0, 0.3, 0.2],
    cameraPosition: [1.3, 1.35, 1.15],
    cameraTarget: [0, 0.52, 0.44],
    badgeOffset: [0, 0.82, 0.44],
    isExteriorShell: false,
    specsHint: "CAN ekranlı · Rejeneratif fren/tork haritası tuşları",
  },
  {
    id: "seat",
    meshName: "FS_Seat",
    name: "Koltuk",
    shortDesc: "Ergonomik karbon kova koltuk ve 6 nokta kemer yuvası",
    zone: "chassis",
    explodeOffset: [0, 0.44, 0.04],
    cameraPosition: [1.85, 1.8, 0.8],
    cameraTarget: [0, 0.36, 0.08],
    badgeOffset: [0, 0.82, 0.06],
    isExteriorShell: false,
    specsHint: "Köpük/Karbon kalıp · FIA 8853 uyumlu kemer bağlantısı",
  },
  {
    id: "pedal_box",
    meshName: "FS_PedalBox",
    name: "Pedal Seti",
    shortDesc: "Çift pedallı EV seti (gaz + fren), çift APPS sensörü ve balans çubuğu",
    zone: "chassis",
    explodeOffset: [0, 0.3, 0.32],
    cameraPosition: [1.55, 1.25, 1.7],
    cameraTarget: [0, 0.24, 0.84],
    badgeOffset: [0, 0.62, 0.86],
    isExteriorShell: false,
    specsHint: "Sadece Gaz + Fren (EV) · Çift APPS + BSE sensörlü",
  },
  {
    id: "rollbar",
    meshName: "FS_Rollbar",
    name: "Rollbar / Main Hoop",
    shortDesc: "Ana takla barı (Main Hoop), Front Hoop ve çapraz destek boruları",
    zone: "chassis",
    explodeOffset: [0, 0.38, 0],
    cameraPosition: [2.25, 1.9, -0.55],
    cameraTarget: [0, 0.78, -0.15],
    badgeOffset: [0, 1.28, -0.17],
    isExteriorShell: false,
    specsHint: "Dikişsiz çelik boru · Min. 25x2.5 mm · FSG kaynak belgeli",
  },

  // ======================== OTONOM (DV) ========================
  {
    id: "dv_lidar",
    meshName: "FS_DV_LiDAR",
    name: "LiDAR",
    shortDesc: "Burun üstü otonom koni/pist algılama LiDAR sensörü",
    zone: "dv",
    explodeOffset: [0, 0.25, 0.34],
    cameraPosition: [1.55, 1.05, 2.2],
    cameraTarget: [0, 0.44, 1.06],
    badgeOffset: [0, 0.72, 1.06],
    isExteriorShell: false,
    isDV: true,
    specsHint: "360° / 64-128 kanal · ROS2 uyumlu · IP68",
  },
  {
    id: "dv_stereo_camera",
    meshName: "FS_DV_StereoCamera",
    name: "Stereo Kamera",
    shortDesc: "Main Hoop üstü derinlik ve renkli koni algılama kamerası",
    zone: "dv",
    explodeOffset: [0, 0.36, 0.1],
    cameraPosition: [1.55, 1.65, 0.95],
    cameraTarget: [0, 1.08, -0.11],
    badgeOffset: [0, 1.38, -0.11],
    isExteriorShell: false,
    isDV: true,
    specsHint: "Global shutter · 60+ FPS · PoE / USB3 arayüz",
  },
  {
    id: "dv_assi",
    meshName: "FS_DV_ASSI",
    name: "ASSI Işıkları",
    shortDesc: "Otonom Sistem Durum Göstergeleri (3 noktalı mavi/sarı LED)",
    zone: "dv",
    explodeOffset: [0, 0.22, 0],
    symmetricExplodeX: 0.2,
    cameraPosition: [2.15, 1.5, 0.95],
    cameraTarget: [0, 0.78, -0.05],
    badgeOffset: [0.38, 1.08, -0.15],
    isExteriorShell: false,
    isDV: true,
    specsHint: "FSG EV/DV görünürlük standardı · 12V/24V kontrol",
  },
  {
    id: "dv_ebs",
    meshName: "FS_DV_EBS",
    name: "EBS",
    shortDesc: "Çift devreli pnömatik Acil Frenleme Sistemi aktüatörü",
    zone: "dv",
    explodeOffset: [-0.32, 0.32, 0.1],
    cameraPosition: [-1.95, 1.25, 1.0],
    cameraTarget: [-0.28, 0.44, 0.16],
    badgeOffset: [-0.36, 0.78, 0.16],
    isExteriorShell: false,
    isDV: true,
    specsHint: "Çift silindirli · RES acil durdurma entegreli · Basınç izlemeli",
  },
];

export const PARTS_BY_ID: Record<PartId, CarPartDefinition> = CAR_PARTS.reduce(
  (acc, part) => {
    acc[part.id] = part;
    return acc;
  },
  {} as Record<PartId, CarPartDefinition>
);
