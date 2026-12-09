type HpvBlock =
  | { type: "paragraph" | "subheading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "genotypes"; groups: { heading: string; text: string }[] };

type HpvSection = { heading: string; blocks: HpvBlock[] };

export const hpvPanelTitle = "İNSAN PAPİLLOMA VİRÜSÜ ( Bio-Speedy Human Papillomavirus High-Risk qpcr Panel )";
export const hpvPanelIntroduction = "Tek numuneden yüksek riskli ve düşük-orta riskli HPV tiplerinin araştırılması ve genotip düzeyinde kimliklendirilmesi.";

export const hpvPanelSections: HpvSection[] = [
  {
    heading: "Geniş Kapsamlı HPV Tespiti ve Genotiplendirme",
    blocks: [
      { type: "paragraph", text: hpvPanelIntroduction },
      { type: "paragraph", text: "Human Papillomavirus (HPV), kadınlarda ve erkeklerde genital bölge başta olmak üzere çeşitli anatomik bölgeleri etkileyebilen, cinsel yolla bulaşan en yaygın viral enfeksiyonlardan biridir." },
      { type: "paragraph", text: "HPV'nin bazı tipleri genital siğillere neden olurken bazı tipleri özellikle serviks, penis, anüs ve orofaringeal bölge kanserleriyle ilişkilidir." },
      { type: "paragraph", text: "HPV enfeksiyonlarının büyük bir bölümü belirti vermeden seyredebildiğinden, uygun hastalarda moleküler yöntemlerle HPV varlığının araştırılması ve genotiplendirilmesi klinik değerlendirmeye katkı sağlar." },
    ],
  },
  {
    heading: "Bio-Speedy HPV Genotyping qPCR Panel Nedir?",
    blocks: [
      { type: "paragraph", text: "Bio-Speedy Human Papillomavirus Genotyping qPCR Panel, gerçek zamanlı PCR teknolojisiyle 28 farklı HPV genotipini araştıran geniş kapsamlı moleküler tanı panelidir." },
      { type: "paragraph", text: "Panel, yüksek riskli ve düşük-orta riskli HPV gruplarını birlikte değerlendirerek pozitif bulunan genotiplerin ayrıştırılmasına olanak sağlar." },
    ],
  },
  {
    heading: "Panelin Kapsadığı HPV Tipleri",
    blocks: [
      { type: "genotypes", groups: [
        { heading: "Yüksek Riskli HPV Grubu:", text: "HPV 16, 18, 31, 33, 35, 39, 45, 51, 52, 56, 58, 59, 66, 68" },
        { heading: "Düşük-Orta Riskli HPV Grubu:", text: "HPV 6, 11, 26, 40, 42, 43, 44, 53, 54, 61, 69, 70, 73, 82" },
      ] },
    ],
  },
  {
    heading: "Neden Yüksek ve Düşük Riskli HPV Araştırması Önemlidir?",
    blocks: [
      { type: "paragraph", text: "Yüksek riskli HPV tipleri, özellikle kalıcı enfeksiyonlarda hücresel değişikliklere ve kanser öncüsü lezyonlara neden olabilir. HPV 16 ve HPV 18 bu açıdan en önemli genotipler arasındadır." },
      { type: "paragraph", text: "Düşük riskli HPV tipleri ise özellikle genital siğillerle ilişkilidir. HPV 6 ve HPV 11 bu grubun en bilinen örnekleridir." },
      { type: "paragraph", text: "Her iki grubun birlikte araştırılması, hastada bulunan HPV tiplerinin daha kapsamlı değerlendirilmesini sağlar." },
    ],
  },
  {
    heading: "HPV Genotiplendirme Neden Önemlidir?",
    blocks: [
      { type: "paragraph", text: "Sadece HPV pozitif veya negatif sonucunun elde edilmesi, enfeksiyona neden olan genotipin belirlenmesi açısından yeterli bilgi sağlamayabilir." },
      { type: "subheading", text: "Genotiplendirme sayesinde:" },
      { type: "list", items: [
        "- HPV 16 ve HPV 18 gibi klinik açıdan önemli tipler belirlenebilir.",
        "- Diğer yüksek riskli genotipler birbirinden ayrıştırılabilir.",
        "- Genital siğillerle ilişkili düşük riskli tipler araştırılabilir.",
        "- Aynı hastada birden fazla HPV genotipinin bulunup bulunmadığı belirlenebilir.",
        "- Hastanın klinik takip ve risk değerlendirmesine katkı sağlanabilir.",
      ] },
    ],
  },
  {
    heading: "Tek Numuneden Kapsamlı HPV Analizi",
    blocks: [
      { type: "paragraph", text: "Panelin önemli özelliklerinden biri, yüksek riskli ve düşük-orta riskli HPV tiplerini aynı genotiplendirme paneli kapsamında araştırmasıdır." },
      { type: "paragraph", text: "Hastadan alınan tek numune üzerinden HPV analizi gerçekleştirilerek pozitif bulunan genotiplerin kimliklendirilmesi hedeflenir." },
      { type: "paragraph", text: "Böylece hastanın genotiplendirme aşaması için yeniden numune vermesine gerek kalmadan kapsamlı moleküler değerlendirme yapılabilir." },
    ],
  },
  {
    heading: "Erkeklerde de HPV Tespiti ve Genotiplendirme",
    blocks: [
      { type: "paragraph", text: "HPV yalnızca kadınları etkileyen bir enfeksiyon değildir. Erkeklerde de genital HPV enfeksiyonları görülebilir ve bazı genotipler penis, anüs ve orofaringeal kanserlerle ilişkilidir." },
      { type: "paragraph", text: "Bio-Speedy HPV Genotyping qPCR Panel, penil sürüntü (Penile Swab) örneğini de numune seçenekleri arasında bulundurur." },
      { type: "paragraph", text: "Bu sayede uygun klinik değerlendirme doğrultusunda erkek hastalarda da:" },
      { type: "list", items: [
        "- HPV varlığı araştırılabilir.",
        "- Yüksek riskli HPV tipleri belirlenebilir.",
        "- Düşük-orta riskli HPV tipleri araştırılabilir.",
        "- Pozitif bulunan genotipler kimliklendirilebilir.",
        "- Birden fazla HPV tipinin varlığı değerlendirilebilir.",
      ] },
    ],
  },
  {
    heading: "Kimler İçin Değerlendirilebilir?",
    blocks: [
      { type: "list", items: [
        "- Anormal Pap smear sonucu bulunan kadınlar.",
        "- HPV enfeksiyonu şüphesi bulunan bireyler.",
        "- Daha önce HPV pozitifliği saptanan ve takip edilen hastalar.",
        "- Genital siğil veya kondilom bulunan bireyler.",
        "- HPV genotiplendirmesi klinik açıdan gerekli görülen hastalar.",
        "- HPV ilişkili lezyonlar açısından değerlendirilmesi gereken erkekler ve kadınlar.",
      ] },
    ],
  },
  {
    heading: "Numune Türleri",
    blocks: [
      { type: "list", items: [
        "- Vajinal sürüntü (Vaginal Swab)",
        "- Servikal sürüntü (Cervical Swab)",
        "- Penil sürüntü (Penile Swab)",
      ] },
    ],
  },
];
