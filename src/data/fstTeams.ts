/**
 * PitSwap FS — FST '26 (Formula Student Türkiye 2026) Kayıtlı Takım Listesi
 *
 * Not: Platform katı bir şekilde yalnızca Elektrikli Araç (EV) kapsamındadır.
 * Bu nedenle FST '26 listesinde yer alan içten yanmalı (CV) takımı
 * `Kou Formula. CV` bilinçli olarak hariç tutulmuştur (toplam 21 takım).
 */

export interface FstTeam {
  id: string;
  name: string;
  university: string;
  city: string;
  handle: string;
}

export const FST26_TEAMS: FstTeam[] = [
  {
    id: "tobb-etu-racing",
    name: "TOBB ETU Racing",
    university: "TOBB Ekonomi ve Teknoloji Üniversitesi",
    city: "Ankara",
    handle: "@tobbeturacing",
  },
  {
    id: "du-racing",
    name: "DU Racing",
    university: "Düzce Üniversitesi",
    city: "Düzce",
    handle: "@duracing",
  },
  {
    id: "tgu-racing",
    name: "TGU Racing",
    university: "Türk-Alman Üniversitesi",
    city: "İstanbul",
    handle: "@tguracing",
  },
  {
    id: "nust-fst",
    name: "NUST Formula Student Team",
    university: "National University of Sciences and Technology",
    city: "İslamabad",
    handle: "@nustfst",
  },
  {
    id: "tu-istanbul-racing",
    name: "TU Istanbul Racing",
    university: "İstanbul Teknik Üniversitesi",
    city: "İstanbul",
    handle: "@tuistanbulracing",
  },
  {
    id: "ytu-racing",
    name: "YTU Racing",
    university: "Yıldız Teknik Üniversitesi",
    city: "İstanbul",
    handle: "@yturacing",
  },
  {
    id: "estu-racing",
    name: "ESTU Racing",
    university: "Eskişehir Teknik Üniversitesi",
    city: "Eskişehir",
    handle: "@esturacing",
  },
  {
    id: "15-adana-fst",
    name: "1.5 Adana Formula Student Team",
    university: "Çukurova Üniversitesi",
    city: "Adana",
    handle: "@15adanafs",
  },
  {
    id: "ikc-racing",
    name: "IKC Racing",
    university: "İzmir Kâtip Çelebi Üniversitesi",
    city: "İzmir",
    handle: "@ikcracing",
  },
  {
    id: "atu-racing",
    name: "ATU Racing",
    university: "Adana Alparslan Türkeş Bilim ve Teknoloji Üniversitesi",
    city: "Adana",
    handle: "@aturacing",
  },
  {
    id: "uludag-racing",
    name: "Uludag Racing Formula SAE Team",
    university: "Bursa Uludağ Üniversitesi",
    city: "Bursa",
    handle: "@uludagracing",
  },
  {
    id: "ozu-racing",
    name: "OzU Racing",
    university: "Özyeğin Üniversitesi",
    city: "İstanbul",
    handle: "@ozuracing",
  },
  {
    id: "emufsc",
    name: "EMUFSC",
    university: "Doğu Akdeniz Üniversitesi",
    city: "Gazimağusa / KKTC",
    handle: "@emufsc",
  },
  {
    id: "bau-racing",
    name: "BAU Racing",
    university: "Bahçeşehir Üniversitesi",
    city: "İstanbul",
    handle: "@bauracing",
  },
  {
    id: "karatay-racing",
    name: "Karatay Racing",
    university: "KTO Karatay Üniversitesi",
    city: "Konya",
    handle: "@karatayracing",
  },
  {
    id: "sart",
    name: "Şart",
    university: "Gaziantep İslam Bilim ve Teknoloji Üniversitesi (GİBTÜ)",
    city: "Gaziantep",
    handle: "@sartgibtu",
  },
  {
    id: "brawijaya-formula-team",
    name: "Brawijaya Formula Team",
    university: "Brawijaya University",
    city: "Malang / Endonezya",
    handle: "@brawijayafs",
  },
  {
    id: "kou-formula",
    name: "Kou Formula",
    university: "Kocaeli Üniversitesi",
    city: "Kocaeli",
    handle: "@kouformula",
  },
  {
    id: "konrul",
    name: "Konrul",
    university: "Selçuk Üniversitesi",
    city: "Konya",
    handle: "@konrulfs",
  },
  {
    id: "suas",
    name: "SUAS",
    university: "Sakarya Uygulamalı Bilimler Üniversitesi",
    city: "Sakarya",
    handle: "@suasfs",
  },
  {
    id: "evr-tuiasi",
    name: "EVR Tuiasi",
    university: "Technical University Gheorghe Asachi Iași",
    city: "Yaş / Romanya",
    handle: "@evrtuiasi",
  },
];

export const FST26_TEAM_BY_NAME: Record<string, FstTeam> = FST26_TEAMS.reduce(
  (acc, team) => {
    acc[team.name] = team;
    return acc;
  },
  {} as Record<string, FstTeam>
);
