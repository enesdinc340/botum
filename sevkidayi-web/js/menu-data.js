/* =========================================================================
   ŞEVKİ DAYI'NIN YERİ — MENÜ VERİSİ
   Fiyat güncellemek için yalnızca bu dosyadaki sayıları değiştirmeniz yeterli.
   - Tek fiyatlı ürün:      { n: "Ürün adı", p: 150 }
   - Çok sütunlu gruplar:   grup "cols" tanımlar, ürün p: [250, 350, 450]
   - Ürünü vitrine koymak:  { ..., star: true }
   ========================================================================= */
window.MENU = [
  {
    id: "kofte",
    title: "Köfte Izgara",
    lead: "Odun ateşinde, ailenin 1974'ten beri değişmeyen baharat sırrıyla.",
    star: true,
    groups: [
      { title: "Ekmek Arası", items: [
        { n: "Çeyrek Ekmek", p: 130 },
        { n: "Yarım Ekmek", p: 200, star: true },
        { n: "Yarım Çeyrek Ekmek", p: 280 },
        { n: "Bütün Ekmek", p: 350 }
      ]},
      { title: "Porsiyon", items: [
        { n: "Az Porsiyon", p: 300 },
        { n: "1 Porsiyon", p: 400, star: true },
        { n: "1,5 Porsiyon", p: 550 },
        { n: "Pilav Üstü Köfte", p: 450 }
      ]},
      { title: "Gramaj (Pişmiş)", items: [
        { n: "250 gr", p: 450 },
        { n: "500 gr", p: 1000 },
        { n: "750 gr", p: 1400 },
        { n: "1 kg", p: 1800 },
        { n: "1,5 kg", p: 2600 }
      ]},
      { title: "Çiğ Köfte Harcı — Eve Götür", items: [
        { n: "500 gr Çiğ", p: 500 },
        { n: "1 kg Çiğ", p: 1000 },
        { n: "1,5 kg Çiğ", p: 1500 }
      ]},
      { title: "Köfte & Tavuk Karışık", items: [
        { n: "Yarım Ekmek Karışık", p: 200 },
        { n: "Yarım Çeyrek Karışık", p: 280 },
        { n: "Bütün Ekmek Karışık", p: 350 }
      ]}
    ]
  },
  {
    id: "corba",
    title: "Çorbalar",
    lead: "Gecenin her saatinde, sabahın ilk ışığında. Kazan hiç sönmez.",
    groups: [
      { cols: ["Tam", "Az"], items: [
        { n: "Kelle Paça", p: [200, 140], star: true },
        { n: "İşkembe", p: [200, 140] },
        { n: "Tavuk Suyu", p: [170, 120] },
        { n: "Ezogelin", p: [140, 90] },
        { n: "Mercimek", p: [140, 90] }
      ]}
    ]
  },
  {
    id: "pide",
    title: "Odun Fırını: Pide & Lahmacun",
    short: "Pide & Lahmacun",
    lead: "Odun ateşinde pişen pide, lahmacun ve güveç çeşitleri.",
    groups: [
      { title: "Pideler", cols: ["Normal", "1,5", "Duble"], items: [
        { n: "Kapalı Kıymalı", p: [250, 350, 450] },
        { n: "Kapalı Kaşarlı", p: [250, 350, 450] },
        { n: "Açık Kıymalı", p: [350, 500, 600] },
        { n: "Açık Kaşarlı", p: [350, 500, 600] },
        { n: "Açık Karışık", p: [400, 600, 750], star: true },
        { n: "Açık Kuşbaşılı", p: [400, 600, 700] },
        { n: "Açık Kaşarlı Yumurtalı", p: [400, 550, 700] },
        { n: "Açık Kavurmalı", p: [450, 650, 750] },
        { n: "Açık Kuşbaşı Kaşarlı", p: [450, 700, 800] }
      ]},
      { title: "Lahmacun & Ekstralar", items: [
        { n: "Lahmacun", p: 130, star: true },
        { n: "Lavaş (1 adet)", p: 25 },
        { n: "Hamur (1 adet)", p: 40 },
        { n: "Ekstra Yumurta", p: 30 },
        { n: "Ekstra Kaşar", p: 50 }
      ]}
    ]
  },
  {
    id: "tavuk",
    title: "Tavuk Izgara",
    lead: "Izgarada, sulu ve hafif.",
    groups: [
      { title: "Ekmek Arası", items: [
        { n: "Çeyrek Ekmek", p: 120 },
        { n: "Yarım Ekmek", p: 180 },
        { n: "Yarım Çeyrek Ekmek", p: 250 },
        { n: "Bütün Ekmek", p: 300 }
      ]},
      { title: "Porsiyon", items: [
        { n: "Az Porsiyon", p: 230 },
        { n: "1 Porsiyon", p: 350 },
        { n: "1,5 Porsiyon", p: 450 },
        { n: "Pilav Üstü Tavuk", p: 400 },
        { n: "Az Pilav Üstü Tavuk", p: 230 }
      ]},
      { title: "Gramaj", items: [
        { n: "500 gr", p: 400 },
        { n: "1 kg", p: 800 },
        { n: "1,5 kg", p: 1200 },
        { n: "2 kg", p: 1600 }
      ]},
      { title: "Kanat", items: [
        { n: "Kanat 500 gr", p: 400 },
        { n: "Kanat 750 gr", p: 600 },
        { n: "Kanat 1 kg", p: 800 },
        { n: "Kanat 1,5 kg", p: 1200 },
        { n: "Kanat 2 kg", p: 1600 }
      ]}
    ]
  },
  {
    id: "ciger",
    title: "Ciğer",
    lead: "Harlı ateşte, tam kıvamında.",
    groups: [
      { title: "Ekmek Arası", items: [
        { n: "Çeyrek Ekmek", p: 130 },
        { n: "Yarım Ekmek", p: 200 },
        { n: "Yarım Çeyrek Ekmek", p: 280 },
        { n: "Bütün Ekmek", p: 350 }
      ]},
      { title: "Porsiyon", items: [
        { n: "Az Porsiyon", p: 300 },
        { n: "1 Porsiyon", p: 400 },
        { n: "1,5 Porsiyon", p: 600 },
        { n: "Pilav Üstü Ciğer", p: 450 }
      ]},
      { title: "Karışıklar", items: [
        { n: "Ciğer & Köfte — Yarım Ekmek", p: 200 },
        { n: "Ciğer & Köfte — Yarım Çeyrek", p: 280 },
        { n: "Ciğer & Köfte — Bütün Ekmek", p: 350 },
        { n: "Ciğer & Köfte — Az Porsiyon", p: 300 },
        { n: "Ciğer & Köfte — Porsiyon", p: 400 },
        { n: "Ciğer & Tavuk — Yarım Ekmek", p: 200 },
        { n: "Ciğer & Tavuk — Yarım Çeyrek", p: 280 },
        { n: "Ciğer & Tavuk — Bütün Ekmek", p: 350 }
      ]}
    ]
  },
  {
    id: "kokorec",
    title: "Kokoreç",
    lead: "Ekmek arası ya da porsiyon; gecenin vazgeçilmezi.",
    groups: [
      { title: "Ekmek Arası", items: [
        { n: "Çeyrek Ekmek", p: 200 },
        { n: "Yarım Ekmek", p: 330, star: true },
        { n: "Yarım Çeyrek Ekmek", p: 430 },
        { n: "Bütün Ekmek", p: 530 }
      ]},
      { title: "Porsiyon", items: [
        { n: "Az Porsiyon", p: 400 },
        { n: "1 Porsiyon", p: 700 },
        { n: "1,5 Porsiyon", p: 900 }
      ]}
    ]
  },
  {
    id: "sucuk",
    title: "Sucuk",
    lead: "Izgarada çıtır kenarlı, ekmek arasında.",
    groups: [
      { title: "Ekmek Arası", items: [
        { n: "Çeyrek Ekmek", p: 130 },
        { n: "Yarım Ekmek", p: 250 },
        { n: "Yarım Çeyrek Ekmek", p: 350 },
        { n: "Bütün Ekmek", p: 450 }
      ]},
      { title: "Porsiyon & Gramaj", items: [
        { n: "1 Porsiyon", p: 450 },
        { n: "Köfte & Sucuk — Yarım Çeyrek", p: 350 },
        { n: "500 gr", p: 1000 },
        { n: "750 gr", p: 1300 },
        { n: "1 kg", p: 2000 }
      ]}
    ]
  },
  {
    id: "et",
    title: "Et Izgara",
    lead: "Et ve kuzu; ateş ve sabır.",
    groups: [
      { title: "Ekmek Arası", items: [
        { n: "Yarım Ekmek", p: 300 },
        { n: "Yarım Çeyrek Ekmek", p: 400 },
        { n: "Bütün Ekmek", p: 500 }
      ]},
      { title: "Et", items: [
        { n: "Porsiyon Et", p: 550 },
        { n: "1,5 Porsiyon Et", p: 750 },
        { n: "250 gr", p: 500 },
        { n: "500 gr", p: 1000 },
        { n: "750 gr", p: 1500 },
        { n: "1 kg", p: 2000 },
        { n: "1,5 kg", p: 3000 }
      ]},
      { title: "Kuzu", items: [
        { n: "Kuzu Porsiyon", p: 550 },
        { n: "Kuzu 1,5 Porsiyon (350 gr)", p: 700 },
        { n: "Kuzu 500 gr", p: 1000 },
        { n: "Kuzu 750 gr", p: 1500 },
        { n: "Kuzu 1 kg", p: 2000 }
      ]}
    ]
  },
  {
    id: "durum",
    title: "Dürümler",
    lead: "İnce lavaşta, yolda yemek isteyenlere.",
    groups: [
      { cols: ["Tek", "Çift"], items: [
        { n: "Köfte Dürüm", p: [200, 300] },
        { n: "Tavuk Dürüm", p: [180, 280] },
        { n: "Ciğer Dürüm", p: [200, 300] },
        { n: "Et Dürüm", p: [300, 450] },
        { n: "Kokoreç Dürüm", p: [330, 480] },
        { n: "Sucuk Dürüm", p: [250, 400] }
      ]}
    ]
  },
  {
    id: "tatli",
    title: "Salata & Tatlı",
    short: "Salata & Tatlı",
    lead: "Köftenin yanına bol limonlu salata; sonuna şerbetli bir kapanış.",
    groups: [
      { title: "Salatalar", items: [
        { n: "Mevsim Salata", p: 150 },
        { n: "Çoban Salata", p: 200 },
        { n: "Çoban Salata (4 kişilik)", p: 250 }
      ]},
      { title: "Tatlılar", items: [
        { n: "Künefe", p: 250, star: true },
        { n: "Sütlaç", p: 180 },
        { n: "Şekerpare", p: 150 }
      ]}
    ]
  },
  {
    id: "icecek",
    title: "İçecekler",
    lead: "Köftenin yanına bir açık ayran, sonuna demli bir çay.",
    groups: [
      { title: "Sıcak", items: [
        { n: "Çay (büyük bardak)", p: 40 },
        { n: "Çay (küçük bardak)", p: 20 },
        { n: "Türk Kahvesi", p: 100 },
        { n: "Nescafé", p: 150 }
      ]},
      { title: "Ayran, Su & Soda", items: [
        { n: "Açık Ayran", p: 40 },
        { n: "Çamlıca Ayran (büyük)", p: 40 },
        { n: "Çamlıca Ayran (küçük)", p: 30 },
        { n: "Şalgam", p: 50 },
        { n: "Su", p: 15 },
        { n: "Sade Soda", p: 30 },
        { n: "Meyveli Soda", p: 40 }
      ]},
      { title: "Gazlı & Meyve Suyu", items: [
        { n: "Kola (kutu)", p: 75 },
        { n: "Kola Light (kutu)", p: 75 },
        { n: "Kola (şişe)", p: 75 },
        { n: "Fanta (kutu)", p: 75 },
        { n: "Fanta (şişe)", p: 75 },
        { n: "Sprite", p: 75 },
        { n: "Fuse Tea", p: 75 },
        { n: "Cappy (kutu)", p: 75 },
        { n: "Didi", p: 75 },
        { n: "Kola 1 L", p: 120 },
        { n: "Fanta 1 L", p: 120 },
        { n: "Kola / Fanta 2,5 L", p: 170 }
      ]},
      { title: "Sarıyer", items: [
        { n: "Sarıyer Kola (kutu)", p: 60 },
        { n: "Sarıyer Fanta (kutu)", p: 60 },
        { n: "Sarıyer Kola / Fanta 1 L", p: 100 },
        { n: "Sarıyer Gazoz (şişe)", p: 60 }
      ]}
    ]
  }
];
