export type StiBlock =
  | { type: "heading"; level: 3 | 4; text: string }
  | { type: "paragraph" | "note"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; rows: string[] };

type StiSection = { heading: string; blocks: StiBlock[] };

export const stiPanelTitle = "CİNSEL YOLLA BULAŞAN ENFEKSİYONLAR ( Bioksen Sexually Transmitted Infections Panel STD )";
export const stiPanelIntroduction = "Cinsel yolla bulaşabilen enfeksiyon etkenlerinin nükleik asitlerini PCR yöntemiyle araştıran, çoklu etken tespitine yönelik moleküler tanı panelidir.";

export const stiPanelSections: StiSection[] = [
  {
    heading: "Cinsel Yolla Bulaşan Hastalıklar Paneli Nedir?",
    blocks: [
      { type: "paragraph", text: stiPanelIntroduction },
      { type: "paragraph", text: "Panelin temel amacı, hastada birden fazla enfeksiyon etkenini tek bir test çalışmasında araştırabilmektir." },
    ],
  },
  {
    heading: "Hangi Etkenleri Gösterir?",
    blocks: [
      { type: "heading", level: 3, text: "A. Viral etkenler" },
      { type: "heading", level: 4, text: "1. Herpes Simplex Virus 1 (HSV-1)" },
      { type: "paragraph", text: "Genital herpes enfeksiyonuna neden olabilir. Genellikle oral herpesle ilişkilendirilse de genital bölgede de enfeksiyon oluşturabilir." },
      { type: "heading", level: 4, text: "2. Herpes Simplex Virus 2 (HSV-2)" },
      { type: "paragraph", text: "Genital herpesin önemli etkenlerinden biridir. Genital bölgede ağrılı veziküller, ülserler ve tekrarlayan lezyonlara neden olabilir." },
      { type: "note", text: "Klinik önemi: HSV enfeksiyonlarının tanımlanması, doğru klinik değerlendirme ve antiviral tedavinin planlanmasına yardımcı olur. Aktif lezyon mevcutsa lezyondan alınan örnekte HSV PCR tercih edilir." },
      { type: "heading", level: 3, text: "B. Gram pozitif bakteriler" },
      { type: "heading", level: 4, text: "3. Streptococcus agalactiae (Grup B Streptokok)" },
      { type: "paragraph", text: "Genital ve gastrointestinal bölgede kolonizasyon gösterebilir. Özellikle gebelikte yenidoğana bulaşma riski açısından önem taşır." },
      { type: "heading", level: 4, text: "4. Gardnerella vaginalis" },
      { type: "paragraph", text: "Bakteriyel vajinozis ile ilişkilidir. Vajinal mikrobiyota dengesinin bozulmasında rol oynar, Gardnerella klasik anlamda tek başına bir CYBH etkeni olarak değerlendirilmemelidir." },
      { type: "heading", level: 3, text: "C. Gram negatif bakteriler" },
      { type: "heading", level: 4, text: "5. Neisseria gonorrhoeae" },
      { type: "paragraph", text: "Bel soğukluğu olarak bilinen gonore enfeksiyonunun etkenidir. Üretrit, servisit, pelvik inflamatuvar hastalık ve infertilite gibi komplikasyonlarla ilişkili olabilir." },
      { type: "heading", level: 4, text: "6. Chlamydia trachomatis" },
      { type: "paragraph", text: "Klamidya enfeksiyonunun etkenidir. Sıklıkla asemptomatik seyredebilir. Tedavi edilmediğinde pelvik inflamatuvar hastalık ve infertiliteye yol açabilir." },
      { type: "heading", level: 4, text: "7. Haemophilus ducreyi" },
      { type: "paragraph", text: "Şankroid hastalığının etkenidir. Genital bölgede ağrılı ülserlerle karakterizedir." },
      { type: "heading", level: 4, text: "8. Treponema pallidum" },
      { type: "paragraph", text: "Sifiliz (frengi) etkenidir. Tedavi edilmediğinde nörolojik ve kardiyovasküler komplikasyonlara neden olabilir." },
      { type: "note", text: "Önemli: Sifiliz tanısında temel yaklaşım serolojik testlerdir (treponemal ve nontreponemal testler). PCR, özellikle uygun lezyon örneklerinde yardımcı olabilir; idrar PCR pozitifliği/negatifliği tek başına sifilizi doğrulamak veya dışlamak için yeterli değildir." },
      { type: "heading", level: 3, text: "D. Atipik bakteriler" },
      { type: "heading", level: 4, text: "9. Mycoplasma genitalium" },
      { type: "paragraph", text: "Üretrit, servisit ve pelvik inflamatuvar hastalıkla ilişkili önemli bir etkendir. Özellikle tekrarlayan veya tedaviye rağmen devam eden üretrit vakalarında önemlidir." },
      { type: "heading", level: 4, text: "10. Mycoplasma hominis" },
      { type: "paragraph", text: "Ürogenital bölgede bulunabilir. Bazı genital sistem enfeksiyonlarıyla ilişkilendirilse de asemptomatik kolonizasyon da sık görülür." },
      { type: "heading", level: 4, text: "11. Ureaplasma parvum" },
      { type: "paragraph", text: "Ürogenital sistemde kolonizasyon gösterebilir. Her pozitif sonuç aktif enfeksiyon anlamına gelmez." },
      { type: "heading", level: 4, text: "12. Ureaplasma urealyticum ( üroplazma )" },
      { type: "paragraph", text: "Özellikle bazı üretrit vakalarıyla ilişkilidir. Klinik bulgularla birlikte değerlendirilmelidir." },
      { type: "heading", level: 3, text: "E. Protozoon" },
      { type: "heading", level: 4, text: "13. Trichomonas vaginalis" },
      { type: "paragraph", text: "Trikomoniyazise neden olan parazittir. Vajinal akıntı, koku, kaşıntı ve üretrit oluşturabilir. Asemptomatik enfeksiyon da görülebilir." },
    ],
  },
  {
    heading: "3. Panel neden önemlidir?",
    blocks: [
      { type: "heading", level: 3, text: "1. Çoklu etken taraması" },
      { type: "paragraph", text: "Bir hastada genital akıntı, yanma, kaşıntı, ülser veya üretrit bulunabilir. Ancak bu belirtilerin hangi mikroorganizmadan kaynaklandığını yalnızca klinik bulgularla belirlemek her zaman mümkün değildir." },
      { type: "paragraph", text: "Multiplex PCR yaklaşımı, aynı çalışmada birden fazla etkenin araştırılmasını sağlar." },
      { type: "heading", level: 3, text: "2. Asemptomatik enfeksiyonların araştırılması" },
      { type: "paragraph", text: "Bazı cinsel yolla bulaşan enfeksiyonlar belirgin şikâyet oluşturmadan ilerleyebilir." },
      { type: "paragraph", text: "Özellikle klamidya ve gonore enfeksiyonlarında asemptomatik taşıyıcılık önemlidir. Tanı konulmadığında bulaş devam edebilir ve komplikasyonlar gelişebilir." },
      { type: "heading", level: 3, text: "3. Komplikasyonların önlenmesine katkı" },
      { type: "paragraph", text: "Erken ve doğru tanı;" },
      { type: "list", items: [
        "- Pelvik inflamatuvar hastalık riskinin azaltılmasına,",
        "- Üreme sağlığının korunmasına,",
        "- Enfeksiyonun partnerlere bulaşmasının önlenmesine,",
        "- Uygun tedavinin planlanmasına katkı sağlar.",
      ] },
      { type: "heading", level: 3, text: "4a. Gereksiz antibiyotik kullanımının azaltılmasına katkı" },
      { type: "paragraph", text: "Etkenin belirlenmesi, klinisyenin tedaviyi daha hedefe yönelik planlamasına yardımcı olur." },
    ],
  },
  {
    heading: "4. Kimler yaptırmalıdır?",
    blocks: [
      { type: "table", rows: [
        "Hasta grubu                                                      |                                     Klinik gerekçe",
        "Genital akıntısı olanlar                                     | Gonore, klamidya ve diğer etkenlerin araştırılması",
        "İdrar yaparken yanma yaşayanlar                 | Enfeksiyöz üretrit değerlendirmesi",
        "Genital bölgede yara veya ülser bulunanlar| HSV ve uygun örnekte diğer etkenlerin araştırılması",
        "Tekrarlayan üretrit veya servisit hastaları    | Özellikle M. genitalium araştırılması",
        "Pelvik ağrı ve enfeksiyon şüphesi olanlar     | Ürogenital enfeksiyonların değerlendirilmesi",
        "CYBE tanısı almış kişilerin partnerleri           | Klinik ve maruziyet durumuna göre test edilmesi",
        "Korunmasız cinsel temas öyküsü olanlar     | Risk değerlendirmesine göre tarama",
      ] },
    ],
  },
  {
    heading: "5. İdrar PCR ile sürüntü PCR arasındaki fark nedir?",
    blocks: [
      { type: "paragraph", text: "İki yöntemde de PCR teknolojisi kullanılabilir. Fark, PCR'ın kendisinden ziyade örneğin hangi anatomik bölgeden alındığıdır." },
      { type: "heading", level: 3, text: "İdrar örneği" },
      { type: "paragraph", text: "Üretra ve ürogenital sistemdeki etkenlerin araştırılması." },
      { type: "heading", level: 3, text: "Sürüntü örneği" },
      { type: "paragraph", text: "Enfeksiyonun bulunduğu anatomik bölgeden doğrudan örnek alınması." },
      { type: "heading", level: 3, text: "İdrar PCR'ın avantajları" },
      { type: "list", items: [
        "- Hasta açısından kolay ve konforludur.",
        "- Üretral enfeksiyonların araştırılmasında kullanılabilir.",
        "- Özellikle erkeklerde ilk akım idrarı, gonore ve klamidya NAAT testlerinde uygun bir örnektir.",
        "- İnvaziv örnek alma gerektirmez.",
      ] },
      { type: "heading", level: 3, text: "Sürüntü PCR'ın avantajları" },
      { type: "list", items: [
        "- Enfeksiyonun bulunduğu bölgeden doğrudan örnek alınır.",
        "- Kadınlarda vajinal sürüntü, klamidya ve gonore araştırılmasında genellikle idrardan daha duyarlıdır.",
        "- Boğaz ve rektum gibi idrarın temsil edemediği anatomik bölgelerden örnek alınabilir.",
        "- Vajinal ve servikal enfeksiyonların değerlendirilmesinde daha uygun olabilir.",
      ] },
      { type: "note", text: "CDC'nin klamidya ve gonore tanı rehberinde kadınlarda vajinal sürüntü, erkeklerde ise ilk akım idrarı uygun ürogenital NAAT örnekleri arasında gösterilmektedir." },
    ],
  },
  {
    heading: "7. İdrar örneği nasıl alınmalıdır?",
    blocks: [
      { type: "paragraph", text: "İdrar PCR için örnek alma tekniği önemlidir." },
      { type: "list", items: [
        "- Klamidya ve gonore gibi üretral etkenler için ilk akım idrarı tercih edilir.",
        "- Orta akım idrarı ile ilk akım idrarı aynı şey değildir.",
        "- Örnek miktarı ve idrara çıkmadan önce bekleme süresi kullanılan kitin talimatına göre belirlenmelidir.",
        "- Numune alımı antibiyotik tedavisi başlamadan önce yapılabiliyorsa tercih edilir.",
      ] },
      { type: "paragraph", text: "Özellikle ilk akım idrarının alınması, üretral mikroorganizmaların örnekte bulunma olasılığını artırır." },
    ],
  },
];
