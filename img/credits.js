// 사진 출처 (위키미디어 공용). 월드컵 id → 후보 이름 → {원본 파일, 작가, 라이선스, 주소}
const CREDITS={
  "food64": {
    "간장게장": {
      "t": "Korean seafood-Ganjang gejang-01.jpg",
      "by": "derivative work: Caspian blue (talk) Korean.cuisine-Ganjang_",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean_seafood-Ganjang_gejang-01.jpg"
    },
    "간장계란밥": {
      "t": "Ganjang-gyeran-bap 3.jpg",
      "by": "건강한 레시피",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ganjang-gyeran-bap_3.jpg"
    },
    "갈비탕": {
      "t": "Galbi-tang 2.jpg",
      "by": "Debbie Tingzon",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Galbi-tang_2.jpg"
    },
    "경양식 돈까스": {
      "t": "Dongaseu 4.jpg",
      "by": "chomjong",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Dongaseu_4.jpg"
    },
    "곱창": {
      "t": "Gopchang 2.jpg",
      "by": "뚱표아빠의 세상사는 이야기",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Gopchang_2.jpg"
    },
    "김치볶음밥": {
      "t": "Kimchi fried rice.jpg",
      "by": "Sharon Ang",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Kimchi_fried_rice.jpg"
    },
    "김치찌개": {
      "t": "Korean.cuisine-Kimchi jjigae-01.jpg",
      "by": "by avlxyz",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean.cuisine-Kimchi_jjigae-01.jpg"
    },
    "김치찜": {
      "t": "김치찜.jpg",
      "by": "밤하늘의 수정",
      "lic": "CC BY-SA 2.0 kr",
      "url": "https://commons.wikimedia.org/wiki/File:%EA%B9%80%EC%B9%98%EC%B0%9C.jpg"
    },
    "낙곱새": {
      "t": "Nakji-bokkeum, Stir-Fried Octopus.jpg",
      "by": "Korea.net / Korean Culture and Information Service",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Nakji-bokkeum,_Stir-Fried_Octopus.jpg"
    },
    "뉴욕 피자": {
      "t": "New York-Style Pizza-crop.png",
      "by": "Pnickell0",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:New_York-Style_Pizza-crop.png"
    },
    "니기리 초밥": {
      "t": "Nigiri Sushi (26505096851).jpg",
      "by": "Tim Reckmann from Hamm, Deutschland",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Nigiri_Sushi_(26505096851).jpg"
    },
    "닭강정": {
      "t": "만석닭강정.jpg",
      "by": "LR0725",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:%EB%A7%8C%EC%84%9D%EB%8B%AD%EA%B0%95%EC%A0%95.jpg"
    },
    "닭볶음탕": {
      "t": "Korean.food-Dakbokemtang-01.jpg",
      "by": "stuart_spivack (a flickr user)",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean.food-Dakbokemtang-01.jpg"
    },
    "대창": {
      "t": "Daechang-gui.jpg",
      "by": "향긋한 커피매니아",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Daechang-gui.jpg"
    },
    "돈코츠 라멘": {
      "t": "Tonkotsu ramen in Tokyo.jpg",
      "by": "Syced",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Tonkotsu_ramen_in_Tokyo.jpg"
    },
    "돼지국밥": {
      "t": "Dwaeji-gukbap 1.jpg",
      "by": "chomjong",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Dwaeji-gukbap_1.jpg"
    },
    "된장찌개": {
      "t": "Doenjang-jjigae 2.jpg",
      "by": "스물셋",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Doenjang-jjigae_2.jpg"
    },
    "두부김치": {
      "t": "Korean cuisine-Dubu kimchi-01.jpg",
      "by": "by benghan",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean_cuisine-Dubu_kimchi-01.jpg"
    },
    "떡볶이": {
      "t": "Korean.snacks-Tteokbokki-08.jpg",
      "by": "by jetalone (flickr)",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean.snacks-Tteokbokki-08.jpg"
    },
    "라면": {
      "t": "Ramen Jump 002.jpg",
      "by": "Ocdp",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Ramen_Jump_002.jpg"
    },
    "로스트비프": {
      "t": "A roast beef dinner at The Queen's Head, Boreham, Essex, England - lighter.jpg",
      "by": "Acabashi",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:A_roast_beef_dinner_at_The_Queen%27s_Head,_Boreham,_Essex,_England_-_lighter.jpg"
    },
    "마르게리타 피자": {
      "t": "Margherita Originale.JPG",
      "by": "Mario56",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Margherita_Originale.JPG"
    },
    "막창": {
      "t": "Makchang.jpg",
      "by": "채지형",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Makchang.jpg"
    },
    "바비큐 폭립": {
      "t": "Pork-ribs 02.jpg",
      "by": "Pannet",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Pork-ribs_02.jpg"
    },
    "바지락칼국수": {
      "t": "Bajirak-kal-guksu 2.jpg",
      "by": "굿바이 조미료",
      "lic": "CC BY 2.0 kr",
      "url": "https://commons.wikimedia.org/wiki/File:Bajirak-kal-guksu_2.jpg"
    },
    "보쌈": {
      "t": "Korean cuisine-Bossam-04.jpg",
      "by": "Timber Tank",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean_cuisine-Bossam-04.jpg"
    },
    "브리스킷 바비큐": {
      "t": "Smoked Brisket with smoke ring.jpg",
      "by": "Johnsparks75",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Smoked_Brisket_with_smoke_ring.jpg"
    },
    "뼈해장국": {
      "t": "Ppyeohaejangguk 20240929 001.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ppyeohaejangguk_20240929_001.jpg"
    },
    "산낙지": {
      "t": "Korean.cuisine-Sannakji.hoe-01.jpg",
      "by": "by LWY at flickr",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean.cuisine-Sannakji.hoe-01.jpg"
    },
    "삼겹살": {
      "t": "Korean.cuisine-Samgyeopsal-01.jpg",
      "by": "by hellochris",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean.cuisine-Samgyeopsal-01.jpg"
    },
    "새우장": {
      "t": "Ganjang-saeu-jang 1.jpg",
      "by": "lazy fri13th",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ganjang-saeu-jang_1.jpg"
    },
    "샤브샤브": {
      "t": "Shabu Shabu photo Don Ramey Logan.jpg",
      "by": "Don Ramey Logan",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Shabu_Shabu_photo_Don_Ramey_Logan.jpg"
    },
    "설렁탕": {
      "t": "Seolleongtang.jpg",
      "by": "이동원",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Seolleongtang.jpg"
    },
    "순대국밥": {
      "t": "Korean soup Sundae gukbap 01.jpg",
      "by": "Mar del Este",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean_soup_Sundae_gukbap_01.jpg"
    },
    "순두부찌개": {
      "t": "Korean stew-Sundubu jjigae-05.jpg",
      "by": "by titanium22",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean_stew-Sundubu_jjigae-05.jpg"
    },
    "숯불 닭갈비": {
      "t": "Chuncheon sizzling chicken (Dakgalbi).jpg",
      "by": "Fumikas Sagisavas",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Chuncheon_sizzling_chicken_(Dakgalbi).jpg"
    },
    "스테이크": {
      "t": "Steak and onions.jpg",
      "by": "E4024",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Steak_and_onions.jpg"
    },
    "쌀국수": {
      "t": "Phở bò in a German restaurant 02.jpg",
      "by": "Kritzolina",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ph%E1%BB%9F_b%C3%B2_in_a_German_restaurant_02.jpg"
    },
    "아귀찜": {
      "t": "Agwi-jjim 1.jpg",
      "by": "lazy fri13th",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Agwi-jjim_1.jpg"
    },
    "아사도": {
      "t": "Asado a.jpg",
      "by": "Maxd2",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Asado_a.jpg"
    },
    "아이스크림": {
      "t": "Ice cream cone with spoon.jpg",
      "by": "Thegreatmutata",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Ice_cream_cone_with_spoon.jpg"
    },
    "양꼬치": {
      "t": "양꼬치.jpg",
      "by": "악미",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:%EC%96%91%EA%BC%AC%EC%B9%98.jpg"
    },
    "양념치킨": {
      "t": "Yangnyeom Chicken Korean fried chicken.jpg",
      "by": "Startandstar",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Yangnyeom_Chicken_Korean_fried_chicken.jpg"
    },
    "연어장": {
      "t": "Salmon don of Nakau.jpg",
      "by": "ノボホショコロトソ",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Salmon_don_of_Nakau.jpg"
    },
    "육회": {
      "t": "2020-10-20 육회.jpeg",
      "by": "revi",
      "lic": "CC BY-SA 2.0 kr",
      "url": "https://commons.wikimedia.org/wiki/File:2020-10-20_%EC%9C%A1%ED%9A%8C.jpeg"
    },
    "육회비빔밥": {
      "t": "Korean cuisine yukhoe bibimbop.jpg",
      "by": "Mar del Este",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean_cuisine_yukhoe_bibimbop.jpg"
    },
    "일식 돈까스": {
      "t": "Tonkatsu of Kimukatsu.jpg",
      "by": "Minseong Kim",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Tonkatsu_of_Kimukatsu.jpg"
    },
    "잔치국수": {
      "t": "Janchi-guksu.jpg",
      "by": "Chloe Lim",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Janchi-guksu.jpg"
    },
    "장어덮밥": {
      "t": "Jangeo-deopbap.jpg",
      "by": "박진영",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Jangeo-deopbap.jpg"
    },
    "제육볶음": {
      "t": "Jeyuk-bokkeum 2.jpg",
      "by": "국립국어원",
      "lic": "CC BY-SA 2.0 kr",
      "url": "https://commons.wikimedia.org/wiki/File:Jeyuk-bokkeum_2.jpg"
    },
    "젤라토": {
      "t": "Mango gelato (9368461646).jpg",
      "by": "Ruth Hartnup from Vancouver, Canada",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Mango_gelato_(9368461646).jpg"
    },
    "족발": {
      "t": "Jokbal 2.jpg",
      "by": "국립국어원",
      "lic": "CC BY-SA 2.0 kr",
      "url": "https://commons.wikimedia.org/wiki/File:Jokbal_2.jpg"
    },
    "짜장면": {
      "t": "Jajangmyeon by KFoodaddict.jpg",
      "by": "KFoodaddict",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Jajangmyeon_by_KFoodaddict.jpg"
    },
    "짬뽕": {
      "t": "Jjamppong-sujebi 2.jpg",
      "by": "대경라이프",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Jjamppong-sujebi_2.jpg"
    },
    "철판 닭갈비": {
      "t": "Korean cuisine-Dakgalbi-01.jpg",
      "by": "by shizu k (shezzz) at Flickr",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean_cuisine-Dakgalbi-01.jpg"
    },
    "철판볶음밥": {
      "t": "Iron griddle fried rice.jpg",
      "by": "olivian91",
      "lic": "CC BY-SA 2.0 kr",
      "url": "https://commons.wikimedia.org/wiki/File:Iron_griddle_fried_rice.jpg"
    },
    "카이센동": {
      "t": "Kaisen-don in Busan.jpg",
      "by": "Choi2451",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Kaisen-don_in_Busan.jpg"
    },
    "크림 파스타": {
      "t": "롤링파스타 월계이마트점 스테이크 크림 파스타 2.jpg",
      "by": "궁셔리여사",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:%EB%A1%A4%EB%A7%81%ED%8C%8C%EC%8A%A4%ED%83%80_%EC%9B%94%EA%B3%84%EC%9D%B4%EB%A7%88%ED%8A%B8%EC%A0%90_%EC%8A%A4%ED%85%8C%EC%9D%B4%ED%81%AC_%ED%81%AC%EB%A6%BC_%ED%8C%8C%EC%8A%A4%ED%83%80_2.jpg"
    },
    "탕수육": {
      "t": "Tangsuyuk (Korean Chinese sweet and sour pork).jpg",
      "by": "용스토리",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Tangsuyuk_(Korean_Chinese_sweet_and_sour_pork).jpg"
    },
    "통닭": {
      "t": "Tongdak.jpg",
      "by": "국립국어원",
      "lic": "CC BY-SA 2.0 kr",
      "url": "https://commons.wikimedia.org/wiki/File:Tongdak.jpg"
    },
    "파닭": {
      "t": "Padak.jpg",
      "by": "Choi2451",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Padak.jpg"
    },
    "햄버거": {
      "t": "NCI Visuals Food Hamburger.jpg",
      "by": "Len Rizzi (photographer)",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:NCI_Visuals_Food_Hamburger.jpg"
    },
    "후라이드 치킨": {
      "t": "Iksan City 48 Korean Style Fried chicken.jpg",
      "by": "KOREA.NET",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Iksan_City_48_Korean_Style_Fried_chicken.jpg"
    },
    "훠궈": {
      "t": "Chengdu Hot Pot Yuanyangguo style 2019.jpg",
      "by": "Breaknet2025",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Chengdu_Hot_Pot_Yuanyangguo_style_2019.jpg"
    }
  },
  "anju": {
    "간장게장": {
      "t": "Korean seafood-Ganjang gejang-01.jpg",
      "by": "derivative work: Caspian blue (talk) Korean.cuisine-Ganjang_",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean_seafood-Ganjang_gejang-01.jpg"
    },
    "감자튀김": {
      "t": "Cajun fries from Popeyes Louisiana Kitchen, Stratford, Ontario, 2025-08-04.jpg",
      "by": "Chris Woodrich",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Cajun_fries_from_Popeyes_Louisiana_Kitchen,_Stratford,_Ontario,_2025-08-04.jpg"
    },
    "계란말이": {
      "t": "Gyeran-mari.jpg",
      "by": "Hyeon-Jeong Suk",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Gyeran-mari.jpg"
    },
    "골뱅이무침": {
      "t": "Golbaengi-muchim 2.jpg",
      "by": "맘앤쿡",
      "lic": "CC BY 2.0 kr",
      "url": "https://commons.wikimedia.org/wiki/File:Golbaengi-muchim_2.jpg"
    },
    "군만두": {
      "t": "Japanese pan fried gyoza.jpg",
      "by": "Adryan R. Villanueva",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Japanese_pan_fried_gyoza.jpg"
    },
    "굴전": {
      "t": "Guljeon.jpg",
      "by": "Dr 방원장",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Guljeon.jpg"
    },
    "김치찌개": {
      "t": "Korean.cuisine-Kimchi jjigae-01.jpg",
      "by": "by avlxyz",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean.cuisine-Kimchi_jjigae-01.jpg"
    },
    "낙지볶음": {
      "t": "Nakji-bokkeum, Stir-Fried Octopus.jpg",
      "by": "Korea.net / Korean Culture and Information Service",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Nakji-bokkeum,_Stir-Fried_Octopus.jpg"
    },
    "노가리": {
      "t": "Korean.cuisine-Anju-nogari.and.nuts.jpg",
      "by": "by ayustety",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean.cuisine-Anju-nogari.and.nuts.jpg"
    },
    "땅콩": {
      "t": "Roasted Peanuts with shell.jpg",
      "by": "Sanjay Acharya",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Roasted_Peanuts_with_shell.jpg"
    },
    "마라탕": {
      "t": "Malatang from Hope Tree (20220226172344).jpg",
      "by": "N509FZ",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Malatang_from_Hope_Tree_(20220226172344).jpg"
    },
    "번데기탕": {
      "t": "Silkworm snack.jpg",
      "by": "Meniscus at English Wikipedia",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Silkworm_snack.jpg"
    },
    "보쌈": {
      "t": "Korean cuisine-Bossam-04.jpg",
      "by": "Timber Tank",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean_cuisine-Bossam-04.jpg"
    },
    "부대찌개": {
      "t": "Budae jjigae indonesia.jpg",
      "by": "Agus Damanik",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Budae_jjigae_indonesia.jpg"
    },
    "삼겹살": {
      "t": "Korean.cuisine-Samgyeopsal-01.jpg",
      "by": "by hellochris",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean.cuisine-Samgyeopsal-01.jpg"
    },
    "소곱창": {
      "t": "Gopchang 2.jpg",
      "by": "뚱표아빠의 세상사는 이야기",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Gopchang_2.jpg"
    },
    "소시지 야채볶음": {
      "t": "Stir-Fried Cabbage and Mixed Vegetables with Sliced Sausages.jpg",
      "by": "Uthman salma",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Stir-Fried_Cabbage_and_Mixed_Vegetables_with_Sliced_Sausages.jpg"
    },
    "수박": {
      "t": "Slices of watermelon.jpg",
      "by": "Funmoring46",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Slices_of_watermelon.jpg"
    },
    "양념치킨": {
      "t": "Yangnyeom Chicken Korean fried chicken.jpg",
      "by": "Startandstar",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Yangnyeom_Chicken_Korean_fried_chicken.jpg"
    },
    "어묵탕": {
      "t": "Eomuk-tang 2.jpg",
      "by": "bigtorica",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Eomuk-tang_2.jpg"
    },
    "육회": {
      "t": "2020-10-20 육회.jpeg",
      "by": "revi",
      "lic": "CC BY-SA 2.0 kr",
      "url": "https://commons.wikimedia.org/wiki/File:2020-10-20_%EC%9C%A1%ED%9A%8C.jpeg"
    },
    "족발": {
      "t": "Jokbal 2.jpg",
      "by": "국립국어원",
      "lic": "CC BY-SA 2.0 kr",
      "url": "https://commons.wikimedia.org/wiki/File:Jokbal_2.jpg"
    },
    "짬뽕탕": {
      "t": "Jjamppong-sujebi 2.jpg",
      "by": "대경라이프",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Jjamppong-sujebi_2.jpg"
    },
    "치즈 나쵸": {
      "t": "Nachos with Melted Cheese, Jalapenos, and Tasty Toppings.jpg",
      "by": "روتانا",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Nachos_with_Melted_Cheese,_Jalapenos,_and_Tasty_Toppings.jpg"
    },
    "콘치즈": {
      "t": "Corn cheese.jpg",
      "by": "anokarina",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Corn_cheese.jpg"
    },
    "파전": {
      "t": "Pajeon (spring onion pancake) - Kogi, Brighton.jpg",
      "by": "Andy Li",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Pajeon_(spring_onion_pancake)_-_Kogi,_Brighton.jpg"
    },
    "회 한 접시": {
      "t": "Korean.food-Hoe-02.jpg",
      "by": "by ebifry",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean.food-Hoe-02.jpg"
    },
    "후라이드 치킨": {
      "t": "Iksan City 48 Korean Style Fried chicken.jpg",
      "by": "KOREA.NET",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Iksan_City_48_Korean_Style_Fried_chicken.jpg"
    }
  },
  "sul": {
    "데킬라 샷": {
      "t": "Tequila shots.jpg",
      "by": "Prayitno / Thank you for (8 millions +) views from Los Angel",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Tequila_shots.jpg"
    },
    "레드와인": {
      "t": "Red Wine Glass.jpg",
      "by": "André Karwath aka Aka",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Red_Wine_Glass.jpg"
    },
    "막걸리": {
      "t": "Makgeolli 4.jpg",
      "by": "jinho kim",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Makgeolli_4.jpg"
    },
    "모히또": {
      "t": "Mojito, Mazatlán, 30 de noviembre de 2022.jpg",
      "by": "El Nuevo Doge",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Mojito,_Mazatl%C3%A1n,_30_de_noviembre_de_2022.jpg"
    },
    "복분자주": {
      "t": "Bokbunjaju.jpg",
      "by": "pepelady",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bokbunjaju.jpg"
    },
    "사케": {
      "t": "Sake set.jpg",
      "by": "The Epopt",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Sake_set.jpg"
    },
    "생맥주": {
      "t": "Cheap beer in Slovakia (8400393718).jpg",
      "by": "Guillaume Speurt from Vilnius, Lithuania",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Cheap_beer_in_Slovakia_(8400393718).jpg"
    },
    "샴페인": {
      "t": "Champagne at Sausage Emporium in Sonoma, California - Sarah Stierch.jpg",
      "by": "Missvain",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Champagne_at_Sausage_Emporium_in_Sonoma,_California_-_Sarah_Stierch.jpg"
    },
    "소맥": {
      "t": "Somaek.jpg",
      "by": "은영쌤",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Somaek.jpg"
    },
    "소주": {
      "t": "Soju in korean restaurant.JPG",
      "by": "Clément Bucco-Lechat",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Soju_in_korean_restaurant.JPG"
    },
    "위스키 하이볼": {
      "t": "Torys Highball at Ebisu, Nishiogikubo south (29740423022).jpg",
      "by": "nakashi",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Torys_Highball_at_Ebisu,_Nishiogikubo_south_(29740423022).jpg"
    },
    "진토닉": {
      "t": "Gin and Tonic with ingredients.jpg",
      "by": "NotFromUtrecht",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Gin_and_Tonic_with_ingredients.jpg"
    },
    "화이트와인": {
      "t": "White Wine Glas.jpg",
      "by": "André Karwath aka Aka",
      "lic": "CC BY-SA 2.5",
      "url": "https://commons.wikimedia.org/wiki/File:White_Wine_Glas.jpg"
    },
    "흑맥주": {
      "t": "A glass of Stout from Cloudwater.jpg",
      "by": "55belgianbeerfan",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:A_glass_of_Stout_from_Cloudwater.jpg"
    }
  },
  "yasik": {
    "감자탕": {
      "t": "Gamja-tang 5.jpg",
      "by": "travel oriented",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Gamja-tang_5.jpg"
    },
    "김밥": {
      "t": "Gimbap (pixabay).jpg",
      "by": "changupn",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Gimbap_(pixabay).jpg"
    },
    "꼬치": {
      "t": "Dak-kkochi 1.jpg",
      "by": "향긋한 커피매니아",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Dak-kkochi_1.jpg"
    },
    "도넛": {
      "t": "Glazed doughnut (1387333).jpg",
      "by": "Unknown authorUnknown author",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Glazed_doughnut_(1387333).jpg"
    },
    "돈까스": {
      "t": "Tonkatsu of Kimukatsu.jpg",
      "by": "Minseong Kim",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Tonkatsu_of_Kimukatsu.jpg"
    },
    "떡볶이": {
      "t": "Korean.snacks-Tteokbokki-08.jpg",
      "by": "by jetalone (flickr)",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean.snacks-Tteokbokki-08.jpg"
    },
    "라면": {
      "t": "Ramen Jump 002.jpg",
      "by": "Ocdp",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Ramen_Jump_002.jpg"
    },
    "랍스터": {
      "t": "Lobster Thermidor.jpg",
      "by": "thefoodplace.co.uk",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lobster_Thermidor.jpg"
    },
    "마라샹궈": {
      "t": "Malaxiangguo in China.jpg",
      "by": "Qinrong0115",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Malaxiangguo_in_China.jpg"
    },
    "만두": {
      "t": "Japanese pan fried gyoza.jpg",
      "by": "Adryan R. Villanueva",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Japanese_pan_fried_gyoza.jpg"
    },
    "부리또": {
      "t": "Burrito al pastor - Bacalar QR.jpg",
      "by": "Bernard DUPONT",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Burrito_al_pastor_-_Bacalar_QR.jpg"
    },
    "샌드위치": {
      "t": "Club-sandwich.jpg",
      "by": "Memm",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Club-sandwich.jpg"
    },
    "순댓국": {
      "t": "Korean soup Sundae gukbap 01.jpg",
      "by": "Mar del Este",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean_soup_Sundae_gukbap_01.jpg"
    },
    "스테이크": {
      "t": "Steak and onions.jpg",
      "by": "E4024",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Steak_and_onions.jpg"
    },
    "쌀국수": {
      "t": "Phở bò in a German restaurant 02.jpg",
      "by": "Kritzolina",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ph%E1%BB%9F_b%C3%B2_in_a_German_restaurant_02.jpg"
    },
    "아이스크림": {
      "t": "Ice cream cone with spoon.jpg",
      "by": "Thegreatmutata",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Ice_cream_cone_with_spoon.jpg"
    },
    "양꼬치": {
      "t": "양꼬치.jpg",
      "by": "악미",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:%EC%96%91%EA%BC%AC%EC%B9%98.jpg"
    },
    "주먹밥": {
      "t": "Jumeok-bap.jpg",
      "by": "Chloe Lim",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Jumeok-bap.jpg"
    },
    "짜장면": {
      "t": "Jajangmyeon by KFoodaddict.jpg",
      "by": "KFoodaddict",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Jajangmyeon_by_KFoodaddict.jpg"
    },
    "초밥": {
      "t": "Nigiri Sushi (26505096851).jpg",
      "by": "Tim Reckmann from Hamm, Deutschland",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Nigiri_Sushi_(26505096851).jpg"
    },
    "치킨": {
      "t": "Iksan City 48 Korean Style Fried chicken.jpg",
      "by": "KOREA.NET",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Iksan_City_48_Korean_Style_Fried_chicken.jpg"
    },
    "카레": {
      "t": "Beef curry rice 003.jpg",
      "by": "Ocdp",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Beef_curry_rice_003.jpg"
    },
    "칼국수": {
      "t": "Kal-guksu 1.jpg",
      "by": "travel oriented",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Kal-guksu_1.jpg"
    },
    "크루아상": {
      "t": "Croissants au beurre (18953292873).jpg",
      "by": "Herry Wibisono (herryway)",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Croissants_au_beurre_(18953292873).jpg"
    },
    "타코": {
      "t": "(El Flaco) Al Pastor Tacos.jpg",
      "by": "City Foodsters",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:(El_Flaco)_Al_Pastor_Tacos.jpg"
    },
    "타코야끼": {
      "t": "Takoyaki by yomi955.jpg",
      "by": "heiwa4126",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Takoyaki_by_yomi955.jpg"
    },
    "텐동": {
      "t": "Tendon one meal.jpg",
      "by": "LR0725",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Tendon_one_meal.jpg"
    },
    "토스트": {
      "t": "Gilgeori toast 4.jpg",
      "by": "gildedgingerbread",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Gilgeori_toast_4.jpg"
    },
    "팔라펠": {
      "t": "Falafel 1.JPG",
      "by": "Miansari66",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Falafel_1.JPG"
    },
    "피자": {
      "t": "New York-Style Pizza-crop.png",
      "by": "Pnickell0",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:New_York-Style_Pizza-crop.png"
    },
    "햄버거": {
      "t": "NCI Visuals Food Hamburger.jpg",
      "by": "Len Rizzi (photographer)",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:NCI_Visuals_Food_Hamburger.jpg"
    }
  },
  "conv": {
    "감자칩": {
      "t": "Chips in a bowl at a party.JPG",
      "by": "Tomwsulcer",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Chips_in_a_bowl_at_a_party.JPG"
    },
    "과일주스": {
      "t": "Orange juice 1 edit1.jpg",
      "by": "Agency of the United States Department of Agriculture Edited",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Orange_juice_1_edit1.jpg"
    },
    "군만두": {
      "t": "Japanese pan fried gyoza.jpg",
      "by": "Adryan R. Villanueva",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Japanese_pan_fried_gyoza.jpg"
    },
    "도시락": {
      "t": "Dosirak.jpg",
      "by": "Sharon Ang",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Dosirak.jpg"
    },
    "바나나우유": {
      "t": "Binggrae Banana Flavored Milk 03.jpg",
      "by": "KOREA.NET",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Binggrae_Banana_Flavored_Milk_03.jpg"
    },
    "삼각김밥": {
      "t": "Onigiri at a convenience store by typester in Kamakura.jpg",
      "by": "typester from Kamakura, Kanagawa",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Onigiri_at_a_convenience_store_by_typester_in_Kamakura.jpg"
    },
    "샌드위치": {
      "t": "Club-sandwich.jpg",
      "by": "Memm",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Club-sandwich.jpg"
    },
    "아이스크림": {
      "t": "Ice cream cone with spoon.jpg",
      "by": "Thegreatmutata",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Ice_cream_cone_with_spoon.jpg"
    },
    "젤리": {
      "t": "Shameless Snacks gummy bears.jpg",
      "by": "Mx. Granger",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Shameless_Snacks_gummy_bears.jpg"
    },
    "초콜릿": {
      "t": "Ten Pieces of Cadbury Chocolate Bars Group Up Together.jpg",
      "by": "Brassluff",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Ten_Pieces_of_Cadbury_Chocolate_Bars_Group_Up_Together.jpg"
    },
    "캔커피": {
      "t": "Photograph of Canned Coffee Cans.jpg",
      "by": "Lucas Kelleher",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Photograph_of_Canned_Coffee_Cans.jpg"
    },
    "컵라면": {
      "t": "Nissin Cup Noodle (Original) - 01.jpg",
      "by": "Quercus acuta",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Nissin_Cup_Noodle_(Original)_-_01.jpg"
    },
    "탄산음료": {
      "t": "Glass of Cola.jpg",
      "by": "Cocktailmarler",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Glass_of_Cola.jpg"
    },
    "푸딩": {
      "t": "Homemade Flan.jpg",
      "by": "Cary Bass",
      "lic": "CC BY-SA 2.5",
      "url": "https://commons.wikimedia.org/wiki/File:Homemade_Flan.jpg"
    },
    "핫바": {
      "t": "Busan eomuk.jpg",
      "by": "seul5167",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Busan_eomuk.jpg"
    }
  },
  "trip": {
    "교토": {
      "t": "Kiyomizu-dera, Kyoto, November 2016 -07.jpg",
      "by": "Martin Falbisoner",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Kiyomizu-dera,_Kyoto,_November_2016_-07.jpg"
    },
    "남극": {
      "t": "South Shetland-2016-Deception Island–Chinstrap penguins (Pygoscelis antarctica) 04 on iceberg.jpg",
      "by": "Godot13",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:South_Shetland-2016-Deception_Island%E2%80%93Chinstrap_penguins_(Pygoscelis_antarctica)_04_on_iceberg.jpg"
    },
    "뉴욕": {
      "t": "Manhattan from Weehawken, NJ.jpg",
      "by": "Dmitry Avdeev",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Manhattan_from_Weehawken,_NJ.jpg"
    },
    "다낭": {
      "t": "Golden Bridge Ba Na Hills aerial sunset Da Nang Vietnam.jpg",
      "by": "Vivu Vietnam",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Golden_Bridge_Ba_Na_Hills_aerial_sunset_Da_Nang_Vietnam.jpg"
    },
    "두바이": {
      "t": "Dubai Skyline mit Burj Khalifa (18241030269).jpg",
      "by": "Tim Reckmann from Hamm, Deutschland",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Dubai_Skyline_mit_Burj_Khalifa_(18241030269).jpg"
    },
    "라스베이거스": {
      "t": "Las Vegas (Nevada, USA), The Strip -- 2012 -- 6232.jpg",
      "by": "Dietmar Rabich",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Las_Vegas_(Nevada,_USA),_The_Strip_--_2012_--_6232.jpg"
    },
    "런던": {
      "t": "Tower Bridge London Dusk Feb 2006.jpg",
      "by": "Diliff",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Tower_Bridge_London_Dusk_Feb_2006.jpg"
    },
    "로마": {
      "t": "Colosseum in Rome-April 2007-1- copie 2B.jpg",
      "by": "Diliff",
      "lic": "CC BY-SA 2.5",
      "url": "https://commons.wikimedia.org/wiki/File:Colosseum_in_Rome-April_2007-1-_copie_2B.jpg"
    },
    "몰디브": {
      "t": "Maldives resort beach, water villas and lagoon, Maldives (Radisson resort) (DSC05461).jpg",
      "by": "Tetiana Stepanets",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Maldives_resort_beach,_water_villas_and_lagoon,_Maldives_(Radisson_resort)_(DSC05461).jpg"
    },
    "몽골 초원": {
      "t": "Grasslands in Mongolia.jpg",
      "by": "Tenkyuu216",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Grasslands_in_Mongolia.jpg"
    },
    "발리": {
      "t": "Bali, Rice fields, Rice terraces in East Bali, Indonesia.jpg",
      "by": "Vyacheslav Argenberg",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bali,_Rice_fields,_Rice_terraces_in_East_Bali,_Indonesia.jpg"
    },
    "방콕": {
      "t": "Templo Wat Arun, Bangkok, Tailandia, 2013-08-22, DD 30.jpg",
      "by": "Diego Delso",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Templo_Wat_Arun,_Bangkok,_Tailandia,_2013-08-22,_DD_30.jpg"
    },
    "부산": {
      "t": "Haeundae Beach in Busan.jpg",
      "by": "StephNurnberg",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Haeundae_Beach_in_Busan.jpg"
    },
    "산토리니": {
      "t": "1000 Three domes of Oia in Santorini Photo by Giles Laurent.jpg",
      "by": "Giles Laurent",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:1000_Three_domes_of_Oia_in_Santorini_Photo_by_Giles_Laurent.jpg"
    },
    "스위스": {
      "t": "CH.VS.Zermatt 2021-10-17 Matterhorn 8726.jpg",
      "by": "Roy Egloff",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:CH.VS.Zermatt_2021-10-17_Matterhorn_8726.jpg"
    },
    "시드니": {
      "t": "Sydney Harbour Bridge night.jpg",
      "by": "Diliff",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Sydney_Harbour_Bridge_night.jpg"
    },
    "시베리아 횡단열차": {
      "t": "VL 85-022 container train.jpg",
      "by": "Sorovas",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:VL_85-022_container_train.jpg"
    },
    "아이슬란드": {
      "t": "Skógafoss July 2014.JPG",
      "by": "Martin Falbisoner",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Sk%C3%B3gafoss_July_2014.JPG"
    },
    "아테네": {
      "t": "Attica 06-13 Athens 50 View from Philopappos - Acropolis Hill.jpg",
      "by": "A.Savin",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Attica_06-13_Athens_50_View_from_Philopappos_-_Acropolis_Hill.jpg"
    },
    "오사카": {
      "t": "Dotonbori, Osaka, at night, November 2016.jpg",
      "by": "Martin Falbisoner",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Dotonbori,_Osaka,_at_night,_November_2016.jpg"
    },
    "이스탄불": {
      "t": "Hagia Sophia Mars 2013.jpg",
      "by": "Arild Vågen",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Hagia_Sophia_Mars_2013.jpg"
    },
    "이스터섬": {
      "t": "Moai Rano raraku.jpg",
      "by": "Aurbina",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Moai_Rano_raraku.jpg"
    },
    "제주도": {
      "t": "Hydrangea macrophylla in front of Seongsan Ilchulbong volcano at blue hour in Jeju Island South Korea.jpg",
      "by": "Basile Morin",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Hydrangea_macrophylla_in_front_of_Seongsan_Ilchulbong_volcano_at_blue_hour_in_Jeju_Island_South_Korea.jpg"
    },
    "캐나다 로키": {
      "t": "Moraine Lake 17092005.jpg",
      "by": "Gorgo",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Moraine_Lake_17092005.jpg"
    },
    "케냐 사파리": {
      "t": "Natural World Kenya Safaris - Masai Mara Safari tours.jpg",
      "by": "NaturalWorldKenya",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Natural_World_Kenya_Safaris_-_Masai_Mara_Safari_tours.jpg"
    },
    "파리": {
      "t": "Tour eiffel at sunrise from the trocadero.jpg",
      "by": "Tristan Nitot",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Tour_eiffel_at_sunrise_from_the_trocadero.jpg"
    },
    "프라하": {
      "t": "North view of Charles Bridge from Mánesův most, Prague 20160808 1.jpg",
      "by": "DXR",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:North_view_of_Charles_Bridge_from_M%C3%A1nes%C5%AFv_most,_Prague_20160808_1.jpg"
    },
    "하노이": {
      "t": "Hanoi - Turtle Tower (Tháp Rùa), Hoàn Kiếm Lake.jpg",
      "by": "P. Hughes",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Hanoi_-_Turtle_Tower_(Th%C3%A1p_R%C3%B9a),_Ho%C3%A0n_Ki%E1%BA%BFm_Lake.jpg"
    },
    "하와이": {
      "t": "Waikiki Beach (2024)-L1004709.jpg",
      "by": "Frank Schulenburg",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Waikiki_Beach_(2024)-L1004709.jpg"
    },
    "홍콩": {
      "t": "International Commerce Centre on Victoria Harbour.jpg",
      "by": "Wilfredor",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:International_Commerce_Centre_on_Victoria_Harbour.jpg"
    },
    "후지산": {
      "t": "Mount Fuji at sunset, March 2025.jpg",
      "by": "Romain Guy from San Francisco, USA",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Mount_Fuji_at_sunset,_March_2025.jpg"
    }
  },
  "animal": {
    "거북이": {
      "t": "Green Sea Turtle Swimming in the Galápagos.jpg",
      "by": "MasterfulNerd",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Green_Sea_Turtle_Swimming_in_the_Gal%C3%A1pagos.jpg"
    },
    "고래": {
      "t": "001 Humpback whale breaching in Ballena Marine National Park Photo by Giles Laurent.jpg",
      "by": "Giles Laurent",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:001_Humpback_whale_breaching_in_Ballena_Marine_National_Park_Photo_by_Giles_Laurent.jpg"
    },
    "나무늘보": {
      "t": "Bradypus.jpg",
      "by": "Stefan Laube (Tauchgurke)",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Bradypus.jpg"
    },
    "대형견": {
      "t": "Dülmen, Hausdülmen, Golden Retriever -- 2022 -- 5945.jpg",
      "by": "Dietmar Rabich",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:D%C3%BClmen,_Hausd%C3%BClmen,_Golden_Retriever_--_2022_--_5945.jpg"
    },
    "독수리": {
      "t": "Bald eagle in Alaska 2016-3.jpg",
      "by": "Andy Morffew from Itchen Abbas, Hampshire, UK",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bald_eagle_in_Alaska_2016-3.jpg"
    },
    "돌고래": {
      "t": "010 Atlantic bottlenose dolphin jumping at Pelican point Photo by Giles Laurent.jpg",
      "by": "Giles Laurent",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:010_Atlantic_bottlenose_dolphin_jumping_at_Pelican_point_Photo_by_Giles_Laurent.jpg"
    },
    "부잣집 고양이": {
      "t": "Francis Sartorius I (1734-1804) - 'Psyche', a White Persian Cat - 1449066 - National Trust.jpg",
      "by": "Francis Sartorius",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Francis_Sartorius_I_(1734-1804)_-_%27Psyche%27,_a_White_Persian_Cat_-_1449066_-_National_Trust.jpg"
    },
    "사자": {
      "t": "002 Male Lion prowling in the Serengeti National Park Photo by Giles Laurent.jpg",
      "by": "Giles Laurent",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:002_Male_Lion_prowling_in_the_Serengeti_National_Park_Photo_by_Giles_Laurent.jpg"
    },
    "수달": {
      "t": "Wild Sea Otter (17348235490).jpg",
      "by": "Rennett Stowe from USA",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Wild_Sea_Otter_(17348235490).jpg"
    },
    "여우": {
      "t": "Alaska Red Fox (Vulpes vulpes).jpg",
      "by": "Gregory \"Slobirdr\" Smith",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Alaska_Red_Fox_(Vulpes_vulpes).jpg"
    },
    "용": {
      "t": "2008-02-19 Chinese sculpture of dragon in Tainan.jpg",
      "by": "Pascal Terjan",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:2008-02-19_Chinese_sculpture_of_dragon_in_Tainan.jpg"
    },
    "유니콘": {
      "t": "The Unicorn in Captivity (from the Unicorn Tapestries) MET DP118991.jpg",
      "by": "",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:The_Unicorn_in_Captivity_(from_the_Unicorn_Tapestries)_MET_DP118991.jpg"
    },
    "코알라": {
      "t": "Koala in Zoo Duisburg.jpg",
      "by": "Till Niermann",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Koala_in_Zoo_Duisburg.jpg"
    },
    "판다": {
      "t": "Giant panda eating bamboo Taipei Zoo.jpg",
      "by": "KQuhen",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Giant_panda_eating_bamboo_Taipei_Zoo.jpg"
    },
    "펭귄": {
      "t": "Penguin in Antarctica jumping out of the water.jpg",
      "by": "Christopher Michel",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Penguin_in_Antarctica_jumping_out_of_the_water.jpg"
    },
    "햄스터": {
      "t": "Baby Hamster - 2 Weeks Old.jpg",
      "by": "Augustus Binu : flickr : Instagram",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Baby_Hamster_-_2_Weeks_Old.jpg"
    }
  },
  "date": {
    "PC방": {
      "t": "PC bang in 2001.jpg",
      "by": "Alex C",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:PC_bang_in_2001.jpg"
    },
    "감성 카페": {
      "t": "Cozy cafe interior with stylish seating and large windows on a quiet street.jpg",
      "by": "Shixart1985",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Cozy_cafe_interior_with_stylish_seating_and_large_windows_on_a_quiet_street.jpg"
    },
    "놀이공원": {
      "t": "Illuminated Ferris wheel, bouncing castle and carousel at night in a funfair in Vientiane, Laos.jpg",
      "by": "Basile Morin",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Illuminated_Ferris_wheel,_bouncing_castle_and_carousel_at_night_in_a_funfair_in_Vientiane,_Laos.jpg"
    },
    "바다 드라이브": {
      "t": "Great ocean road 2001-11-14 D1010041 bay of islands coastalP.jpg",
      "by": "Anne-Marie Steenbergen",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Great_ocean_road_2001-11-14_D1010041_bay_of_islands_coastalP.jpg"
    },
    "방탈출": {
      "t": "Escape Room - \"The Expedition\" (Escape Quest Bethesda).jpg",
      "by": "Hudson Bloom",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Escape_Room_-_%22The_Expedition%22_(Escape_Quest_Bethesda).jpg"
    },
    "볼링장": {
      "t": "The New HUB Bowling Lanes (7975562295).jpg",
      "by": "Atomic Taco from Seattle, WA, USA",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:The_New_HUB_Bowling_Lanes_(7975562295).jpg"
    },
    "쇼핑몰": {
      "t": "Starfield Library COEX 20240218.jpg",
      "by": "Sean Young (@assanges)",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Starfield_Library_COEX_20240218.jpg"
    },
    "아쿠아리움": {
      "t": "Georgia Aquarium - Ocean Voyager Tunnel Jan 2006.jpg",
      "by": "Diliff",
      "lic": "CC BY 2.5",
      "url": "https://commons.wikimedia.org/wiki/File:Georgia_Aquarium_-_Ocean_Voyager_Tunnel_Jan_2006.jpg"
    },
    "영화관": {
      "t": "4DX seats in cinema (motion and environmental effects synced with the on-screen action) bench rows in a movie theater hall Kinostoler kinosal Kilden kino Tønsberg, Norway 2023 IMG 7849.jpg",
      "by": "Wolfmann",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:4DX_seats_in_cinema_(motion_and_environmental_effects_synced_with_the_on-screen_action)_bench_rows_in_a_movie_theater_hall_Kinostoler_kinosal_Kilden_kino_T%C3%B8nsberg,_Norway_2023_IMG_7849.jpg"
    },
    "와인바": {
      "t": "(Zazu, Quito Ecuador, interior) wine room.jpg",
      "by": "David Adam Kess",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:(Zazu,_Quito_Ecuador,_interior)_wine_room.jpg"
    },
    "자전거 타기": {
      "t": "Bicycle path on swan under stirling bridge.jpg",
      "by": "JarrahTree",
      "lic": "CC BY 2.5 au",
      "url": "https://commons.wikimedia.org/wiki/File:Bicycle_path_on_swan_under_stirling_bridge.jpg"
    },
    "전시회": {
      "t": "Melaka Art Gallery - Exhibition Hall.jpg",
      "by": "Chongkian",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Melaka_Art_Gallery_-_Exhibition_Hall.jpg"
    },
    "코인노래방": {
      "t": "Karaoke in Nha Trang.jpg",
      "by": "Christophe95",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Karaoke_in_Nha_Trang.jpg"
    },
    "포장마차": {
      "t": "Korea-Pojangmacha-01.jpg",
      "by": "by superlocal at Flickr",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korea-Pojangmacha-01.jpg"
    },
    "한강 피크닉": {
      "t": "Yeouido Hangang Park seen from Dangsan Railway Bridge.jpg",
      "by": "Ox1997cow",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Yeouido_Hangang_Park_seen_from_Dangsan_Railway_Bridge.jpg"
    }
  },
  "retro": {
    "CD플레이어": {
      "t": "Sony-Discman-D-E307CK.jpg",
      "by": "Mikus",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Sony-Discman-D-E307CK.jpg"
    },
    "MP3 플레이어": {
      "t": "IRiver Clix 2GB MP3 Player.jpg",
      "by": "Matt Burris",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:IRiver_Clix_2GB_MP3_Player.jpg"
    },
    "게임보이": {
      "t": "Game Boy.jpg",
      "by": "PiaCarrot",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Game_Boy.jpg"
    },
    "롤러블레이드": {
      "t": "TRUE Inline Hockey Skates-IMG 5253-pair-FRD.png",
      "by": "Fred Hsu on en.wikipedia",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:TRUE_Inline_Hockey_Skates-IMG_5253-pair-FRD.png"
    },
    "비디오 대여점": {
      "t": "VHS Tapes on Library Shelves.JPG",
      "by": "ParentingPatch",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:VHS_Tapes_on_Library_Shelves.JPG"
    },
    "삐삐": {
      "t": "Beeper Motorola Bravo Express - CTC Chile - 1.jpg",
      "by": "Jorgebarrios",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Beeper_Motorola_Bravo_Express_-_CTC_Chile_-_1.jpg"
    },
    "손편지": {
      "t": "Emily Dickinson´s letter about her love.jpg",
      "by": "",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Emily_Dickinson%C2%B4s_letter_about_her_love.jpg"
    },
    "오락실": {
      "t": "Video arcade games at Wikimania 2017 afterparty.jpg",
      "by": "Daniel Case",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Video_arcade_games_at_Wikimania_2017_afterparty.jpg"
    },
    "폴더폰": {
      "t": "Samsung flip phone, Bunde (2019) 01.jpg",
      "by": "Donald Trung Quoc Don (Chữ Hán: 徵國單) - Wikimedia Commons - ©",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Samsung_flip_phone,_Bunde_(2019)_01.jpg"
    }
  },
  "chickenfood": {
    "간장치킨": {
      "t": "Korean fried chicken 4 ganjang.jpg",
      "by": "happy o'ne",
      "lic": "CC BY 2.0 kr",
      "url": "https://commons.wikimedia.org/wiki/File:Korean_fried_chicken_4_ganjang.jpg"
    },
    "닭가슴살 샐러드": {
      "t": "DSC 7112 A plate of grilled chicken Caesar salad on a table set for dinner with glasses of red wine and soft candlelight in the background.jpg",
      "by": "PattayaPatrol",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:DSC_7112_A_plate_of_grilled_chicken_Caesar_salad_on_a_table_set_for_dinner_with_glasses_of_red_wine_and_soft_candlelight_in_the_background.jpg"
    },
    "닭강정": {
      "t": "만석닭강정.jpg",
      "by": "LR0725",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:%EB%A7%8C%EC%84%9D%EB%8B%AD%EA%B0%95%EC%A0%95.jpg"
    },
    "닭꼬치": {
      "t": "Dak-kkochi 1.jpg",
      "by": "향긋한 커피매니아",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Dak-kkochi_1.jpg"
    },
    "닭볶음탕": {
      "t": "Korean.food-Dakbokemtang-01.jpg",
      "by": "stuart_spivack (a flickr user)",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean.food-Dakbokemtang-01.jpg"
    },
    "닭칼국수": {
      "t": "Korean.noodle-Kalguksu-01.jpg",
      "by": "by jslander",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean.noodle-Kalguksu-01.jpg"
    },
    "백숙": {
      "t": "Baeksuk.jpg",
      "by": "hyun chun kim",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Baeksuk.jpg"
    },
    "삼계탕": {
      "t": "Korean soup-Samgyetang-13.jpg",
      "by": "sozoooo",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean_soup-Samgyetang-13.jpg"
    },
    "양념치킨": {
      "t": "Yangnyeom Chicken Korean fried chicken.jpg",
      "by": "Startandstar",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Yangnyeom_Chicken_Korean_fried_chicken.jpg"
    },
    "오야코동": {
      "t": "Oyakodon 003.jpg",
      "by": "Ocdp",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Oyakodon_003.jpg"
    },
    "찜닭": {
      "t": "Jjimdak 1.jpg",
      "by": "Jordi Sanchez",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Jjimdak_1.jpg"
    },
    "철판 닭갈비": {
      "t": "Korean cuisine-Dakgalbi-01.jpg",
      "by": "by shizu k (shezzz) at Flickr",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean_cuisine-Dakgalbi-01.jpg"
    },
    "탄두리 치킨": {
      "t": "Tandoori chicken Indian.jpg",
      "by": "pelican",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Tandoori_chicken_Indian.jpg"
    },
    "파닭": {
      "t": "Padak.jpg",
      "by": "Choi2451",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Padak.jpg"
    },
    "후라이드 치킨": {
      "t": "Iksan City 48 Korean Style Fried chicken.jpg",
      "by": "KOREA.NET",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Iksan_City_48_Korean_Style_Fried_chicken.jpg"
    }
  },
  "porkfood": {
    "감자탕": {
      "t": "Gamja-tang 5.jpg",
      "by": "travel oriented",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Gamja-tang_5.jpg"
    },
    "김치찜": {
      "t": "김치찜.jpg",
      "by": "밤하늘의 수정",
      "lic": "CC BY-SA 2.0 kr",
      "url": "https://commons.wikimedia.org/wiki/File:%EA%B9%80%EC%B9%98%EC%B0%9C.jpg"
    },
    "돈까스": {
      "t": "Tonkatsu of Kimukatsu.jpg",
      "by": "Minseong Kim",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Tonkatsu_of_Kimukatsu.jpg"
    },
    "돈코츠 라멘": {
      "t": "Tonkotsu ramen in Tokyo.jpg",
      "by": "Syced",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Tonkotsu_ramen_in_Tokyo.jpg"
    },
    "동파육": {
      "t": "Dongpo pork by superturtle.jpg",
      "by": "superturtle",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Dongpo_pork_by_superturtle.jpg"
    },
    "돼지갈비": {
      "t": "Dwaeji-galbi-gui.jpg",
      "by": "lazy fri13th",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Dwaeji-galbi-gui.jpg"
    },
    "돼지국밥": {
      "t": "Dwaeji-gukbap 1.jpg",
      "by": "chomjong",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Dwaeji-gukbap_1.jpg"
    },
    "두루치기": {
      "t": "Gimchi-duruchigi-ssam.jpg",
      "by": "대경라이프",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Gimchi-duruchigi-ssam.jpg"
    },
    "목살 구이": {
      "t": "Moksal-gui.jpg",
      "by": "happy11u",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Moksal-gui.jpg"
    },
    "바비큐 폭립": {
      "t": "Pork-ribs 02.jpg",
      "by": "Pannet",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Pork-ribs_02.jpg"
    },
    "보쌈": {
      "t": "Korean cuisine-Bossam-04.jpg",
      "by": "Timber Tank",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean_cuisine-Bossam-04.jpg"
    },
    "삼겹살": {
      "t": "Korean.cuisine-Samgyeopsal-01.jpg",
      "by": "by hellochris",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean.cuisine-Samgyeopsal-01.jpg"
    },
    "순대": {
      "t": "Korean.food-Sundae-01.jpg",
      "by": "ayustety (a flickr user)",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean.food-Sundae-01.jpg"
    },
    "제육볶음": {
      "t": "Jeyuk-bokkeum 2.jpg",
      "by": "국립국어원",
      "lic": "CC BY-SA 2.0 kr",
      "url": "https://commons.wikimedia.org/wiki/File:Jeyuk-bokkeum_2.jpg"
    },
    "족발": {
      "t": "Jokbal 2.jpg",
      "by": "국립국어원",
      "lic": "CC BY-SA 2.0 kr",
      "url": "https://commons.wikimedia.org/wiki/File:Jokbal_2.jpg"
    },
    "탕수육": {
      "t": "Tangsuyuk (Korean Chinese sweet and sour pork).jpg",
      "by": "용스토리",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Tangsuyuk_(Korean_Chinese_sweet_and_sour_pork).jpg"
    }
  },
  "beeffood": {
    "갈비찜": {
      "t": "Testing out @davidchang's mom's Galbi Jjim recipe for possible inclusion in Christmas Dinner. It's excellent. -Korean -shortribs -galbijjim (15334632144).jpg",
      "by": "Arnold Gatilao from Oakland, CA, USA",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Testing_out_@davidchang%27s_mom%27s_Galbi_Jjim_recipe_for_possible_inclusion_in_Christmas_Dinner._It%27s_excellent._-Korean_-shortribs_-galbijjim_(15334632144).jpg"
    },
    "갈비탕": {
      "t": "Galbi-tang 2.jpg",
      "by": "Debbie Tingzon",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Galbi-tang_2.jpg"
    },
    "곰탕": {
      "t": "Gomtang.jpg",
      "by": "chomjong",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Gomtang.jpg"
    },
    "규동": {
      "t": "Noto beef bowl.jpg",
      "by": "Miyuki Meinaka",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Noto_beef_bowl.jpg"
    },
    "대창": {
      "t": "Daechang-gui.jpg",
      "by": "향긋한 커피매니아",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Daechang-gui.jpg"
    },
    "로스트비프": {
      "t": "A roast beef dinner at The Queen's Head, Boreham, Essex, England - lighter.jpg",
      "by": "Acabashi",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:A_roast_beef_dinner_at_The_Queen%27s_Head,_Boreham,_Essex,_England_-_lighter.jpg"
    },
    "불고기": {
      "t": "Bulgogi 3.jpg",
      "by": "Debbie Tingzon",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bulgogi_3.jpg"
    },
    "샤브샤브": {
      "t": "Shabu Shabu photo Don Ramey Logan.jpg",
      "by": "Don Ramey Logan",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Shabu_Shabu_photo_Don_Ramey_Logan.jpg"
    },
    "소갈비 구이": {
      "t": "Galbi 1.jpg",
      "by": "donchili",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Galbi_1.jpg"
    },
    "소곱창": {
      "t": "Gopchang 2.jpg",
      "by": "뚱표아빠의 세상사는 이야기",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Gopchang_2.jpg"
    },
    "스테이크": {
      "t": "Steak and onions.jpg",
      "by": "E4024",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Steak_and_onions.jpg"
    },
    "쌀국수": {
      "t": "Phở bò in a German restaurant 02.jpg",
      "by": "Kritzolina",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ph%E1%BB%9F_b%C3%B2_in_a_German_restaurant_02.jpg"
    },
    "육개장": {
      "t": "Korean soup-Yukgaejang-01.jpg",
      "by": "live",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean_soup-Yukgaejang-01.jpg"
    },
    "육회": {
      "t": "2020-10-20 육회.jpeg",
      "by": "revi",
      "lic": "CC BY-SA 2.0 kr",
      "url": "https://commons.wikimedia.org/wiki/File:2020-10-20_%EC%9C%A1%ED%9A%8C.jpeg"
    },
    "차돌박이": {
      "t": "Chadolbagi 3.jpg",
      "by": "Debbie Tingzon",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Chadolbagi_3.jpg"
    },
    "함박 스테이크": {
      "t": "Hamburg steak1.jpg",
      "by": "OiMax from Tokyo, Japan",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Hamburg_steak1.jpg"
    }
  },
  "gukbap": {
    "갈비탕": {
      "t": "Galbi-tang 2.jpg",
      "by": "Debbie Tingzon",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Galbi-tang_2.jpg"
    },
    "곰탕": {
      "t": "Gomtang.jpg",
      "by": "chomjong",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Gomtang.jpg"
    },
    "굴국밥": {
      "t": "Gul-gukbap.jpg",
      "by": "Dr 방원장",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Gul-gukbap.jpg"
    },
    "내장탕": {
      "t": "Naejang-tang.jpg",
      "by": "lazy fri13th",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Naejang-tang.jpg"
    },
    "돼지국밥": {
      "t": "Dwaeji-gukbap 1.jpg",
      "by": "chomjong",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Dwaeji-gukbap_1.jpg"
    },
    "따로국밥": {
      "t": "Ttaro gukbap 2.JPG",
      "by": "hyolee2",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ttaro_gukbap_2.JPG"
    },
    "뼈해장국": {
      "t": "Ppyeohaejangguk 20240929 001.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ppyeohaejangguk_20240929_001.jpg"
    },
    "선지해장국": {
      "t": "Korean soup-Seonjiguk-02.jpg",
      "by": "SJ Yang",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean_soup-Seonjiguk-02.jpg"
    },
    "설렁탕": {
      "t": "Seolleongtang.jpg",
      "by": "이동원",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Seolleongtang.jpg"
    },
    "소머리국밥": {
      "t": "So-meori-ttaro-gukbap.jpg",
      "by": "lazy fri13th",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:So-meori-ttaro-gukbap.jpg"
    },
    "순대국밥": {
      "t": "Korean soup Sundae gukbap 01.jpg",
      "by": "Mar del Este",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean_soup_Sundae_gukbap_01.jpg"
    },
    "우거지국밥": {
      "t": "Sagol-ugeoji-guk.jpg",
      "by": "뚱표아빠의 세상사는 이야기",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Sagol-ugeoji-guk.jpg"
    },
    "육개장": {
      "t": "Korean soup-Yukgaejang-01.jpg",
      "by": "live",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean_soup-Yukgaejang-01.jpg"
    },
    "장터국밥": {
      "t": "Gugil Ttaro gukbap.jpg",
      "by": "Arumdaum",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Gugil_Ttaro_gukbap.jpg"
    },
    "콩나물국밥": {
      "t": "Kongnamul gukbap 20230408 001.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Kongnamul_gukbap_20230408_001.jpg"
    }
  },
  "chinese": {
    "고추잡채": {
      "t": "Pepper japchae01.jpg",
      "by": "Mar del Este",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Pepper_japchae01.jpg"
    },
    "군만두": {
      "t": "Japanese pan fried gyoza.jpg",
      "by": "Adryan R. Villanueva",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Japanese_pan_fried_gyoza.jpg"
    },
    "깐쇼새우": {
      "t": "Kkansyo-saeu DSC00978.jpg",
      "by": "최광모",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Kkansyo-saeu_DSC00978.jpg"
    },
    "깐풍기": {
      "t": "Korean cuisine-Kkanpunggi-01.jpg",
      "by": "egg (Hong, Yun Seon)",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean_cuisine-Kkanpunggi-01.jpg"
    },
    "꿔바로우": {
      "t": "Guobaorou at Zhenbutong, Changchun (20220826174428).jpg",
      "by": "N509FZ",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Guobaorou_at_Zhenbutong,_Changchun_(20220826174428).jpg"
    },
    "동파육": {
      "t": "Dongpo pork by superturtle.jpg",
      "by": "superturtle",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Dongpo_pork_by_superturtle.jpg"
    },
    "마라탕": {
      "t": "Malatang from Hope Tree (20220226172344).jpg",
      "by": "N509FZ",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Malatang_from_Hope_Tree_(20220226172344).jpg"
    },
    "볶음밥": {
      "t": "Egg Fried Rice.jpg",
      "by": "Gaurav Dhwaj Khadka",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Egg_Fried_Rice.jpg"
    },
    "양장피": {
      "t": "Yangjangpi 3.jpg",
      "by": "햇살소리",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Yangjangpi_3.jpg"
    },
    "울면": {
      "t": "Ulmyeon.jpg",
      "by": "Galaxea",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ulmyeon.jpg"
    },
    "유린기": {
      "t": "Yuringi 2.jpg",
      "by": "안녕내꺼",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Yuringi_2.jpg"
    },
    "짜장면": {
      "t": "Jajangmyeon by KFoodaddict.jpg",
      "by": "KFoodaddict",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Jajangmyeon_by_KFoodaddict.jpg"
    },
    "짬뽕": {
      "t": "Jjamppong-sujebi 2.jpg",
      "by": "대경라이프",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Jjamppong-sujebi_2.jpg"
    },
    "탕수육": {
      "t": "Tangsuyuk (Korean Chinese sweet and sour pork).jpg",
      "by": "용스토리",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Tangsuyuk_(Korean_Chinese_sweet_and_sour_pork).jpg"
    },
    "팔보채": {
      "t": "Palbo-chae.jpg",
      "by": "숭굴이",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Palbo-chae.jpg"
    }
  },
  "haejang": {
    "굴국밥": {
      "t": "Gul-gukbap.jpg",
      "by": "Dr 방원장",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Gul-gukbap.jpg"
    },
    "김치찌개": {
      "t": "Korean.cuisine-Kimchi jjigae-01.jpg",
      "by": "by avlxyz",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean.cuisine-Kimchi_jjigae-01.jpg"
    },
    "라면": {
      "t": "Ramen Jump 002.jpg",
      "by": "Ocdp",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Ramen_Jump_002.jpg"
    },
    "물냉면": {
      "t": "KOCIS Mul-naengmyeon, Chilled Buckwheat Noodle Soup (4594756202).jpg",
      "by": "Korea.net / Korean Culture and Information Service",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:KOCIS_Mul-naengmyeon,_Chilled_Buckwheat_Noodle_Soup_(4594756202).jpg"
    },
    "복국": {
      "t": "Pufferfish soup of Karato Market.jpg",
      "by": "そらみみ (Soramimi)",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Pufferfish_soup_of_Karato_Market.jpg"
    },
    "북엇국": {
      "t": "Bugeo-guk 2.jpg",
      "by": "국립국어원",
      "lic": "CC BY-SA 2.0 kr",
      "url": "https://commons.wikimedia.org/wiki/File:Bugeo-guk_2.jpg"
    },
    "뼈해장국": {
      "t": "Ppyeohaejangguk 20240929 001.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ppyeohaejangguk_20240929_001.jpg"
    },
    "선지해장국": {
      "t": "Korean soup-Seonjiguk-02.jpg",
      "by": "SJ Yang",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean_soup-Seonjiguk-02.jpg"
    },
    "순댓국": {
      "t": "Korean soup Sundae gukbap 01.jpg",
      "by": "Mar del Este",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean_soup_Sundae_gukbap_01.jpg"
    },
    "쌀국수": {
      "t": "Phở bò in a German restaurant 02.jpg",
      "by": "Kritzolina",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ph%E1%BB%9F_b%C3%B2_in_a_German_restaurant_02.jpg"
    },
    "아이스 아메리카노": {
      "t": "Iced Coffee in Glass - Sunshine Coffee - Laramie Cafe (53838344552).jpg",
      "by": "Tony Webster",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Iced_Coffee_in_Glass_-_Sunshine_Coffee_-_Laramie_Cafe_(53838344552).jpg"
    },
    "재첩국": {
      "t": "Korean clam soup-Jaecheopguk-01.jpg",
      "by": "by shizu k (shezzz) at Flickr",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean_clam_soup-Jaecheopguk-01.jpg"
    },
    "짬뽕": {
      "t": "Jjamppong-sujebi 2.jpg",
      "by": "대경라이프",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Jjamppong-sujebi_2.jpg"
    },
    "콩나물국밥": {
      "t": "Kongnamul gukbap 20230408 001.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Kongnamul_gukbap_20230408_001.jpg"
    },
    "햄버거": {
      "t": "NCI Visuals Food Hamburger.jpg",
      "by": "Len Rizzi (photographer)",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:NCI_Visuals_Food_Hamburger.jpg"
    }
  },
  "winter": {
    "계란빵": {
      "t": "Gyeranppang by travel oriented.jpg",
      "by": "travel oriented from Seoul, South Korea",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Gyeranppang_by_travel_oriented.jpg"
    },
    "국화빵": {
      "t": "Korean.dessert-Gukhwappang-01.jpg",
      "by": "by LWY",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean.dessert-Gukhwappang-01.jpg"
    },
    "군고구마": {
      "t": "Gungoguma (roasted sweet potatoes) 2.jpg",
      "by": "국립국어원",
      "lic": "CC BY-SA 2.0 kr",
      "url": "https://commons.wikimedia.org/wiki/File:Gungoguma_(roasted_sweet_potatoes)_2.jpg"
    },
    "군옥수수": {
      "t": "Grilled Corn (Unsplash).jpg",
      "by": "Dragne Marius marius_dragne",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Grilled_Corn_(Unsplash).jpg"
    },
    "귤": {
      "t": "Mandarin Oranges (Citrus Reticulata).jpg",
      "by": "Joe Ravi",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Mandarin_Oranges_(Citrus_Reticulata).jpg"
    },
    "떡볶이": {
      "t": "Korean.snacks-Tteokbokki-08.jpg",
      "by": "by jetalone (flickr)",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean.snacks-Tteokbokki-08.jpg"
    },
    "붕어빵": {
      "t": "Bungeoppang-01.jpg",
      "by": "Siqbal at en.wikipedia",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Bungeoppang-01.jpg"
    },
    "십원빵": {
      "t": "10 won bread.jpg",
      "by": "Seefooddiet",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:10_won_bread.jpg"
    },
    "어묵": {
      "t": "Eomuk-tang 2.jpg",
      "by": "bigtorica",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Eomuk-tang_2.jpg"
    },
    "찹쌀떡": {
      "t": "찹쌀떡 - Chapssaltteok.jpg",
      "by": "Debbie Tingzon",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:%EC%B0%B9%EC%8C%80%EB%96%A1_-_Chapssaltteok.jpg"
    },
    "타코야끼": {
      "t": "Takoyaki by yomi955.jpg",
      "by": "heiwa4126",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Takoyaki_by_yomi955.jpg"
    },
    "핫초코": {
      "t": "Hot chocolate mug with whipped cream.jpg",
      "by": "User Jonik on en.wikipedia",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Hot_chocolate_mug_with_whipped_cream.jpg"
    },
    "호떡": {
      "t": "Korean snack-Hotteok-01.jpg",
      "by": "by yearofeats",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean_snack-Hotteok-01.jpg"
    }
  },
  "stronganimal": {
    "고릴라": {
      "t": "Mountain gorilla (Gorilla beringei beringei) female 3.jpg",
      "by": "Charles J. Sharp",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Mountain_gorilla_(Gorilla_beringei_beringei)_female_3.jpg"
    },
    "바다악어": {
      "t": "Saltwater crocodile in Sundarbans National Park November 2024 by Tisha Mukherjee 03.jpg",
      "by": "Tisha Mukherjee",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Saltwater_crocodile_in_Sundarbans_National_Park_November_2024_by_Tisha_Mukherjee_03.jpg"
    },
    "백상아리": {
      "t": "White shark.jpg",
      "by": "Pterantula (Terry Goss) at en.wikipedia",
      "lic": "CC BY 2.5",
      "url": "https://commons.wikimedia.org/wiki/File:White_shark.jpg"
    },
    "범고래": {
      "t": "Orca, Killer Whale, breaching - Morro Bay, CA May 8, 2014 Orcinus orca.jpg",
      "by": "Mike Baird from Morro Bay, USA",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Orca,_Killer_Whale,_breaching_-_Morro_Bay,_CA_May_8,_2014_Orcinus_orca.jpg"
    },
    "북극곰": {
      "t": "Polar bear (Ursus maritimus) in the drift ice region north of Svalbard.jpg",
      "by": "Andreas Weith",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Polar_bear_(Ursus_maritimus)_in_the_drift_ice_region_north_of_Svalbard.jpg"
    },
    "사자": {
      "t": "002 Male Lion prowling in the Serengeti National Park Photo by Giles Laurent.jpg",
      "by": "Giles Laurent",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:002_Male_Lion_prowling_in_the_Serengeti_National_Park_Photo_by_Giles_Laurent.jpg"
    },
    "아나콘다": {
      "t": "Anaconda común (Eunectes murinus), Tierpark Hellabrunn, Múnich, Alemania, 2012-06-17, DD 01.JPG",
      "by": "Diego Delso",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Anaconda_com%C3%BAn_(Eunectes_murinus),_Tierpark_Hellabrunn,_M%C3%BAnich,_Alemania,_2012-06-17,_DD_01.JPG"
    },
    "아프리카들소": {
      "t": "African buffalo (Syncerus caffer) male with Oxpecker.jpg",
      "by": "Charles J. Sharp",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:African_buffalo_(Syncerus_caffer)_male_with_Oxpecker.jpg"
    },
    "코끼리": {
      "t": "African Elephant Bull Taking Mud Bath 2019-07-26.jpg",
      "by": "Axel Tschentscher",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:African_Elephant_Bull_Taking_Mud_Bath_2019-07-26.jpg"
    },
    "코모도왕도마뱀": {
      "t": "Komodo dragon (Varanus komodoensis).jpg",
      "by": "Charles J. Sharp",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Komodo_dragon_(Varanus_komodoensis).jpg"
    },
    "코뿔소": {
      "t": "Adult White Rhinoceros (Ceratotherium simum simum) (CWPG).jpg",
      "by": "Vauxford",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Adult_White_Rhinoceros_(Ceratotherium_simum_simum)_(CWPG).jpg"
    },
    "하마": {
      "t": "Hippopotamus in the Zambezi.jpg",
      "by": "Bernard Gagnon",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Hippopotamus_in_the_Zambezi.jpg"
    },
    "하이에나": {
      "t": "Spotted hyena (Crocuta crocuta).jpg",
      "by": "Charles J. Sharp",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Spotted_hyena_(Crocuta_crocuta).jpg"
    },
    "호랑이": {
      "t": "Bengal tiger (Panthera tigris tigris) female 3.jpg",
      "by": "Charles J. Sharp",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bengal_tiger_(Panthera_tigris_tigris)_female_3.jpg"
    },
    "회색곰": {
      "t": "Grizzly Bear (Ursus arctos ssp.).jpg",
      "by": "Gregory \"Slobirdr\" Smith",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Grizzly_Bear_(Ursus_arctos_ssp.).jpg"
    }
  },
  "veggie": {
    "가지": {
      "t": "Purple eggplants 2017 A.jpg",
      "by": "Fructibus",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Purple_eggplants_2017_A.jpg"
    },
    "고수": {
      "t": "Coriander Leaves.jpg",
      "by": "Rupeshm364",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Coriander_Leaves.jpg"
    },
    "당근": {
      "t": "Carrots of many colors.jpg",
      "by": "Stephen Ausmus",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Carrots_of_many_colors.jpg"
    },
    "미나리": {
      "t": "Oenanthe javanica1.jpg",
      "by": "KENPEI",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Oenanthe_javanica1.jpg"
    },
    "방울양배추": {
      "t": "Roasted Brussels sprouts - December 2023 - Sarah Stierch 02.jpg",
      "by": "Missvain",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Roasted_Brussels_sprouts_-_December_2023_-_Sarah_Stierch_02.jpg"
    },
    "버섯": {
      "t": "Fresh shiitake mushrooms.jpg",
      "by": "Fumikas Sagisavas",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Fresh_shiitake_mushrooms.jpg"
    },
    "브로콜리": {
      "t": "Basket of broccoli in Singapore market.jpg",
      "by": "David",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Basket_of_broccoli_in_Singapore_market.jpg"
    },
    "비트": {
      "t": "Beetroots in a basket.jpg",
      "by": "W.carter",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Beetroots_in_a_basket.jpg"
    },
    "셀러리": {
      "t": "Bundles of celery for sale in supermarket.jpg",
      "by": "Fumikas Sagisavas",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Bundles_of_celery_for_sale_in_supermarket.jpg"
    },
    "쑥갓": {
      "t": "Glebionis coronaria,or Crown Daisy in the gardens of Darjeeling Tourist Lodge, a property maintained by WBTDC 2 of 2.jpg",
      "by": "Subhrajyoti07",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Glebionis_coronaria,or_Crown_Daisy_in_the_gardens_of_Darjeeling_Tourist_Lodge,_a_property_maintained_by_WBTDC_2_of_2.jpg"
    },
    "양파": {
      "t": "Mixed onions.jpg",
      "by": "Colin",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Mixed_onions.jpg"
    },
    "콩": {
      "t": "Black soybeans.jpg",
      "by": "Fumikas Sagisavas",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Black_soybeans.jpg"
    },
    "파프리카": {
      "t": "Capsicum annuum fruits IMGP0049.jpg",
      "by": "Nikodem Nijaki",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Capsicum_annuum_fruits_IMGP0049.jpg"
    }
  },
  "babyanimal": {
    "강아지": {
      "t": "Miniature poodle puppy 6 weeks, outdoors, in sun, on grass, head, eye, flash, close-up. (Nærbilde med blits av 6 uker gammel dvergpuddel-hvalp i sol på gress.) Tjøme, Norway 2020-04-09 DSC06421.jpg",
      "by": "Wolfmann",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Miniature_poodle_puppy_6_weeks,_outdoors,_in_sun,_on_grass,_head,_eye,_flash,_close-up._(N%C3%A6rbilde_med_blits_av_6_uker_gammel_dvergpuddel-hvalp_i_sol_p%C3%A5_gress.)_Tj%C3%B8me,_Norway_2020-04-09_DSC06421.jpg"
    },
    "병아리": {
      "t": "New Born Baby Chicks.jpg",
      "by": "Yvessurbano0",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:New_Born_Baby_Chicks.jpg"
    },
    "새끼 돼지": {
      "t": "Contre-jour photograph of a standing piglet at sunset with colorful sky in Don Det Laos.jpg",
      "by": "Basile Morin",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Contre-jour_photograph_of_a_standing_piglet_at_sunset_with_colorful_sky_in_Don_Det_Laos.jpg"
    },
    "새끼 여우": {
      "t": "Fox cub - geograph.org.uk - 2485155.jpg",
      "by": "Peter Trimming",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Fox_cub_-_geograph.org.uk_-_2485155.jpg"
    },
    "새끼 오리": {
      "t": "20250718 mallard duckling wethersfield cove PD200055.jpg",
      "by": "Paul Danese",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:20250718_mallard_duckling_wethersfield_cove_PD200055.jpg"
    },
    "새끼 토끼": {
      "t": "White bunny rabbit.jpg",
      "by": "Umiwasheretomeme",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:White_bunny_rabbit.jpg"
    },
    "아기 고슴도치": {
      "t": "Baby Hedgehog Sleeping.jpg",
      "by": "BrightnessWings19",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Baby_Hedgehog_Sleeping.jpg"
    },
    "아기 고양이": {
      "t": "BEN Bengalian kitten (4492540155).jpg",
      "by": "Nickolas Titkov from Moscow, Russian Federation",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:BEN_Bengalian_kitten_(4492540155).jpg"
    },
    "아기 기린": {
      "t": "Giraffe Calf.jpg",
      "by": "Awantura",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Giraffe_Calf.jpg"
    },
    "아기 물범": {
      "t": "Weaned harp seal pup (cropped).jpg",
      "by": "Lysogeny",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Weaned_harp_seal_pup_(cropped).jpg"
    },
    "아기 북극곰": {
      "t": "Polar bear (Ursus) maritimus female with its cub, Svalbard (2).jpg",
      "by": "AWeith",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Polar_bear_(Ursus)_maritimus_female_with_its_cub,_Svalbard_(2).jpg"
    },
    "아기 수달": {
      "t": "Northern sea otter (Enhydra lutris kenyoni) female and pup Tofino.jpg",
      "by": "Charles J. Sharp",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Northern_sea_otter_(Enhydra_lutris_kenyoni)_female_and_pup_Tofino.jpg"
    },
    "아기 코끼리": {
      "t": "004 Desert-adapted baby elephants cuddling in Damaraland Photo by Giles Laurent.jpg",
      "by": "Giles Laurent",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:004_Desert-adapted_baby_elephants_cuddling_in_Damaraland_Photo_by_Giles_Laurent.jpg"
    },
    "아기 판다": {
      "t": "Su Lin giant panda bear cub at the San Diego Zoo.jpg",
      "by": "Original uploader was Ailuropoda at en.wikipedia",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Su_Lin_giant_panda_bear_cub_at_the_San_Diego_Zoo.jpg"
    },
    "아기 펭귄": {
      "t": "Emperor Penguin chicks moulting.jpg",
      "by": "User:Fguerraz This illustration was made by François",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Emperor_Penguin_chicks_moulting.jpg"
    }
  },
  "dog": {
    "골든 리트리버": {
      "t": "Dülmen, Hausdülmen, Golden Retriever -- 2022 -- 5945.jpg",
      "by": "Dietmar Rabich",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:D%C3%BClmen,_Hausd%C3%BClmen,_Golden_Retriever_--_2022_--_5945.jpg"
    },
    "닥스훈트": {
      "t": "Smooth Dachshund Portrait.jpg",
      "by": "Lokal Profil [1]",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Smooth_Dachshund_Portrait.jpg"
    },
    "말티즈": {
      "t": "Maltese Dog 1.jpg",
      "by": "Alfredo Borba",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Maltese_Dog_1.jpg"
    },
    "보더콜리": {
      "t": "Border Collie 600.jpg",
      "by": "",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Border_Collie_600.jpg"
    },
    "비글": {
      "t": "Beagle in Viroinval (DSC04556).jpg",
      "by": "Trougnouf (Benoit Brummer)",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Beagle_in_Viroinval_(DSC04556).jpg"
    },
    "비숑 프리제": {
      "t": "Bichon Frisé sitting.jpg",
      "by": "Julia",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bichon_Fris%C3%A9_sitting.jpg"
    },
    "사모예드": {
      "t": "Samoyed dog two year old female dllu.jpg",
      "by": "Dllu",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Samoyed_dog_two_year_old_female_dllu.jpg"
    },
    "시바견": {
      "t": "Shiba inu taiki.jpg",
      "by": "Roberto Vasarri",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Shiba_inu_taiki.jpg"
    },
    "시베리안 허스키": {
      "t": "Siberian Husky heterchromia edit.jpg",
      "by": "user:Przykuta, corrected by Pharaoh Hound",
      "lic": "CC BY 2.5",
      "url": "https://commons.wikimedia.org/wiki/File:Siberian_Husky_heterchromia_edit.jpg"
    },
    "웰시코기": {
      "t": "Fawn and white Welsh Corgi puppy standing on rear legs and sticking out the tongue.jpg",
      "by": "Huoadg5888Minor edits made by Subsidiary account",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Fawn_and_white_Welsh_Corgi_puppy_standing_on_rear_legs_and_sticking_out_the_tongue.jpg"
    },
    "진돗개": {
      "t": "Korea Jindo Dog 3.jpg",
      "by": "Canarian",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korea_Jindo_Dog_3.jpg"
    },
    "치와와": {
      "t": "Chihuahua qui profite du soleil.jpg",
      "by": "JackyM59",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Chihuahua_qui_profite_du_soleil.jpg"
    },
    "퍼그": {
      "t": "Pug - 1 year Old.jpg",
      "by": "Augustus Binu : flickr",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Pug_-_1_year_Old.jpg"
    },
    "포메라니안": {
      "t": "PomeranianKardashianpoms.jpg",
      "by": "Kardashianpoms",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:PomeranianKardashianpoms.jpg"
    },
    "푸들": {
      "t": "Toy Poodle wearing clothes in Tokyo.jpg",
      "by": "Basile Morin",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Toy_Poodle_wearing_clothes_in_Tokyo.jpg"
    },
    "프렌치 불독": {
      "t": "Two French bulldogs swimming in life jackets.jpg",
      "by": "W.carter",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Two_French_bulldogs_swimming_in_life_jackets.jpg"
    }
  },
  "thrill": {
    "그랜드 캐니언 스카이워크": {
      "t": "SkywalkFromOutsideLedge.jpg",
      "by": "Complexsimplellc at English Wikipedia",
      "lic": "CC BY 2.5",
      "url": "https://commons.wikimedia.org/wiki/File:SkywalkFromOutsideLedge.jpg"
    },
    "그레이트 블루홀": {
      "t": "Great Blue Hole.jpg",
      "by": "U.S. Geological Survey (USGS)",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Great_Blue_Hole.jpg"
    },
    "노르웨이 트롤퉁가": {
      "t": "View of trolltunga.jpg",
      "by": "TerjeN",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:View_of_trolltunga.jpg"
    },
    "노르웨이 프레이케스톨렌": {
      "t": "Preikestolen Norge.jpg",
      "by": "Stefan Krause, Germany",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Preikestolen_Norge.jpg"
    },
    "두바이 스카이다이빙": {
      "t": "Skydiving over Palm Jumeirah.jpg",
      "by": "Dubai Tourism",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Skydiving_over_Palm_Jumeirah.jpg"
    },
    "마추픽추 와이나픽추": {
      "t": "Machu Picchu, Perú, 2015-07-30, DD 47.JPG",
      "by": "Diego Delso",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Machu_Picchu,_Per%C3%BA,_2015-07-30,_DD_47.JPG"
    },
    "마카오 타워 번지점프": {
      "t": "Bungee jumping outside Macau Tower.jpg",
      "by": "Ellanor",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Bungee_jumping_outside_Macau_Tower.jpg"
    },
    "볼리비아 융가스 데스 로드": {
      "t": "Camino de los Yungas Bolivia.jpg",
      "by": "celineo",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Camino_de_los_Yungas_Bolivia.jpg"
    },
    "빅토리아 폭포 데블스 풀": {
      "t": "Victoria Falls, Zimbabwe 01.jpg",
      "by": "Bernard Gagnon",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Victoria_Falls,_Zimbabwe_01.jpg"
    },
    "사하라 사막": {
      "t": "Sand dunes in the Sahara Desert on the border of Algeria and Morocco.tif",
      "by": "Dr. Ondřej Havelka (cestovatel)",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Sand_dunes_in_the_Sahara_Desert_on_the_border_of_Algeria_and_Morocco.tif"
    },
    "상어 케이지 다이빙": {
      "t": "Shark cage diving Gaansbai.jpg",
      "by": "kallerna",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Shark_cage_diving_Gaansbai.jpg"
    },
    "아마존 정글": {
      "t": "Amazon River - 2018.jpg",
      "by": "Alexander Gerst",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Amazon_River_-_2018.jpg"
    },
    "에베레스트 베이스캠프": {
      "t": "Everest North Face toward Base Camp Tibet Luca Galuzzi 2006.jpg",
      "by": "Luca Galuzzi (Lucag)",
      "lic": "CC BY-SA 2.5",
      "url": "https://commons.wikimedia.org/wiki/File:Everest_North_Face_toward_Base_Camp_Tibet_Luca_Galuzzi_2006.jpg"
    },
    "장가계 유리다리": {
      "t": "Zhangjiajie Glass Bridge 20190726 (2).jpg",
      "by": "Sunyiming",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Zhangjiajie_Glass_Bridge_20190726_(2).jpg"
    },
    "코모도섬": {
      "t": "Komodo Island Shore.jpg",
      "by": "Hotel Kaesong",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Komodo_Island_Shore.jpg"
    },
    "하와이 킬라우에아 화산": {
      "t": "Pāhoehoe Lava flow.JPG",
      "by": "Brocken Inaglory",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:P%C4%81hoehoe_Lava_flow.JPG"
    }
  },
  "island": {
    "고무보트": {
      "t": "Inflatable rescue boat, Egham Fire Station, Surrey - June 2025.jpg",
      "by": "Mertbiol",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Inflatable_rescue_boat,_Egham_Fire_Station,_Surrey_-_June_2025.jpg"
    },
    "구급상자": {
      "t": "Erste Hilfe 003 2026 02 17.jpg",
      "by": "Friedrich Haag",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Erste_Hilfe_003_2026_02_17.jpg"
    },
    "낚싯대": {
      "t": "Fishing rod & reel, Mahamaya Lake (01).jpg",
      "by": "Moheen Reeyad",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Fishing_rod_%26_reel,_Mahamaya_Lake_(01).jpg"
    },
    "냄비": {
      "t": "Pot (IMG 0261).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Pot_(IMG_0261).jpg"
    },
    "도끼": {
      "t": "Small firefighters axe.jpg",
      "by": "Eunosfire986",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Small_firefighters_axe.jpg"
    },
    "라면 1000봉지": {
      "t": "Instant ramen packages in H Mart.jpg",
      "by": "Reconrabbit",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Instant_ramen_packages_in_H_Mart.jpg"
    },
    "라이터": {
      "t": "Zippo Detail.jpg",
      "by": "Ricardo Liberato",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Zippo_Detail.jpg"
    },
    "반려견": {
      "t": "Dülmen, Hausdülmen, Golden Retriever -- 2022 -- 5945.jpg",
      "by": "Dietmar Rabich",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:D%C3%BClmen,_Hausd%C3%BClmen,_Golden_Retriever_--_2022_--_5945.jpg"
    },
    "밧줄": {
      "t": "Coiled rope 03235.jpg",
      "by": "Nevit Dilmen",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Coiled_rope_03235.jpg"
    },
    "생수 1년치": {
      "t": "DK-84 - København - Water - Copenhagen - Denmark - Bottled Water (4890236937).jpg",
      "by": "CGP Grey",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:DK-84_-_K%C3%B8benhavn_-_Water_-_Copenhagen_-_Denmark_-_Bottled_Water_(4890236937).jpg"
    },
    "손전등": {
      "t": "Flashlight.jpg",
      "by": "KMJ at German Wikipedia",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Flashlight.jpg"
    },
    "위성전화": {
      "t": "Iridium 9575 Extreme & Garmin GPSMAP 64st (16014581691).jpg",
      "by": "Tony Webster from Portland, Oregon, United States",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Iridium_9575_Extreme_%26_Garmin_GPSMAP_64st_(16014581691).jpg"
    },
    "정수 필터": {
      "t": "PAUL - Portable Aqua Unit for Lifesaving.jpg",
      "by": "Fgsww, University of Kassel",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:PAUL_-_Portable_Aqua_Unit_for_Lifesaving.jpg"
    },
    "칼": {
      "t": "ESEE-5-Knife-Review-Tactical-Survival-Knife-1536x1024.jpg",
      "by": "The editor 540",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:ESEE-5-Knife-Review-Tactical-Survival-Knife-1536x1024.jpg"
    },
    "태양광 충전기": {
      "t": "Solar phone charger hawaii.jpg",
      "by": "Energypeg",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Solar_phone_charger_hawaii.jpg"
    },
    "텐트": {
      "t": "Campement - 20150802 15h44 (10723).jpg",
      "by": "Another one of my pictures: This photograph was taken by Medium69 (William Crochot) and released under the license st",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Campement_-_20150802_15h44_(10723).jpg"
    }
  },
  "zombieweapon": {
    "골프채": {
      "t": "Golf club, Callawax X-20 4 iron - II.jpg",
      "by": "Fpedraza",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Golf_club,_Callawax_X-20_4_iron_-_II.jpg"
    },
    "망치": {
      "t": "Claw hammer.JPG",
      "by": "ایران پتک",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Claw_hammer.JPG"
    },
    "삽": {
      "t": "Shovel Ready Project (7231596148).jpg",
      "by": "Alex Proimos",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Shovel_Ready_Project_(7231596148).jpg"
    },
    "석궁": {
      "t": "Crossbow-BHM 585-P6141209-gradient.jpg",
      "by": "Rama",
      "lic": "CC BY-SA 3.0 fr",
      "url": "https://commons.wikimedia.org/wiki/File:Crossbow-BHM_585-P6141209-gradient.jpg"
    },
    "소방 도끼": {
      "t": "Hatchet firefighter.png",
      "by": "timak",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Hatchet_firefighter.png"
    },
    "소화기": {
      "t": "Hohenloher Freilandmuseum - Baugruppe Mühlental - Mahlmühle aus Weipertshofen - Flur - blaue Wand mit Feuerlöscher (2).jpg",
      "by": "Roman Eisele",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Hohenloher_Freilandmuseum_-_Baugruppe_M%C3%BChlental_-_Mahlm%C3%BChle_aus_Weipertshofen_-_Flur_-_blaue_Wand_mit_Feuerl%C3%B6scher_(2).jpg"
    },
    "쇠지렛대(빠루)": {
      "t": "Crowbar without haft.jpg",
      "by": "Juha Kämäräinen",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Crowbar_without_haft.jpg"
    },
    "전기충격기": {
      "t": "Carbon tape used for stun gun proof clothing.jpeg",
      "by": "Shenzhen",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Carbon_tape_used_for_stun_gun_proof_clothing.jpeg"
    },
    "전기톱": {
      "t": "Chainsaw.JPG",
      "by": "kallerna",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Chainsaw.JPG"
    },
    "프라이팬": {
      "t": "Frying pan.JPG",
      "by": "Stangoldsmith",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Frying_pan.JPG"
    },
    "하키 스틱": {
      "t": "Hockey-stick door handle, Tim Hortons, Kingsville, Ontario, 2025-06-29.jpg",
      "by": "Chris Woodrich",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Hockey-stick_door_handle,_Tim_Hortons,_Kingsville,_Ontario,_2025-06-29.jpg"
    },
    "활": {
      "t": "Recurve Bow.jpg",
      "by": "ArcheryMama",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Recurve_Bow.jpg"
    }
  },
  "oldtoy": {
    "100원 뽑기": {
      "t": "Gashapon machines (Hong Kong).jpg",
      "by": "Mk2010",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Gashapon_machines_(Hong_Kong).jpg"
    },
    "공기": {
      "t": "Gonggi pebbles.jpg",
      "by": "국립국어원",
      "lic": "CC BY-SA 2.0 kr",
      "url": "https://commons.wikimedia.org/wiki/File:Gonggi_pebbles.jpg"
    },
    "구슬": {
      "t": "Edinburgh Castle through Glass Marbles at the College of Art - geograph.org.uk - 973482.jpg",
      "by": "Sarah Charlesworth",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Edinburgh_Castle_through_Glass_Marbles_at_the_College_of_Art_-_geograph.org.uk_-_973482.jpg"
    },
    "균형잡는 새": {
      "t": "Balancing Eagle.jpg",
      "by": "U3211603",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Balancing_Eagle.jpg"
    },
    "다마고치": {
      "t": "Tamagotchi 0124 ubt.jpeg",
      "by": "Tomasz Sienicki [user: tsca, mail: tomasz.sienicki at gmail.com]",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Tamagotchi_0124_ubt.jpeg"
    },
    "동서남북": {
      "t": "Cootie catcher.jpg",
      "by": "Paul Blais",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Cootie_catcher.jpg"
    },
    "무지개 스프링": {
      "t": "Slinky rainbow.jpg",
      "by": "No machine-readable author provided. Enochlau assumed (based on copyright claims).",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Slinky_rainbow.jpg"
    },
    "문방구 뽑기": {
      "t": "Capsule toy machine 20211229 142535.jpg",
      "by": "Ka23 13",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Capsule_toy_machine_20211229_142535.jpg"
    },
    "물풍선": {
      "t": "Sea of water balloons by Slaunger 2009-06-26 2.jpg",
      "by": "Kim Hansen",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Sea_of_water_balloons_by_Slaunger_2009-06-26_2.jpg"
    },
    "미니카": {
      "t": "Tiny Die-cast Model Car of the 1950s in Front View - November 11, 2018.jpg",
      "by": "Accurend",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Tiny_Die-cast_Model_Car_of_the_1950s_in_Front_View_-_November_11,_2018.jpg"
    },
    "보드게임": {
      "t": "Board game pieces.jpg",
      "by": "Mshuang2",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Board_game_pieces.jpg"
    },
    "부메랑": {
      "t": "Boomerang-ETHOC 026590-P8190456-gradient.jpg",
      "by": "Rama MEG — Musée d’ethnographie de Genève (official website)",
      "lic": "CC BY-SA 3.0 fr",
      "url": "https://commons.wikimedia.org/wiki/File:Boomerang-ETHOC_026590-P8190456-gradient.jpg"
    },
    "비비탄 총": {
      "t": "BB-pellets.JPG",
      "by": "Erik1980 at Dutch Wikipedia",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:BB-pellets.JPG"
    },
    "씨몽키": {
      "t": "Sea Monkey (brine shrimp).jpg",
      "by": "DaMongMan from Canada",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Sea_Monkey_(brine_shrimp).jpg"
    },
    "요요": {
      "t": "Yo yo toy.jpg",
      "by": "ANBARASU THIRAVIYAM",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Yo_yo_toy.jpg"
    },
    "척척이(스네이크 큐브)": {
      "t": "Rubik's Snake 1.jpg",
      "by": "Matěj Baťha",
      "lic": "CC BY-SA 2.5",
      "url": "https://commons.wikimedia.org/wiki/File:Rubik%27s_Snake_1.jpg"
    },
    "총 모양 물총": {
      "t": "Water Gun.jpg",
      "by": "Gaurav Dhwaj Khadka",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Water_Gun.jpg"
    },
    "큐브": {
      "t": "Rubiks cube by keqs.jpg",
      "by": "Lars Karlsson (Keqs)",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Rubiks_cube_by_keqs.jpg"
    },
    "탱탱볼": {
      "t": "Bouncing ball strobe edit.jpg",
      "by": "MichaelMaggs Edit by Richard Bartz",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bouncing_ball_strobe_edit.jpg"
    },
    "팽이": {
      "t": "Beigoma 01.jpg",
      "by": "Σ64",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Beigoma_01.jpg"
    },
    "퍼즐": {
      "t": "Red jigsaw puzzle pieces 2.jpg",
      "by": "Profpcde",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Red_jigsaw_puzzle_pieces_2.jpg"
    },
    "프로펠러": {
      "t": "Taketombo.jpg",
      "by": "Tomomarusan",
      "lic": "CC BY 2.5",
      "url": "https://commons.wikimedia.org/wiki/File:Taketombo.jpg"
    },
    "화약총": {
      "t": "Monkeyman65capgun.jpg",
      "by": "Monkeyman65",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Monkeyman65capgun.jpg"
    }
  },
  "dessert": {
    "가래떡구이": {
      "t": "Korean.food-teok-01.jpg",
      "by": "by johl",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean.food-teok-01.jpg"
    },
    "강정": {
      "t": "Twibap-yeot-gangjeong.jpg",
      "by": "최광모",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Twibap-yeot-gangjeong.jpg"
    },
    "건빵": {
      "t": "SU-1 Hardtack 9048.jpg",
      "by": "Ashley Pomeroy",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:SU-1_Hardtack_9048.jpg"
    },
    "계란빵": {
      "t": "Gyeranppang by travel oriented.jpg",
      "by": "travel oriented from Seoul, South Korea",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Gyeranppang_by_travel_oriented.jpg"
    },
    "고구마라떼": {
      "t": "Sweet Potato Latte - Rawlab 2025-10-17.jpg",
      "by": "Andy Li",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Sweet_Potato_Latte_-_Rawlab_2025-10-17.jpg"
    },
    "곡물시리얼": {
      "t": "Cereal-Fruity-Pebbles.jpg",
      "by": "Evan-Amos",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Cereal-Fruity-Pebbles.jpg"
    },
    "과자": {
      "t": "Potato-Chips.jpg",
      "by": "Evan-Amos for those who dont know, this guy wrote this",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Potato-Chips.jpg"
    },
    "구슬아이스크림": {
      "t": "Dippin' Dots Chocolate Chip Cookie Dough Ice Cream.jpg",
      "by": "Ihvt",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Dippin%27_Dots_Chocolate_Chip_Cookie_Dough_Ice_Cream.jpg"
    },
    "구운 마시멜로우": {
      "t": "Roasted-Marshmallow.jpg",
      "by": "Evan-Amos",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Roasted-Marshmallow.jpg"
    },
    "군고구마": {
      "t": "Gungoguma (roasted sweet potatoes) 2.jpg",
      "by": "국립국어원",
      "lic": "CC BY-SA 2.0 kr",
      "url": "https://commons.wikimedia.org/wiki/File:Gungoguma_(roasted_sweet_potatoes)_2.jpg"
    },
    "그래놀라": {
      "t": "Vegan granola bowl (44302860265).jpg",
      "by": "Ella Olsson from Stockholm, Sweden",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Vegan_granola_bowl_(44302860265).jpg"
    },
    "그린티도넛": {
      "t": "Matcha Donut @ Andonand",
      "by": "jetalone",
      "lic": "CC BY 2.0",
      "url": "https://www.flickr.com/photos/92203585@N00/1956421205"
    },
    "글레이즈드도넛": {
      "t": "Glazed doughnut (1387303).jpg",
      "by": "Unknown authorUnknown author",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Glazed_doughnut_(1387303).jpg"
    },
    "까나페": {
      "t": "Canape tray.jpg",
      "by": "Gandydancer",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Canape_tray.jpg"
    },
    "깜빠뉴": {
      "t": "Boule de campagne 01.jpg",
      "by": "Zantastik",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Boule_de_campagne_01.jpg"
    },
    "꽈배기": {
      "t": "Kkwabaegi.jpg",
      "by": "쪼끄미**",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Kkwabaegi.jpg"
    },
    "꿀떡": {
      "t": "Korean.dessert-Tteok-Songpyeon-Kkultteok.01.jpg",
      "by": "by AndrewEick",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean.dessert-Tteok-Songpyeon-Kkultteok.01.jpg"
    },
    "꿀빵": {
      "t": "통영꿀빵-(1).jpg",
      "by": "Jocelyndurrey",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:%ED%86%B5%EC%98%81%EA%BF%80%EB%B9%B5-(1).jpg"
    },
    "녹차라떼": {
      "t": "Matcha tea latte with rosetta latte art.jpg",
      "by": "Irvan Ary Maulana",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Matcha_tea_latte_with_rosetta_latte_art.jpg"
    },
    "녹차빙수": {
      "t": "Korean shaved ice-Green tea bingsu-04.jpg",
      "by": "by keepark at Flickr",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean_shaved_ice-Green_tea_bingsu-04.jpg"
    },
    "녹차아이스크림": {
      "t": "Matcha ice cream 001.jpg",
      "by": "City Foodsters",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Matcha_ice_cream_001.jpg"
    },
    "녹차케이크": {
      "t": "Making matcha sponge cake at home 04.jpg",
      "by": "Peacearth",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Making_matcha_sponge_cake_at_home_04.jpg"
    },
    "다크초콜릿": {
      "t": "2020-02-23 02 24 15 A Ghirardelli Dark Chocolate Mint Square broken into two pieces in the Parkway Village section of Ewing Township, Mercer County, New Jersey.jpg",
      "by": "Famartin",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2020-02-23_02_24_15_A_Ghirardelli_Dark_Chocolate_Mint_Square_broken_into_two_pieces_in_the_Parkway_Village_section_of_Ewing_Township,_Mercer_County,_New_Jersey.jpg"
    },
    "단팥빵": {
      "t": "Anpan 001.jpg",
      "by": "Ocdp",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Anpan_001.jpg"
    },
    "당고": {
      "t": "Goma dango 002.jpg",
      "by": "Ocdp",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Goma_dango_002.jpg"
    },
    "당근케이크": {
      "t": "Top of Safeway Carrot Cake Slice (24172389914).jpg",
      "by": "Willis Lam",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Top_of_Safeway_Carrot_Cake_Slice_(24172389914).jpg"
    },
    "돌체라떼": {
      "t": "Starbucks Grande Iced Pumpkin Spice Latte.jpg",
      "by": "JimmyStardust",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Starbucks_Grande_Iced_Pumpkin_Spice_Latte.jpg"
    },
    "딸기라떼": {
      "t": "ITA — Region Trentino-Südtirol — Provinz Bozen–Südtirol — Bezirksgemeinschaft Vinschgau — Gemeinde Martell — Hintermartell 199 — (Erdbeermilch garniert) 2024-07-15 Mattes.jpg",
      "by": "User:Mateus2019",
      "lic": "CC BY 3.0 de",
      "url": "https://commons.wikimedia.org/wiki/File:ITA_%E2%80%94_Region_Trentino-S%C3%BCdtirol_%E2%80%94_Provinz_Bozen%E2%80%93S%C3%BCdtirol_%E2%80%94_Bezirksgemeinschaft_Vinschgau_%E2%80%94_Gemeinde_Martell_%E2%80%94_Hintermartell_199_%E2%80%94_(Erdbeermilch_garniert)_2024-07-15_Mattes.jpg"
    },
    "딸기바나나주스": {
      "t": "Strawberry and banana smoothie 1 (14084474069).jpg",
      "by": "Katie from UNITED STATES",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Strawberry_and_banana_smoothie_1_(14084474069).jpg"
    },
    "딸기빙수": {
      "t": "Strawberry bingsu 0a.jpg",
      "by": "CYAN",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Strawberry_bingsu_0a.jpg"
    },
    "딸기생크림케이크": {
      "t": "Shortcake slice.jpg",
      "by": "Shisma",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Shortcake_slice.jpg"
    },
    "딸기아이스크림": {
      "t": "Strawberry ice cream cone (5076899310).jpg",
      "by": "TheCulinaryGeek from Chicago, USA",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Strawberry_ice_cream_cone_(5076899310).jpg"
    },
    "딸기주스": {
      "t": "Glass of strawberry juice 20180815.jpg",
      "by": "Santeri Viinamäki",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Glass_of_strawberry_juice_20180815.jpg"
    },
    "딸기쿠키프라페": {
      "t": "Strawberry Delight Frappuccino.JPG",
      "by": "ja:User:Sanjo",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Strawberry_Delight_Frappuccino.JPG"
    },
    "딸기타르트": {
      "t": "Strawberry tart, 2015-06-06.jpg",
      "by": "Crisco 1492",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Strawberry_tart,_2015-06-06.jpg"
    },
    "딸기파르페": {
      "t": "Strawberry Sundae 02.jpg",
      "by": "Kritzolina",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Strawberry_Sundae_02.jpg"
    },
    "라즈베리도넛": {
      "t": "2019-03-01 10 21 32 A sugar-coated raspberry jelly doughnut in the Dulles section of Sterling, Loudoun County, Virginia.jpg",
      "by": "Famartin",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2019-03-01_10_21_32_A_sugar-coated_raspberry_jelly_doughnut_in_the_Dulles_section_of_Sterling,_Loudoun_County,_Virginia.jpg"
    },
    "라즈베리케이크": {
      "t": "Chocolate Cake & Raspberry (25271967935).jpg",
      "by": "Prayitno / Thank you for (12 millions +) view from Los Angeles, USA",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Chocolate_Cake_%26_Raspberry_(25271967935).jpg"
    },
    "레드벨벳케이크": {
      "t": "Red Velvet Cake Waldorf Astoria.jpg",
      "by": "Hennem08",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Red_Velvet_Cake_Waldorf_Astoria.jpg"
    },
    "레몬에이드": {
      "t": "Chanhmuoiglass.jpg",
      "by": "Flickr user: Front Studio ( https://www.flickr.com/photos/frontstudio/ )",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Chanhmuoiglass.jpg"
    },
    "레몬요구르트스무디": {
      "t": "Lemon With Mint Smoothie, Petra Restaurant, 2026 (02).jpg",
      "by": "Bahnfrend",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lemon_With_Mint_Smoothie,_Petra_Restaurant,_2026_(02).jpg"
    },
    "레몬케이크": {
      "t": "Lemon Cake - Slice",
      "by": "girlwparasol",
      "lic": "CC BY-NC 2.0",
      "url": "https://www.flickr.com/photos/88776252@N00/3781490189"
    },
    "레몬타르트": {
      "t": "Lemon tart (cropped).jpg",
      "by": "alpha",
      "lic": "CC BY 2.5",
      "url": "https://commons.wikimedia.org/wiki/File:Lemon_tart_(cropped).jpg"
    },
    "로투스도넛": {
      "t": "Biscoff Crème Donut - Stone Ground Donuts 2025-07-07.jpg",
      "by": "Andy Li",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Biscoff_Cr%C3%A8me_Donut_-_Stone_Ground_Donuts_2025-07-07.jpg"
    },
    "롤케이크": {
      "t": "Fresh strawberry roll cake - Ikigai Coffee 2024-03-31.jpg",
      "by": "Andy Li",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Fresh_strawberry_roll_cake_-_Ikigai_Coffee_2024-03-31.jpg"
    },
    "마늘빵": {
      "t": "Garlic Bread",
      "by": "mdid",
      "lic": "CC BY 2.0",
      "url": "https://www.flickr.com/photos/58246614@N00/3008052276"
    },
    "마들렌": {
      "t": "Madeleines de Commercy.jpg",
      "by": "myself (Bernard Leprêtre)",
      "lic": "CC BY-SA 2.5",
      "url": "https://commons.wikimedia.org/wiki/File:Madeleines_de_Commercy.jpg"
    },
    "마카다미아초콜릿": {
      "t": "Dry-roasted macadamia nuts covered with dark chocolate, made in Guam.jpg",
      "by": "Syced",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Dry-roasted_macadamia_nuts_covered_with_dark_chocolate,_made_in_Guam.jpg"
    },
    "마카롱": {
      "t": "Des macarons de chez Bouillet (mars 2023).jpg",
      "by": "Benoît Prieur",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Des_macarons_de_chez_Bouillet_(mars_2023).jpg"
    },
    "망고빙수": {
      "t": "Mango bingsu 0b.jpg",
      "by": "CYAN",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Mango_bingsu_0b.jpg"
    },
    "망고주스": {
      "t": "Mango juice at Agasi, Lajpat Nagar, Delhi (2025-10-04).jpg",
      "by": "Contrapunctus-1",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Mango_juice_at_Agasi,_Lajpat_Nagar,_Delhi_(2025-10-04).jpg"
    },
    "머랭쿠키": {
      "t": "Meringue cookies.jpg",
      "by": "Benjamin Ikuta",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Meringue_cookies.jpg"
    },
    "머핀": {
      "t": "Plain vanilla muffin in Tuntorp.jpg",
      "by": "W.carter",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Plain_vanilla_muffin_in_Tuntorp.jpg"
    },
    "메론빵": {
      "t": "Melonpan.jpg",
      "by": "Sakurai Midori",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Melonpan.jpg"
    },
    "메론소다": {
      "t": "Melon soda.jpg",
      "by": "totti（会話）",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Melon_soda.jpg"
    },
    "메론타르트": {
      "t": "DFC 4420 Colorful fruit tarts lined up and ready to be served - a tempting array of grapes strawberries and blueberries.jpg",
      "by": "PattayaPatrol",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:DFC_4420_Colorful_fruit_tarts_lined_up_and_ready_to_be_served_-_a_tempting_array_of_grapes_strawberries_and_blueberries.jpg"
    },
    "모닝빵": {
      "t": "Almtaler Zwieballen Mittermair Scharnstein-3374.jpg",
      "by": "Isiwal",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Almtaler_Zwieballen_Mittermair_Scharnstein-3374.jpg"
    },
    "모찌": {
      "t": "Daifuku 1.jpg",
      "by": "No machine-readable author provided. Lyzzy assumed (based on copyright claims).",
      "lic": "CC BY 2.5",
      "url": "https://commons.wikimedia.org/wiki/File:Daifuku_1.jpg"
    },
    "모카번": {
      "t": "Papparoti (11389667976).jpg",
      "by": "Krista",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Papparoti_(11389667976).jpg"
    },
    "몬테크리스토": {
      "t": "Monte Cristo Sandwich-1.jpg",
      "by": "Visitor7",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Monte_Cristo_Sandwich-1.jpg"
    },
    "몰티져스": {
      "t": "Maltesers-Pile-and-Split.jpg",
      "by": "Evan-Amos",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Maltesers-Pile-and-Split.jpg"
    },
    "몽블랑": {
      "t": "Mont-Blanc-cake.jpg",
      "by": "Suguri F",
      "lic": "CC BY-SA 2.5",
      "url": "https://commons.wikimedia.org/wiki/File:Mont-Blanc-cake.jpg"
    },
    "무지개떡": {
      "t": "Korean rice cake-Mujigae tteok-01.jpg",
      "by": "Korean_culture-Doljanchi-01.jpg: by lesterhead derivative work: Caspian blue",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean_rice_cake-Mujigae_tteok-01.jpg"
    },
    "민초아이스크림": {
      "t": "Mint chocolate chip ice cream from flower year bar.jpg",
      "by": "Peachyeung316",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Mint_chocolate_chip_ice_cream_from_flower_year_bar.jpg"
    },
    "민초프라페": {
      "t": "A Milkshake with Mint Chocolate.jpg",
      "by": "Peachyeung316",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:A_Milkshake_with_Mint_Chocolate.jpg"
    },
    "밀크쉐이크": {
      "t": "San Vicente, Milkshake, Palawan, Philippines.jpg",
      "by": "Vyacheslav Argenberg",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:San_Vicente,_Milkshake,_Palawan,_Philippines.jpg"
    },
    "밀크초콜릿": {
      "t": "HERSHEY'S Chocolate Bar Greatest Milk Chocolate.jpg",
      "by": "Kfarren23",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:HERSHEY%27S_Chocolate_Bar_Greatest_Milk_Chocolate.jpg"
    },
    "밀푀유": {
      "t": "Mille-feuille 20100916.jpg",
      "by": "Georges Seguin (Okki)",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Mille-feuille_20100916.jpg"
    },
    "바 아이스크림": {
      "t": "St. Pops Frozen Treat - Pear Rosemary Popsicle (22068097283).jpg",
      "by": "Tony Webster from San Francisco, California",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:St._Pops_Frozen_Treat_-_Pear_Rosemary_Popsicle_(22068097283).jpg"
    },
    "바게트": {
      "t": "Baguette mie.jpg",
      "by": "Popo le Chien",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Baguette_mie.jpg"
    },
    "바나나타르트": {
      "t": "Banana cream tart, September 2010 (4975271742).jpg",
      "by": "Dave Gammon from New York, United States",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Banana_cream_tart,_September_2010_(4975271742).jpg"
    },
    "바닐라라떼": {
      "t": "Caffe Latte cup.jpg",
      "by": "Maksym Kozlenko",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Caffe_Latte_cup.jpg"
    },
    "바닐라아이스크림": {
      "t": "Crumble and ice cream at Black Horse Inn, Nuthurst, West Sussex, England.jpg",
      "by": "Acabashi",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Crumble_and_ice_cream_at_Black_Horse_Inn,_Nuthurst,_West_Sussex,_England.jpg"
    },
    "바닐라크림도넛": {
      "t": "All Stars Donut Cream Filled Maple Bar Doughnut (37231019975).jpg",
      "by": "Willis Lam",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:All_Stars_Donut_Cream_Filled_Maple_Bar_Doughnut_(37231019975).jpg"
    },
    "버터떡": {
      "t": "Slices of butter mochi.jpg",
      "by": "RudolfSchreier",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Slices_of_butter_mochi.jpg"
    },
    "버터쿠키": {
      "t": "Kekse -- 2021 -- 9362.jpg",
      "by": "Dietmar Rabich",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Kekse_--_2021_--_9362.jpg"
    },
    "베이글": {
      "t": "Discarded bagels.jpg",
      "by": "Sachi Yoshitsugu",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Discarded_bagels.jpg"
    },
    "베이비슈": {
      "t": "Cream puffs.jpg",
      "by": "Fumikas Sagisavas",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Cream_puffs.jpg"
    },
    "복숭아타르트": {
      "t": "01 Peach and rosemary tart from Terra Breads.jpg",
      "by": "Ruth Hartnup",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:01_Peach_and_rosemary_tart_from_Terra_Breads.jpg"
    },
    "붕어빵": {
      "t": "Bungeoppang-01.jpg",
      "by": "Siqbal at en.wikipedia",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Bungeoppang-01.jpg"
    },
    "브라우니": {
      "t": "Chocolate brownies without table.jpg",
      "by": "",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Chocolate_brownies_without_table.jpg"
    },
    "블루레몬에이드": {
      "t": "2022-05-22 20 57 26 A glass of blue raspberry lemonade at the Applebee's along U.S. Route 1 (Brunswick Pike) in Lawrence Township, Mercer County, New Jersey.jpg",
      "by": "Famartin",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2022-05-22_20_57_26_A_glass_of_blue_raspberry_lemonade_at_the_Applebee%27s_along_U.S._Route_1_(Brunswick_Pike)_in_Lawrence_Township,_Mercer_County,_New_Jersey.jpg"
    },
    "블루베리빙수": {
      "t": "Blueberry bingsu 0a.jpg",
      "by": "CYAN",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Blueberry_bingsu_0a.jpg"
    },
    "블루베리아이스크림": {
      "t": "Blueberry Salted Caramel Ice Cream with Chocolate Freckles (36948898012).jpg",
      "by": "Joy",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Blueberry_Salted_Caramel_Ice_Cream_with_Chocolate_Freckles_(36948898012).jpg"
    },
    "블루베리케이크": {
      "t": "A-blueberry-cut-cake.jpg",
      "by": "些細な日常",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:A-blueberry-cut-cake.jpg"
    },
    "블루베리타르트": {
      "t": "Blueberry tart - ease 2025-08-29.jpg",
      "by": "Andy Li",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Blueberry_tart_-_ease_2025-08-29.jpg"
    },
    "빨미까레": {
      "t": "Palmier bowl.jpg",
      "by": "Shisma",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Palmier_bowl.jpg"
    },
    "뺑오쇼콜라": {
      "t": "Pain au chocolat Luc Viatour.jpg",
      "by": "Luc Viatour",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Pain_au_chocolat_Luc_Viatour.jpg"
    },
    "뻥튀기": {
      "t": "Ppeongtwigi 1.jpg",
      "by": "Hyeon-Jeong Suk",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ppeongtwigi_1.jpg"
    },
    "사탕": {
      "t": "HardCandy.jpg",
      "by": "Adam Zivner",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:HardCandy.jpg"
    },
    "생초콜릿": {
      "t": "Royce' Chocolate - Bangkok - 2018-11-05 (4).jpg",
      "by": "Bitterschoko",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Royce%27_Chocolate_-_Bangkok_-_2018-11-05_(4).jpg"
    },
    "생크림빵": {
      "t": "Cream pan 001.jpg",
      "by": "Ocdp",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Cream_pan_001.jpg"
    },
    "생크림와플": {
      "t": "Brussels waffle with whipped cream and tea.jpg",
      "by": "Sandratoont",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Brussels_waffle_with_whipped_cream_and_tea.jpg"
    },
    "샤베트": {
      "t": "Bowl of watermelon lime sorbet (4803357504).jpg",
      "by": "Vegan Feast Catering",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bowl_of_watermelon_lime_sorbet_(4803357504).jpg"
    },
    "샤인머스켓케이크": {
      "t": "Bundt Cake with Grapes 001.jpg",
      "by": "Katrin Morenz",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bundt_Cake_with_Grapes_001.jpg"
    },
    "소금빵": {
      "t": "Salt bread (sold at supermarkets in Otaru).jpg",
      "by": "User:逃亡者 (ja:利用者:逃亡者)",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Salt_bread_(sold_at_supermarkets_in_Otaru).jpg"
    },
    "소보로빵": {
      "t": "Soboro-ppang.jpg",
      "by": "Ptko",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Soboro-ppang.jpg"
    },
    "솜사탕아이스크림": {
      "t": "Helado de de menta y algodon de azucar.jpg",
      "by": "Photo.MarioVG",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Helado_de_de_menta_y_algodon_de_azucar.jpg"
    },
    "송편": {
      "t": "KOCIS songpyeon (4994899563).jpg",
      "by": "Korea.net / Korean Culture and Information Service",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:KOCIS_songpyeon_(4994899563).jpg"
    },
    "수박화채": {
      "t": "Subak-hwachae.jpg",
      "by": "Dr 방원장",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Subak-hwachae.jpg"
    },
    "수플레": {
      "t": "4 ingredient berry souffle.jpg",
      "by": "jules",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:4_ingredient_berry_souffle.jpg"
    },
    "술떡": {
      "t": "Sultteok.jpg",
      "by": "국립국어원",
      "lic": "CC BY-SA 2.0 kr",
      "url": "https://commons.wikimedia.org/wiki/File:Sultteok.jpg"
    },
    "숭늉": {
      "t": "Making sungnyung 4 sungnyung in dolsot.jpg",
      "by": "chomjong",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Making_sungnyung_4_sungnyung_in_dolsot.jpg"
    },
    "슈거딸기도넛": {
      "t": "Fat-Doughnut-Brooklyn-Strawberry-Frosted.jpg",
      "by": "Evan-Amos",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Fat-Doughnut-Brooklyn-Strawberry-Frosted.jpg"
    },
    "스모어딥": {
      "t": "Smore.jpg",
      "by": "Larry D. Moore",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Smore.jpg"
    },
    "스콘": {
      "t": "Lemon Scones (6849625315).jpg",
      "by": "Benson Kua from Toronto, Canada",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lemon_Scones_(6849625315).jpg"
    },
    "시나몬롤": {
      "t": "Rollo de canela (Cinnamon roll).jpg",
      "by": "Horacio Cambeiro",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Rollo_de_canela_(Cinnamon_roll).jpg"
    },
    "시루떡": {
      "t": "Korean rice cake-Sirutteok-01.jpg",
      "by": "kiyong2",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean_rice_cake-Sirutteok-01.jpg"
    },
    "식혜": {
      "t": "Korean rice punch-Sikhye-01A.jpg",
      "by": "by gliuoo",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean_rice_punch-Sikhye-01A.jpg"
    },
    "아몬드아이스크림": {
      "t": "Almond Raisin Ice Cream.jpg",
      "by": "Manjeshwari poet mysore",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Almond_Raisin_Ice_Cream.jpg"
    },
    "아몬드초콜릿": {
      "t": "Deliciously Ella chocolate-covered almonds.jpg",
      "by": "Mx. Granger",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Deliciously_Ella_chocolate-covered_almonds.jpg"
    },
    "아이스아메리카노": {
      "t": "Iced Coffee in Glass - Sunshine Coffee - Laramie Cafe (53838344552).jpg",
      "by": "Tony Webster",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Iced_Coffee_in_Glass_-_Sunshine_Coffee_-_Laramie_Cafe_(53838344552).jpg"
    },
    "아이스티": {
      "t": "Pitcher and glass of iced tea - Evan Swigart.jpg",
      "by": "Evan Swigart from Chicago, USA",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Pitcher_and_glass_of_iced_tea_-_Evan_Swigart.jpg"
    },
    "아인슈페너": {
      "t": "Hofzuckerbäcker Demel Frühstück 07.jpg",
      "by": "Geolina163",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Hofzuckerb%C3%A4cker_Demel_Fr%C3%BChst%C3%BCck_07.jpg"
    },
    "아포가토": {
      "t": "Affogato.JPG",
      "by": "VR38DETT",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Affogato.JPG"
    },
    "앙꼬절편": {
      "t": "Jeolpyeon 6.jpg",
      "by": "wizdata",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Jeolpyeon_6.jpg"
    },
    "앙버터": {
      "t": "Anko butter sandwich cross section.jpg",
      "by": "Jun Seita",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Anko_butter_sandwich_cross_section.jpg"
    },
    "애플파이": {
      "t": "Apple cake with vanilla ice cream 2.jpg",
      "by": "W.carter",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Apple_cake_with_vanilla_ice_cream_2.jpg"
    },
    "약과": {
      "t": "KOCIS yakgwa, honey cookies (4646996556).jpg",
      "by": "Korea.net / Korean Culture and Information Service",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:KOCIS_yakgwa,_honey_cookies_(4646996556).jpg"
    },
    "양갱": {
      "t": "Imo-yōkan 001.jpg",
      "by": "Ocdp",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Imo-y%C5%8Dkan_001.jpg"
    },
    "얼그레이밀크티": {
      "t": "Fresh Milk Tea 1.jpg",
      "by": "Gaurav Dhwaj Khadka",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Fresh_Milk_Tea_1.jpg"
    },
    "에스프레소": {
      "t": "Gray espresso cup with amaretto.jpg",
      "by": "Friedrich Haag",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Gray_espresso_cup_with_amaretto.jpg"
    },
    "오곡라떼": {
      "t": "Misu 1.jpg",
      "by": "Hyeon-Jeong Suk",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Misu_1.jpg"
    },
    "오레오빙수": {
      "t": "Oreo-bingsu and ttalgi-bingsu.jpg",
      "by": "Debbie Tingzon",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Oreo-bingsu_and_ttalgi-bingsu.jpg"
    },
    "오레오스무디": {
      "t": "Oreo milkshake - Creperie Doux Sourire 2025-05-03.jpg",
      "by": "Andy Li",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Oreo_milkshake_-_Creperie_Doux_Sourire_2025-05-03.jpg"
    },
    "오레오케이크": {
      "t": "Oreo cake for St. Patrick's Day at Safeway.jpg",
      "by": "Ser Amantio di Nicolao",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Oreo_cake_for_St._Patrick%27s_Day_at_Safeway.jpg"
    },
    "오렌지주스": {
      "t": "Orange juice 1 edit1.jpg",
      "by": "Agency of the United States Department of Agriculture Edited Version by: Arad",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Orange_juice_1_edit1.jpg"
    },
    "요거트아이스크림": {
      "t": "Frozen yogurt from Pedestrian zone, Ben Yehuda Street, Jerusalem.jpg",
      "by": "User:Mattes",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Frozen_yogurt_from_Pedestrian_zone,_Ben_Yehuda_Street,_Jerusalem.jpg"
    },
    "유과": {
      "t": "Hangwa 2.jpg",
      "by": "charleasema12",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Hangwa_2.jpg"
    },
    "유자타르트": {
      "t": "Yuzu Tart from Francois Payard Bakery",
      "by": "loustejskal.com",
      "lic": "CC BY 2.0",
      "url": "https://www.flickr.com/photos/63311602@N08/31675300481"
    },
    "인절미빙수": {
      "t": "Injeolmi bingsu 2.jpg",
      "by": "보노비야",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Injeolmi_bingsu_2.jpg"
    },
    "인절미토스트": {
      "t": "인절미토스트 (부산).jpg",
      "by": "허허 그림",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:%EC%9D%B8%EC%A0%88%EB%AF%B8%ED%86%A0%EC%8A%A4%ED%8A%B8_(%EB%B6%80%EC%82%B0).jpg"
    },
    "자몽주스": {
      "t": "Citrus paradisi (Grapefruit, pink) white bg.jpg",
      "by": "Citrus_paradisi_(Grapefruit,_pink).jpg: א (Aleph) derivative work: — raeky",
      "lic": "CC BY-SA 2.5",
      "url": "https://commons.wikimedia.org/wiki/File:Citrus_paradisi_(Grapefruit,_pink)_white_bg.jpg"
    },
    "자몽타르트": {
      "t": "Citrus meringue tart with berries.jpg",
      "by": "stu_spivack",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Citrus_meringue_tart_with_berries.jpg"
    },
    "전남친토스트": {
      "t": "Gilgeori toast 4.jpg",
      "by": "gildedgingerbread",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Gilgeori_toast_4.jpg"
    },
    "젤라또": {
      "t": "Delicious Gelato on display.jpg",
      "by": "EquipmentAndConcepts",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Delicious_Gelato_on_display.jpg"
    },
    "젤리": {
      "t": "Shameless Snacks gummy bears.jpg",
      "by": "Mx. Granger",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Shameless_Snacks_gummy_bears.jpg"
    },
    "진저브레드": {
      "t": "Chocolate covered gingerbread cookies 02.jpg",
      "by": "Kritzolina",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Chocolate_covered_gingerbread_cookies_02.jpg"
    },
    "찹쌀도넛": {
      "t": "Chapssal-doughnuts.jpg",
      "by": "Yskin",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Chapssal-doughnuts.jpg"
    },
    "찹쌀떡": {
      "t": "찹쌀떡 - Chapssaltteok.jpg",
      "by": "Debbie Tingzon",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:%EC%B0%B9%EC%8C%80%EB%96%A1_-_Chapssaltteok.jpg"
    },
    "청포도스무디": {
      "t": "Grape Spritzer \"Mocktail\" (20160909-AMS-LSC-9001).jpg",
      "by": "USDAgov",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Grape_Spritzer_%22Mocktail%22_(20160909-AMS-LSC-9001).jpg"
    },
    "청포도에이드": {
      "t": "Green grape juice.jpg",
      "by": "Fumikas Sagisavas",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Green_grape_juice.jpg"
    },
    "체리아이스크림": {
      "t": "Cherry ice cream cone.jpg",
      "by": "Jessica Rossi from Philadelphia",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Cherry_ice_cream_cone.jpg"
    },
    "체리타르트": {
      "t": "Cherry tart, 2009.jpg",
      "by": "Brianna Lehman",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Cherry_tart,_2009.jpg"
    },
    "첵스초코": {
      "t": "Chocolate Chex",
      "by": "theimpulsivebuy",
      "lic": "CC BY-SA 2.0",
      "url": "https://www.flickr.com/photos/27410581@N07/3975907255"
    },
    "초코빙수": {
      "t": "Chocolate bingsu 0a.jpg",
      "by": "CYAN",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Chocolate_bingsu_0a.jpg"
    },
    "초코소라빵": {
      "t": "Cornet chocolate from Roshen in wrapper.jpg",
      "by": "Ser Amantio di Nicolao",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Cornet_chocolate_from_Roshen_in_wrapper.jpg"
    },
    "초코스프링클도넛": {
      "t": "Dunkin-Donuts-Chocolate-Sprinkled.jpg",
      "by": "Evan-Amos",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Dunkin-Donuts-Chocolate-Sprinkled.jpg"
    },
    "초코케이크": {
      "t": "Piece of chocolate cake on a white plate decorated with chocolate sauce.jpg",
      "by": "Daria YakovlevaMinor edits made by Subsidiary account",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Piece_of_chocolate_cake_on_a_white_plate_decorated_with_chocolate_sauce.jpg"
    },
    "초코프라페": {
      "t": "Frappe - coffee milkshake with whipped cream and chocolate (KETO, LCHF, Low Carb, Gluten free, FIT) - 52774791604.jpg",
      "by": "Ewelina Podrez-Siama",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Frappe_-_coffee_milkshake_with_whipped_cream_and_chocolate_(KETO,_LCHF,_Low_Carb,_Gluten_free,_FIT)_-_52774791604.jpg"
    },
    "초콜릿아이스크림": {
      "t": "Sweet Scoops Ice Cream - July 2023 - Sarah Stierch.jpg",
      "by": "Missvain",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Sweet_Scoops_Ice_Cream_-_July_2023_-_Sarah_Stierch.jpg"
    },
    "츄러스": {
      "t": "Churros en vasos en Londres - A Taste of Spain.jpg",
      "by": "Garry Knight from London, England",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Churros_en_vasos_en_Londres_-_A_Taste_of_Spain.jpg"
    },
    "치아바타": {
      "t": "Ciabatta cut.JPG",
      "by": "Vincent Talleu",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ciabatta_cut.JPG"
    },
    "치즈빙수": {
      "t": "Cheese Bingsu , 치즈빙수.JPG",
      "by": "Db9023",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Cheese_Bingsu_,_%EC%B9%98%EC%A6%88%EB%B9%99%EC%88%98.JPG"
    },
    "카놀리": {
      "t": "Cannoli in a box.jpg",
      "by": "Quinn Dombrowski from Berkeley, USA",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Cannoli_in_a_box.jpg"
    },
    "카라멜마끼아토": {
      "t": "Caramel Latte Macchiato.jpg",
      "by": "Theactivistuk",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Caramel_Latte_Macchiato.jpg"
    },
    "카라멜초콜릿": {
      "t": "Milky-Way-Simply-Caramel-Split.jpg",
      "by": "Evan-Amos",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Milky-Way-Simply-Caramel-Split.jpg"
    },
    "카스테라": {
      "t": "Castella,made in nagasaki-city,japan.JPG",
      "by": "katorisi",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Castella,made_in_nagasaki-city,japan.JPG"
    },
    "카야토스트": {
      "t": "Kaya toast dip into soft boiled egg.jpg",
      "by": "Pinklily08",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Kaya_toast_dip_into_soft_boiled_egg.jpg"
    },
    "카페라떼": {
      "t": "Latte - Garden Café Brighton 2023-12-30.jpg",
      "by": "Andy Li",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Latte_-_Garden_Caf%C3%A9_Brighton_2023-12-30.jpg"
    },
    "카페모카": {
      "t": "Mocha coffee.jpg",
      "by": "Ernst Vikne",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Mocha_coffee.jpg"
    },
    "카푸치노": {
      "t": "Cappuccino and cookie.jpg",
      "by": "TricksterWildcat",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Cappuccino_and_cookie.jpg"
    },
    "커피아이스크림": {
      "t": "Ice Cream Trio @ Maid of Auckland Hotel, Edwardstown 20250314-124805.jpg",
      "by": "RegionVisitor90",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Ice_Cream_Trio_@_Maid_of_Auckland_Hotel,_Edwardstown_20250314-124805.jpg"
    },
    "컵케이크": {
      "t": "Chocolate cupcakes.jpg",
      "by": "Pamela from DC Metro",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Chocolate_cupcakes.jpg"
    },
    "코코넛초콜릿": {
      "t": "Bounty-Split.jpg",
      "by": "Evan-Amos",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Bounty-Split.jpg"
    },
    "코코볼": {
      "t": "2020-05-03 10 07 38 A sample of General Mills Cocoa Puffs cereal in the Franklin Farm section of Oak Hill, Fairfax County, Virginia.jpg",
      "by": "Famartin",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2020-05-03_10_07_38_A_sample_of_General_Mills_Cocoa_Puffs_cereal_in_the_Franklin_Farm_section_of_Oak_Hill,_Fairfax_County,_Virginia.jpg"
    },
    "콘아이스크림": {
      "t": "Ice cream cone with spoon.jpg",
      "by": "Thegreatmutata",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Ice_cream_cone_with_spoon.jpg"
    },
    "콘푸로스트": {
      "t": "Frosted flakes with milk.jpg",
      "by": "Larry D. Moore",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Frosted_flakes_with_milk.jpg"
    },
    "크래커": {
      "t": "Krupuk Palembang.jpg",
      "by": "Indonesiagood",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Krupuk_Palembang.jpg"
    },
    "크런치초콜릿": {
      "t": "Nestle-crunch-broken.jpg",
      "by": "Evan-amos",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Nestle-crunch-broken.jpg"
    },
    "크레이프케이크": {
      "t": "Mille crêpe.jpg",
      "by": "Laitr Keiows",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Mille_cr%C3%AApe.jpg"
    },
    "크레페": {
      "t": "Crepes dsc07085.jpg",
      "by": "David Monniaux",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Crepes_dsc07085.jpg"
    },
    "크로플": {
      "t": "Croffle 1.jpg",
      "by": "Scudsvlad",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Croffle_1.jpg"
    },
    "크루아상": {
      "t": "Croissants au beurre (18953292873).jpg",
      "by": "Herry Wibisono (herryway)",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Croissants_au_beurre_(18953292873).jpg"
    },
    "크림브륄레": {
      "t": "Crème brûlée w. whipped cream.jpg",
      "by": "Lindsey40186",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Cr%C3%A8me_br%C3%BBl%C3%A9e_w._whipped_cream.jpg"
    },
    "크림치즈빵": {
      "t": "Korean cream cheese garlic bread.jpg",
      "by": "Asecretfanfare",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean_cream_cheese_garlic_bread.jpg"
    },
    "타로버블티": {
      "t": "Drink tray boba.jpg",
      "by": "EmDashUser002",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Drink_tray_boba.jpg"
    },
    "토스트": {
      "t": "Gilgeori toast 4.jpg",
      "by": "gildedgingerbread",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Gilgeori_toast_4.jpg"
    },
    "티라미수": {
      "t": "Dolce Tiramisù monoporzione.jpg",
      "by": "Anna.Massini",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Dolce_Tiramis%C3%B9_monoporzione.jpg"
    },
    "티라미수빙수": {
      "t": "Bingsu 2.jpg",
      "by": "국립국어원",
      "lic": "CC BY-SA 2.0 kr",
      "url": "https://commons.wikimedia.org/wiki/File:Bingsu_2.jpg"
    },
    "팝콘": {
      "t": "Bowl of Popcorn (Unsplash).jpg",
      "by": "Alex Munsell alexmunsell",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Bowl_of_Popcorn_(Unsplash).jpg"
    },
    "팥빙수": {
      "t": "Korean shaved ice-Patbingsu-10B.jpg",
      "by": "by magicinprogress at Flickr",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean_shaved_ice-Patbingsu-10B.jpg"
    },
    "페레로로쉐": {
      "t": "2023 Ferrero Rocher (3).jpg",
      "by": "Jacek Halicki",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2023_Ferrero_Rocher_(3).jpg"
    },
    "페스츄리": {
      "t": "Display case in a Chinese bakery.jpg",
      "by": "stuart_spivack",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Display_case_in_a_Chinese_bakery.jpg"
    },
    "포도주스": {
      "t": "Glass of grape juice.jpeg",
      "by": "Oyp",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Glass_of_grape_juice.jpeg"
    },
    "포춘쿠키": {
      "t": "Fortune cookie broken 20040628 223252 1.jpg",
      "by": "User Lorax on en.wikipedia",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Fortune_cookie_broken_20040628_223252_1.jpg"
    },
    "푸딩": {
      "t": "Homemade Flan.jpg",
      "by": "Cary Bass",
      "lic": "CC BY-SA 2.5",
      "url": "https://commons.wikimedia.org/wiki/File:Homemade_Flan.jpg"
    },
    "푸딩젤리": {
      "t": "Cup jelly 80C(grape).jpg",
      "by": "麦茶亭しげちー",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Cup_jelly_80C(grape).jpg"
    },
    "프레첼": {
      "t": "Pretzels🎀🥨.jpg",
      "by": "Fumikas Sagisavas",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Pretzels%F0%9F%8E%80%F0%9F%A5%A8.jpg"
    },
    "피넛버터샌드위치": {
      "t": "Peanut-Butter-Jelly-Sandwich.jpg",
      "by": "Evan-Amos",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Peanut-Butter-Jelly-Sandwich.jpg"
    },
    "피스타치오아이스크림": {
      "t": "Korean aromatic rice & pistachio gelato.jpg",
      "by": "lazy fri13th",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean_aromatic_rice_%26_pistachio_gelato.jpg"
    },
    "피자빵": {
      "t": "2023-02-18 Pizzabrötchen in Tauberbischofsheim.jpg",
      "by": "Triplec85",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2023-02-18_Pizzabr%C3%B6tchen_in_Tauberbischofsheim.jpg"
    },
    "허니브레드": {
      "t": "Fake food of honey toast, at Pasela (2016-04-30).jpg",
      "by": "Lombroso",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Fake_food_of_honey_toast,_at_Pasela_(2016-04-30).jpg"
    },
    "호두과자": {
      "t": "Hodugwaja.jpg",
      "by": "parkyang1021",
      "lic": "CC BY 2.0 kr",
      "url": "https://commons.wikimedia.org/wiki/File:Hodugwaja.jpg"
    },
    "호두파이": {
      "t": "Pecan pie, November 2010.jpg",
      "by": "Joe Hakim",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Pecan_pie,_November_2010.jpg"
    },
    "호떡": {
      "t": "Korean snack-Hotteok-01.jpg",
      "by": "by yearofeats",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Korean_snack-Hotteok-01.jpg"
    },
    "화과자": {
      "t": "Wagashi and matcha by Noriko Jazayeri 2025-05-18.jpg",
      "by": "Andy Li",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Wagashi_and_matcha_by_Noriko_Jazayeri_2025-05-18.jpg"
    },
    "화이트초콜릿": {
      "t": "Rocky Mountain chocolates.jpg",
      "by": "Wilfredo Rodríguez (Wilfredor)",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Rocky_Mountain_chocolates.jpg"
    },
    "후루트링시리얼": {
      "t": "Froot-Loops-Cereal-Bowl.jpg",
      "by": "Evan-Amos",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Froot-Loops-Cereal-Bowl.jpg"
    },
    "휘낭시에": {
      "t": "Chocolate financier.jpg",
      "by": "Syced",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Chocolate_financier.jpg"
    },
    "흑당버블티": {
      "t": "Brown sugar boba tea at Boba Heaven, downtown Evanston, IL.jpg",
      "by": "~delta",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Brown_sugar_boba_tea_at_Boba_Heaven,_downtown_Evanston,_IL.jpg"
    },
    "흑임자빙수": {
      "t": "Black Sesame Bingsu Terrytown LA.JPG",
      "by": "Infrogmation of New Orleans",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Black_Sesame_Bingsu_Terrytown_LA.JPG"
    }
  },
  "ramen": {
    "농심 신라면": {
      "t": "Bowl of Shin Ramyun",
      "by": "camknows",
      "lic": "CC BY-NC-SA 2.0",
      "url": "https://www.flickr.com/photos/13101664@N03/4441140937"
    },
    "농심 안성탕면": {
      "t": "안성탕면 (Ansungtangmyun)",
      "by": "debbietingzon",
      "lic": "CC BY 2.0",
      "url": "https://www.flickr.com/photos/32031278@N03/9265601698"
    },
    "라면볶이": {
      "t": "Rabokki - Pocha Bar and Grill, Carnegie",
      "by": "avlxyz",
      "lic": "CC BY-NC 2.0",
      "url": "https://www.flickr.com/photos/10559879@N00/16631803964"
    },
    "삼양 삼양라면": {
      "t": "Samyang Instant Noodles",
      "by": "ffuentes",
      "lic": "CC BY 2.0",
      "url": "https://www.flickr.com/photos/86598279@N00/5562934685"
    },
    "오뚜기 김치라면": {
      "t": "아침식사: 김치 라면 (Breakfast: Kimchi Ramen)",
      "by": "debbietingzon",
      "lic": "CC BY 2.0",
      "url": "https://www.flickr.com/photos/32031278@N03/12871235154"
    },
    "팔도 도시락": {
      "t": "Dosirac",
      "by": "hey skinny",
      "lic": "CC BY-NC 2.0",
      "url": "https://www.flickr.com/photos/70849827@N00/1076575492"
    },
    "팔도 왕뚜껑": {
      "t": "Paldo Wang Tukong 01.jpg",
      "by": "Exj",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Paldo_Wang_Tukong_01.jpg"
    },
    "농심 육개장사발면": {
      "t": "Nongshim Yukejang Bowl Noodle Soup 20201111 002.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Nongshim_Yukejang_Bowl_Noodle_Soup_20201111_002.jpg"
    },
    "삼양 불닭볶음면": {
      "t": "Buldak Ramen 20210114 002.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Buldak_Ramen_20210114_002.jpg"
    },
    "농심 얼큰한너구리": {
      "t": "Nongshim Neoguri 20201112 002.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Nongshim_Neoguri_20201112_002.jpg"
    },
    "농심 올리브짜파게티": {
      "t": "Nongshim Chapagetti 20201120 003.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Nongshim_Chapagetti_20201120_003.jpg"
    },
    "팔도 비빔면": {
      "t": "Paldo Bibim men 20201123 002.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Paldo_Bibim_men_20201123_002.jpg"
    },
    "오뚜기 진라면": {
      "t": "Jin Ramen (mild) 20210731 002.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Jin_Ramen_%28mild%29_20210731_002.jpg"
    },
    "오뚜기 참깨라면": {
      "t": "Sesame Ramen (Ottogi) 20210908 002.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Sesame_Ramen_%28Ottogi%29_20210908_002.jpg"
    },
    "농심 튀김우동큰사발": {
      "t": "Tempura Udon Big Bowl (Nongshim) 20210626 002.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Tempura_Udon_Big_Bowl_%28Nongshim%29_20210626_002.jpg"
    },
    "농심 신라면 블랙": {
      "t": "Nongshim Shin Ramyun black 20201123 002.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Nongshim_Shin_Ramyun_black_20201123_002.jpg"
    },
    "오뚜기 열라면": {
      "t": "Yeul Ramen 20210817 002.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Yeul_Ramen_20210817_002.jpg"
    },
    "오뚜기 진짬뽕": {
      "t": "Ottugi jinjjambbong 20201112 002.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ottugi_jinjjambbong_20201112_002.jpg"
    },
    "농심 사리곰탕면": {
      "t": "Sarigomtangmyun 20201128 003.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Sarigomtangmyun_20201128_003.jpg"
    },
    "농심 멸치칼국수": {
      "t": "Nongshim Anchovy Kal Guk Soo 20201211 002.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Nongshim_Anchovy_Kal_Guk_Soo_20201211_002.jpg"
    },
    "오뚜기 오동통면": {
      "t": "Odongtong Ramen 20210905 002.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Odongtong_Ramen_20210905_002.jpg"
    },
    "팔도 틈새라면": {
      "t": "Teum-Sae Ramen (Paldo) 20210817 002.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Teum-Sae_Ramen_%28Paldo%29_20210817_002.jpg"
    },
    "농심 짜왕": {
      "t": "Nongshim zha wang 20201024 003.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Nongshim_zha_wang_20201024_003.jpg"
    },
    "농심 무파마탕면": {
      "t": "Nongshim Mupama Tangmyun 20210107 002.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Nongshim_Mupama_Tangmyun_20210107_002.jpg"
    },
    "농심 사천요리짜파게티": {
      "t": "Nongshim Sacheon Chapagetti 20210105 002.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Nongshim_Sacheon_Chapagetti_20210105_002.jpg"
    },
    "농심 오징어짬뽕": {
      "t": "Squid Champong ramyun 20210114 002.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Squid_Champong_ramyun_20210114_002.jpg"
    },
    "농심 메밀소바": {
      "t": "Soba Noodles (Nongshim) 20210610 002.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Soba_Noodles_%28Nongshim%29_20210610_002.jpg"
    },
    "삼양 맛있는라면": {
      "t": "Assorted Vegetable Ramen (Samyang) 20210825 002.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Assorted_Vegetable_Ramen_%28Samyang%29_20210825_002.jpg"
    },
    "농심 둥지냉면": {
      "t": "Doongji Cold Noodles 20210817 002.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Doongji_Cold_Noodles_20210817_002.jpg"
    },
    "팔도 꼬꼬면": {
      "t": "King Cup Kokomen (Chicken Flavor) 20210627 002.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:King_Cup_Kokomen_%28Chicken_Flavor%29_20210627_002.jpg"
    },
    "삼양 나가사끼짬뽕": {
      "t": "Nagasaki Champong (Samyang) 20210827 002.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Nagasaki_Champong_%28Samyang%29_20210827_002.jpg"
    },
    "삼양 올리브짜짜로니": {
      "t": "Samyangfoods Chacharoni 20201103 002.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Samyangfoods_Chacharoni_20201103_002.jpg"
    },
    "오뚜기 카레라면": {
      "t": "Ottogi Curry noodle 20210908 002.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ottogi_Curry_noodle_20210908_002.jpg"
    },
    "삼양 쇠고기면": {
      "t": "Sogokimyun (Samyang) 20210827 002.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Sogokimyun_%28Samyang%29_20210827_002.jpg"
    },
    "농심 후루룩 국수": {
      "t": "Nongshim Hooroorook Noodles 20210827 003.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Nongshim_Hooroorook_Noodles_20210827_003.jpg"
    },
    "삼양 수타면": {
      "t": "Sutah Ramen (Samyang) 20210827 002.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Sutah_Ramen_%28Samyang%29_20210827_002.jpg"
    }
  },
  "supercar": {
    "1969 포드 머스텡": {
      "t": "Leimershof 7. US-Car-Treffen Ford Mustang Boss 429-20230909-RM-170329.jpg",
      "by": "Ermell",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Leimershof_7._US-Car-Treffen_Ford_Mustang_Boss_429-20230909-RM-170329.jpg"
    },
    "1969 포드 머스텡 마하 1 ( 존윅 )": {
      "t": "1969 Ford Mustang Mach I, Blenheim Classics Auto Show, Blenheim, Ontario, 2025-06-21 02.jpg",
      "by": "Crisco 1492",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:1969_Ford_Mustang_Mach_I,_Blenheim_Classics_Auto_Show,_Blenheim,_Ontario,_2025-06-21_02.jpg"
    },
    "1969 포드 머스텡 보스 429": {
      "t": "Leimershof 7. US-Car-Treffen Ford Mustang Boss 429-20230909-RM-170329.jpg",
      "by": "Ermell",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Leimershof_7._US-Car-Treffen_Ford_Mustang_Boss_429-20230909-RM-170329.jpg"
    },
    "2012 람보르기니 아벤타도르": {
      "t": "Lamborghini Aventador LP 700-4 Roadster (50863005516).jpg",
      "by": "Alexandre Prevot from Nancy, France",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Aventador_LP_700-4_Roadster_(50863005516).jpg"
    },
    "2012 람보르기니 아벤타도르 J": {
      "t": "Lamborghini Aventador - Flickr - J.Smith831.jpg",
      "by": "J.Smith831",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Aventador_-_Flickr_-_J.Smith831.jpg"
    },
    "2012 롤스로이스 팬텀": {
      "t": "Rolls Royce Phantom Phantom Series I - Flickr - FaceMePLS.jpg",
      "by": "FaceMePLS from The Hague, The Netherlands",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Rolls_Royce_Phantom_Phantom_Series_I_-_Flickr_-_FaceMePLS.jpg"
    },
    "2014 람보르기니 베네노 로드스터": {
      "t": "Lamborghini Asterion Concept 20170101 175758.jpg",
      "by": "MB-one",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Asterion_Concept_20170101_175758.jpg"
    },
    "2017 롤스로이스 팬텀": {
      "t": "Rolls-Royce Phantom, IAA 2017, Frankfurt (1Y7A1733).jpg",
      "by": "MB-one",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Rolls-Royce_Phantom,_IAA_2017,_Frankfurt_(1Y7A1733).jpg"
    },
    "2018 SSC 투아트라 컨셉트": {
      "t": "2019 SSC Tuatara at Pebble Beach Press Conference.jpg",
      "by": "SSCNA",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2019_SSC_Tuatara_at_Pebble_Beach_Press_Conference.jpg"
    },
    "2019 람보르기니 우라칸 GT3 에보": {
      "t": "Miguel Ramos, Barwell Motorsport Lamborghini Huracan GT3 Evo, 2019.jpg",
      "by": "Interceptor73",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Miguel_Ramos,_Barwell_Motorsport_Lamborghini_Huracan_GT3_Evo,_2019.jpg"
    },
    "2019 롤스로이스 고스트 블랙뱃지": {
      "t": "2019 Rolls-Royce Ghost Zenith.jpg",
      "by": "Vauxford",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2019_Rolls-Royce_Ghost_Zenith.jpg"
    },
    "2019 롤스로이스 레이스 블랙뱃지": {
      "t": "Rolls-Royce Wraith Genf 2019 1Y7A5147.jpg",
      "by": "Alexander Migl",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Rolls-Royce_Wraith_Genf_2019_1Y7A5147.jpg"
    },
    "2019 쉐보레 콜벳 C7 ZR1 컨버터블": {
      "t": "2019 Chevrolet Corvette C7 ZR1 LC24.jpg",
      "by": "MrWalkr",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2019_Chevrolet_Corvette_C7_ZR1_LC24.jpg"
    },
    "2020 람보르기니 우라칸 에보 노비텍": {
      "t": "Erik Mayrink - Lamborghini 2020.png",
      "by": "KKRacing",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Erik_Mayrink_-_Lamborghini_2020.png"
    },
    "2020 벤츠 AMG GT 블랙시리즈": {
      "t": "2020 Mercedes-AMG GT Edition 476 SCD 24.jpg",
      "by": "MrWalkr",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2020_Mercedes-AMG_GT_Edition_476_SCD_24.jpg"
    },
    "2020 벤틀리 컨티넨탈 GTC 스타테크": {
      "t": "2020 Bentley Continental GTC HCC23.jpg",
      "by": "MrWalkr",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2020_Bentley_Continental_GTC_HCC23.jpg"
    },
    "2020 아스파크 아울": {
      "t": "Aspark Owl Back IMG 0333.jpg",
      "by": "Alexander Migl",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Aspark_Owl_Back_IMG_0333.jpg"
    },
    "2020 아우디 R8 디세니움 에디션": {
      "t": "Audi-R8-V10-Front.jpg",
      "by": "1994McLarenF1",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Audi-R8-V10-Front.jpg"
    },
    "2020 코닉세그 제메라": {
      "t": "2020 Koenigsegg Gemera 2.0.jpg",
      "by": "Liam Walker",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2020_Koenigsegg_Gemera_2.0.jpg"
    },
    "2021 람보르기니 우라칸 에보 RWD 노비텍": {
      "t": "Lamborghini Countach LPI 800-4 IMG 8019.jpg",
      "by": "Alexander-93",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Countach_LPI_800-4_IMG_8019.jpg"
    },
    "2021 람보르기니 우루스 그래피트 캡슐": {
      "t": "2021 Lamborghini Urus UR11 USS FOS21.jpg",
      "by": "MrWalkr",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2021_Lamborghini_Urus_UR11_USS_FOS21.jpg"
    },
    "2021 벤츠 AMG GT 로드스터 스텔스 에디션": {
      "t": "Mercedes-AMG R190 GT R Roadster Speedlegend IAA 2021 1X7A0126.jpg",
      "by": "Alexander Migl",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_R190_GT_R_Roadster_Speedlegend_IAA_2021_1X7A0126.jpg"
    },
    "2021 아우디 R8 그린헬 에디션": {
      "t": "Audi R8 C, Bj. 1999 (museum mobile 2013-09-03).JPG",
      "by": "Lothar Spurzem",
      "lic": "CC BY-SA 2.0 de",
      "url": "https://commons.wikimedia.org/wiki/File:Audi_R8_C,_Bj._1999_(museum_mobile_2013-09-03).JPG"
    },
    "2021 페라리 F8 트리뷰토 노비텍": {
      "t": "Ferrari Portofino M IMG 4351.jpg",
      "by": "Alexander Migl",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ferrari_Portofino_M_IMG_4351.jpg"
    },
    "2023 벤츠 AMG 원": {
      "t": "Mercedes-AMG One, EMS 2024, Essen (P1032097).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_One,_EMS_2024,_Essen_(P1032097).jpg"
    },
    "2023 쉐보레 콜벳 스팅레이 70주년 기념모델": {
      "t": "70 chevelle 73 vette 6-10-23.png",
      "by": "Captainpisslord",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:70_chevelle_73_vette_6-10-23.png"
    },
    "W 모터스 라이칸 하이퍼스포츠": {
      "t": "Lykan HyperSport (17674415112).jpg",
      "by": "emperornie",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lykan_HyperSport_(17674415112).jpg"
    },
    "W 모터스 페니어 슈퍼 스포트": {
      "t": "Geneva International Motor Show 2018, Le Grand-Saconnex (1X7A1581).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Geneva_International_Motor_Show_2018,_Le_Grand-Saconnex_(1X7A1581).jpg"
    },
    "기아 봉고 단거리 다연장로켓 탑재형": {
      "t": "Kia Bongo Dobong Driving Test.jpg",
      "by": "Ox1997cow",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Kia_Bongo_Dobong_Driving_Test.jpg"
    },
    "나사 하이페리온 XP-1": {
      "t": "DSCF1404 (52536293536).jpg",
      "by": "Stacy Sheff from Los Angeles, USA",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:DSCF1404_(52536293536).jpg"
    },
    "노비텍 람보르기니 아벤타도르 SVJ": {
      "t": "Osaka Auto Messe 2020 (18) - NOVITEC Lamborghini Urus.jpg",
      "by": "Tokumeigakarinoaoshima",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Osaka_Auto_Messe_2020_(18)_-_NOVITEC_Lamborghini_Urus.jpg"
    },
    "노비텍 람보르기니 우라칸 STO": {
      "t": "Osaka Auto Messe 2020 (18) - NOVITEC Lamborghini Urus.jpg",
      "by": "Tokumeigakarinoaoshima",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Osaka_Auto_Messe_2020_(18)_-_NOVITEC_Lamborghini_Urus.jpg"
    },
    "노비텍 람보르기니 우라칸 퍼포만테": {
      "t": "Osaka Auto Messe 2020 (18) - NOVITEC Lamborghini Urus.jpg",
      "by": "Tokumeigakarinoaoshima",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Osaka_Auto_Messe_2020_(18)_-_NOVITEC_Lamborghini_Urus.jpg"
    },
    "노비텍 맥라렌 570S 스파이더": {
      "t": "McLaren ABA-P14S 720S Coupe (NOVITEC 720S N-LARGO 1of15) (Ent No.20603) (24021012382).jpg",
      "by": "先従隗始",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_ABA-P14S_720S_Coupe_(NOVITEC_720S_N-LARGO_1of15)_(Ent_No.20603)_(24021012382).jpg"
    },
    "노비텍 맥라렌 600LT": {
      "t": "McLaren ABA-P14S 720S Coupe (NOVITEC 720S N-LARGO 1of15) (Ent No.20603) (24021012382).jpg",
      "by": "先従隗始",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_ABA-P14S_720S_Coupe_(NOVITEC_720S_N-LARGO_1of15)_(Ent_No.20603)_(24021012382).jpg"
    },
    "노비텍 맥라렌 620R": {
      "t": "McLaren ABA-P14S 720S Coupe (NOVITEC 720S N-LARGO 1of15) (Ent No.20603) (24021012382).jpg",
      "by": "先従隗始",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_ABA-P14S_720S_Coupe_(NOVITEC_720S_N-LARGO_1of15)_(Ent_No.20603)_(24021012382).jpg"
    },
    "노비텍 맥라렌 720S": {
      "t": "McLaren 720S Novitec (55205454799).jpg",
      "by": "Alexandre Prevot from Nancy, France",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_720S_Novitec_(55205454799).jpg"
    },
    "노비텍 맥라렌 720S 스파이더": {
      "t": "Osaka Auto Messe 2022 (358) - NOVITEC McLaren 720S N-Largo spider.jpg",
      "by": "Tokumeigakarinoaoshima",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Osaka_Auto_Messe_2022_(358)_-_NOVITEC_McLaren_720S_N-Largo_spider.jpg"
    },
    "노비텍 맥라렌 765LT": {
      "t": "McLaren ABA-P14S 720S Coupe (NOVITEC 720S N-LARGO 1of15) (Ent No.20603) (24021012382).jpg",
      "by": "先従隗始",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_ABA-P14S_720S_Coupe_(NOVITEC_720S_N-LARGO_1of15)_(Ent_No.20603)_(24021012382).jpg"
    },
    "노비텍 맥라렌 GT": {
      "t": "McLaren ABA-P14S 720S Coupe (NOVITEC 720S N-LARGO 1of15) (Ent No.20603) (24021012382).jpg",
      "by": "先従隗始",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_ABA-P14S_720S_Coupe_(NOVITEC_720S_N-LARGO_1of15)_(Ent_No.20603)_(24021012382).jpg"
    },
    "노비텍 맥라렌 세나": {
      "t": "Mclaren senna - Novitec Group Headquarters.jpg",
      "by": "Apinkduck",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Mclaren_senna_-_Novitec_Group_Headquarters.jpg"
    },
    "노비텍 토라도 아벤타도르": {
      "t": "Lamborghini ABA-47L539 Aventador LP 700-4 Roadster (24021012362).jpg",
      "by": "先従隗始",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_ABA-47L539_Aventador_LP_700-4_Roadster_(24021012362).jpg"
    },
    "노비텍 페라리 488 피스타": {
      "t": "Novitec Ferrari F430 AME.jpg",
      "by": "Thomas doerfer",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Novitec_Ferrari_F430_AME.jpg"
    },
    "노비텍 페라리 812 N 라고": {
      "t": "Osaka Auto Messe 2020 (19) - NOVITEC Ferrari 812 Superfast N-LARGO.jpg",
      "by": "Tokumeigakarinoaoshima",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Osaka_Auto_Messe_2020_(19)_-_NOVITEC_Ferrari_812_Superfast_N-LARGO.jpg"
    },
    "노비텍 페라리 F8 트리뷰토 N 라고": {
      "t": "Osaka Auto Messe 2022 (356) - NOVITEC F8 N-Largo 1 of 15.jpg",
      "by": "Tokumeigakarinoaoshima",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Osaka_Auto_Messe_2022_(356)_-_NOVITEC_F8_N-Largo_1_of_15.jpg"
    },
    "노비텍 페라리 SF90 스트라달레": {
      "t": "Novitec Ferrari F430 AME.jpg",
      "by": "Thomas doerfer",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Novitec_Ferrari_F430_AME.jpg"
    },
    "데빌 16": {
      "t": "Devel-sixteen.jpg",
      "by": "Kalashae",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Devel-sixteen.jpg"
    },
    "람보르기니 SC18": {
      "t": "2019 Lamborghini SC18 Alston FOS19.jpg",
      "by": "MrWalkr",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2019_Lamborghini_SC18_Alston_FOS19.jpg"
    },
    "람보르기니 SC20": {
      "t": "Lamborghini Aventador, BAS 24, Brussels (P1170470).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Aventador,_BAS_24,_Brussels_(P1170470).jpg"
    },
    "람보르기니 람보 V12 비전 그란투리스모": {
      "t": "Lamborghini Lambo V12 Vision Gran Turismo GIMS 2024 1X7A2041.jpg",
      "by": "Alexander-93",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Lambo_V12_Vision_Gran_Turismo_GIMS_2024_1X7A2041.jpg"
    },
    "람보르기니 레벤톤": {
      "t": "Lamborghini Reventon IAA 2009.JPG",
      "by": "Bobleponge31",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Reventon_IAA_2009.JPG"
    },
    "람보르기니 레부엘토": {
      "t": "Lamborghini Revuelto DSC 6987.jpg",
      "by": "Alexander Migl",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Revuelto_DSC_6987.jpg"
    },
    "람보르기니 레부엘토 아레나": {
      "t": "Lamborghini Revuelto DSC 6985.jpg",
      "by": "Alexander Migl",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Revuelto_DSC_6985.jpg"
    },
    "람보르기니 무르시엘라고 LP670-4 SV": {
      "t": "Black Lamborghini Murcielago LP670-4 SV (Ank Kumar) 02.jpg",
      "by": "Ank Kumar",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Black_Lamborghini_Murcielago_LP670-4_SV_(Ank_Kumar)_02.jpg"
    },
    "람보르기니 베네노": {
      "t": "Geneva MotorShow 2013 - Lamborghini Veneno 1.jpg",
      "by": "Clément Bucco-Lechat",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Geneva_MotorShow_2013_-_Lamborghini_Veneno_1.jpg"
    },
    "람보르기니 세스토 엘레멘토": {
      "t": "Lamborghini Sesto Elemento.jpg",
      "by": "Sébastien Rondet",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Sesto_Elemento.jpg"
    },
    "람보르기니 센테나리오": {
      "t": "Lamborghini Centenario Paris.jpg",
      "by": "Y.Leclercq",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Centenario_Paris.jpg"
    },
    "람보르기니 센테나리오 로드스터": {
      "t": "Lamborghini Centenario Roadster Retro Classics 2020 IMG 0077.jpg",
      "by": "Alexander Migl",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Centenario_Roadster_Retro_Classics_2020_IMG_0077.jpg"
    },
    "람보르기니 시안": {
      "t": "Lamborghini Sian at IAA 2019 IMG 0332.jpg",
      "by": "Alexander Migl",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Sian_at_IAA_2019_IMG_0332.jpg"
    },
    "람보르기니 시안 로드스터": {
      "t": "2021 Lamborghini Sian Roadster TM26.jpg",
      "by": "MrWalkr",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2021_Lamborghini_Sian_Roadster_TM26.jpg"
    },
    "람보르기니 아벤타도르 50 주년": {
      "t": "Lamborghini Aventador, BAS 24, Brussels (P1170470).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Aventador,_BAS_24,_Brussels_(P1170470).jpg"
    },
    "람보르기니 아벤타도르 S": {
      "t": "Lamborghini Aventador S Roadster, IAA 2017, Frankfurt (1Y7A2846).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Aventador_S_Roadster,_IAA_2017,_Frankfurt_(1Y7A2846).jpg"
    },
    "람보르기니 아벤타도르 S 로드스터": {
      "t": "Lamborghini Aventador S Roadster Back IMG 0717.jpg",
      "by": "Alexander Migl",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Aventador_S_Roadster_Back_IMG_0717.jpg"
    },
    "람보르기니 아벤타도르 S 요지 야마모토": {
      "t": "Lamborghini Aventador S Roadster Back IMG 0717.jpg",
      "by": "Alexander Migl",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Aventador_S_Roadster_Back_IMG_0717.jpg"
    },
    "람보르기니 아벤타도르 SV": {
      "t": "Lamborghini Aventador, BAS 24, Brussels (P1170470).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Aventador,_BAS_24,_Brussels_(P1170470).jpg"
    },
    "람보르기니 아벤타도르 SV 로드스터": {
      "t": "Lamborghini Aventador SV Roadster Porrentrury.jpg",
      "by": "Calreyn88",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Aventador_SV_Roadster_Porrentrury.jpg"
    },
    "람보르기니 아벤타도르 SVJ": {
      "t": "Lamborghini Aventador SVJ Roadster IMG 9580.jpg",
      "by": "Alexander-93",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Aventador_SVJ_Roadster_IMG_9580.jpg"
    },
    "람보르기니 아벤타도르 SVJ XAGO 에디션": {
      "t": "2021 Lamborghini Aventador SVJ 63 Edition Roadster.jpg",
      "by": "Calreyn88",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2021_Lamborghini_Aventador_SVJ_63_Edition_Roadster.jpg"
    },
    "람보르기니 아벤타도르 SVJ 로드스터": {
      "t": "Lamborghini Aventador SVJ Roadster IMG 9580.jpg",
      "by": "Alexander-93",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Aventador_SVJ_Roadster_IMG_9580.jpg"
    },
    "람보르기니 아벤타도르 로드스터": {
      "t": "Lamborghini Aventador SVJ Roadster IMG 9580.jpg",
      "by": "Alexander-93",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Aventador_SVJ_Roadster_IMG_9580.jpg"
    },
    "람보르기니 아벤타도르 미우라 오마주": {
      "t": "Geneva International Motor Show 2018, Le Grand-Saconnex (1X7A1486).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Geneva_International_Motor_Show_2018,_Le_Grand-Saconnex_(1X7A1486).jpg"
    },
    "람보르기니 아벤타도르 울티마": {
      "t": "Lamborghini Aventador, Motortreff Bella Italia 2024, Munich (P1190389-RR).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Aventador,_Motortreff_Bella_Italia_2024,_Munich_(P1190389-RR).jpg"
    },
    "람보르기니 아벤타도르 울티마 로드스터": {
      "t": "Lamborghini Aventador S Roadster Back IMG 0717.jpg",
      "by": "Alexander Migl",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Aventador_S_Roadster_Back_IMG_0717.jpg"
    },
    "람보르기니 아벤타도르 트랜스포머 4 록다운": {
      "t": "Lamborghini Aventador SVJ Roadster IMG 9580.jpg",
      "by": "Alexander-93",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Aventador_SVJ_Roadster_IMG_9580.jpg"
    },
    "람보르기니 아벤타도르 피렐리 에디션": {
      "t": "Lamborghini Aventador, BAS 24, Brussels (P1170470).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Aventador,_BAS_24,_Brussels_(P1170470).jpg"
    },
    "람보르기니 아벤타도르 피카츄 에디션": {
      "t": "Lamborghini Aventador S Roadster Back IMG 0717.jpg",
      "by": "Alexander Migl",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Aventador_S_Roadster_Back_IMG_0717.jpg"
    },
    "람보르기니 에고이스타": {
      "t": "Lamborghini Egoista front.jpg",
      "by": "Herranderssvensson",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Egoista_front.jpg"
    },
    "람보르기니 에스토크": {
      "t": "Lamborghini Estoque.jpg",
      "by": "Ascaron",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Estoque.jpg"
    },
    "람보르기니 오텐티카": {
      "t": "Lamborghini Aventador LP700-4 IMG 0004.jpg",
      "by": "Alexander Migl",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Aventador_LP700-4_IMG_0004.jpg"
    },
    "람보르기니 우라칸 LP580-2": {
      "t": "2017 Lamborghini Huracan LP580-2 SCD 24.jpg",
      "by": "MrWalkr",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2017_Lamborghini_Huracan_LP580-2_SCD_24.jpg"
    },
    "람보르기니 우라칸 LP580-2 스파이더": {
      "t": "Lamborghini Huracan Performante, IAA 2017, Frankfurt (1Y7A2827).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Huracan_Performante,_IAA_2017,_Frankfurt_(1Y7A2827).jpg"
    },
    "람보르기니 우라칸 LP610-4": {
      "t": "2014 Lamborghini Huracan LP610-4.jpg",
      "by": "Calreyn88",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2014_Lamborghini_Huracan_LP610-4.jpg"
    },
    "람보르기니 우라칸 LP610-4 스파이더": {
      "t": "Lamborghini Huracan Performante, IAA 2017, Frankfurt (1Y7A2827).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Huracan_Performante,_IAA_2017,_Frankfurt_(1Y7A2827).jpg"
    },
    "람보르기니 우라칸 STO": {
      "t": "Lamborghini Huracan STO 1X7A0297.jpg",
      "by": "Alexander Migl",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Huracan_STO_1X7A0297.jpg"
    },
    "람보르기니 우라칸 슈퍼토르페오 EVO2": {
      "t": "Lamborghini Huracan Super Trofeo EVO2 FOS21.jpg",
      "by": "MrWalkr",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Huracan_Super_Trofeo_EVO2_FOS21.jpg"
    },
    "람보르기니 우라칸 아비오": {
      "t": "Lamborghini Huracan Performante, IAA 2017, Frankfurt (1Y7A2827).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Huracan_Performante,_IAA_2017,_Frankfurt_(1Y7A2827).jpg"
    },
    "람보르기니 우라칸 에보": {
      "t": "Lamborghini Huracán Evo GT Celebration 1X7A1627.jpg",
      "by": "Alexander-93",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Hurac%C3%A1n_Evo_GT_Celebration_1X7A1627.jpg"
    },
    "람보르기니 우라칸 에보 GT": {
      "t": "Lamborghini Huracán Evo GT Celebration 1X7A1627.jpg",
      "by": "Alexander-93",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Hurac%C3%A1n_Evo_GT_Celebration_1X7A1627.jpg"
    },
    "람보르기니 우라칸 에보 RWD": {
      "t": "2022 Lamborghini Huracan EVO RWD Spyder Front shot.jpg",
      "by": "MrWalkr",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2022_Lamborghini_Huracan_EVO_RWD_Spyder_Front_shot.jpg"
    },
    "람보르기니 우라칸 에보 RWD 스파이더": {
      "t": "Lamborghini Huracan Performante, IAA 2017, Frankfurt (1Y7A2827).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Huracan_Performante,_IAA_2017,_Frankfurt_(1Y7A2827).jpg"
    },
    "람보르기니 우라칸 에보 미노타우로": {
      "t": "Lamborghini Huracan Super Trofeo Evo (IMG 9866).jpg",
      "by": "Terragio67",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Huracan_Super_Trofeo_Evo_(IMG_9866).jpg"
    },
    "람보르기니 우라칸 에보 스파이더": {
      "t": "Lamborghini Huracan Performante, IAA 2017, Frankfurt (1Y7A2827).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Huracan_Performante,_IAA_2017,_Frankfurt_(1Y7A2827).jpg"
    },
    "람보르기니 우라칸 에보 플루오 캡슐": {
      "t": "Lamborghini Huracan Super Trofeo Evo (IMG 9867).jpg",
      "by": "Terragio67",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Huracan_Super_Trofeo_Evo_(IMG_9867).jpg"
    },
    "람보르기니 우라칸 자이러스 LP1200": {
      "t": "Lamborghini Huracan Performante, IAA 2017, Frankfurt (1Y7A2827).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Huracan_Performante,_IAA_2017,_Frankfurt_(1Y7A2827).jpg"
    },
    "람보르기니 우라칸 테크니카": {
      "t": "Lamborghini Huracán Tecnica 1X7A7430.jpg",
      "by": "Alexander-93",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Hurac%C3%A1n_Tecnica_1X7A7430.jpg"
    },
    "람보르기니 우라칸 퍼포만테": {
      "t": "Lamborghini Huracan Performante, IAA 2017, Frankfurt (1Y7A2827).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Huracan_Performante,_IAA_2017,_Frankfurt_(1Y7A2827).jpg"
    },
    "람보르기니 우라칸 퍼포만테 스파이더": {
      "t": "Lamborghini Huracan performante spider LP 640 4.jpg",
      "by": "This Photo was taken by Wolfgang Moroder. Feel free to use my photos, but please mention me as the author and send me",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Huracan_performante_spider_LP_640_4.jpg"
    },
    "람보르기니 우라칸 퍼포만테 스파이더 빈첸조 에디지온": {
      "t": "Lamborghini Huracán Performante Spider 2.jpg",
      "by": "Mathious Ier",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Hurac%C3%A1n_Performante_Spider_2.jpg"
    },
    "람보르기니 우루스": {
      "t": "Lamborghini Urus Performante 1X7A6805.jpg",
      "by": "Alexander-93",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Urus_Performante_1X7A6805.jpg"
    },
    "람보르기니 쿤타치 LP800": {
      "t": "Lamborghini Countach LP 5000S 1983.jpg",
      "by": "Palauenc05",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Countach_LP_5000S_1983.jpg"
    },
    "람보르기니 테르조 밀레니오": {
      "t": "Festival automobile international 2018 - Lamborghini Terzo Millennio - 015 (cropped).jpg",
      "by": "Thesupermat",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Festival_automobile_international_2018_-_Lamborghini_Terzo_Millennio_-_015_(cropped).jpg"
    },
    "렉서스 LC500 블랙팬서 에디션": {
      "t": "Lexus LC 500 Sport + Auto 2017 1.jpg",
      "by": "Calreyn88",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lexus_LC_500_Sport_%2B_Auto_2017_1.jpg"
    },
    "롤스로이스 스웹테일": {
      "t": "Rolls-Royce Sweptail front.jpg",
      "by": "J Harwood Images",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Rolls-Royce_Sweptail_front.jpg"
    },
    "롤스로이스 컬리넌": {
      "t": "Rolls-Royce Cullinan 007.jpg",
      "by": "Jengtingchen",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Rolls-Royce_Cullinan_007.jpg"
    },
    "롤스로이스 팬텀 EWB": {
      "t": "Rolls-Royce Phantom, Geneva International Motor Show 2018, Le Grand-Saconnex (1X7A1220).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Rolls-Royce_Phantom,_Geneva_International_Motor_Show_2018,_Le_Grand-Saconnex_(1X7A1220).jpg"
    },
    "리버티워크 람보르기니 아벤타도르 리미티드에디션": {
      "t": "Lamborghini Aventador modified by Liberty Walk Performance.jpg",
      "by": "MrWalkr",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Aventador_modified_by_Liberty_Walk_Performance.jpg"
    },
    "리버티워크 맥라렌 650S 체르노빌": {
      "t": "MotorExpo 2014 MMB 13 McLaren MP4-12C.jpg",
      "by": "mattbuck (category)",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:MotorExpo_2014_MMB_13_McLaren_MP4-12C.jpg"
    },
    "만소리 람보르기니 우루스 베나투스": {
      "t": "Lamborghini Urus Mansory IMG 9587.jpg",
      "by": "Alexander-93",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Urus_Mansory_IMG_9587.jpg"
    },
    "만소리 맥라렌 720S": {
      "t": "2018-03-06 Geneva Motor Show 2324.JPG",
      "by": "Norbert Aepli, Switzerland (User:Noebu)",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2018-03-06_Geneva_Motor_Show_2324.JPG"
    },
    "만소리 벤틀리 플라잉스퍼": {
      "t": "Bentley Flying Spur Mansory.jpg",
      "by": "Kiwipedia",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bentley_Flying_Spur_Mansory.jpg"
    },
    "만소리 부가티 베이론 비베레": {
      "t": "Bugatti Veyron Mansory Linea Vincero (14393902794).jpg",
      "by": "Axion23",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bugatti_Veyron_Mansory_Linea_Vincero_(14393902794).jpg"
    },
    "만소리 부가티 시론 센투리아": {
      "t": "Mansory Centuria (32415942937).jpg",
      "by": "Alexandre Prévot from Nancy, France",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Mansory_Centuria_(32415942937).jpg"
    },
    "만소리 아벤타도르 SVJ 카베라": {
      "t": "Mansory, GIMS 2019, Le Grand-Saconnex (GIMS0578).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Mansory,_GIMS_2019,_Le_Grand-Saconnex_(GIMS0578).jpg"
    },
    "만소리 카보나도": {
      "t": "Mansory Kitted Cars at Geneva 2014 (Ank Kumar) 01.jpg",
      "by": "Ank Kumar",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Mansory_Kitted_Cars_at_Geneva_2014_(Ank_Kumar)_01.jpg"
    },
    "만하트 800 람보르기니 우루스": {
      "t": "Lamborghini Countach LPI 800-4 IMG 8019.jpg",
      "by": "Alexander-93",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Countach_LPI_800-4_IMG_8019.jpg"
    },
    "맥라렌 570S": {
      "t": "McLaren 570S, IAA 2017, (1Y7A3401).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_570S,_IAA_2017,_(1Y7A3401).jpg"
    },
    "맥라렌 570S 스파이더": {
      "t": "McLaren 570S Spider IMG 9945.jpg",
      "by": "Alexander-93",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_570S_Spider_IMG_9945.jpg"
    },
    "맥라렌 570S 스프린트": {
      "t": "McLaren 570S Spider, IAA 2017, Frankfurt am Main (1Y7A2696).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_570S_Spider,_IAA_2017,_Frankfurt_am_Main_(1Y7A2696).jpg"
    },
    "맥라렌 600LT": {
      "t": "McLaren 600LT Spider, GIMS 2019, Le Grand-Saconnex (GIMS1233).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_600LT_Spider,_GIMS_2019,_Le_Grand-Saconnex_(GIMS1233).jpg"
    },
    "맥라렌 600LT 스파이더": {
      "t": "2019 McLaren 600LT Spider SCD 24.jpg",
      "by": "MrWalkr",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2019_McLaren_600LT_Spider_SCD_24.jpg"
    },
    "맥라렌 600LT 스파이더 파이크스 피크 컬랙션": {
      "t": "McLaren 600LT Spider, GIMS 2019, Le Grand-Saconnex (GIMS1233).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_600LT_Spider,_GIMS_2019,_Le_Grand-Saconnex_(GIMS1233).jpg"
    },
    "맥라렌 650S 피카츄 에디션": {
      "t": "McLaren 650S at the 2025 Shannons Adelaide Rally (028A4508).jpg",
      "by": "Yu Chu Chin",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_650S_at_the_2025_Shannons_Adelaide_Rally_(028A4508).jpg"
    },
    "맥라렌 675LT 스파이더": {
      "t": "McLaren 675LT Spider in Paris.jpg",
      "by": "MrWalkr",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_675LT_Spider_in_Paris.jpg"
    },
    "맥라렌 688 MSO HS": {
      "t": "2017 McLaren MSO HS SCD 24.jpg",
      "by": "MrWalkr",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2017_McLaren_MSO_HS_SCD_24.jpg"
    },
    "맥라렌 720S": {
      "t": "McLaren 720S, IAA 2017, (1Y7A3406).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_720S,_IAA_2017,_(1Y7A3406).jpg"
    },
    "맥라렌 720S MSO": {
      "t": "McLaren 720S (2).jpg",
      "by": "Alexandre Prevot",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_720S_(2).jpg"
    },
    "맥라렌 720S MSO 벨로시티": {
      "t": "2019 McLaren MSO 720S Spider.jpg",
      "by": "Vauxford",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2019_McLaren_MSO_720S_Spider.jpg"
    },
    "맥라렌 720S N 라고 노비텍": {
      "t": "McLaren ABA-P14S 720S Coupe (NOVITEC 720S N-LARGO 1of15) (Ent No.20603) (24021012382).jpg",
      "by": "先従隗始",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_ABA-P14S_720S_Coupe_(NOVITEC_720S_N-LARGO_1of15)_(Ent_No.20603)_(24021012382).jpg"
    },
    "맥라렌 720S 스파이더": {
      "t": "2021 McLaren 720S Spider HCC21.jpg",
      "by": "MrWalkr",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2021_McLaren_720S_Spider_HCC21.jpg"
    },
    "맥라렌 720S 스파이더 MSO": {
      "t": "2019 McLaren MSO 720S Spider.jpg",
      "by": "Vauxford",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2019_McLaren_MSO_720S_Spider.jpg"
    },
    "맥라렌 720S 스파이더 퓨리 톱카": {
      "t": "McLaren 720S, IAA 2017, (1Y7A3405).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_720S,_IAA_2017,_(1Y7A3405).jpg"
    },
    "맥라렌 720S 실버스톤 에디션": {
      "t": "McLaren 720S, IAA 2017, (1Y7A3405).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_720S,_IAA_2017,_(1Y7A3405).jpg"
    },
    "맥라렌 765LT 스트라타": {
      "t": "McLaren 765LT IMG 3930.jpg",
      "by": "Alexander Migl",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_765LT_IMG_3930.jpg"
    },
    "맥라렌 765LT 스파이더 노비텍": {
      "t": "McLaren 765LT IMG 3930.jpg",
      "by": "Alexander Migl",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_765LT_IMG_3930.jpg"
    },
    "맥라렌 765LT 스파이더 카본 에디션 톱카": {
      "t": "McLaren 765LT IMG 3930.jpg",
      "by": "Alexander Migl",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_765LT_IMG_3930.jpg"
    },
    "맥라렌 765LT 카본 에디션 톱카": {
      "t": "McLaren 765LT IMG 3930.jpg",
      "by": "Alexander Migl",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_765LT_IMG_3930.jpg"
    },
    "맥라렌 765lt 스파이더": {
      "t": "McLaren 765LT Spider IMG 2445 (cropped).jpg",
      "by": "Alexander-93",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_765LT_Spider_IMG_2445_(cropped).jpg"
    },
    "맥라렌 P1": {
      "t": "2014 McLaren P1 3.8.jpg",
      "by": "Chelsea Jay",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2014_McLaren_P1_3.8.jpg"
    },
    "맥라렌 P1 GTR": {
      "t": "McLaren P1 GTR of Mike Whiddett at the 2026 Adelaide Motorsport Festival (DSCF2539).jpg",
      "by": "Yu Chu Chin",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_P1_GTR_of_Mike_Whiddett_at_the_2026_Adelaide_Motorsport_Festival_(DSCF2539).jpg"
    },
    "맥라렌 P1 LM": {
      "t": "McLaren P1 LM SCD 24.jpg",
      "by": "MrWalkr",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_P1_LM_SCD_24.jpg"
    },
    "맥라렌 P1 LM MSO": {
      "t": "2014 McLaren P1 3.8.jpg",
      "by": "Chelsea Jay",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2014_McLaren_P1_3.8.jpg"
    },
    "맥라렌 P1 MSO": {
      "t": "2013 McLaren P1 MSO Low.jpg",
      "by": "MrWalkr",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2013_McLaren_P1_MSO_Low.jpg"
    },
    "맥라렌 사브레": {
      "t": "McLaren Sabre - 52216980594.jpg",
      "by": "pelican-actor",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_Sabre_-_52216980594.jpg"
    },
    "맥라렌 세나": {
      "t": "McLaren Senna, GIMS 2018, Le Grand-Saconnex (1X7A0404).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_Senna,_GIMS_2018,_Le_Grand-Saconnex_(1X7A0404).jpg"
    },
    "맥라렌 세나 GTR": {
      "t": "McLaren Senna GTR, Geneva International Motor Show 2018, Le Grand-Saconnex (1X7A0454).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_Senna_GTR,_Geneva_International_Motor_Show_2018,_Le_Grand-Saconnex_(1X7A0454).jpg"
    },
    "맥라렌 세나 GTR LM": {
      "t": "McLaren Senna GTR LM (cropped).jpg",
      "by": "pelican-actor",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_Senna_GTR_LM_(cropped).jpg"
    },
    "맥라렌 세나 LM": {
      "t": "McLaren Senna GTR LM (cropped).jpg",
      "by": "pelican-actor",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_Senna_GTR_LM_(cropped).jpg"
    },
    "맥라렌 세나 MSO": {
      "t": "MSO 000 McLaren Senna.jpg",
      "by": "MrWalkr",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:MSO_000_McLaren_Senna.jpg"
    },
    "맥라렌 세나 카본 테마 MSO": {
      "t": "McLaren Senna MSO.jpg",
      "by": "J Harwood Images",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_Senna_MSO.jpg"
    },
    "맥라렌 스피드테일": {
      "t": "McLaren Speedtail Genf 2019 1Y7A5298.jpg",
      "by": "Alexander Migl",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_Speedtail_Genf_2019_1Y7A5298.jpg"
    },
    "맥라렌 스피드테일 알버트 오마주 MSO": {
      "t": "McLaren Speedtail Genf 2019 1Y7A5298.jpg",
      "by": "Alexander Migl",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_Speedtail_Genf_2019_1Y7A5298.jpg"
    },
    "벤츠 AMG 프로젝트 원 컨셉트": {
      "t": "Mercedes-AMG Project One, Frankfurt (1Y7A3473).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_Project_One,_Frankfurt_(1Y7A3473).jpg"
    },
    "봉고 대공포 탑재형": {
      "t": "KIA K2500 KIA BONGO HONGKONG (2).jpg",
      "by": "Dinkun Chen",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:KIA_K2500_KIA_BONGO_HONGKONG_(2).jpg"
    },
    "봉고 중기관총 탑재형": {
      "t": "KIA K2500 KIA BONGO HONGKONG (3).jpg",
      "by": "Dinkun Chen",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:KIA_K2500_KIA_BONGO_HONGKONG_(3).jpg"
    },
    "봉고르기니": {
      "t": "KIA K2500 KIA BONGO HONGKONG.jpg",
      "by": "Dinkun Chen",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:KIA_K2500_KIA_BONGO_HONGKONG.jpg"
    },
    "부가티 디보": {
      "t": "Bugatti Divo, GIMS 2019, Le Grand-Saconnex (GIMS0029).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bugatti_Divo,_GIMS_2019,_Le_Grand-Saconnex_(GIMS0029).jpg"
    },
    "부가티 디보 레이디버그": {
      "t": "Bugatti Divo, GIMS 2019, Le Grand-Saconnex (GIMS0944).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bugatti_Divo,_GIMS_2019,_Le_Grand-Saconnex_(GIMS0944).jpg"
    },
    "부가티 라 부아튀르 누아르": {
      "t": "Bugatti Chiron, GIMS 2018, Le Grand-Saconnex (1X7A1765).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bugatti_Chiron,_GIMS_2018,_Le_Grand-Saconnex_(1X7A1765).jpg"
    },
    "부가티 미스트랄": {
      "t": "Bugatti Mistral at Quail 2023.jpg",
      "by": "Prova MO",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bugatti_Mistral_at_Quail_2023.jpg"
    },
    "부가티 베이론 그랜드 스포츠 L'OR BLANC": {
      "t": "Bugatti Veyron Grand Sport LOr Blanc (6146896761).jpg",
      "by": "Autoviva",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bugatti_Veyron_Grand_Sport_LOr_Blanc_(6146896761).jpg"
    },
    "부가티 베이론 그랜드 스포츠 비테세": {
      "t": "Bugatti Veyron 16.4 – Frontansicht (3), 5. April 2012, Düsseldorf.jpg",
      "by": "M 93",
      "lic": "CC BY-SA 3.0 de",
      "url": "https://commons.wikimedia.org/wiki/File:Bugatti_Veyron_16.4_%E2%80%93_Frontansicht_(3),_5._April_2012,_D%C3%BCsseldorf.jpg"
    },
    "부가티 베이론 그랜드 스포츠 비테츠 로드스터": {
      "t": "Bugatti Veyron 16.4 roadster (6200433675).jpg",
      "by": "Ben",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bugatti_Veyron_16.4_roadster_(6200433675).jpg"
    },
    "부가티 베이론 블랙 베스": {
      "t": "Bugatti Veyron 16.4 – Heckansicht (4), 5. April 2012, Düsseldorf.jpg",
      "by": "M 93",
      "lic": "CC BY-SA 3.0 de",
      "url": "https://commons.wikimedia.org/wiki/File:Bugatti_Veyron_16.4_%E2%80%93_Heckansicht_(4),_5._April_2012,_D%C3%BCsseldorf.jpg"
    },
    "부가티 볼리드": {
      "t": "2024 Bugatti Bolide 4.jpg",
      "by": "Calreyn88",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2024_Bugatti_Bolide_4.jpg"
    },
    "부가티 볼리드 컨셉카": {
      "t": "Bugatti-Bolide-Wikipedia.png",
      "by": "Source: User:Saggittarius ADerivative: User:MathKnight",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bugatti-Bolide-Wikipedia.png"
    },
    "부가티 비전 그란투리스모": {
      "t": "Bugatti Vision Gran Turismo Concept rear.jpg",
      "by": "Rutger van der Maar",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bugatti_Vision_Gran_Turismo_Concept_rear.jpg"
    },
    "부가티 센토디에치": {
      "t": "Bugatti Centodieci side.png",
      "by": "pelican-actor",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bugatti_Centodieci_side.png"
    },
    "부가티 시론": {
      "t": "Bugatti Chiron 2019.jpg",
      "by": "MrWalkr",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bugatti_Chiron_2019.jpg"
    },
    "부가티 시론 42 에디션": {
      "t": "Bugatti Chiron '42 Seconds'.png",
      "by": "Obed Joshua",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bugatti_Chiron_%2742_Seconds%27.png"
    },
    "부가티 시론 L'Ebe": {
      "t": "Bugatti Chiron, GIMS 2018, Le Grand-Saconnex (1X7A1765).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bugatti_Chiron,_GIMS_2018,_Le_Grand-Saconnex_(1X7A1765).jpg"
    },
    "부가티 시론 누아르 엘레강스": {
      "t": "Bugatti Chiron 110 Ans, GIMS 2019, Le Grand-Saconnex (GIMS9979).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bugatti_Chiron_110_Ans,_GIMS_2019,_Le_Grand-Saconnex_(GIMS9979).jpg"
    },
    "부가티 시론 슈퍼 스포츠 Vague De Lumiere": {
      "t": "Bugatti Chiron, GIMS 2018, Le Grand-Saconnex (1X7A1765).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bugatti_Chiron,_GIMS_2018,_Le_Grand-Saconnex_(1X7A1765).jpg"
    },
    "부가티 시론 슈퍼스포츠": {
      "t": "Bugatti Chiron Royal Blue.jpg",
      "by": "MrWalkr",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bugatti_Chiron_Royal_Blue.jpg"
    },
    "부가티 시론 슈퍼스포츠 300+": {
      "t": "2020 Bugatti Chiron Super Sport 300+ Prototype Front.jpg",
      "by": "Dylan Johnson",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2020_Bugatti_Chiron_Super_Sport_300%2B_Prototype_Front.jpg"
    },
    "부가티 시론 스포츠": {
      "t": "Bugatti Chiron 2017.jpg",
      "by": "MrWalkr",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bugatti_Chiron_2017.jpg"
    },
    "부가티 시론 스포츠 110 ANS": {
      "t": "Bugatti Chiron 110 Ans, GIMS 2019, Le Grand-Saconnex (GIMS9979).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bugatti_Chiron_110_Ans,_GIMS_2019,_Le_Grand-Saconnex_(GIMS9979).jpg"
    },
    "부가티 시론 스포츠 Les Legendes du Ciel": {
      "t": "Bugatti Chiron Sport Les Legendes Du Ciel.jpg",
      "by": "MrWalkr",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bugatti_Chiron_Sport_Les_Legendes_Du_Ciel.jpg"
    },
    "부가티 시론 스포츠 엘리스": {
      "t": "Bugatti Chiron 2.jpg",
      "by": "MrWalkr",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bugatti_Chiron_2.jpg"
    },
    "부가티 시론 에르메스 에디션": {
      "t": "Bugatti Chiron, GIMS 2018, Le Grand-Saconnex (1X7A1765).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bugatti_Chiron,_GIMS_2018,_Le_Grand-Saconnex_(1X7A1765).jpg"
    },
    "부가티 시론 퍼 스포츠": {
      "t": "Bugatti Chiron, IAA 2017, Frankfurt (1Y7A2855).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bugatti_Chiron,_IAA_2017,_Frankfurt_(1Y7A2855).jpg"
    },
    "부가티 시론 퍼 스포츠 Vague De Lumiere": {
      "t": "Bugatti Chiron, GIMS 2018, Le Grand-Saconnex (1X7A1765).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bugatti_Chiron,_GIMS_2018,_Le_Grand-Saconnex_(1X7A1765).jpg"
    },
    "부가티 시론 퍼 스포츠 그랑프리": {
      "t": "Bugatti Chiron LC.jpg",
      "by": "MrWalkr",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bugatti_Chiron_LC.jpg"
    },
    "부가티 시론 프로필리": {
      "t": "Bugatti Chiron With Lights.jpg",
      "by": "MrWalkr",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bugatti_Chiron_With_Lights.jpg"
    },
    "부가티 아틀란틱 컨셉트": {
      "t": "Bugatti Type 57 rear.jpg",
      "by": "Palauenc05",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bugatti_Type_57_rear.jpg"
    },
    "쇼핑카트": {
      "t": "Mini grocery toy pushcart.jpg",
      "by": "Me (Elsa Versailles)",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Mini_grocery_toy_pushcart.jpg"
    },
    "스포펙 롤스로이스 컬리넌": {
      "t": "Rolls-Royce Cullinan 001.jpg",
      "by": "Jengtingchen",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Rolls-Royce_Cullinan_001.jpg"
    },
    "시트로엥 서볼트": {
      "t": "Citroën SurVolt.jpg",
      "by": "Jesse-zandstra",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Citro%C3%ABn_SurVolt.jpg"
    },
    "아레스 디자인 S1": {
      "t": "Ares S1.jpg",
      "by": "Turning67",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ares_S1.jpg"
    },
    "아폴로 에보": {
      "t": "Apollo EVO X066.jpg",
      "by": "Zhu2005125",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Apollo_EVO_X066.jpg"
    },
    "에스턴 마틴 발키리": {
      "t": "Aston Martin Valkyrie, BAS 24, Brussels (P1170224-RR).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Aston_Martin_Valkyrie,_BAS_24,_Brussels_(P1170224-RR).jpg"
    },
    "에스턴마틴 DBS 슈퍼레제라 007 에디션": {
      "t": "2019 Aston Martin Vantage V8 Automatic 4.0 (1).jpg",
      "by": "Vauxford",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2019_Aston_Martin_Vantage_V8_Automatic_4.0_(1).jpg"
    },
    "에스턴마틴 벌칸": {
      "t": "Red Aston Martin Vulcan Supercarfest.jpg",
      "by": "MrWalkr",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Red_Aston_Martin_Vulcan_Supercarfest.jpg"
    },
    "이탈디자인 제로우노": {
      "t": "Italdesign Zerouno Roadster Motorworld Munich 1X7A0008.jpg",
      "by": "Alexander-93",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Italdesign_Zerouno_Roadster_Motorworld_Munich_1X7A0008.jpg"
    },
    "제네시스 에센시아 컨셉트": {
      "t": "Genesis Essentia Concept front 4.2.18.jpg",
      "by": "Kevauto",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Genesis_Essentia_Concept_front_4.2.18.jpg"
    },
    "젠보 오로라 투어": {
      "t": "2024 Zenvo Aurora Tur (50330).jpg",
      "by": "Calreyn88",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2024_Zenvo_Aurora_Tur_(50330).jpg"
    },
    "코닉세그 레제라": {
      "t": "Geneva International Motor Show 2018, Le Grand-Saconnex (1X7A0525).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Geneva_International_Motor_Show_2018,_Le_Grand-Saconnex_(1X7A0525).jpg"
    },
    "코닉세그 아제라 RS": {
      "t": "Koenigsegg Agera RST 2.jpg",
      "by": "Calreyn88",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Koenigsegg_Agera_RST_2.jpg"
    },
    "코닉세그 아제라 RS1": {
      "t": "Koenigsegg Agera, GIMS 2018 11.jpg",
      "by": "Ank Kumar",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Koenigsegg_Agera,_GIMS_2018_11.jpg"
    },
    "코닉세그 제스코 어택": {
      "t": "Koenigsegg, Auto 2024, Zurich (PANA0940).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Koenigsegg,_Auto_2024,_Zurich_(PANA0940).jpg"
    },
    "코닉세그 제스코 엡솔루트": {
      "t": "Koenigsegg Jesko Auto Zuerich 2023 1X7A1377.jpg",
      "by": "Alexander-93",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Koenigsegg_Jesko_Auto_Zuerich_2023_1X7A1377.jpg"
    },
    "코닉세그 제스코 체리레드 에디션": {
      "t": "Koenigsegg Jesko Auto Zuerich 2023 1X7A1382.jpg",
      "by": "Alexander-93",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Koenigsegg_Jesko_Auto_Zuerich_2023_1X7A1382.jpg"
    },
    "테슬라 로드스터": {
      "t": "Tesla roadster 2020 prototype.jpg",
      "by": "Smnt",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Tesla_roadster_2020_prototype.jpg"
    },
    "테슬라 사이버트럭": {
      "t": "2024 Tesla Cybertruck Foundation Series IMG 0634 (cropped).jpg",
      "by": "Alexander-93",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2024_Tesla_Cybertruck_Foundation_Series_IMG_0634_(cropped).jpg"
    },
    "파가니 와이라 BC": {
      "t": "Pagani Huayra BC Roadster, BAS 24, Brussels (P1170496).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Pagani_Huayra_BC_Roadster,_BAS_24,_Brussels_(P1170496).jpg"
    },
    "파가니 와이라 L'Ultimo": {
      "t": "Pagani Huayra BC Roadster, BAS 24, Brussels (P1170496).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Pagani_Huayra_BC_Roadster,_BAS_24,_Brussels_(P1170496).jpg"
    },
    "페라리 458 스파이더": {
      "t": "Ferrari 458 Spider.jpg",
      "by": "Autoviva",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ferrari_458_Spider.jpg"
    },
    "페라리 458 이탈리아": {
      "t": "Poker Wallenberg Ferrari 458 Challenge Swedish GT Anderstorp 2012.jpg",
      "by": "Green Yoshi",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Poker_Wallenberg_Ferrari_458_Challenge_Swedish_GT_Anderstorp_2012.jpg"
    },
    "페라리 488 피스타": {
      "t": "Ferrari 488, Motortreff Bella Italia 2024, Munich (P1190348).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ferrari_488,_Motortreff_Bella_Italia_2024,_Munich_(P1190348).jpg"
    },
    "페라리 488 피스타 스파이더": {
      "t": "Ferrari 488 Pista Spider 5.jpg",
      "by": "Calreyn88",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ferrari_488_Pista_Spider_5.jpg"
    },
    "페라리 812 GTS": {
      "t": "Ferrari 812 Superfast IMG 8829.jpg",
      "by": "Alexander-93",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ferrari_812_Superfast_IMG_8829.jpg"
    },
    "페라리 F8 스파이더": {
      "t": "Ferrari F8 Spider DSC 9069.jpg",
      "by": "Alexander Migl",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ferrari_F8_Spider_DSC_9069.jpg"
    },
    "페라리 F8 스파이더 노비텍": {
      "t": "Novitec 7BA-F142CE F8 Spider (NOVITEC F8 Spider N-LARGO 1of15) (Ent No.20602) (24021012384).jpg",
      "by": "先従隗始",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Novitec_7BA-F142CE_F8_Spider_(NOVITEC_F8_Spider_N-LARGO_1of15)_(Ent_No.20602)_(24021012384).jpg"
    },
    "페라리 F8 트리뷰토": {
      "t": "Ferrari F8 Tributo DSC 7013.jpg",
      "by": "Alexander Migl",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ferrari_F8_Tributo_DSC_7013.jpg"
    },
    "페라리 F8 트리뷰토 노비텍": {
      "t": "Osaka Auto Messe 2022 (356) - NOVITEC F8 N-Largo 1 of 15.jpg",
      "by": "Tokumeigakarinoaoshima",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Osaka_Auto_Messe_2022_(356)_-_NOVITEC_F8_N-Largo_1_of_15.jpg"
    },
    "페라리 FXX K": {
      "t": "2015 Ferrari FXX-K in Shanghai.jpg",
      "by": "emperornie",
      "lic": "CC BY-SA 2.0 it",
      "url": "https://commons.wikimedia.org/wiki/File:2015_Ferrari_FXX-K_in_Shanghai.jpg"
    },
    "페라리 FXX K EVO": {
      "t": "Ferrari FXX-K Evo jm.jpg",
      "by": "Calreyn88",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ferrari_FXX-K_Evo_jm.jpg"
    },
    "페라리 SF90 스트라달레 아세토 피오라노": {
      "t": "Ferrari SF90, BAS 24, Brussels (P1170502-RR).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ferrari_SF90,_BAS_24,_Brussels_(P1170502-RR).jpg"
    },
    "페라리 SF90 스트레달레": {
      "t": "Ferrari SF90, BAS 24, Brussels (P1170486-RR).jpg",
      "by": "Matti Blume",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ferrari_SF90,_BAS_24,_Brussels_(P1170486-RR).jpg"
    },
    "페라리 SF90 스파이더": {
      "t": "Ferrari SF90 Spider IMG 9568.jpg",
      "by": "Alexander-93",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ferrari_SF90_Spider_IMG_9568.jpg"
    },
    "페라리 SP38 데보라": {
      "t": "Ferrari SP38.jpg",
      "by": "Y.Leclercq",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ferrari_SP38.jpg"
    },
    "페라리 라페라리": {
      "t": "Ferrari LaFerrari GIMS 2024 1X7A2272.jpg",
      "by": "Alexander-93",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ferrari_LaFerrari_GIMS_2024_1X7A2272.jpg"
    },
    "페라리 라페라리 아페르타": {
      "t": "Ferrari LaFerrari Aperta (31698).jpg",
      "by": "Calreyn88",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ferrari_LaFerrari_Aperta_(31698).jpg"
    },
    "페라리 로마": {
      "t": "Ferrari Roma IMG 9620.jpg",
      "by": "Alexander-93",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ferrari_Roma_IMG_9620.jpg"
    },
    "포드 GT LE 만소리": {
      "t": "Ford GT Red.jpg",
      "by": "Mannequin- from Basking Ridge, NJ, USA",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ford_GT_Red.jpg"
    },
    "포드 GT MK2": {
      "t": "Ford GT (2nd generation) coupes IMG 0224.jpg",
      "by": "Alexander-93",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ford_GT_(2nd_generation)_coupes_IMG_0224.jpg"
    },
    "포르쉐 918 스파이더": {
      "t": "A grey Porsche 918 Spider Weissach package.jpg",
      "by": "BrackishStowaway",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:A_grey_Porsche_918_Spider_Weissach_package.jpg"
    },
    "현대 포터 다연장 탑재형": {
      "t": "00 hyundai porter 003.jpg",
      "by": "Benespit",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:00_hyundai_porter_003.jpg"
    },
    "현대 포터 중기관총 탑재형": {
      "t": "2012 Hyundai Porter 2 Hi-Super.jpg",
      "by": "Throwawayacc222",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:2012_Hyundai_Porter_2_Hi-Super.jpg"
    },
    "부가티 시론 퍼 스포츠 스트롬트루퍼 에디션": {
      "t": "Bugatti Chiron Pur Sport.jpg",
      "by": "MrWalkr",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bugatti_Chiron_Pur_Sport.jpg"
    },
    "람보르기니 아벤타도르 로드스터 50주년": {
      "t": "Osaka Auto Messe 2014 (166) ADV1 - Lamborghini Aventador LP700-4 Roadster 50 Anniversario.JPG",
      "by": "Tokumeigakarinoaoshima",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Osaka_Auto_Messe_2014_%28166%29_ADV1_-_Lamborghini_Aventador_LP700-4_Roadster_50_Anniversario.JPG"
    },
    "유모차": {
      "t": "Stroller or pram pic5.JPG",
      "by": "Alf van Beem",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Stroller_or_pram_pic5.JPG"
    },
    "메르세데스 마이바르 비전 6 카브리올레": {
      "t": "Mercedes-Benz Vision Maybach 6 Cabriolet Concept.jpg",
      "by": "Rutger van der Maar",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_Vision_Maybach_6_Cabriolet_Concept.jpg"
    },
    "페라리 J50": {
      "t": "J50 at London Design Museum 2018.jpg",
      "by": "Surreal Name Given",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:J50_at_London_Design_Museum_2018.jpg"
    },
    "페라리 SF90 스파이더 아세토 피오라노": {
      "t": "Ferrari SF90 Spider Assetto Fiorano.jpg",
      "by": "Calreyn88",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ferrari_SF90_Spider_Assetto_Fiorano.jpg"
    },
    "아폴로 애로우": {
      "t": "Apollo Arrow (52).JPG",
      "by": "El monty",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Apollo_Arrow_%2852%29.JPG"
    },
    "2021 롤스로이스 고스트": {
      "t": "Rolls-Royce Ghost II IAA 2021 1X7A0008.jpg",
      "by": "Alexander Migl",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Rolls-Royce_Ghost_II_IAA_2021_1X7A0008.jpg"
    },
    "페라리 SP3 데이토나": {
      "t": "Ferrari Daytona SP3 front side at CF 2022.jpg",
      "by": "Prova MO",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ferrari_Daytona_SP3_front_side_at_CF_2022.jpg"
    },
    "2021 롤스로이스 고스트 EWB": {
      "t": "Rolls-Royce Ghost Extended II Black (1).jpg",
      "by": "Damian B Oh",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Rolls-Royce_Ghost_Extended_II_Black_%281%29.jpg"
    },
    "맥라렌 P1 프로토타입": {
      "t": "McLaren P1 Concept (front quarter).JPG",
      "by": "Overlaet",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_P1_Concept_%28front_quarter%29.JPG"
    },
    "나란 하이퍼 쿠페": {
      "t": "2024 Naran Hyper Coupe SP24 Front.jpg",
      "by": "MrWalkr",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2024_Naran_Hyper_Coupe_SP24_Front.jpg"
    },
    "맥라렌 720S GT3X": {
      "t": "McLaren 720S GT3X.jpg",
      "by": "Calreyn88",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_720S_GT3X.jpg"
    },
    "2021 메르세데스 마이바흐 S680": {
      "t": "Mercedes-Maybach S 680 (Z223) 1X7A1856.jpg",
      "by": "Alexander-93",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Mercedes-Maybach_S_680_%28Z223%29_1X7A1856.jpg"
    },
    "리막 C2": {
      "t": "Rimac Nevera.jpg",
      "by": "MrWalkr",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Rimac_Nevera.jpg"
    },
    "맥라렌 600LT 코멧 페이드 MSO": {
      "t": "McLaren 600LT MSO.jpg",
      "by": "Calreyn88",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:McLaren_600LT_MSO.jpg"
    },
    "아폴로 인텐사 이모지온": {
      "t": "2022 Apollo Intensa Emozione Purple Dragon Petersen Automotive Museum.jpg",
      "by": "TaurusEmerald",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2022_Apollo_Intensa_Emozione_Purple_Dragon_Petersen_Automotive_Museum.jpg"
    },
    "2021 쉐보레 콜벳 스팅레이 컨버터블": {
      "t": "2024 Chevrolet Corvette C8 Stingray Convertible A.jpg",
      "by": "Calreyn88",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2024_Chevrolet_Corvette_C8_Stingray_Convertible_A.jpg"
    }
  },
  "snack": {
    "꼬깔콘 고소한맛": {
      "t": "Bugles brand snack food.jpg",
      "by": "Geoff",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bugles_brand_snack_food.jpg"
    },
    "꽃게랑": {
      "t": "꽃게랑 오리지널.jpg",
      "by": "올리뷰",
      "lic": "CC BY-SA 2.0 kr",
      "url": "https://commons.wikimedia.org/wiki/File:%EA%BD%83%EA%B2%8C%EB%9E%91_%EC%98%A4%EB%A6%AC%EC%A7%80%EB%84%90.jpg"
    },
    "꿀꽈배기": {
      "t": "꿀꽈배기 봄한정 패키지 4.jpg",
      "by": "살아가며 배워가며",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:%EA%BF%80%EA%BD%88%EB%B0%B0%EA%B8%B0_%EB%B4%84%ED%95%9C%EC%A0%95_%ED%8C%A8%ED%82%A4%EC%A7%80_4.jpg"
    },
    "누텔라 비스킷": {
      "t": "Nutella biscuits.jpg",
      "by": "Ramagliolo9",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Nutella_biscuits.jpg"
    },
    "리츠": {
      "t": "Ritz Cracker.jpg",
      "by": "ZooFari",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ritz_Cracker.jpg"
    },
    "맛동산": {
      "t": "맛동산 사진.jpg",
      "by": "박찹쌀",
      "lic": "CC BY-SA 2.0 kr",
      "url": "https://commons.wikimedia.org/wiki/File:%EB%A7%9B%EB%8F%99%EC%82%B0_%EC%82%AC%EC%A7%84.jpg"
    },
    "몽쉘 카카오 생크림케이크": {
      "t": "쁘띠 몽쉘 샤인머스캣 1.jpg",
      "by": "소소하게",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:%EC%81%98%EB%9D%A0_%EB%AA%BD%EC%89%98_%EC%83%A4%EC%9D%B8%EB%A8%B8%EC%8A%A4%EC%BA%A3_1.jpg"
    },
    "바나나킥": {
      "t": "Banana Kick 20201201 001.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Banana_Kick_20201201_001.jpg"
    },
    "밭두렁": {
      "t": "Gangnaengi.jpg",
      "by": "국립국어원",
      "lic": "CC BY-SA 2.0 kr",
      "url": "https://commons.wikimedia.org/wiki/File:Gangnaengi.jpg"
    },
    "버터와플": {
      "t": "Waffle cookies.jpg",
      "by": "GrammarFascist",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Waffle_cookies.jpg"
    },
    "빼빼로": {
      "t": "Pepero-Almond-Sticks.jpg",
      "by": "Evan-Amos",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Pepero-Almond-Sticks.jpg"
    },
    "새우깡": {
      "t": "새우깡 4종 비교 1.jpg",
      "by": "녜이첼",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:%EC%83%88%EC%9A%B0%EA%B9%A1_4%EC%A2%85_%EB%B9%84%EA%B5%90_1.jpg"
    },
    "썬칩": {
      "t": "2019-01-29 18 45 20 Garden Salsa Sun Chips in the Dulles section of Sterling, Loudoun County, Virginia.jpg",
      "by": "Famartin",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2019-01-29_18_45_20_Garden_Salsa_Sun_Chips_in_the_Dulles_section_of_Sterling,_Loudoun_County,_Virginia.jpg"
    },
    "양파링": {
      "t": "과자 양파링 사진.jpg",
      "by": "꽃보다 희망작가",
      "lic": "CC BY 2.0 kr",
      "url": "https://commons.wikimedia.org/wiki/File:%EA%B3%BC%EC%9E%90_%EC%96%91%ED%8C%8C%EB%A7%81_%EC%82%AC%EC%A7%84.jpg"
    },
    "오레오": {
      "t": "Oreo-Two-Cookies.jpg",
      "by": "Evan-Amos",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Oreo-Two-Cookies.jpg"
    },
    "오리온 카스타드": {
      "t": "ORION CUSTARD PIE CHINA VERSION (3).jpg",
      "by": "Dinkun Chen",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:ORION_CUSTARD_PIE_CHINA_VERSION_(3).jpg"
    },
    "오예스": {
      "t": "오예스 사진.jpg",
      "by": "박찹쌀",
      "lic": "CC BY-SA 2.0 kr",
      "url": "https://commons.wikimedia.org/wiki/File:%EC%98%A4%EC%98%88%EC%8A%A4_%EC%82%AC%EC%A7%84.jpg"
    },
    "우마이봉 콘소메맛": {
      "t": "Umaibou.jpg",
      "by": "",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Umaibou.jpg"
    },
    "인디안밥": {
      "t": "인디안밥 사진.jpg",
      "by": "봉승봉승",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:%EC%9D%B8%EB%94%94%EC%95%88%EB%B0%A5_%EC%82%AC%EC%A7%84.jpg"
    },
    "초코칩쿠키": {
      "t": "Choc-Chip-Cookie.jpg",
      "by": "Evan-Amos",
      "lic": "Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Choc-Chip-Cookie.jpg"
    },
    "초코파이": {
      "t": "ORION CHOCO PIE CHINA VERSION (3).jpg",
      "by": "Dinkun Chen",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:ORION_CHOCO_PIE_CHINA_VERSION_(3).jpg"
    },
    "촉촉한 초코칩": {
      "t": "Brown Cookies with Chocolate Toppings 08.jpg",
      "by": "Umasoyee",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Brown_Cookies_with_Chocolate_Toppings_08.jpg"
    },
    "치토스 치즈맛": {
      "t": "Cheetos (14225295386).jpg",
      "by": "Mike Mozart from Funny YouTube, USA",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Cheetos_(14225295386).jpg"
    },
    "칸쵸": {
      "t": "칸쵸 사진.jpg",
      "by": "마리이",
      "lic": "CC BY-SA 2.0 kr",
      "url": "https://commons.wikimedia.org/wiki/File:%EC%B9%B8%EC%B5%B8_%EC%82%AC%EC%A7%84.jpg"
    },
    "프링글스 오리지널": {
      "t": "The Pringles Salt & Vinegar chips.jpg",
      "by": "Doctorine Dark",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:The_Pringles_Salt_%26_Vinegar_chips.jpg"
    },
    "허니버터칩": {
      "t": "해태제과 허니버터칩 5.jpg",
      "by": "수원알림이 *라프*",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:%ED%95%B4%ED%83%9C%EC%A0%9C%EA%B3%BC_%ED%97%88%EB%8B%88%EB%B2%84%ED%84%B0%EC%B9%A9_5.jpg"
    },
    "뻥튀기": {
      "t": "Ppeongtwigi 1.jpg",
      "by": "Hyeon-Jeong Suk",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ppeongtwigi_1.jpg"
    },
    "유과": {
      "t": "Hangwa 2.jpg",
      "by": "charleasema12",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Hangwa_2.jpg"
    },
    "약과": {
      "t": "KOCIS yakgwa, honey cookies (4646996556).jpg",
      "by": "Korea.net / Korean Culture and Information Service",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:KOCIS_yakgwa,_honey_cookies_(4646996556).jpg"
    },
    "츄러스": {
      "t": "Churros en vasos en Londres - A Taste of Spain.jpg",
      "by": "Garry Knight from London, England",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Churros_en_vasos_en_Londres_-_A_Taste_of_Spain.jpg"
    },
    "매운 새우깡": {
      "t": "HK Korean food product 農心集團 Nong Shim Shrimp Snack spicy May-2013.JPG",
      "by": "Pamoa2553",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:HK_Korean_food_product_%E8%BE%B2%E5%BF%83%E9%9B%86%E5%9C%98_Nong_Shim_Shrimp_Snack_spicy_May-2013.JPG"
    },
    "홈런볼 초코맛": {
      "t": "해태 홈런볼 초코 1.jpg",
      "by": "신영균",
      "lic": "CC BY-SA 2.0 KR",
      "url": "https://commons.wikimedia.org/wiki/File:%ED%95%B4%ED%83%9C_%ED%99%88%EB%9F%B0%EB%B3%BC_%EC%B4%88%EC%BD%94_1.jpg"
    },
    "빈츠 카페모카맛": {
      "t": "빈츠 카페모카.jpg",
      "by": "별찌",
      "lic": "CC BY 2.0 KR",
      "url": "https://commons.wikimedia.org/wiki/File:%EB%B9%88%EC%B8%A0_%EC%B9%B4%ED%8E%98%EB%AA%A8%EC%B9%B4.jpg"
    },
    "포테이토칩 육개장맛": {
      "t": "농심 포테이토칩 육개장맛.jpg",
      "by": "몽상가",
      "lic": "CC BY 2.0 KR",
      "url": "https://commons.wikimedia.org/wiki/File:%EB%86%8D%EC%8B%AC_%ED%8F%AC%ED%85%8C%EC%9D%B4%ED%86%A0%EC%B9%A9_%EC%9C%A1%EA%B0%9C%EC%9E%A5%EB%A7%9B.jpg"
    },
    "꼬북칩 콘스프맛": {
      "t": "Kkobuk Chip 20201126 001.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Kkobuk_Chip_20201126_001.jpg"
    },
    "죠리퐁": {
      "t": "Jollypong 20201213 001.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Jollypong_20201213_001.jpg"
    },
    "허니버터칩 프로마쥬블랑맛": {
      "t": "해태제과 허니버터칩 프로마쥬블랑 1.jpg",
      "by": "Do Review Young",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:%ED%95%B4%ED%83%9C%EC%A0%9C%EA%B3%BC_%ED%97%88%EB%8B%88%EB%B2%84%ED%84%B0%EC%B9%A9_%ED%94%84%EB%A1%9C%EB%A7%88%EC%A5%AC%EB%B8%94%EB%9E%91_1.jpg"
    },
    "허니버터칩 체리블라썸맛": {
      "t": "해태제과 허니버터칩 체리 블라썸 1.jpg",
      "by": "살아가며 배워가며",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:%ED%95%B4%ED%83%9C%EC%A0%9C%EA%B3%BC_%ED%97%88%EB%8B%88%EB%B2%84%ED%84%B0%EC%B9%A9_%EC%B2%B4%EB%A6%AC_%EB%B8%94%EB%9D%BC%EC%8D%B8_1.jpg"
    },
    "벌집핏자": {
      "t": "벌집핏자 사진.jpg",
      "by": "Ann",
      "lic": "CC BY-SA 2.0 KR",
      "url": "https://commons.wikimedia.org/wiki/File:%EB%B2%8C%EC%A7%91%ED%95%8F%EC%9E%90_%EC%82%AC%EC%A7%84.jpg"
    },
    "꽃게랑 불짬뽕맛": {
      "t": "꽃게랑 불짬뽕.jpg",
      "by": "올리뷰",
      "lic": "CC BY-SA 2.0 KR",
      "url": "https://commons.wikimedia.org/wiki/File:%EA%BD%83%EA%B2%8C%EB%9E%91_%EB%B6%88%EC%A7%AC%EB%BD%95.jpg"
    },
    "꾀돌이": {
      "t": "Kkoedori.jpg",
      "by": "Toobigtokale",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Kkoedori.jpg"
    },
    "뻥이요 카라멜맛": {
      "t": "헤이루 뻥이요 카라멜 1.jpg",
      "by": "박둘리",
      "lic": "CC BY-SA 2.0 KR",
      "url": "https://commons.wikimedia.org/wiki/File:%ED%97%A4%EC%9D%B4%EB%A3%A8_%EB%BB%A5%EC%9D%B4%EC%9A%94_%EC%B9%B4%EB%9D%BC%EB%A9%9C_1.jpg"
    },
    "고구마깡": {
      "t": "Sweet Potato Snack 20201201 001.jpg",
      "by": "Mobius6",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Sweet_Potato_Snack_20201201_001.jpg"
    },
    "옥수수깡": {
      "t": "옥수수깡 1.jpg",
      "by": "안나주",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:%EC%98%A5%EC%88%98%EC%88%98%EA%B9%A1_1.jpg"
    },
    "오레오 골든맛": {
      "t": "Golden Oreo cookie, Winschoten (2021) 01.jpg",
      "by": "Donald Trung Quoc Don (Chữ Hán: 徵國單)",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Golden_Oreo_cookie%2C_Winschoten_%282021%29_01.jpg"
    },
    "작은별 딸기스낵": {
      "t": "헤이루 작은별딸기스낵 1.jpg",
      "by": "박둘리",
      "lic": "CC BY-SA 2.0 KR",
      "url": "https://commons.wikimedia.org/wiki/File:%ED%97%A4%EC%9D%B4%EB%A3%A8_%EC%9E%91%EC%9D%80%EB%B3%84%EB%94%B8%EA%B8%B0%EC%8A%A4%EB%82%B5_1.jpg"
    },
    "초코파이 바나나맛": {
      "t": "Choco Pie Banana.jpg",
      "by": "린눈라단",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Choco_Pie_Banana.jpg"
    },
    "로투스": {
      "t": "Lotus Biscoff Cookie.jpg",
      "by": "CCLB 2023",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lotus_Biscoff_Cookie.jpg"
    },
    "오레오 피넛버터+초콜릿크림맛": {
      "t": "Peanut butter and chocolate oreos, 2015-06-06.jpg",
      "by": "Crisco 1492",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Peanut_butter_and_chocolate_oreos%2C_2015-06-06.jpg"
    }
  },
  "soccer": {
    "리오넬 메시": {
      "t": "Leo Messi Argentina v Egypt 7 July 2026-1.jpg",
      "by": "Bryan Berlin",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg"
    },
    "크리스티아누 호날두": {
      "t": "Cristiano Ronaldo Croatia v Portugal 2 July 2026-075 (cropped).jpg",
      "by": "Bryan Berlin",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg"
    },
    "펠레": {
      "t": "Pele con brasil (cropped).jpg",
      "by": "미상",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:Pele_con_brasil_%28cropped%29.jpg"
    },
    "호나우두": {
      "t": "12.12.2025 – Cerimônia de lançamento do SBT News - 54980664160 (cropped2).jpg",
      "by": "Lula Oficial",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:12.12.2025_%E2%80%93_Cerim%C3%B4nia_de_lan%C3%A7amento_do_SBT_News_-_54980664160_%28cropped2%29.jpg"
    },
    "손흥민": {
      "t": "Son Heung-min NYCFC v LAFC 17 October 2026-057.jpg",
      "by": "Bryan Berlin",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Son_Heung-min_NYCFC_v_LAFC_17_October_2026-057.jpg"
    },
    "호나우지뉴": {
      "t": "2019 - Press conferences - Day 1 ENX 6950 (49019873887) (cropped).jpg",
      "by": "Web Summit",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:2019_-_Press_conferences_-_Day_1_ENX_6950_%2849019873887%29_%28cropped%29.jpg"
    },
    "네이마르": {
      "t": "Neymar Junior Brazil V Morocco 13 June 2026-40.jpg",
      "by": "Bryan Berlin",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Neymar_Junior_Brazil_V_Morocco_13_June_2026-40.jpg"
    },
    "라민 야말": {
      "t": "Lamine Yamal France v Spain 7.24.26-142.jpg",
      "by": "Bryan Berlin",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lamine_Yamal_France_v_Spain_7.24.26-142.jpg"
    },
    "킬리안 음바페": {
      "t": "Kylian Mbappe France v Senegal 16 June 2026-391 (cropped).jpg",
      "by": "Bryan Berlin",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Kylian_Mbappe_France_v_Senegal_16_June_2026-391_%28cropped%29.jpg"
    },
    "티에리 앙리": {
      "t": "Thierry Henry (51649035951) (cropped).jpg",
      "by": "Web Summit",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Thierry_Henry_%2851649035951%29_%28cropped%29.jpg"
    },
    "해리 케인": {
      "t": "Harry Kane England v Ghana 23 June 2026-219 (cropped).jpg",
      "by": "Bryan Berlin",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Harry_Kane_England_v_Ghana_23_June_2026-219_%28cropped%29.jpg"
    },
    "카카": {
      "t": "Kaká visited Stadium St. Petersburg.jpg",
      "by": "Евгений Асмолов",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Kak%C3%A1_visited_Stadium_St._Petersburg.jpg"
    },
    "엘링 홀란": {
      "t": "Erling Braut Haaland Norway.jpg",
      "by": "Jahrenvisuals",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Erling_Braut_Haaland_Norway.jpg"
    },
    "요한 크루이프": {
      "t": "Johan Cruijff (1974).jpg",
      "by": "Rob Mieremet / Anefo",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Johan_Cruijff_%281974%29.jpg"
    },
    "레반도프스키": {
      "t": "Robert Lewandowski NYCFC v Chicago 25 July 2026-383.jpg",
      "by": "Bryan Berlin",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Robert_Lewandowski_NYCFC_v_Chicago_25_July_2026-383.jpg"
    },
    "우레이": {
      "t": "Wu Lei 20191101 (cropped).jpg",
      "by": "El Loko Foto",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Wu_Lei_20191101_%28cropped%29.jpg"
    },
    "즐라탄 이브라히모비치": {
      "t": "Zlatan Ibrahimović nyc.jpg",
      "by": "Colleen Sturtevant",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Zlatan_Ibrahimovi%C4%87_nyc.jpg"
    },
    "차범근": {
      "t": "Cha Bum Kun.jpg",
      "by": "Nationaal Archief / ANEFO",
      "lic": "CC BY-SA 3.0 NL",
      "url": "https://commons.wikimedia.org/wiki/File:Cha_Bum_Kun.jpg"
    },
    "안정환": {
      "t": "Ahn Jung-hwan in November 2021.png",
      "by": "안정환 19",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ahn_Jung-hwan_in_November_2021.png"
    },
    "디디에 드록바": {
      "t": "Didier Drogba (2019) (cropped2).jpg",
      "by": "Y.Leclercq©",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Didier_Drogba_%282019%29_%28cropped2%29.jpg"
    },
    "웨인 루니": {
      "t": "Wayne Rooney (50121495731) (cropped).jpg",
      "by": "All-Pro Reels from District of Columbia, USA",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Wayne_Rooney_%2850121495731%29_%28cropped%29.jpg"
    },
    "게르트 뮐러": {
      "t": "Gerd Müller c1973 (cropped).jpg",
      "by": "미상",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:Gerd_M%C3%BCller_c1973_%28cropped%29.jpg"
    },
    "페렌츠 푸스카스": {
      "t": "Ferenc Puskas en 1965.jpg",
      "by": "Panini",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:Ferenc_Puskas_en_1965.jpg"
    },
    "카림 벤제마": {
      "t": "Karim Benzema vs. FC Schalke 04 (16647992937).jpg",
      "by": "Chris Deahr",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Karim_Benzema_vs._FC_Schalke_04_%2816647992937%29.jpg"
    },
    "에덴 아자르": {
      "t": "Eden Hazard at Baku before 2019 UEFA Europe League Final.jpg",
      "by": "Amir Hosseini",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Eden_Hazard_at_Baku_before_2019_UEFA_Europe_League_Final.jpg"
    },
    "황희찬": {
      "t": "240622 황희찬 풋볼 페스티벌.jpg",
      "by": "Explicit",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:240622_%ED%99%A9%ED%9D%AC%EC%B0%AC_%ED%92%8B%EB%B3%BC_%ED%8E%98%EC%8A%A4%ED%8B%B0%EB%B2%8C.jpg"
    },
    "에우제비우": {
      "t": "Eusebio en 1973.jpg",
      "by": "Panini",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:Eusebio_en_1973.jpg"
    },
    "루이스 수아레스": {
      "t": "Luis Suárez 2026 (cropped).jpg",
      "by": "The White House",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:Luis_Su%C3%A1rez_2026_%28cropped%29.jpg"
    },
    "이동국": {
      "t": "이동국 2020년.jpg",
      "by": "GOAL TV",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:%EC%9D%B4%EB%8F%99%EA%B5%AD_2020%EB%85%84.jpg"
    },
    "우스만 뎀벨레": {
      "t": "Ousmane Dembele France v Senegal 16 June 2026-341 (cropped).jpg",
      "by": "Bryan Berlin",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ousmane_Dembele_France_v_Senegal_16_June_2026-341_%28cropped%29.jpg"
    },
    "마르코 반 바스텐": {
      "t": "Marco van Basten (2) (cropped).jpg",
      "by": "Paul Blank",
      "lic": "CC BY 2.5",
      "url": "https://commons.wikimedia.org/wiki/File:Marco_van_Basten_%282%29_%28cropped%29.jpg"
    },
    "박주영": {
      "t": "FC서울 2016 K리그 우승! 황선홍감독 박주영, 다카하기 인터뷰 0.51 minutes Scene.jpg",
      "by": "Official Youtube account of KBS 뷰(KBS View)",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:FC%EC%84%9C%EC%9A%B8_2016_K%EB%A6%AC%EA%B7%B8_%EC%9A%B0%EC%8A%B9%21_%ED%99%A9%EC%84%A0%ED%99%8D%EA%B0%90%EB%8F%85_%EB%B0%95%EC%A3%BC%EC%98%81%2C_%EB%8B%A4%EC%B9%B4%ED%95%98%EA%B8%B0_%EC%9D%B8%ED%84%B0%EB%B7%B0_0.51_minutes_Scene.jpg"
    },
    "가레스 베일": {
      "t": "2022 FIFA World Cup United States 1–1 Wales - (32) (cropped).jpg",
      "by": "حسین ظهروند",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2022_FIFA_World_Cup_United_States_1%E2%80%931_Wales_-_%2832%29_%28cropped%29.jpg"
    },
    "앙투안 그리즈만": {
      "t": "FRA-ARG (10) (cropped).jpg",
      "by": "Антон Зайцев",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:FRA-ARG_%2810%29_%28cropped%29.jpg"
    },
    "모하메드 살라": {
      "t": "Mohamed Salah Argentina v Egypt 7 July 2026-163 (cropped).jpg",
      "by": "Bryan Berlin",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Mohamed_Salah_Argentina_v_Egypt_7_July_2026-163_%28cropped%29.jpg"
    },
    "사무엘 에투": {
      "t": "Sammuel Eto'o Fils 02.jpg",
      "by": "BACHELOR45",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Sammuel_Eto%27o_Fils_02.jpg"
    },
    "조지 베스트": {
      "t": "George best 1976.jpg",
      "by": "Nationaal Archief / ANEFO",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:George_best_1976.jpg"
    },
    "페르난도 토레스": {
      "t": "Fernando Torres 2017.jpg",
      "by": "cristina cifuentes",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Fernando_Torres_2017.jpg"
    },
    "라울": {
      "t": "25th Laureus World Sports Awards - Raúl - 240422 132916-2 (cropped).jpg",
      "by": "Barcex",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:25th_Laureus_World_Sports_Awards_-_Ra%C3%BAl_-_240422_132916-2_%28cropped%29.jpg"
    },
    "안드리 셰브첸코": {
      "t": "Andriy Shevchenko Volia Space 03 (cropped).png",
      "by": "Міністерство молоді та спорту України",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Andriy_Shevchenko_Volia_Space_03_%28cropped%29.png"
    },
    "토마스 뮐러": {
      "t": "FC Red Bull Salzburg gegen Bayern München (2025-01-06 Testspiel) 19.jpg",
      "by": "Werner100359",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:FC_Red_Bull_Salzburg_gegen_Bayern_M%C3%BCnchen_%282025-01-06_Testspiel%29_19.jpg"
    },
    "세르히오 아구에로": {
      "t": "Agüero in 2018.jpg",
      "by": "Кирилл Венедиктов",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ag%C3%BCero_in_2018.jpg"
    },
    "아르연 로벤": {
      "t": "2019147183036 2019-05-27 Fussball 1.FC Kaiserslautern vs FC Bayern München - Sven - 1D X MK II - 0196 - B70I8495 (cropped).jpg",
      "by": "Sven Mandel",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2019147183036_2019-05-27_Fussball_1.FC_Kaiserslautern_vs_FC_Bayern_M%C3%BCnchen_-_Sven_-_1D_X_MK_II_-_0196_-_B70I8495_%28cropped%29.jpg"
    },
    "데니스 베르캄프": {
      "t": "Dennis Bergkamp 2014 (cropped).jpg",
      "by": "Kieran Clarke",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Dennis_Bergkamp_2014_%28cropped%29.jpg"
    },
    "필리포 인자기": {
      "t": "Filippo Inzaghi 2011.jpg",
      "by": "Delfort",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Filippo_Inzaghi_2011.jpg"
    },
    "제이미 바디": {
      "t": "Jamie Vardy 2018 (cropped).jpg",
      "by": "Кирилл Венедиктов",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Jamie_Vardy_2018_%28cropped%29.jpg"
    },
    "마이클 오웬": {
      "t": "Michael Owen.jpg",
      "by": "David Seow",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Michael_Owen.jpg"
    },
    "에릭 칸토나": {
      "t": "Eric Cantona Cannes 2009.jpg",
      "by": "Georges Biard",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Eric_Cantona_Cannes_2009.jpg"
    },
    "비니시우스 주니오르": {
      "t": "Vinícius Júnior Brazil V Morocco 13 June 2026-207 (cropped).jpg",
      "by": "Bryan Berlin",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Vin%C3%ADcius_J%C3%BAnior_Brazil_V_Morocco_13_June_2026-207_%28cropped%29.jpg"
    },
    "로베르토 바조": {
      "t": "روبرتو باجو (cropped).jpg",
      "by": "AbolfaZl0990",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:%D8%B1%D9%88%D8%A8%D8%B1%D8%AA%D9%88_%D8%A8%D8%A7%D8%AC%D9%88_%28cropped%29.jpg"
    },
    "라우타로 마르티네스": {
      "t": "Lautaro Martinez Argentina v Spain 19 July 2026-049 (cropped).jpg",
      "by": "Bryan Berlin",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lautaro_Martinez_Argentina_v_Spain_19_July_2026-049_%28cropped%29.jpg"
    },
    "위르겐 클린스만": {
      "t": "Jürgen Klinsmann 14021113000678638425063004371092 64131.jpg",
      "by": "M. Sadegh Nikgostar",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:J%C3%BCrgen_Klinsmann_14021113000678638425063004371092_64131.jpg"
    },
    "조지 웨아": {
      "t": "Clar Weah, George Weah, Joe Biden, Jill Biden (cropped).jpg",
      "by": "미국 국무부(U.S. Department of State)",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:Clar_Weah%2C_George_Weah%2C_Joe_Biden%2C_Jill_Biden_%28cropped%29.jpg"
    },
    "루이스 나니": {
      "t": "New Zealand-Portugal Nani.jpg",
      "by": "Кирилл Венедиктов",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:New_Zealand-Portugal_Nani.jpg"
    },
    "다비드 비야": {
      "t": "Spain-Tahiti, Confederations Cup 2013 (02) (Villa crop).jpg",
      "by": "Tânia Rêgo/ABr",
      "lic": "CC BY 3.0 BR",
      "url": "https://commons.wikimedia.org/wiki/File:Spain-Tahiti%2C_Confederations_Cup_2013_%2802%29_%28Villa_crop%29.jpg"
    },
    "알렉산드로 델피에로": {
      "t": "25th Laureus World Sports Awards - Alessandro Del Piero - 240421 155220 (cropped) (cropped).jpg",
      "by": "Barcex",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:25th_Laureus_World_Sports_Awards_-_Alessandro_Del_Piero_-_240421_155220_%28cropped%29_%28cropped%29.jpg"
    },
    "피터 크라우치": {
      "t": "Chelsea 3 Stoke 0 (13677350585) - Peter Crouch (cropped).jpg",
      "by": "/",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Chelsea_3_Stoke_0_%2813677350585%29_-_Peter_Crouch_%28cropped%29.jpg"
    },
    "마리오 발로텔리": {
      "t": "Mario-Balotelli-Al-Ittifaq-2026.jpg",
      "by": "Amirhosseinnakhaeii",
      "lic": "CC0",
      "url": "https://commons.wikimedia.org/wiki/File:Mario-Balotelli-Al-Ittifaq-2026.jpg"
    },
    "앨런 시어러": {
      "t": "Alan Shearer 2008.jpg",
      "by": "Originally carltonreid; retouched by DFS454",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Alan_Shearer_2008.jpg"
    },
    "로빈 반 페르시": {
      "t": "Loco-Fener (10).jpg",
      "by": "Елена Рыбакова",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Loco-Fener_%2810%29.jpg"
    },
    "사디오 마네": {
      "t": "Sadio Mane France v Senegal 16 June 2026-450.jpg",
      "by": "Bryan Berlin",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Sadio_Mane_France_v_Senegal_16_June_2026-450.jpg"
    },
    "앙헬 디마리아": {
      "t": "NIG-ARG (5).jpg",
      "by": "Кирилл Венедиктов",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:NIG-ARG_%285%29.jpg"
    },
    "흐비차 크바라츠헬리아": {
      "t": "Khvicha Kvaratskhelia 2019.jpg",
      "by": "Анна Нэсси",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Khvicha_Kvaratskhelia_2019.jpg"
    },
    "다니엘 스터리지": {
      "t": "LFC Parade 2019 01 Daniel Sturridge.jpg",
      "by": "Eric The Fish from UK",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:LFC_Parade_2019_01_Daniel_Sturridge.jpg"
    },
    "프랑크 리베리": {
      "t": "Franck Ribery 2019 (cropped).jpg",
      "by": "Sven Mandel",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Franck_Ribery_2019_%28cropped%29.jpg"
    },
    "호마리우": {
      "t": "Senadores da 57ª Legislatura (52689451805) (cropped - 3x4).jpg",
      "by": "Agência Senado from Brasilia, Brazil",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Senadores_da_57%C2%AA_Legislatura_%2852689451805%29_%28cropped_-_3x4%29.jpg"
    },
    "페드로": {
      "t": "Barça - Napoli - 20140806 - Pedro Rodriguez (cropped).jpg",
      "by": "Clément Bucco-Lechat",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Bar%C3%A7a_-_Napoli_-_20140806_-_Pedro_Rodriguez_%28cropped%29.jpg"
    },
    "부트라게뇨": {
      "t": "25th Laureus World Sports Awards - Red Carpet - Emilio Butragueño - 240422 191751-2 (cropped).jpg",
      "by": "Barcex",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:25th_Laureus_World_Sports_Awards_-_Red_Carpet_-_Emilio_Butrague%C3%B1o_-_240422_191751-2_%28cropped%29.jpg"
    },
    "올리비에 지루": {
      "t": "Olivier Giroud December 2024.png",
      "by": "MHSC TV - Montpellier Hérault Sport Club",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Olivier_Giroud_December_2024.png"
    },
    "페르난도 모리엔테스": {
      "t": "Fernando Morientes - 53822470816.jpg",
      "by": "Chin Yu Chu",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Fernando_Morientes_-_53822470816.jpg"
    },
    "에르난 크레스포": {
      "t": "Chelsea Legends 1 Inter Forever 4 (27457022797).jpg",
      "by": "@cfcunofficial (Chelsea Debs) London from London, UK",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Chelsea_Legends_1_Inter_Forever_4_%2827457022797%29.jpg"
    },
    "파울로 디발라": {
      "t": "Матч «Динамо» - «Ювентус» 0-2. 20 октября 2020 года — 1153905 (cropped).jpg",
      "by": "Olga Shcherbytska (편집: Danyele)",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:%D0%9C%D0%B0%D1%82%D1%87_%C2%AB%D0%94%D0%B8%D0%BD%D0%B0%D0%BC%D0%BE%C2%BB_-_%C2%AB%D0%AE%D0%B2%D0%B5%D0%BD%D1%82%D1%83%D1%81%C2%BB_0-2._20_%D0%BE%D0%BA%D1%82%D1%8F%D0%B1%D1%80%D1%8F_2020_%D0%B3%D0%BE%D0%B4%D0%B0_%E2%80%94_1153905_%28cropped%29.jpg"
    },
    "마리오 고메스": {
      "t": "Mario gomez.jpg",
      "by": "Jeollo von VfB-exklusiv.de",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Mario_gomez.jpg"
    },
    "에딘손 카바니": {
      "t": "PALMEIRAS X BOCA JUNIORS - COPA LIBERTADORES 2023 - 53286889335 (cropped 2).jpg",
      "by": "soccerdigital",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:PALMEIRAS_X_BOCA_JUNIORS_-_COPA_LIBERTADORES_2023_-_53286889335_%28cropped_2%29.jpg"
    },
    "앤디 콜": {
      "t": "Andy Cole in 2014.jpg",
      "by": "Norio NAKAYAMA from saitama, japan",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Andy_Cole_in_2014.jpg"
    },
    "마르코 로이스": {
      "t": "2023-08-12 TSV Schott Mainz gegen Borussia Dortmund (DFB-Pokal 2023-24) by Sandro Halank–126.jpg",
      "by": "Sandro Halank, Wikimedia Commons",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2023-08-12_TSV_Schott_Mainz_gegen_Borussia_Dortmund_%28DFB-Pokal_2023-24%29_by_Sandro_Halank%E2%80%93126.jpg"
    },
    "디에고 포를란": {
      "t": "U10 Diego Forlán 7524.jpg",
      "by": "Ailura",
      "lic": "CC BY-SA 3.0 AT",
      "url": "https://commons.wikimedia.org/wiki/File:U10_Diego_Forl%C3%A1n_7524.jpg"
    },
    "가브리엘 바티스투타": {
      "t": "Omar Batistuta (2).jpg",
      "by": "Roberto Vicario",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Omar_Batistuta_%282%29.jpg"
    },
    "미로슬라프 클로제": {
      "t": "2016209185719 2016-07-27 Champions for Charity - Sven - 1D X - 0149 - DV3P4742 mod.jpg",
      "by": "Sven Mandel",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2016209185719_2016-07-27_Champions_for_Charity_-_Sven_-_1D_X_-_0149_-_DV3P4742_mod.jpg"
    },
    "로멜로 루카쿠": {
      "t": "Romelu Lukaku Belgium v USA 6 July 2026-038.jpg",
      "by": "Bryan Berlin",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Romelu_Lukaku_Belgium_v_USA_6_July_2026-038.jpg"
    },
    "아드리아누": {
      "t": "Adriano 2009 (cropped).jpg",
      "by": "José Cruz/A Br",
      "lic": "CC BY 3.0 BR",
      "url": "https://commons.wikimedia.org/wiki/File:Adriano_2009_%28cropped%29.jpg"
    },
    "장 피에르 파팽": {
      "t": "PapinJP1997 (cropped).jpg",
      "by": "Leo Medvedev/Лев Леонидович Медведев",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:PapinJP1997_%28cropped%29.jpg"
    },
    "잔루카 비알리": {
      "t": "Gianluca Vialli.jpg",
      "by": "RISE",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Gianluca_Vialli.jpg"
    },
    "이안 라이트": {
      "t": "Ian Wright at SXSW London June 2025 (cropped).jpg",
      "by": "Duk3L1xon",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ian_Wright_at_SXSW_London_June_2025_%28cropped%29.jpg"
    },
    "카를로스 테베즈": {
      "t": "Carlos Tevez with Argentina November 2014 (cropped).jpg",
      "by": "Egghead06",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Carlos_Tevez_with_Argentina_November_2014_%28cropped%29.jpg"
    },
    "마리오 만주키치": {
      "t": "Mario Mandžukić in 2018.jpg",
      "by": "Антон Зайцев",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Mario_Mand%C5%BEuki%C4%87_in_2018.jpg"
    },
    "오바메양": {
      "t": "1 Pierre-Emerick Aubameyang (cropped).jpg",
      "by": "Chensiyuan",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:1_Pierre-Emerick_Aubameyang_%28cropped%29.jpg"
    },
    "헨릭 라르손": {
      "t": "Henrik Larsson in Jan 2014.jpg",
      "by": "Frankie Fouganthin",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Henrik_Larsson_in_Jan_2014.jpg"
    },
    "얀 콜러": {
      "t": "Jan Koller 2019.jpg",
      "by": "David Sedlecký",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Jan_Koller_2019.jpg"
    },
    "반니스텔로이": {
      "t": "Ruud van Nistelrooy 2017.jpg",
      "by": "Ardfern",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ruud_van_Nistelrooy_2017.jpg"
    },
    "우고 산체스": {
      "t": "Huguito.jpg",
      "by": "Wikilast",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Huguito.jpg"
    },
    "다비드 트레제게": {
      "t": "David Trezeguet became Save the Dream Ambassador, 2017 (cropped).jpg",
      "by": "Save the Dream from Doha, Qatar",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:David_Trezeguet_became_Save_the_Dream_Ambassador%2C_2017_%28cropped%29.jpg"
    },
    "디에고 코스타": {
      "t": "Iran and Spain match at the FIFA World Cup 23.jpg",
      "by": "Mahdi Zare/Fars News Agency",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Iran_and_Spain_match_at_the_FIFA_World_Cup_23.jpg"
    },
    "게리 리네커": {
      "t": "Prime Minister Keir Starmer hosts St George's Day Reception (54470857860) (cropped).jpg",
      "by": "Lauren Hurley / No 10 Downing Street",
      "lic": "저작자 표시(Attribution)",
      "url": "https://commons.wikimedia.org/wiki/File:Prime_Minister_Keir_Starmer_hosts_St_George%27s_Day_Reception_%2854470857860%29_%28cropped%29.jpg"
    },
    "디미타르 베르바토프": {
      "t": "Dimitar Berbatov - 53689576017.jpg",
      "by": "Chin Yu Chu",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Dimitar_Berbatov_-_53689576017.jpg"
    },
    "올레 군나르 솔샤르": {
      "t": "Ole Gunnar Solskjaer Trondheim2011-1 crop.jpg",
      "by": "Tor Atle Kleven",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ole_Gunnar_Solskjaer_Trondheim2011-1_crop.jpg"
    },
    "다보르 슈케르": {
      "t": "Football against poverty 2014 - Davor Šuker (cropped).jpg",
      "by": "Ludovic Péron",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Football_against_poverty_2014_-_Davor_%C5%A0uker_%28cropped%29.jpg"
    },
    "스토이치코프": {
      "t": "Stoichkov in 2016.jpg",
      "by": "Biser Todorov",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Stoichkov_in_2016.jpg"
    },
    "에딘 제코": {
      "t": "20150331 2026 AUT BIH 2177 Edin Džeko (cropped).jpg",
      "by": "Ailura",
      "lic": "CC BY-SA 3.0 AT",
      "url": "https://commons.wikimedia.org/wiki/File:20150331_2026_AUT_BIH_2177_Edin_D%C5%BEeko_%28cropped%29.jpg"
    },
    "로비 킨": {
      "t": "2013 Robbie Keane (cropped).jpg",
      "by": "Michael Kranewitter",
      "lic": "CC BY-SA 3.0 AT",
      "url": "https://commons.wikimedia.org/wiki/File:2013_Robbie_Keane_%28cropped%29.jpg"
    },
    "곤살로 이과인": {
      "t": "NIG-ARG (22).jpg",
      "by": "Кирилл Венедиктов",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:NIG-ARG_%2822%29.jpg"
    },
    "임모빌레": {
      "t": "Ciro Immobile 20240803 (cropped).jpg",
      "by": "Beşiktaş JK (Flickr)",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ciro_Immobile_20240803_%28cropped%29.jpg"
    },
    "클라스얀 훈텔라르": {
      "t": "Klaas-Jan Huntelaar in 2015 (crop).png",
      "by": "Der Auslöser",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Klaas-Jan_Huntelaar_in_2015_%28crop%29.png"
    },
    "클라위베르트": {
      "t": "Patrick Kluivert at Web Summit 2024 (cropped 2).jpg",
      "by": "Web Summit",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Patrick_Kluivert_at_Web_Summit_2024_%28cropped_2%29.jpg"
    },
    "파울로 로시": {
      "t": "Paolo Rossi Vicenza.jpg",
      "by": "Snake90 (it.wikipedia 업로더)",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:Paolo_Rossi_Vicenza.jpg"
    },
    "치차리토": {
      "t": "Javier Hernández Paley Center Fox Sports Soccer-12.jpg",
      "by": "Bryan Berlin",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Javier_Hern%C3%A1ndez_Paley_Center_Fox_Sports_Soccer-12.jpg"
    },
    "라힘 스털링": {
      "t": "Raheem Sterling 2018.jpg",
      "by": "Антон Зайцев",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Raheem_Sterling_2018.jpg"
    },
    "빅터 오시멘": {
      "t": "Victor-osimhen-nigeria-2024-3-4.jpg",
      "by": "Fédération Guinéenne Football",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:Victor-osimhen-nigeria-2024-3-4.jpg"
    },
    "아데바요르": {
      "t": "Emmanuel Adebayor - Lech - Manchester 026.jpg",
      "by": "Roger Gorączniak",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Emmanuel_Adebayor_-_Lech_-_Manchester_026.jpg"
    },
    "알렉시스 산체스": {
      "t": "Alexis Sánchez 2017.jpg",
      "by": "Кирилл Венедиктов",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Alexis_S%C3%A1nchez_2017.jpg"
    },
    "디에고 밀리토": {
      "t": "Diego Milito (22677058983) (cropped).jpg",
      "by": "Prensa TV Pública from Buenos Aires, Argentina",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Diego_Milito_%2822677058983%29_%28cropped%29.jpg"
    },
    "호비뉴": {
      "t": "Robinho061115-2 (cropped 2).jpg",
      "by": "Reto Stauffer, www.hopp-schwiiz.ch",
      "lic": "CC BY-SA 2.0 DE",
      "url": "https://commons.wikimedia.org/wiki/File:Robinho061115-2_%28cropped_2%29.jpg"
    },
    "호베르투 피르미누": {
      "t": "20180610 FIFA Friendly Match Austria vs. Brazil Roberto Firmino 850 1557.jpg",
      "by": "Granada",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:20180610_FIFA_Friendly_Match_Austria_vs._Brazil_Roberto_Firmino_850_1557.jpg"
    },
    "알바로 모라타": {
      "t": "Álvaro Morata in 2025.jpg",
      "by": "Biso",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:%C3%81lvaro_Morata_in_2025.jpg"
    },
    "라다멜 팔카오": {
      "t": "Radamel Falcao García en Millonarios.jpg",
      "by": "Futbolero",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Radamel_Falcao_Garc%C3%ADa_en_Millonarios.jpg"
    },
    "올리버 비어호프": {
      "t": "2018-11-30 DFB presentation of the new head coach of the National Womens Team StP 6868 LR10 by Stepro.jpg",
      "by": "Steffen Prößdorf",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2018-11-30_DFB_presentation_of_the_new_head_coach_of_the_National_Womens_Team_StP_6868_LR10_by_Stepro.jpg"
    },
    "테디 셰링엄": {
      "t": "Teddy Sheringham - 53492983124 (original).jpg",
      "by": "Chin Yu Chu",
      "lic": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Teddy_Sheringham_-_53492983124_%28original%29.jpg"
    },
    "루카 토니": {
      "t": "FC Zenit Saint Petersburg vs. Juventus, 20 October 2021 33 (Luca Toni).jpg",
      "by": "Kirill Venediktov",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:FC_Zenit_Saint_Petersburg_vs._Juventus%2C_20_October_2021_33_%28Luca_Toni%29.jpg"
    },
    "저메인 데포": {
      "t": "Jermain-Defoe (cropped).jpg",
      "by": "Paulblank",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Jermain-Defoe_%28cropped%29.jpg"
    },
    "마우로 이카르디": {
      "t": "Mauro Icardi en 2025.jpg",
      "by": "Telefe",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Mauro_Icardi_en_2025.jpg"
    },
    "파울레타": {
      "t": "Pedro Pauleta 2012.jpg",
      "by": "Christophe95",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Pedro_Pauleta_2012.jpg"
    },
    "니콜라스 아넬카": {
      "t": "Nicolas Anelka 4720.jpg",
      "by": "Amarhgil",
      "lic": "저작자 표시(Attribution)",
      "url": "https://commons.wikimedia.org/wiki/File:Nicolas_Anelka_4720.jpg"
    },
    "시오 월콧": {
      "t": "Theo Walcott happy with his goal! 1 (16501335572) (cropped).jpg",
      "by": "Ronnie Macdonald from Chelmsford and Largs, United Kingdom",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Theo_Walcott_happy_with_his_goal%21_1_%2816501335572%29_%28cropped%29.jpg"
    },
    "크리스티안 비에리": {
      "t": "Christian Vieri (cropped).jpg",
      "by": "Roberto Vicario",
      "lic": "CC BY-SA 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Christian_Vieri_%28cropped%29.jpg"
    },
    "루카스 포돌스키": {
      "t": "Lukas Podolski 2023.jpg",
      "by": "Jacek Stanislawek",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lukas_Podolski_2023.jpg"
    },
    "티모 베르너": {
      "t": "2020-03-10 Fußball, Männer, UEFA Champions League Achtelfinale, RB Leipzig - Tottenham Hotspur 1DX 3684 by Stepro.jpg",
      "by": "Steffen Prößdorf",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:2020-03-10_Fu%C3%9Fball%2C_M%C3%A4nner%2C_UEFA_Champions_League_Achtelfinale%2C_RB_Leipzig_-_Tottenham_Hotspur_1DX_3684_by_Stepro.jpg"
    },
    "오카자키 신지": {
      "t": "Shinji Okazaki Japan 2018.jpg",
      "by": "Endoyatto",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:Shinji_Okazaki_Japan_2018.jpg"
    },
    "히바우두": {
      "t": "Rivaldo bunyodkor 2010.jpg",
      "by": "Nursultan12",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Rivaldo_bunyodkor_2010.jpg"
    }
  },
  "samgukLoL": {
    "내 계정 빌려가서 7일 정지시켜 놓는 유비": {
      "t": "Liu Bei Tang.jpg",
      "by": "Yan Liben (閻立本)",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:Liu_Bei_Tang.jpg"
    },
    "논타겟 스킬 못맞추면 친구고 뭐고 손찌검하는 종회": {
      "t": "Zhong Hui Qing portrait.jpg",
      "by": "Unknown author",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:Zhong_Hui_Qing_portrait.jpg"
    },
    "분위기 좋게 내전중인데 뒤늦게 껴서 혼자 분위기 창내는 조비": {
      "t": "Cao Pi Tang.jpg",
      "by": "Yan Li-pen",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:Cao_Pi_Tang.jpg"
    },
    "꼴받으면 자기편 어디있다고 전챗으로 실시간 브리핑하는 장송": {
      "t": "張松 (cropped).jpg",
      "by": "청나라 1644년 간행본 삽화 (Wei jing tang)",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:%E5%BC%B5%E6%9D%BE_%28cropped%29.jpg"
    },
    "게임하다가 서운했던거 담아뒀다가 몇년 뒤에 꼽주는 법정": {
      "t": "FaZheng.jpg",
      "by": "미상",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:FaZheng.jpg"
    },
    "딸피를 치는건 원딜의 도리가 아니라며 살려보내는 황충": {
      "t": "Huang Zhong Portrait.jpg",
      "by": "|Permission=",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:Huang_Zhong_Portrait.jpg"
    },
    "디코로 파티원 구해서 겜중에 여자꼬실 생각만 하는 조조": {
      "t": "Cao Cao scth.jpg",
      "by": "Wang Qi",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:Cao_Cao_scth.jpg"
    },
    "템살때마다 3분씩 고민하는 원소": {
      "t": "Yuan Shao Portrait.jpg",
      "by": "Plastictv (en.wikipedia 업로더)",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:Yuan_Shao_Portrait.jpg"
    },
    "게임 안풀리면 pc방 옮기자는 동탁": {
      "t": "Dong Zhuo Qing Dynasty Illustration.jpg",
      "by": "Unknown author",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:Dong_Zhuo_Qing_Dynasty_Illustration.jpg"
    },
    "키보드만 사용하는 예형": {
      "t": "Mi Heng Qing portait.jpg",
      "by": "Unknown author",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:Mi_Heng_Qing_portait.jpg"
    },
    "뭐하는지 모르겠는 서폿 간옹": {
      "t": "Jian Yong 2016 Han Zhao Lie Miao.jpg",
      "by": "Morio",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Jian_Yong_2016_Han_Zhao_Lie_Miao.jpg"
    },
    "디코로 여왕벌 놀이하는 초선": {
      "t": "Diaochan Qing Dynasty Illustration.jpg",
      "by": "Unknown author",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:Diaochan_Qing_Dynasty_Illustration.jpg"
    },
    "7초마다 카톡하는 조식": {
      "t": "CaoZhiPortrait.jpg",
      "by": "미상",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:CaoZhiPortrait.jpg"
    },
    "수명 늘린다고 선존야 맞추고 기도메타 들어가는 제갈량": {
      "t": "明人绘 《诸葛亮像》（南薰殿本）.jpg",
      "by": "미상",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:%E6%98%8E%E4%BA%BA%E7%BB%98_%E3%80%8A%E8%AF%B8%E8%91%9B%E4%BA%AE%E5%83%8F%E3%80%8B%EF%BC%88%E5%8D%97%E8%96%B0%E6%AE%BF%E6%9C%AC%EF%BC%89.jpg"
    },
    "우리편이 이니시 걸면 적의 함정이라며 혼자 포탈 타는 사마의": {
      "t": "Sancaituhuisimayi1.png",
      "by": "Wang Qi",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:Sancaituhuisimayi1.png"
    },
    "백성의 곡식을 밟을수 없다며 부쉬 들어가기 거부하는 유우": {
      "t": "刘虞.png",
      "by": "刘锡永 等",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:%E5%88%98%E8%99%9E.png"
    },
    "패배해도 항상 즐거운 즐겜러 유선": {
      "t": "Liushan.png",
      "by": "미상",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:Liushan.png"
    },
    "엄크 터지면 탈주하는 서서": {
      "t": "XuShu.jpg",
      "by": "미상",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:XuShu.jpg"
    },
    "원딜 캐리각 보이면 힐 안주는 혜지 원술": {
      "t": "Yuan Shu Qing portrait.jpg",
      "by": "Unknown author",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:Yuan_Shu_Qing_portrait.jpg"
    },
    "혼자 꼬라박아놓고 내가 갱호응 못한다고 몰아가는 제갈각": {
      "t": "Zhuge Ke Qing illustration.jpg",
      "by": "Unknown author",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:Zhuge_Ke_Qing_illustration.jpg"
    },
    "W선마하고 귤만먹는 갱플 육적": {
      "t": "Shanxi Museum - Lu Ji hiding oranges for his parents.JPG",
      "by": "Underbar dk",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Shanxi_Museum_-_Lu_Ji_hiding_oranges_for_his_parents.JPG"
    },
    "시비 붙었는데 알고보니 나빼고 4인큐 이각": {
      "t": "李傕.png",
      "by": "刘锡永 等",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:%E6%9D%8E%E5%82%95.png"
    },
    "이길때까지 잠 안재우는 맹획": {
      "t": "MengHuo.jpg",
      "by": "미상",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:MengHuo.jpg"
    },
    "pc방에서 바닥에 침뱉고 욕하는 곽가": {
      "t": "AdviserGuoJia.png",
      "by": "《图像三国志》",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:AdviserGuoJia.png"
    },
    "쉔궁 써준다고 싸우라더니 통수치고 그걸 왜싸우냐며 나를 역적 만들어 버리는 가충": {
      "t": "晉賈充肖像.png",
      "by": "미상",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:%E6%99%89%E8%B3%88%E5%85%85%E8%82%96%E5%83%8F.png"
    },
    "억제기에서 안나가는 공손찬": {
      "t": "Gongsun Zan Qing illustration.jpg",
      "by": "Unknown author",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:Gongsun_Zan_Qing_illustration.jpg"
    },
    "자기 티어는 원래 여기가 아니라는 자칭 천상계 공손연": {
      "t": "公孙渊.png",
      "by": "刘锡永 等",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:%E5%85%AC%E5%AD%99%E6%B8%8A.png"
    },
    "탐켄치 트롤 원담": {
      "t": "袁谭.png",
      "by": "刘锡永 等",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:%E8%A2%81%E8%B0%AD.png"
    },
    "아무도 인정 안하는데 매판 자기 캐리라며 ##ㅊㅇ 도배하는 양의": {
      "t": "Yang Yi 2016 Temple of Marquis Wu (Wuzhang Plains).jpg",
      "by": "Morio",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Yang_Yi_2016_Temple_of_Marquis_Wu_%28Wuzhang_Plains%29.jpg"
    },
    "왜 우리편이 질 수 밖에 없는지 주절주절 설명하는 장소": {
      "t": "ZhangZhao.jpg",
      "by": "미상",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:ZhangZhao.jpg"
    },
    "같이 겜할때마다 여친 불러서 봇듀오 가는 여포": {
      "t": "Lü Bu Portrait.jpg",
      "by": "|Permission=",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:L%C3%BC_Bu_Portrait.jpg"
    },
    "기껏 시팅해줬더니 날 억까하는 헌제": {
      "t": "Emperor Xian Qing illustration.jpg",
      "by": "Unknown author",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:Emperor_Xian_Qing_illustration.jpg"
    },
    "내돈으로 내스킨 산다는데 돈아깝다고 염병하는 순욱": {
      "t": "Portrait of Xun Yu.jpg",
      "by": "미상",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:Portrait_of_Xun_Yu.jpg"
    },
    "cs조금 건든거 가지고 내 라인 뺏어 먹으러 오는 여몽": {
      "t": "Lu Meng.jpg",
      "by": "不詳 (Unknown)",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:Lu_Meng.jpg"
    },
    "R키 고장난 말파 하진": {
      "t": "He Jin Qing illustration.jpg",
      "by": "Unknown author",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:He_Jin_Qing_illustration.jpg"
    },
    "우리편 트롤 갈구다가 자기도 따라하는 제갈탄": {
      "t": "Zhuge Dan Qing illustration.jpg",
      "by": "Unknown author",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:Zhuge_Dan_Qing_illustration.jpg"
    },
    "장기전되면 같은편끼리 싸움 붙이는 손권": {
      "t": "Sun Quan Tang.jpg",
      "by": "Yen Li-pen",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:Sun_Quan_Tang.jpg"
    },
    "랭겜에서 똥챔들로 뉴메타 실험하는 장각": {
      "t": "Zhang Jue Qing portrait.jpg",
      "by": "Unknown author",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:Zhang_Jue_Qing_portrait.jpg"
    },
    "같은편이 못하면 갈궈서 탈주시키는 관우": {
      "t": "Guanyu in Sancai Tuhui.png",
      "by": "Wang Qi",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:Guanyu_in_Sancai_Tuhui.png"
    },
    "캐리한다고 탑 달라더니 팀챗 차단박고 안 내려오는 유언": {
      "t": "刘焉.png",
      "by": "刘锡永 等",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:%E5%88%98%E7%84%89.png"
    },
    "갱간다고 핑찍었더니 우물에서 시체로 발견되는 미부인": {
      "t": "糜夫人.jpg",
      "by": "繡像漢宋奇書",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:%E7%B3%9C%E5%A4%AB%E4%BA%BA.jpg"
    },
    "훈수충 전풍": {
      "t": "Tian Feng Qing dynasty illustration.jpg",
      "by": "Unknown author",
      "lic": "퍼블릭 도메인",
      "url": "https://commons.wikimedia.org/wiki/File:Tian_Feng_Qing_dynasty_illustration.jpg"
    }
  },
  "kdrama": {
    "태양의 후예 (2016)": {
      "t": "\"태양의후예\" 드라맥스 ID영상 - 송중기&송혜교.jpg",
      "by": "dramax iHQ",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:%22%ED%83%9C%EC%96%91%EC%9D%98%ED%9B%84%EC%98%88%22_%EB%93%9C%EB%9D%BC%EB%A7%A5%EC%8A%A4_ID%EC%98%81%EC%83%81_-_%EC%86%A1%EC%A4%91%EA%B8%B0%26%EC%86%A1%ED%98%9C%EA%B5%90.jpg"
    },
    "달의 연인 - 보보경심 려 (2016)": {
      "t": "\"Moon Lovers - Scarlet Heart Ryeo\" press conference, 24 August 2016 08.jpg",
      "by": "Yoon Min-hoo",
      "lic": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:%22Moon_Lovers_-_Scarlet_Heart_Ryeo%22_press_conference%2C_24_August_2016_08.jpg"
    },
    "눈물의 여왕 (2024)": {
      "t": "Queen of Tears (20240307) main cast 01.jpg",
      "by": "TV10",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Queen_of_Tears_%2820240307%29_main_cast_01.jpg"
    },
    "낭만닥터 김사부 시리즈 (시즌1~3)": {
      "t": "Lee Sung-kyung at Dr Romantic 3 premiere on 26042023 (4).png",
      "by": "티비텐 TV10",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lee_Sung-kyung_at_Dr_Romantic_3_premiere_on_26042023_%284%29.png"
    },
    "선재 업고 튀어 (2024)": {
      "t": "Lovely Runner Behind The Scene.png",
      "by": "Viu Indonesia",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lovely_Runner_Behind_The_Scene.png"
    },
    "더 글로리 (2022~2023)": {
      "t": "Lim Ji-yeon at The Glory press conference on 201222 (1).png",
      "by": "티비텐 TV10",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lim_Ji-yeon_at_The_Glory_press_conference_on_201222_%281%29.png"
    },
    "21세기 대군부인 (2026)": {
      "t": "20260406 Production presentation for the drama 'Perfect Crown'.png",
      "by": "티비텐 TV10",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:20260406_Production_presentation_for_the_drama_%27Perfect_Crown%27.png"
    },
    "갯마을 차차차 (2021)": {
      "t": "Hong Ban-jang Boat.jpg",
      "by": "수매모리 sumemori",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Hong_Ban-jang_Boat.jpg"
    },
    "SKY 캐슬 (2018~2019)": {
      "t": "181122 'SKY캐슬'.png",
      "by": "뉴스인스타",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:181122_%27SKY%EC%BA%90%EC%8A%AC%27.png"
    },
    "멋진 신세계 (2026)": {
      "t": "20260507 Production presentation for the drama 'My Royal Nemesis'.png",
      "by": "티비텐 TV10",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:20260507_Production_presentation_for_the_drama_%27My_Royal_Nemesis%27.png"
    },
    "미지의 서울 (2025)": {
      "t": "Park Bo-young \"Our Unwritten Seoul\".png",
      "by": "BH Entertainment",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Park_Bo-young_%22Our_Unwritten_Seoul%22.png"
    },
    "100일의 거짓말 (2026)": {
      "t": "Park Jinyoung at \"100 Days of Deception\" press conference, 29 September 2026.png",
      "by": "BH Entertainment",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Park_Jinyoung_at_%22100_Days_of_Deception%22_press_conference%2C_29_September_2026.png"
    },
    "연모 (2021)": {
      "t": "Park Eunbin and Rowoon CNTV \"The King's Affection\" interview, October 2021 01.jpg",
      "by": "CNTV",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Park_Eunbin_and_Rowoon_CNTV_%22The_King%27s_Affection%22_interview%2C_October_2021_01.jpg"
    },
    "눈이 부시게 (2019)": {
      "t": "190211 JTBC 월화드라마 '눈이 부시게' 제작발표회 한지민.jpg",
      "by": "뉴스인스타",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:190211_JTBC_%EC%9B%94%ED%99%94%EB%93%9C%EB%9D%BC%EB%A7%88_%27%EB%88%88%EC%9D%B4_%EB%B6%80%EC%8B%9C%EA%B2%8C%27_%EC%A0%9C%EC%9E%91%EB%B0%9C%ED%91%9C%ED%9A%8C_%ED%95%9C%EC%A7%80%EB%AF%BC.jpg"
    },
    "화랑 (2016~2017)": {
      "t": "Park Hyung-sik at Hwarang Press Conference 01.png",
      "by": "tenasia10",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Park_Hyung-sik_at_Hwarang_Press_Conference_01.png"
    },
    "하나뿐인 내편 (2018~2019)": {
      "t": "180912 KBS '하나뿐인 내편' 제작발표회 유이 (2).jpg",
      "by": "뉴스인스타",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:180912_KBS_%27%ED%95%98%EB%82%98%EB%BF%90%EC%9D%B8_%EB%82%B4%ED%8E%B8%27_%EC%A0%9C%EC%9E%91%EB%B0%9C%ED%91%9C%ED%9A%8C_%EC%9C%A0%EC%9D%B4_%282%29.jpg"
    },
    "굿파트너 (2024)": {
      "t": "Good Partner main cast.png",
      "by": "K-POPIT 케이팝잇",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Good_Partner_main_cast.png"
    },
    "정년이 (2024)": {
      "t": "Shin Yeeun @ \"Jeongnyeon - The Star is Born\" press conference, 10 October 2024.png",
      "by": "K-POPIT 케이팝잇",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Shin_Yeeun_%40_%22Jeongnyeon_-_The_Star_is_Born%22_press_conference%2C_10_October_2024.png"
    },
    "라이프 온 마스 (2018)": {
      "t": "OCN 드라마 '라이프 온 마스' 제작발표회 정경호.jpg",
      "by": "dispatchsns",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:OCN_%EB%93%9C%EB%9D%BC%EB%A7%88_%27%EB%9D%BC%EC%9D%B4%ED%94%84_%EC%98%A8_%EB%A7%88%EC%8A%A4%27_%EC%A0%9C%EC%9E%91%EB%B0%9C%ED%91%9C%ED%9A%8C_%EC%A0%95%EA%B2%BD%ED%98%B8.jpg"
    },
    "봄밤 (2019)": {
      "t": "190520 MBC '봄밤' 제작발표회 한지민 (1).jpg",
      "by": "Dispatch",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:190520_MBC_%27%EB%B4%84%EB%B0%A4%27_%EC%A0%9C%EC%9E%91%EB%B0%9C%ED%91%9C%ED%9A%8C_%ED%95%9C%EC%A7%80%EB%AF%BC_%281%29.jpg"
    },
    "로맨스는 별책부록 (2019)": {
      "t": "190121 '로맨스는 별책부록' 제작발표회 이나영.jpg",
      "by": "뉴스인스타",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:190121_%27%EB%A1%9C%EB%A7%A8%EC%8A%A4%EB%8A%94_%EB%B3%84%EC%B1%85%EB%B6%80%EB%A1%9D%27_%EC%A0%9C%EC%9E%91%EB%B0%9C%ED%91%9C%ED%9A%8C_%EC%9D%B4%EB%82%98%EC%98%81.jpg"
    },
    "경성크리처 시리즈 (시즌1·2)": {
      "t": "20241025 Han Sohee at the Netflix \"Gyeongseong Creature Season 2\" production press conference interview 01.jpg",
      "by": "K-POPIT 케이팝잇",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:20241025_Han_Sohee_at_the_Netflix_%22Gyeongseong_Creature_Season_2%22_production_press_conference_interview_01.jpg"
    },
    "이태원 클라쓰 (2020)": {
      "t": "Itaewon class Honey Night Pocha.jpg",
      "by": "Uricnkr",
      "lic": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Itaewon_class_Honey_Night_Pocha.jpg"
    },
    "사랑의 불시착 (2019~2020)": {
      "t": "Crash Landing on You cast.jpg",
      "by": "NewsInStar",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Crash_Landing_on_You_cast.jpg"
    },
    "모범택시 시리즈 (시즌1~3)": {
      "t": "이제훈 Taxi Driver 2 Highlight Press Conference.png",
      "by": "Viu Indonesia",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:%EC%9D%B4%EC%A0%9C%ED%9B%88_Taxi_Driver_2_Highlight_Press_Conference.png"
    },
    "꽃보다 남자 (2009)": {
      "t": "Ku Hye-sun at the press conference for Boys Over Flowers 077.jpg",
      "by": "KIYOUNG KIM",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Ku_Hye-sun_at_the_press_conference_for_Boys_Over_Flowers_077.jpg"
    },
    "구르미 그린 달빛 (2016)": {
      "t": "Cast of Love in the Moonlight, August 2016.png",
      "by": "K-POPIT 케이팝잇",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Cast_of_Love_in_the_Moonlight%2C_August_2016.png"
    },
    "지옥에서 온 판사 (2024)": {
      "t": "The Judge from Hell cast.png",
      "by": "K-POPIT 케이팝잇",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:The_Judge_from_Hell_cast.png"
    },
    "푸른 바다의 전설 (2016~2017)": {
      "t": "Legend of the Blue Sea press conference.jpg",
      "by": "tenasia10",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Legend_of_the_Blue_Sea_press_conference.jpg"
    },
    "각시탈 (2012)": {
      "t": "Jin Se-yeon at the press conference of KBS2 Bridal Mask.jpg",
      "by": "KIYOUNG KIM from Seoul, South Korea",
      "lic": "CC BY 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Jin_Se-yeon_at_the_press_conference_of_KBS2_Bridal_Mask.jpg"
    },
    "해를 품은 달 (2012)": {
      "t": "Kim Soo-hyun as Lee-hwon (Moon Embracing the Sun) 01.jpg",
      "by": "Cheek To Cheek",
      "lic": "CC BY 2.0 KR",
      "url": "https://commons.wikimedia.org/wiki/File:Kim_Soo-hyun_as_Lee-hwon_%28Moon_Embracing_the_Sun%29_01.jpg"
    },
    "옥씨부인전 (2024~2025)": {
      "t": "Lim Jiyeon press conference The Tale of Lady Ok 2024.png",
      "by": "K-POPIT 케이팝잇",
      "lic": "CC BY 3.0",
      "url": "https://commons.wikimedia.org/wiki/File:Lim_Jiyeon_press_conference_The_Tale_of_Lady_Ok_2024.png"
    }
  }
};
