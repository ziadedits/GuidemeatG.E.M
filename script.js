// --- ARTIFACT DATA (Complete Bilingual Information) ---
const artifacts = {
    tut: {
        en: { 
            title: "Tutankhamun's Golden Mask", 
            desc: "The world-famous funerary mask of the Boy King. Discovered by Howard Carter in 1922, it is a masterpiece of ancient Egyptian art made of 11kg of solid gold, inlaid with lapis lazuli, carnelian, and colored glass.", 
            fact: "The back of the mask is inscribed with a spell from the Book of the Dead to protect the King in the afterlife.", 
            loc: "Tutankhamun Gallery (Level 2)",
            image: "assets/tut_mask.jpg"
        },
        ar: { 
            title: "قناع توت عنخ آمون الذهبي", 
            desc: "قناع الجنازة الأشهر في العالم للملك الصبي. اكتشفه هوارد كارتر عام 1922، ويعتبر تحفة فنية من الفن المصري القديم، مصنوع من 11 كجم من الذهب الخالص ومطعم باللازورد والعقيق والزجاج الملون.", 
            fact: "ظهر القناع منقوش بتعاويذ من كتاب الموتى لحماية الملك في رحلته إلى العالم الآخر.", 
            loc: "قاعة توت عنخ آمون (الدور الثاني)",
            image: "assets/tut_mask.jpg"
        }
    },
    ramses: {
        en: { 
            title: "The Colossus of Ramses II", 
            desc: "This massive 3,200-year-old statue stands 11 meters tall and weighs 83 tons. It depicts Ramses II, one of Egypt's most powerful pharaohs. It was the very first artifact positioned in the GEM to welcome visitors.", 
            fact: "The statue is positioned so that the sun illuminates Ramses' face twice a year, mimicking the phenomenon at Abu Simbel.", 
            loc: "The Grand Hall (Main Entrance)",
            image: "assets/ramses.jpg"
        },
        ar: { 
            title: "تمثال رمسيس الثاني الضخم", 
            desc: "يبلغ ارتفاع هذا التمثال البالغ من العمر 3200 عام 11 مترًا ويزن 83 طنًا. يصور رمسيس الثاني، أحد أقوى فراعنة مصر. كان هذا التمثال هو أول قطعة أثرية يتم وضعها في المتحف المصري الكبير للترحيب بالزوار.", 
            fact: "تم وضع التمثال بحيث تشرق الشمس على وجه رمسيس مرتين في السنة، محاكاة لظاهرة معبد أبو سمبل.", 
            loc: "البهو العظيم (المدخل الرئيسي)",
            image: "assets/ramses.jpg"
        }
    },
    boat: {
        en: { 
            title: "Khufu’s Solar Boat", 
            desc: "An intact full-size vessel from Ancient Egypt that was sealed into a pit in the Giza pyramid complex around 2500 BC. It was designed to carry the resurrected King across the heavens with the Sun God Ra.", 
            fact: "It was built without a single nail; the planks were held together by ropes made of Halfah grass.", 
            loc: "Solar Boat Museum (Separate Building)",
            image: "assets/boat.jpg"
        },
        ar: { 
            title: "مركب خوفو الشمسي", 
            desc: "سفينة كاملة الحجم من مصر القديمة كانت مدفونة في حفرة بجوار أهرامات الجيزة حوالي عام 2500 قبل الميلاد. صُممت لتحمل الملك بعد بعثه عبر السماوات مع إله الشمس رع.", 
            fact: "بُنيت السفينة بالكامل دون استخدام مسمار واحد؛ حيث تم ربط الألواح الخشبية بحبال مصنوعة من نبات الحلفا.", 
            loc: "متحف مركب خوفو (مبنى مستقل)",
            image: "assets/boat.jpg"
        }
    },
    rosetta: {
        en: { 
            title: "The Rosetta Stone", 
            desc: "A granodiorite stele inscribed with three versions of a decree issued in Memphis. It provided the key to deciphering Egyptian hieroglyphs because it presented the same text in Greek, Demotic, and Hieroglyphics.", 
            fact: "The original is in London, but the GEM houses a high-precision replica to tell the story of how history was unlocked.", 
            loc: "Scripts & Writing Hall",
            image: "assets/rosetta.jpg"
        },
        ar: { 
            title: "حجر رشيد", 
            desc: "لوحة من الجرانودiorite منقوشة بثلاث نسخ من مرسوم صدر في منف. كان هذا الحجر هو المفتاح لفك رموز الهيروغليفية المصرية لأنه قدم نفس النص باللغات اليونانية والديموطيقية والهيروغليفية.", 
            fact: "الأصل موجود في لندن، لكن المتحف يضم نسخة طبق الأصل عالية الدقة لسرد قصة كيفية فك رموز التاريخ.", 
            loc: "قاعة الكتابة والنقوش",
            image: "assets/rosetta.jpg"
        }
    },
    amenhotep: {
        en: { 
            title: "Seated Statue of Amenhotep III", 
            desc: "A magnificent statue of the 18th Dynasty King Amenhotep III. He presided over an era of unprecedented prosperity and artistic splendor. The statue shows the King seated on his throne wearing the Nemes headdress.", 
            fact: "Amenhotep III was known as the 'Magnificent' and was the father of the controversial King Akhenaten.", 
            loc: "Grand Atrium",
            image: "assets/amenhotep.jpg"
        },
        ar: { 
            title: "تمثال أمنحتب الثالث الجالس", 
            desc: "تمثال رائع للملك أمنحتب الثالث من الأسرة الثامنة عشرة. حكم خلال عصر من الرخاء غير المسبوق والروعة الفنية. يظهر التمثال الملك جالسًا على عرشه ويرتدي غطاء الرأس النمس.", 
            fact: "لُقب أمنحتب الثالث بـ 'العظيم' وكان والد الملك المثير للجدل أخناتون.", 
            loc: "الأتريوم الكبير",
            image: "assets/amenhotep.jpg"
        }
    }
};


let currentLang = 'en';
const music = document.getElementById('bg-music');
let isMusicPlaying = false;

// --- MUSIC CONTROL ---
function toggleMusic() {
    if (isMusicPlaying) {
        music.pause();
        document.querySelector('.mute-btn').innerText = '🔕';
    } else {
        // Must be called after a user interaction (like the sign-up button)
        music.play().catch(error => console.log("Music play blocked: user interaction required."));
        document.querySelector('.mute-btn').innerText = '🔊';
    }
    isMusicPlaying = !isMusicPlaying;
}

// --- LANGUAGE CONTROL ---
function setLanguage(lang) {
    currentLang = lang;
    const body = document.body;
    
    if (lang === 'ar') {
        body.classList.add('rtl');
        document.getElementById('gallery-title').innerText = "اختر قطعة أثرية";
        body.classList.remove('ltr');
    } else {
        body.classList.remove('rtl');
        document.getElementById('gallery-title').innerText = "Select an Artifact";
        body.classList.add('ltr');
    }
    goToPage('page-gallery');
}


// --- NAVIGATION & SPHINX ANIMATION ---
function playTransitionSound() {
    const sfx = document.getElementById('sfx-whoosh');
    sfx.currentTime = 0; 
    sfx.volume = 0.6;    
    sfx.play().catch(error => console.log("Audio play blocked: interaction needed"));
}

function goToPage(pageId) {
    playTransitionSound(); 

    const overlay = document.getElementById('transition-overlay');
    const upper = document.querySelector('.jaw-upper');
    const lower = document.querySelector('.jaw-lower');
    const homeBtn = document.querySelector('.gallery-home-btn'); 
    
    // --- LOGIC: SHOW/HIDE HOME BUTTON ---
    if (pageId === 'page-signup') {
        homeBtn.style.display = 'none';
    } else { // Show on all pages after sign-up
        homeBtn.style.display = 'block';
    }
    // ----------------------------------------
    
    overlay.style.display = 'block';
    
    // 1. Animate jaws closing
    setTimeout(() => {
        upper.style.transform = "translateY(0)";
        lower.style.transform = "translateY(0)";
        document.body.classList.add('shake');
    }, 10);

    // 2. Change Page Content while hidden
    setTimeout(() => {
        document.querySelectorAll('.page-screen').forEach(sec => sec.classList.remove('active-page'));
        document.getElementById(pageId).classList.add('active-page');
        
        document.body.classList.remove('shake');

        // 3. Open jaws
        upper.style.transform = "translateY(-100%)";
        lower.style.transform = "translateY(100%)";
    }, 1500); // Wait 1.5 seconds for close

    // 4. Remove overlay after open
    setTimeout(() => {
        overlay.style.display = 'none';
    }, 3000);
}


// --- ARTIFACT DETAILS LOADING FUNCTION ---
function showArtifact(key) {
    if (!artifacts[key]) {
        console.error("Artifact key not found:", key);
        return;
    }

    const data = artifacts[key][currentLang] || artifacts[key]['en'];
    
    // Populate text content
    document.getElementById('detail-title').innerText = data.title;
    document.getElementById('detail-desc').innerText = data.desc;
    document.getElementById('detail-fact').innerText = data.fact;
    document.getElementById('detail-loc').innerText = data.loc;
    
    // Set image source
    document.getElementById('detail-img').src = data.image;

    goToPage('page-details');
}


// --- CHATBOT (SIMULATED AI) ---
function toggleChat() {
    const chat = document.getElementById('chat-window');
    chat.style.display = (chat.style.display === 'flex') ? 'none' : 'flex';
    if(chat.style.display === 'flex') {
        document.getElementById('chat-input').focus();
    }
}

function handleChat(event) {
    if (event.key === 'Enter') {
        const input = document.getElementById('chat-input');
        const msg = input.value.toLowerCase().trim();
        const chatBody = document.getElementById('chat-body');
        
        if (!msg) return;

        // User Message (styled dynamically based on current language direction)
        chatBody.innerHTML += `<div style="text-align:${currentLang === 'ar' ? 'right' : 'left'}; margin:5px; color:#FFD700;">${input.value}</div>`;

        // Bot Logic (Simple Keyword matching)
        let reply = currentLang === 'ar' ? "أعتذر، لم أفهم سؤالك. يرجى السؤال عن قطعة أثرية أو معلومة عامة." : "I apologize, I didn't catch that. Please ask about an artifact or general museum information.";
        
        if (msg.includes('ticket') || msg.includes('price') || msg.includes('سعر') || msg.includes('تذكرة')) {
            reply = currentLang === 'ar' ? "يمكن شراء التذاكر من البوابة الرئيسية أو عبر الإنترنت." : "Tickets can be purchased at the main gate or online.";
        } else if (msg.includes('mask') || msg.includes('tut') || msg.includes('قناع') || msg.includes('توت')) {
            reply = currentLang === 'ar' ? "قناع توت عنخ آمون هو قطعة ذهب خالص بوزن 11 كجم، وهي النقطة المحورية في القاعة الرئيسية لتوت." : "Tutankhamun's mask is solid gold, weighing 11kg, and is the focal point of the main Tut gallery.";
        } else if (msg.includes('location') || msg.includes('موقع') || msg.includes('أين') || msg.includes('مواعيد')) {
             reply = currentLang === 'ar' ? "يقع المتحف المصري الكبير بجوار أهرامات الجيزة. مواعيد العمل عادة من 9 صباحًا حتى 5 مساءً." : "The Grand Egyptian Museum is located right next to the Giza Pyramids. Operating hours are usually 9 AM to 5 PM.";
        }

        // Bot Reply
        setTimeout(() => {
            // Bot message alignment is opposite to user message alignment
            const botMsgStyle = `text-align:${currentLang === 'ar' ? 'left' : 'right'}; margin:5px; color:#D4AF37;`;
            chatBody.innerHTML += `<div style="${botMsgStyle}">🤖 ${reply}</div>`;
            chatBody.scrollTop = chatBody.scrollHeight;
        }, 1000);

        input.value = "";
    }
}