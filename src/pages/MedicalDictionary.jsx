import React, { useState } from 'react';
import './medicalDictionary.css';
import Nav from '../components/Nav'

const MedicalDictionary = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [activeCategory, setActiveCategory] = useState('Hammasi');

    // Kengaytirilgan tibbiy terminlar bazasi
    const dictionaryData = [
        // Umumiy terminlar
        { term: "Gipertoniya", definition: "Qon bosimining doimiy ravishda yuqori bo'lishi.", category: "Umumiy" },
        { term: "Anemiya", definition: "Qonda gemoglobin miqdorining kamayishi (kamqonlik).", category: "Qon" },
        { term: "Antibiotik", definition: "Bakteriyalarni o'ldiradigan yoki ko'payishini to'xtatadigan dori vositasi.", category: "Dori" },
        { term: "Imunitet", definition: "Organizmning tashqi infeksiyalarga qarshi kurashish qobiliyati.", category: "Umumiy" },
        { term: "Glýukoza", definition: "Organizm uchun asosiy energiya manbai bo'lgan qand miqdori.", category: "Endokrin" },

        // Yurak va qon tomir
        { term: "Kardiologiya", definition: "Yurak va qon tomir tizimi kasalliklarini o'rganuvchi fan.", category: "Yurak" },
        { term: "Aritmiya", definition: "Yurak urish maromining (ritmining) buzilishi.", category: "Yurak" },
        { term: "Infarkt", definition: "Qon aylanishining to'xtashi natijasida yurak mushagining bir qismi nobud bo'lishi.", category: "Yurak" },
        { term: "Tromb", definition: "Qon tomiri ichida hosil bo'lgan qon laxtasi.", category: "Qon" },

        // Ovqat hazm qilish
        { term: "Gastrit", definition: "Oshqozon shilliq qavatining yallig'lanishi.", category: "Hazm" },
        { term: "Pankreatit", definition: "Oshqozon osti bezining yallig'lanishi.", category: "Hazm" },
        { term: "Xolesterin", definition: "Hujayra devorlari uchun zarur bo'lgan, ammo ortiqchasi tomirlarni to'sib qo'yadigan yog'simon modda.", category: "Umumiy" },

        // Asab tizimi
        { term: "Nevrologiya", definition: "Asab tizimi kasalliklarini o'rganuvchi soha.", category: "Asab" },
        { term: "Insult", definition: "Miyada qon aylanishining o'tkir buzilishi.", category: "Asab" },
        { term: "Ensefalit", definition: "Bosh miyaning yallig'lanishi.", category: "Asab" },

        // Nafas olish
        { term: "Pnevmoniya", definition: "O'pka to'qimalarining yallig'lanishi (zotiljam).", category: "Nafas" },
        { term: "Bronxit", definition: "Bronxlarning (nafas yo'llarining) yallig'lanishi.", category: "Nafas" },
        { term: "Astma", definition: "Nafas siqishi bilan kechadigan surunkali kasallik.", category: "Nafas" },

        // Boshqalar
        { term: "Allergiya", definition: "Organizmning begona moddalarga (chang, ovqat, hid) o'ta sezgirligi.", category: "Umumiy" },
        { term: "Diabet", definition: "Qonda qand miqdorining oshib ketishi bilan bog'liq kasallik.", category: "Endokrin" },
        { term: "Gepatit", definition: "Jigarning virusli yoki toksik yallig'lanishi.", category: "Jigar" },
        { term: "Vaksina", definition: "Kasallikka qarshi immunitet hosil qilish uchun yuboriladigan preparat.", category: "Umumiy" },
        { term: "Reabilitatsiya", definition: "Kasallikdan keyin salomatlikni tiklash jarayoni.", category: "Umumiy" },
        { term: "Analiz", definition: "Kasallikni aniqlash uchun qon, siydik yoki to'qimalarni tekshirish.", category: "Diagnostika" },
        // Qon va Immunitet
        { term: "Gematologiya", definition: "Qon va qon hosil qiluvchi a'zolar kasalliklarini o'rganuvchi fan.", category: "Qon" },
        { term: "Gemorragiya", definition: "Tomirlardan qonning tashqariga yoki tana bo'shliqlariga chiqishi (qon ketishi).", category: "Qon" },
        { term: "Leykotsitlar", definition: "Organizmni infeksiyalardan himoya qiluvchi oq qon hujayralari.", category: "Qon" },

        // Ayollar va Bolalar salomatligi
        { term: "Ginekologiya", definition: "Ayollar jinsiy tizimi kasalliklarini o'rganuvchi va davolovchi soha.", category: "Ayollar" },
        { term: "Pediatriya", definition: "Bolalar kasalliklari, ularni davolash va oldini olishni o'rganuvchi soha.", category: "Bolalar" },
        { term: "Toksikoz", definition: "Homiladorlik paytida organizmning o'ziga xos zaharlanish holati.", category: "Ayollar" },

        // Jarrohlik va Travmatologiya
        { term: "Anesteziya", definition: "Operatsiya paytida og'riqni sezmaslik uchun qo'llaniladigan usul (narkoz).", category: "Jarrohlik" },
        { term: "Laparoskopiya", definition: "Kichik kesim orqali maxsus asboblar yordamida o'tkaziladigan operatsiya.", category: "Jarrohlik" },
        { term: "Fraktura", definition: "Suyakning butunligi buzilishi, ya'ni suyak sinishi.", category: "Travma" },

        // Ko'z va LOR
        { term: "Oftalmologiya", definition: "Ko'z kasalliklarini o'rganuvchi va davolovchi tibbiyot sohasi.", category: "Ko'z" },
        { term: "Miopiya", definition: "Uzoqni yaxshi ko'ra olmaslik holati (yaqindan ko'ra olish).", category: "Ko'z" },
        { term: "Otirinolaringologiya", definition: "Quloq, burun va tomoq kasalliklarini o'rganuvchi soha (LOR).", category: "LOR" },

        // Terining holati
        { term: "Dermatologiya", definition: "Teri va uning qo'shimchalari (soch, tirnoq) kasalliklarini o'rganuvchi soha.", category: "Teri" },
        { term: "Ekzema", definition: "Terining qichishish va toshmalar bilan kechadigan surunkali yallig'lanishi.", category: "Teri" },

        // Umumiy tushunchalar
        { term: "Biopsiya", definition: "Tekshirish uchun organizmdan bir bo'lak to'qima olish jarayoni.", category: "Diagnostika" },
        { term: "Semptom", definition: "Biror kasallikning o'ziga xos belgisi (masalan, yo'tal yoki isitma).", category: "Umumiy" },
        { term: "Profilaktika", definition: "Kasallik kelib chiqishining oldini olishga qaratilgan chora-tadbirlar.", category: "Umumiy" },
        { term: "Terapiya", definition: "Xirurgik bo'lmagan usullar bilan davolash jarayoni.", category: "Umumiy" },
        { term: "Gipoksiya", definition: "Organizm to'qimalarida kislorod yetishmasligi holati.", category: "Nafas" },
        { term: "Koma", definition: "Markaziy asab tizimining chuqur tormozlanishi natijasida hushdan ketish holati.", category: "Asab" },
        // Endokrinologiya (Gormonlar va ichki tizim)
        { term: "Adrenalin", definition: "Buyrak usti bezidan ajraladigan, yurak urishini tezlashtiradigan va stressga qarshi kurashadigan gormon.", category: "Endokrin" },
        { term: "Insulin", definition: "Oshqozon osti bezidan ajralib, qondagi qand (glüukoza) miqdorini tartibga soluvchi gormon.", category: "Endokrin" },
        { term: "Zob (Buzoq)", definition: "Qalqonsimon bezning kattalashishi bilan bog'liq kasallik.", category: "Endokrin" },

        // Infeksion kasalliklar
        { term: "Virus", definition: "Faqat tirik hujayralar ichida ko'paya oladigan eng kichik mikrob turi.", category: "Infeksiya" },
        { term: "Bakteriya", definition: "Hamma joyda mavjud bo'lgan bir hujayrali mikroorganizmlar (foydali va zararli turlari bor).", category: "Infeksiya" },
        { term: "Epitidemiya", definition: "Biror yuqumli kasallikning ma'lum bir hududda keng tarqalishi.", category: "Infeksiya" },
        { term: "Pandemiya", definition: "Kasallikning butun dunyo yoki qit'a bo'ylab juda keng tarqalishi.", category: "Infeksiya" },

        // Stomatologiya (Tish salomatligi)
        { term: "Karies", definition: "Tish qattiq to'qimalarining parchalanishi natijasida tishda bo'shliq (kovak) hosil bo'lishi.", category: "Tish" },
        { term: "Pulpit", definition: "Tish ichidagi asab to'qimalarining yallig'lanishi.", category: "Tish" },
        { term: "Gingivit", definition: "Milkning yallig'lanishi va qonashi bilan kechadigan holat.", category: "Tish" },

        // Ruhiy salomatlik (Psixologiya)
        { term: "Depressiya", definition: "Kayfiyatning uzoq muddatli pasayishi va hayotga bo'lgan qiziqishning yo'qolishi.", category: "Ruhiy" },
        { term: "Fobiya", definition: "Biror narsa yoki holatdan asossiz va kuchli qo'rqish (masalan, balandlikdan).", category: "Ruhiy" },
        { term: "Nevroz", definition: "Asab tizimining charchashi natijasida kelib chiqadigan funksional buzilish.", category: "Ruhiy" },

        // Urologiya va Nefrologiya
        { term: "Sistit", definition: "Qovuq (siydik pufagi) shilliq qavatining yallig'lanishi.", category: "Buyrak" },
        { term: "Nefrit", definition: "Buyraklarning yallig'lanishi.", category: "Buyrak" },
        { term: "Dializ", definition: "Buyraklar ishlamay qolganda qonni sun'iy yo'l bilan apparat orqali tozalash.", category: "Buyrak" },

        // Umumiy Tibbiy Muolajalar
        { term: "Palpatsiya", definition: "Bemorning tanasini barmoqlar bilan bosib ko'rib tekshirish usuli.", category: "Diagnostika" },
        { term: "Auskultatsiya", definition: "Ichki a'zolar (yurak, o'pka) tovushini fonendoskop yordamida eshitib ko'rish.", category: "Diagnostika" },
        { term: "Karantin", definition: "Yuqumli kasallik tarqalishining oldini olish uchun joriy etiladigan cheklov choralari.", category: "Umumiy" },
        { term: "Intoksikatsiya", definition: "Organizmning zaharli moddalar bilan zaharlanishi.", category: "Umumiy" },

        // Vitaminlar va moddalar
        { term: "Avitaminoz", definition: "Organizmda biror vitaminning mutlaqo yetishmasligi.", category: "Umumiy" },
        { term: "Kalsiy", definition: "Suyak va tishlarning mustahkamligi uchun zarur bo'lgan asosiy mineral.", category: "Umumiy" },
        { term: "Antioksidant", definition: "Hujayralarni zararli erkin radikallardan himoya qiluvchi moddalar.", category: "Umumiy" },
        // Onkologiya (O'simtalar haqida)
        { term: "Onkologiya", definition: "O'simtalarni (xavfli va xavfsiz) o'rganuvchi va davolovchi soha.", category: "Onkologiya" },
        { term: "Ximioterapiya", definition: "Saraton hujayralarini o'ldirish uchun maxsus kuchli dori vositalari bilan davolash.", category: "Onkologiya" },
        { term: "Metastaza", definition: "Xavfli o'simta hujayralarining tananing boshqa a'zolariga tarqalishi.", category: "Onkologiya" },

        // Ortopediya va Suyak tizimi
        { term: "Osteoporoz", definition: "Suyak to'qimalarining siyraklashishi va suyaklarning mo'rt bo'lib qolishi.", category: "Ortopediya" },
        { term: "Skolioz", definition: "Umurtqa pog'onasining yon tomonga qiyshayishi.", category: "Ortopediya" },
        { term: "Artrit", definition: "Bo'g'imlarning yallig'lanishi.", category: "Ortopediya" },

        // Farmakologiya (Dorishunoslik)
        { term: "Dozirovka", definition: "Dorining bir marta yoki bir kunda qabul qilinishi kerak bo'lgan miqdori.", category: "Dori" },
        { term: "Placebo (Platsebo)", definition: "Hech qanday davolovchi xususiyatga ega bo'lmagan, lekin bemorga dori sifatida beriladigan modda.", category: "Dori" },
        { term: "Indikatsiya", definition: "Dorini qo'llash uchun asos bo'lgan tibbiy ko'rsatma.", category: "Dori" },

        // Gematologiya (Qon tizimi qo'shimcha)
        { term: "Gemoglobin", definition: "Eritrotsitlar tarkibidagi, kislorodni tashuvchi murakkab oqsil.", category: "Qon" },
        { term: "Qon guruhi", definition: "Eritrotsitlardagi ma'lum bir belgilar to'plami (I, II, III, IV guruhlar).", category: "Qon" },
        { term: "Rrezus-faktor", definition: "Qon tarkibidagi maxsus oqsil (u bor bo'lsa musbat, yo'q bo'lsa manfiy deyiladi).", category: "Qon" },

        // Vizual va Instrumental Diagnostika
        { term: "MRT (Magnit-rezonans tomografiya)", definition: "Magnit maydoni yordamida ichki a'zolarning aniq tasvirini olish usuli.", category: "Diagnostika" },
        { term: "Rentgen", definition: "X-nurlari yordamida suyaklar va ba'zi a'zolarni tekshirish usuli.", category: "Diagnostika" },
        { term: "UZI (Ultratovush tekshiruvi)", definition: "Tovush to'lqinlari yordamida homila yoki ichki a'zolarni ko'rish usuli.", category: "Diagnostika" },
        { term: "EKG (Elektrokardiogramma)", definition: "Yurakning elektr faoliyatini yozib olish va tekshirish usuli.", category: "Diagnostika" },

        // Umumiy fiziologiya
        { term: "Metabolizm", definition: "Modda almashinuvi; organizmda energiya hosil bo'lish jarayoni.", category: "Umumiy" },
        { term: "Regeneratsiya", definition: "Yo'qotilgan yoki shikastlangan to'qimalarning qayta tiklanishi.", category: "Umumiy" },
        { term: "Refleks", definition: "Tashqi ta'sirga organizmning asab tizimi orqali beradigan javobi.", category: "Asab" },

        // Yuqumli va gigiyena
        { term: "Dezinfeksiya", definition: "Atrof-muhitdagi mikrob va viruslarni maxsus vositalar bilan yo'q qilish.", category: "Umumiy" },
        { term: "Sterilizatsiya", definition: "Tibbiy asboblarni barcha turdagi mikroblardan butkul tozalash.", category: "Umumiy" },
        { term: "Antiseptik", definition: "Jonli to'qimalardagi (masalan, yaradagi) mikroblarni yo'qotuvchi modda.", category: "Dori" },
        // Kardiologiya (Qo'shimcha)
        { term: "Taxikardiya", definition: "Yurak urish tezligining me'yordan oshib ketishi (daqiqasiga 90-100 dan ko'p).", category: "Yurak" },
        { term: "Bradikardiya", definition: "Yurak urish tezligining pasayib ketishi (daqiqasiga 60 dan kam).", category: "Yurak" },
        { term: "Gipotoniya", definition: "Arterial qon bosimining me'yordan past bo'lishi.", category: "Yurak" },
        { term: "Aorta", definition: "Inson tanasidagi eng katta va asosiy arteriya qon tomiri.", category: "Yurak" },

        // Nevrologiya (Asab tizimi qo'shimcha)
        { term: "Epilepsiya", definition: "Miya faoliyatining buzilishi natijasida vaqti-vaqti bilan hurujlar (tutuqlar) bilan kechadigan kasallik.", category: "Asab" },
        { term: "Migren", definition: "Boshning bir qismida kuchli va davomiy og'riqlar bilan kechadigan kasallik.", category: "Asab" },
        { term: "Skleroz", definition: "To'qimalarning qattiqlashishi va o'z funksiyasini yo'qotishi.", category: "Asab" },

        // Pulmonologiya (O'pka tizimi)
        { term: "Gipoksiya", definition: "To'qima va a'zolarda kislorod yetishmasligi holati.", category: "Nafas" },
        { term: "Apnoe", definition: "Uxlayotgan vaqtda nafas olishning vaqtincha to'xtab qolishi.", category: "Nafas" },
        { term: "Ingalyatsiya", definition: "Dori vositalarini nafas yo'llari orqali yuborish usuli.", category: "Nafas" },

        // Gematologiya (Qon qo'shimcha)
        { term: "Leykoz", definition: "Qon yaratish tizimining xavfli kasalligi (oq qon kasalligi).", category: "Qon" },
        { term: "Trombotsitlar", definition: "Qonning ivishini ta'minlovchi rangsiz qon hujayralari.", category: "Qon" },
        { term: "Plazma", definition: "Qonning suyuq qismi, tarkibida suv, oqsillar va tuzlar bo'ladi.", category: "Qon" },

        // Gastroenterologiya (Hazm tizimi qo'shimcha)
        { term: "Gepatit", definition: "Jigar to'qimalarining yallig'lanishi (asosan viruslar sabab bo'ladi).", category: "Hazm" },
        { term: "Xoletsistit", definition: "O't pufagining yallig'lanishi.", category: "Hazm" },
        { term: "Kolita", definition: "Yo'g'on ichak shilliq qavatining yallig'lanishi.", category: "Hazm" },
        { term: "Meteorizm", definition: "Ichaklarda gaz to'planishi natijasida qorin dam bo'lishi.", category: "Hazm" },

        // Endokrinologiya (Qo'shimcha)
        { term: "Gormonlar", definition: "Ichki sekretsiya bezlari ishlab chiqaradigan, organizm funksiyalarini boshqaradigan biologik moddalar.", category: "Endokrin" },
        { term: "Metabolizm", definition: "Organizmda moddalar va energiya almashinuvi jarayoni.", category: "Endokrin" },

        // Umumiy Tibbiyot va Terminlar
        { term: "Relaps", definition: "Kasallik tuzalgandan keyin uning qayta qo'zg'ashi.", category: "Umumiy" },
        { term: "Remissiya", definition: "Surunkali kasallik belgilarining vaqtincha yo'qolishi yoki kamayishi.", category: "Umumiy" },
        { term: "Etiologiya", definition: "Kasallikning kelib chiqish sabablarini o'rganuvchi bo'lim.", category: "Umumiy" },
        { term: "Patologiya", definition: "Organizmda kasallik natijasida yuzaga keladigan o'zgarishlar haqidagi fan.", category: "Umumiy" },
        { term: "Gigiyena", definition: "Sog'liqni saqlash va kasalliklarning oldini olishga qaratilgan qoidalar to'plami.", category: "Umumiy" },
        { term: "Fiziologiya", definition: "Tirik organizm va uning a'zolari funksiyalarini o'rganuvchi fan.", category: "Umumiy" },

        // Diagnostika va Tekshiruv
        { term: "Biopsiya", definition: "Aniq tashxis qo'yish uchun a'zodan bir bo'lak to'qima olib tekshirish.", category: "Diagnostika" },
        { term: "Punksiya", definition: "Tana bo'shliqlaridan suyuqlik olish yoki dori yuborish uchun igna sanchish.", category: "Diagnostika" },
        { term: "Tomografiya", definition: "A'zolarni qatlam-qatlam qilib tasvirga tushirish usuli.", category: "Diagnostika" },

        // Jarrohlik
        { term: "Rezeksiya", definition: "A'zoning bir qismini operatsiya yo'li bilan olib tashlash.", category: "Jarrohlik" },
        { term: "Transplantatsiya", definition: "Kasallangan a'zo o'rniga sog'lom a'zoni ko'chirib o'tkazish.", category: "Jarrohlik" },
        { term: "Drenaj", definition: "Yara yoki tana bo'shlig'idan suyuqlikni chiqarib yuborish usuli.", category: "Jarrohlik" },
        // Psixiatriya va Psixologiya (Ruhiy holatlar)
        { term: "Psixosomatika", definition: "Ruhiy omillar (stress, hayajon) ta'sirida kelib chiqadigan jismoniy kasalliklar.", category: "Ruhiy" },
        { term: "Gallyusinatsiya", definition: "Bor bo'lmagan narsalarni ko'rish, eshitish yoki his qilish (miya faoliyati buzilishi).", category: "Ruhiy" },
        { term: "Amniziya", definition: "Xotiraning to'liq yoki qisman yo'qolishi.", category: "Ruhiy" },
        { term: "Apatiya", definition: "Atrof-muhitga nisbatan qiziqish va his-tuyg'ularning yo'qolishi.", category: "Ruhiy" },

        // Onkologiya va Hujayra darajasi
        { term: "Kanserogenlar", definition: "Saraton kasalligini keltirib chiqarishi mumkin bo'lgan zararli moddalar yoki nurlar.", category: "Onkologiya" },
        { term: "Biopsiya", definition: "O'simtaning xavfli yoki xavfsizligini aniqlash uchun undan namuna olish.", category: "Onkologiya" },
        { term: "Remissiya", definition: "Kasallik alomatlarining vaqtincha susayishi yoki yo'qolishi.", category: "Umumiy" },

        // Ortopediya va Mushaklar
        { term: "Miozit", definition: "Mushak to'qimalarining yallig'lanishi.", category: "Ortopediya" },
        { term: "Lordoza", definition: "Umurtqa pog'onasining oldinga qarab haddan tashqari qiyshayishi.", category: "Ortopediya" },
        { term: "Gematoma", definition: "To'qimalar orasiga qon quyilishi natijasida hosil bo'lgan ko'karish yoki shish.", category: "Umumiy" },

        // Oftalmologiya (Ko'z kasalliklari qo'shimcha)
        { term: "Katarakta", definition: "Ko'z gavharining xiralashishi natijasida ko'rish qobiliyatining pasayishi.", category: "Ko'z" },
        { term: "Glaukoma", definition: "Ko'z ichki bosimining oshishi natijasida ko'rish asabining shikastlanishi.", category: "Ko'z" },
        { term: "Astigmatizm", definition: "Ko'z shox pardasining shakli buzilishi natijasida tasvirning noaniq ko'rinishi.", category: "Ko'z" },

        // Gematologiya va Qon aylanishi (Qo'shimcha)
        { term: "Venipunksiya", definition: "Analiz olish yoki dori yuborish uchun venaga igna sanchish.", category: "Diagnostika" },
        { term: "Flebologiya", definition: "Venalar (qon tomirlari) kasalliklarini o'rganuvchi tibbiyot bo'limi.", category: "Qon" },
        { term: "Varikoz", definition: "Vena qon tomirlarining kengayishi va ularda qon aylanishining buzilishi.", category: "Qon" },

        // Otorinolaringologiya (LOR qo'shimcha)
        { term: "Sinusit", definition: "Burun atrofidagi bo'shliqlarning (gaymor bo'shlig'i kabi) yallig'lanishi.", category: "LOR" },
        { term: "Otiti", definition: "Quloqning yallig'lanishi.", category: "LOR" },
        { term: "Angina", definition: "Tomoq bezlarining (bodomcha bezlarining) o'tkir yallig'lanishi.", category: "LOR" },

        // Umumiy va laboratoriya
        { term: "Inkubatsiya davri", definition: "Kasallik organizmga kirganidan to uning ilk belgilari paydo bo'lgunigacha o'tgan vaqt.", category: "Infeksiya" },
        { term: "Antigen", definition: "Organizm uchun begona bo'lgan va immun tizimini ishga tushiruvchi modda.", category: "Umumiy" },
        { term: "Gipodinamiya", definition: "Kam harakatlilik natijasida organizm a'zolari faoliyatining pasayishi.", category: "Umumiy" },
        { term: "Sepsis", definition: "Qonning umumiy zaharlanishi (infeksiya butun tanaga tarqalishi).", category: "Infeksiya" },
        { term: "Tashxis (Diagnoz)", definition: "Bemorning shikoyatlari va tekshiruvlar asosida qo'yilgan tibbiy xulosa.", category: "Umumiy" }
    ];
    // Kategoriyalarni avtomatik shakllantirish (Takrorlanmas qilib)
    const categories = ['Hammasi', ...new Set(dictionaryData.map(item => item.category))];

    // Qidiruv va Kategoriya bo'yicha filtrlash mantiqi
    const filteredTerms = dictionaryData.filter(item => {
        const matchesSearch = item.term.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = activeCategory === 'Hammasi' || item.category === activeCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="dictionary-container">

            <div className="dictionary-header">
                <h1>🔍 Tibbiy Ensiklopediya</h1>
                <p>Hozirda bazada <b>{dictionaryData.length} ta</b> professional termin mavjud</p>
            </div>

            {/* Qidiruv bo'limi */}
            <div className="search-section">
                <input
                    type="text"
                    placeholder="Termin nomini yozing..."
                    className="dictionary-input"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)} // Mana shunday bo'lishi kerak
                />
            </div>

            {/* Kategoriya tugmalari */}
            <div className="category-filters">
                {categories.map((cat, index) => (
                    <button
                        key={index}
                        className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                        onClick={() => setActiveCategory(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Natijalar gridi */}
            <div className="dictionary-grid">
                {filteredTerms.length > 0 ? (
                    filteredTerms.map((item, index) => (
                        <div key={index} className="dictionary-card">
                            <span className="category-tag">{item.category}</span>
                            <h3>{item.term}</h3>
                            <p>{item.definition}</p>
                        </div>
                    ))
                ) : (
                    <div className="not-found">
                        <h3>❌ Topilmadi</h3>
                        <p>Boshqa kategoriya yoki terminni tanlab ko'ring.</p>
                    </div>
                )}
            </div>
        </div>

    );
};

export default MedicalDictionary;