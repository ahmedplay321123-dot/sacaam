// space-script.js
// النظام التفاعلي للمنصة الفضائية

// بيانات التطبيق
const appData = {
    currentUser: null,
    currentSection: 'home',
    activeExam: null,
    leaderboard: [],
    challengeResults: [],
    aiChatHistory: [],
    questionsBank: {
        physics: [
            {
                question: "ما هو قانون نيوتن الأول؟",
                options: [
                    "يبقى الجسم الساكن ساكناً والمتحرك متحركاً ما لم تؤثر عليه قوة خارجية",
                    "القوة تساوي الكتلة مضروبة في التسارع",
                    "لكل فعل رد فعل مساوٍ له في المقدار ومعاكس له في الاتجاه",
                    "الطاقة لا تفنى ولا تستحدث من عدم"
                ],
                correct: 0,
                difficulty: "easy",
                subject: "physics"
            },
            {
                question: "ما وحدة قياس القوة في النظام الدولي؟",
                options: ["نيوتن", "جول", "واط", "باسكال"],
                correct: 0,
                difficulty: "easy",
                subject: "physics"
            },
            {
                question: "كيف يمكن حساب الشغل المبذول؟",
                options: [
                    "القوة × المسافة",
                    "الكتلة × التسارع",
                    "القدرة × الزمن",
                    "الضغط × الحجم"
                ],
                correct: 0,
                difficulty: "medium",
                subject: "physics"
            },
            {
                question: "ما هو قانون حفظ الطاقة؟",
                options: [
                    "الطاقة لا تفنى ولا تستحدث من عدم ولكن تتحول من شكل لآخر",
                    "الطاقة تزداد مع الزمن",
                    "الطاقة تتناقص مع المسافة",
                    "الطاقة تعتمد على درجة الحرارة فقط"
                ],
                correct: 0,
                difficulty: "medium",
                subject: "physics"
            },
            {
                question: "ما الذي يحدد مقدار قوة الجاذبية بين جسمين؟",
                options: [
                    "كتلتيهما والمسافة بينهما",
                    "شكل الجسمين فقط",
                    "سرعة الجسمين",
                    "درجة حرارة الجسمين"
                ],
                correct: 0,
                difficulty: "hard",
                subject: "physics"
            }
        ],
        electronics: [
            {
                question: "ما هو الفرق بين الموصل والعازل؟",
                options: [
                    "الموصل يسمح بمرور التيار والعازل لا يسمح",
                    "الموصل للكهرباء والعازل للحرارة",
                    "الموصل للضوء والعازل للصوت",
                    "لا فرق بينهما"
                ],
                correct: 0,
                difficulty: "easy",
                subject: "electronics"
            },
            {
                question: "ما هي وحدة قياس المقاومة الكهربائية؟",
                options: ["أوم", "فولت", "أمبير", "واط"],
                correct: 0,
                difficulty: "easy",
                subject: "electronics"
            },
            {
                question: "ما هو قانون أوم؟",
                options: [
                    "الجهد = التيار × المقاومة",
                    "القدرة = الجهد × التيار",
                    "الشحنة = التيار × الزمن",
                    "المقاومة = الجهد ÷ التيار"
                ],
                correct: 0,
                difficulty: "medium",
                subject: "electronics"
            },
            {
                question: "ما هي أشباه الموصلات؟",
                options: [
                    "مواد تتوسط في التوصيل بين الموصلات والعوازل",
                    "مواد لا توصل الكهرباء إطلاقاً",
                    "مواد توصل الكهرباء بدرجة عالية",
                    "مواد مغناطيسية فقط"
                ],
                correct: 0,
                difficulty: "medium",
                subject: "electronics"
            },
            {
                question: "ما هو الثنائي (الدايود)؟",
                options: [
                    "مكون إلكتروني يسمح بمرور التيار في اتجاه واحد فقط",
                    "مكون يخزن الطاقة الكهربائية",
                    "مكون يضخم الإشارات الكهربائية",
                    "مكون يولد تياراً متردداً"
                ],
                correct: 0,
                difficulty: "hard",
                subject: "electronics"
            }
        ],
        math: [
            {
                question: "ما هو حل المعادلة: 2x + 5 = 15؟",
                options: ["5", "10", "7.5", "20"],
                correct: 0,
                difficulty: "easy",
                subject: "math"
            },
            {
                question: "ما قيمة س في المعادلة: س² - 4 = 0؟",
                options: ["2 و -2", "4", "0", "1"],
                correct: 0,
                difficulty: "easy",
                subject: "math"
            },
            {
                question: "ما هو مشتق الدالة f(x) = x³؟",
                options: ["3x²", "x²", "3x", "x³"],
                correct: 0,
                difficulty: "medium",
                subject: "math"
            },
            {
                question: "ما هو تكامل الدالة f(x) = 2x؟",
                options: ["x²", "2x²", "x", "2"],
                correct: 0,
                difficulty: "medium",
                subject: "math"
            },
            {
                question: "ما هو محيط دائرة نصف قطرها 7 سم؟",
                options: ["14π سم", "7π سم", "49π سم", "28π سم"],
                correct: 0,
                difficulty: "hard",
                subject: "math"
            }
        ],
        english: [
            {
                question: "What is the past tense of 'go'?",
                options: ["went", "goed", "gone", "going"],
                correct: 0,
                difficulty: "easy",
                subject: "english"
            },
            {
                question: "Which sentence is correct?",
                options: [
                    "I have been studying for two hours",
                    "I has been studying for two hours",
                    "I have being studied for two hours",
                    "I have be studying for two hours"
                ],
                correct: 0,
                difficulty: "easy",
                subject: "english"
            },
            {
                question: "What is the plural of 'child'?",
                options: ["children", "childs", "childes", "child"],
                correct: 0,
                difficulty: "medium",
                subject: "english"
            },
            {
                question: "Which word is a synonym for 'happy'?",
                options: ["joyful", "sad", "angry", "tired"],
                correct: 0,
                difficulty: "medium",
                subject: "english"
            },
            {
                question: "What is the correct passive form of: 'They built this house in 1990'?",
                options: [
                    "This house was built in 1990",
                    "This house is built in 1990",
                    "This house built in 1990",
                    "This house has been built in 1990"
                ],
                correct: 0,
                difficulty: "hard",
                subject: "english"
            }
        ]
    }
};

// ==========================================
// Challenge Mode System - نظام وضع التحدي
// ==========================================

// أسئلة وضع التحدي
const challengeQuestions = [
    {
        question: "In Young's double-slit experiment, constructive interference occurs when the path difference is...",
        options: ["mλ", "(m+1/2)λ", "1/2 mλ", "Zero"],
        correct: 0
    },
    {
        question: "In an interference pattern, the distance between two adjacent bright fringes is determined by...",
        options: ["The wavelength of light and the slit separation", "The screen's distance from the slits only", "The intensity of the light", "The angle of incidence"],
        correct: 0
    },
    {
        question: "What is the primary function of a p-n junction diode in a rectifier circuit?",
        options: ["Convert AC voltage to DC voltage", "Amplify signals", "Generate light", "Store data"],
        correct: 0
    },
    {
        question: "What happens to a diode when it is reverse-biased?",
        options: ["No current flows (or extremely small leakage)", "Current flows freely", "Electrons are emitted", "Voltage decreases"],
        correct: 0
    },
    {
        question: "Which semiconductor material is commonly used to make diodes?",
        options: ["Silicon", "Aluminum", "Copper", "Gold"],
        correct: 0
    },
    {
        question: "In a half-wave rectifier circuit, how many diodes are used to convert AC to DC?",
        options: ["One", "Two", "Three", "Four"],
        correct: 0
    },
    {
        question: "What is the voltage drop across a germanium diode when it is forward-biased?",
        options: ["0.3 volts", "0 volts", "0.7 volts", "1 volt"],
        correct: 0
    },
    {
        question: "In time dilation, the moving clock observed from a stationary frame appears...",
        options: ["Slower", "Faster", "Unaffected", "Random"],
        correct: 0
    },
    {
        question: "Which of the following is NOT a source of a magnetic field?",
        options: ["Stationary Electric charge", "Permanent magnets", "Electric charge in motion", "Ferromagnetic materials"],
        correct: 0
    },
    {
        question: "The Biot-Savart law describes the magnetic field due to...",
        options: ["A current-carrying conductor", "A stationary charge", "A moving point charge", "A magnetic dipole"],
        correct: 0
    },
    {
        question: "In a magnetic field, the force on a charged particle is...",
        options: ["Perpendicular to both velocity and magnetic field", "Opposite to the magnetic field direction", "Zero if the particle is moving", "Along the direction of the magnetic field"],
        correct: 0
    },
    {
        question: "A semiconductor has generally ... valence electrons",
        options: ["4", "5", "2", "8"],
        correct: 0
    },
    {
        question: "When a pentavalent impurity is added to a pure semiconductor, it becomes...",
        options: ["n-type semiconductor", "an insulator", "an intrinsic semiconductor", "p-type semiconductor"],
        correct: 0
    },
    {
        question: "In double slit experiment we observe...",
        options: ["Both interference and diffraction fringes", "Diffraction fringes only", "Interference fringes only", "Polarized fringes"],
        correct: 0
    },
    {
        question: "A reverse biased pn junction has",
        options: ["almost no current", "very narrow depletion layer", "very low resistance", "large current flow"],
        correct: 0
    },
    {
        question: "What is the SI unit of electric current?",
        options: ["Ampere", "Volt", "Ohm", "Watt"],
        correct: 0
    },
    {
        question: "Which law states that the induced EMF is proportional to the rate of change of magnetic flux?",
        options: ["Faraday's law", "Ohm's law", "Coulomb's law", "Kirchhoff's law"],
        correct: 0
    },
    {
        question: "What does CPU stand for?",
        options: ["Central Processing Unit", "Computer Processing Unit", "Central Program Unit", "Computer Program Unit"],
        correct: 0
    },
    {
        question: "In programming, what is a variable?",
        options: ["A container for storing data values", "A type of function", "A conditional statement", "A loop structure"],
        correct: 0
    },
    {
        question: "What is the binary equivalent of decimal number 10?",
        options: ["1010", "1001", "1100", "1110"],
        correct: 0
    }
];

// متغيرات نظام التحدي
let challengeQuestionsData = [];
let currentChallengeIndex = 0;
let challengeAnswers = {};
let challengeTimerInterval = null;
let challengeTimeRemaining = 300; // 5 دقائق
let challengeStartTime = null;
let challengerName = '';
let challengeResults = [];

// قائمة الكلمات الممنوعة
const bannedWords = [
    'كس', 'طيز', 'زب', 'شرموط', 'عرص', 'متناك', 'منيك', 'لبوه', 'قحب', 'عاهر',
    'خول', 'ابن الكلب', 'ابن الحرام', 'ابن العرص', 'ابن الشرموطه', 'كسم',
    'احا', 'ينعل', 'يلعن', 'زانيه', 'زاني', 'فاجر', 'فاجره', 'وسخ', 'وسخه',
    'حمار', 'غبي', 'احمق', 'معفن', 'قذر', 'نجس', 'حقير', 'تافه', 'واطي',
    'كلب', 'خنزير', 'حيوان', 'بهيم', 'ديوث', 'قواد',
    'fuck', 'shit', 'bitch', 'ass', 'dick', 'pussy', 'bastard', 'whore',
    'slut', 'cunt', 'cock', 'damn', 'hell', 'nigger', 'fag', 'gay',
    'stupid', 'idiot', 'dumb', 'retard', 'loser', 'sucker', 'motherfucker',
    'ابليس', 'شيطان', 'satan', 'devil', 'demon'
];

// تهيئة النجوم المتحركة
function initStars() {
    console.log("النجوم الفضائية جاهزة للانطلاق! 🚀");
}

// بدء الرحلة - حفظ اسم المستخدم
function startJourney() {
    const nameInput = document.getElementById('userName');
    const userName = nameInput.value.trim();
    
    if (!userName) {
        showAlert('من فضلك أدخل اسمك للبدء!', 'error');
        nameInput.focus();
        return;
    }
    
    // التحقق من صحة الاسم
    if (userName.length < 2 || userName.length > 30) {
        showAlert('الاسم يجب أن يكون بين 2 و 30 حرفاً', 'error');
        return;
    }
    
    // التحقق من أن الاسم لا يحتوي على رموز غير مقبولة
    const nameRegex = /^[\u0600-\u06FFa-zA-Z\s]+$/;
    if (!nameRegex.test(userName)) {
        showAlert('الاسم يجب أن يحتوي على أحرف عربية أو إنجليزية فقط', 'error');
        return;
    }
    
    // حفظ اسم المستخدم
    appData.currentUser = {
        name: userName,
        points: 0,
        exams: [],
        challenges: [],
        joinDate: new Date().toLocaleDateString('ar-EG'),
        level: 'مبتدئ'
    };
    
    localStorage.setItem('spacePlatform_username', userName);
    localStorage.setItem('spacePlatform_userData', JSON.stringify(appData.currentUser));
    
    // إخفاء شاشة الترحيب وإظهار المنصة
    document.getElementById('welcomeScreen').style.display = 'none';
    document.getElementById('mainPlatform').style.display = 'block';
    
    // تحديث عرض الاسم
    document.getElementById('displayUserName').textContent = userName;
    document.getElementById('greetingName').textContent = userName;
    
    // تعبئة اسم المستخدم في حقل التحدي
    document.getElementById('challengerName').value = userName;
    
    showAlert(`مرحباً ${userName}! جاهز لبدء رحلتك الفضائية التعليمية? 🚀`, 'success');
    
    // تحميل بيانات المستخدم
    loadUserData();
    
    // تحميل لوحة المتصدرين
    loadLeaderboard();
    loadChallengeLeaderboard();
}

// تغيير اسم المستخدم
function changeUserName() {
    document.getElementById('newUserName').value = appData.currentUser.name;
    document.getElementById('changeNameModal').style.display = 'flex';
}

function updateUserName() {
    const newNameInput = document.getElementById('newUserName');
    const newName = newNameInput.value.trim();
    
    if (!newName) {
        showAlert('من فضلك أدخل اسمك الجديد!', 'error');
        return;
    }
    
    // التحقق من صحة الاسم
    if (newName.length < 2 || newName.length > 30) {
        showAlert('الاسم يجب أن يكون بين 2 و 30 حرفاً', 'error');
        return;
    }
    
    const nameRegex = /^[\u0600-\u06FFa-zA-Z\s]+$/;
    if (!nameRegex.test(newName)) {
        showAlert('الاسم يجب أن يحتوي على أحرف عربية أو إنجليزية فقط', 'error');
        return;
    }
    
    // تحديث اسم المستخدم
    appData.currentUser.name = newName;
    
    localStorage.setItem('spacePlatform_username', newName);
    localStorage.setItem('spacePlatform_userData', JSON.stringify(appData.currentUser));
    
    // تحديث العرض
    document.getElementById('displayUserName').textContent = newName;
    document.getElementById('greetingName').textContent = newName;
    
    closeModal('changeNameModal');
    showAlert('تم تحديث اسمك بنجاح!', 'success');
    
    // تحديث لوحة المتصدرين
    updateLeaderboardEntry();
    updateChallengeLeaderboardWithNewName();
}

// تحديث لوحة التحدي بالاسم الجديد
function updateChallengeLeaderboardWithNewName() {
    const results = JSON.parse(localStorage.getItem('challengeResults')) || [];
    const oldName = document.getElementById('challengerName').value;
    const newName = appData.currentUser.name;
    
    // تحديث النتائج المخزنة
    const updatedResults = results.map(result => {
        if (result.name === oldName) {
            return { ...result, name: newName };
        }
        return result;
    });
    
    localStorage.setItem('challengeResults', JSON.stringify(updatedResults));
    
    // تحديث حقل الإدخال
    document.getElementById('challengerName').value = newName;
    
    // إعادة تحميل لوحة المتصدرين
    loadChallengeLeaderboard();
}

// إغلاق النافذة المنبثقة
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// تحميل بيانات المستخدم
function loadUserData() {
    const savedData = localStorage.getItem('spacePlatform_userData');
    if (savedData) {
        appData.currentUser = JSON.parse(savedData);
        
        // تحديث الإحصائيات
        updateUserStats();
        
        // تحميل نتائج الامتحانات السابقة
        loadPreviousResults();
    } else {
        // بيانات افتراضية للمستخدم الجديد
        appData.currentUser = {
            name: appData.currentUser.name,
            points: 0,
            exams: [],
            challenges: [],
            joinDate: new Date().toLocaleDateString('ar-EG'),
            level: 'مبتدئ',
            stats: {
                totalExams: 0,
                correctAnswers: 0,
                totalQuestions: 0,
                avgTime: 0
            }
        };
    }
}

// تحميل لوحة المتصدرين
function loadLeaderboard() {
    // تحميل من localStorage أو استخدام بيانات افتراضية
    const savedLeaderboard = localStorage.getItem('spacePlatform_leaderboard');
    
    if (savedLeaderboard) {
        appData.leaderboard = JSON.parse(savedLeaderboard);
    } else {
        // بيانات افتراضية للمتصدرين
        appData.leaderboard = [
            { name: 'أحمد محمود', subject: 'physics', points: 920, level: 'خبير', date: '2025-01-15' },
            { name: 'محمد أحمد', subject: 'math', points: 850, level: 'متقدم', date: '2025-01-14' },
            { name: 'سارة خالد', subject: 'programming', points: 810, level: 'متقدم', date: '2025-01-13' },
            { name: 'خالد حسين', subject: 'networks', points: 780, level: 'متوسط', date: '2025-01-12' },
            { name: 'فاطمة علي', subject: 'physics', points: 750, level: 'متوسط', date: '2025-01-11' },
            { name: 'عمر سعيد', subject: 'math', points: 720, level: 'متوسط', date: '2025-01-10' },
            { name: 'لينا محسن', subject: 'programming', points: 690, level: 'مبتدئ', date: '2025-01-09' },
            { name: 'يوسف كمال', subject: 'networks', points: 650, level: 'مبتدئ', date: '2025-01-08' },
            { name: 'نور محمد', subject: 'physics', points: 620, level: 'مبتدئ', date: '2025-01-07' },
            { name: 'مريم أسامة', subject: 'math', points: 580, level: 'مبتدئ', date: '2025-01-06' }
        ];
    }
    
    updateLeaderboardDisplay();
}

// تحديث عرض لوحة المتصدرين
function updateLeaderboardDisplay() {
    // تحديث المراكز الثلاثة الأولى
    if (appData.leaderboard.length > 0) {
        document.getElementById('firstName').textContent = appData.leaderboard[0].name;
        document.getElementById('firstScore').textContent = appData.leaderboard[0].points + ' نقطة';
        
        if (appData.leaderboard.length > 1) {
            document.getElementById('secondName').textContent = appData.leaderboard[1].name;
            document.getElementById('secondScore').textContent = appData.leaderboard[1].points + ' نقطة';
        }
        
        if (appData.leaderboard.length > 2) {
            document.getElementById('thirdName').textContent = appData.leaderboard[2].name;
            document.getElementById('thirdScore').textContent = appData.leaderboard[2].points + ' نقطة';
        }
    }
    
    // تحديث موقع المستخدم الحالي
    updateUserPosition();
}

// الحصول على اسم المادة
function getSubjectName(subjectCode) {
    const subjects = {
        'physics': 'الفيزياء',
        'math': 'الرياضيات',
        'electronics': 'الإلكترونيات',
        'computing-laws': 'قوانين الحوسبة',
        'computing-history': 'تاريخ الحوسبة',
        'english': 'الإنجليزية',
        'math-zero': 'ماث زيرو',
        'it': 'IT',
        'all': 'جميع المواد'
    };
    
    return subjects[subjectCode] || subjectCode;
}

// تحديث موقع المستخدم الحالي في اللوحة
function updateUserPosition() {
    if (!appData.currentUser) return;
    
    const userPosition = appData.leaderboard.findIndex(entry => entry.name === appData.currentUser.name);
    const userEntry = appData.leaderboard[userPosition];
    
    if (userPosition >= 0 && userEntry) {
        document.querySelector('.position-rank').textContent = `#${userPosition + 1}`;
        document.querySelector('.position-name').textContent = userEntry.name;
        document.querySelector('.position-score').textContent = userEntry.points + ' نقطة';
        document.querySelector('.position-level').textContent = userEntry.level;
    } else {
        // المستخدم ليس في اللوحة بعد
        document.querySelector('.position-rank').textContent = '#--';
        document.querySelector('.position-name').textContent = appData.currentUser.name;
        document.querySelector('.position-score').textContent = appData.currentUser.points + ' نقطة';
        document.querySelector('.position-level').textContent = 'مبتدئ';
    }
}

// تحديث إدخال المستخدم في لوحة المتصدرين
function updateLeaderboardEntry() {
    if (!appData.currentUser) return;
    
    // البحث عن المستخدم الحالي في اللوحة
    const userIndex = appData.leaderboard.findIndex(entry => entry.name === appData.currentUser.name);
    
    const userEntry = {
        name: appData.currentUser.name,
        subject: 'all',
        points: appData.currentUser.points,
        level: appData.currentUser.level,
        date: new Date().toLocaleDateString('ar-EG')
    };
    
    if (userIndex >= 0) {
        // تحديث الإدخال الحالي
        appData.leaderboard[userIndex] = userEntry;
    } else {
        // إضافة إدخال جديد
        appData.leaderboard.push(userEntry);
    }
    
    // ترتيب اللوحة حسب النقاط (تنازلياً)
    appData.leaderboard.sort((a, b) => b.points - a.points);
    
    // حفظ اللوحة المحدثة
    localStorage.setItem('spacePlatform_leaderboard', JSON.stringify(appData.leaderboard));
    
    // تحديث العرض
    updateLeaderboardDisplay();
}

// تصفية لوحة المتصدرين
function filterLeaderboard(filter) {
    // في النسخة البسيطة، نقوم فقط بتغيير النمط للأزرار
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    event.target.classList.add('active');
    
    showAlert(`تم عرض المتصدرين: ${filter === 'all' ? 'الكل' : filter === 'week' ? 'هذا الأسبوع' : 'هذا الشهر'}`, 'info');
}

// تحديث إحصائيات المستخدم
function updateUserStats() {
    if (!appData.currentUser) return;
    
    // حساب الإحصائيات
    const totalExams = appData.currentUser.exams.length;
    const totalQuestions = appData.currentUser.exams.reduce((sum, exam) => sum + exam.totalQuestions, 0);
    const correctAnswers = appData.currentUser.exams.reduce((sum, exam) => sum + exam.correctAnswers, 0);
    const accuracy = totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0;
    
    // تحديث المستوى بناءً على النقاط
    let level = 'مبتدئ';
    if (appData.currentUser.points >= 800) level = 'خبير';
    else if (appData.currentUser.points >= 500) level = 'متقدم';
    else if (appData.currentUser.points >= 200) level = 'متوسط';
    
    appData.currentUser.level = level;
    
    // تحديث العرض
    const userRank = appData.leaderboard.findIndex(entry => entry.name === appData.currentUser.name) + 1;
    
    document.getElementById('userRank').textContent = userRank > 0 ? `#${userRank}` : '--';
    document.getElementById('userPoints').textContent = appData.currentUser.points;
    document.getElementById('userExams').textContent = totalExams;
    document.getElementById('userAccuracy').textContent = accuracy + '%';
    
    // تحديث بيانات التطبيق العام
    document.getElementById('totalUsers').textContent = (appData.leaderboard.length + 50) + '+';
    
    // تحديث إحصائيات التحدي
    updateChallengeUserStats();
}

// تحميل نتائج الامتحانات السابقة
function loadPreviousResults() {
    if (!appData.currentUser || !appData.currentUser.exams) return;
    
    const resultsList = document.getElementById('resultsList');
    resultsList.innerHTML = '';
    
    // عرض آخر 5 نتائج فقط
    const recentExams = appData.currentUser.exams.slice(-5).reverse();
    
    if (recentExams.length === 0) {
        resultsList.innerHTML = `
            <div class="no-results">
                <i class="fas fa-inbox"></i>
                <p>لا توجد نتائج سابقة. ابدأ اختبارك الأول الآن!</p>
            </div>
        `;
        return;
    }
    
    recentExams.forEach(exam => {
        const examDate = new Date(exam.timestamp).toLocaleDateString('ar-EG');
        const accuracy = Math.round((exam.correctAnswers / exam.totalQuestions) * 100);
        
        const resultItem = document.createElement('div');
        resultItem.className = 'result-item';
        resultItem.innerHTML = `
            <div class="result-info">
                <h4>${getSubjectName(exam.subject)} - ${exam.type === 'quick' ? 'سريع' : exam.type === 'challenge' ? 'تحدي' : 'كامل'}</h4>
                <p>${examDate} | ${exam.difficulty === 'all' ? 'جميع المستويات' : exam.difficulty}</p>
            </div>
            <div class="result-score">${accuracy}%</div>
        `;
        
        resultsList.appendChild(resultItem);
    });
}

// إظهار قسم معين وإخفاء الآخرين
function showSection(sectionId) {
    // تحديث الأزرار النشطة
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // إضافة النشط للزر المناسب
    const activeBtn = Array.from(document.querySelectorAll('.nav-btn')).find(btn => 
        btn.textContent.includes(getSectionName(sectionId))
    );
    
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
    
    // إخفاء جميع الأقسام
    document.querySelectorAll('.platform-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // إظهار القسم المطلوب
    document.getElementById(sectionId + 'Section').classList.add('active');
    appData.currentSection = sectionId;
    
    // إذا كان قسم المتصدرين، قم بتحديثه
    if (sectionId === 'leaderboard') {
        updateLeaderboardDisplay();
        updateUserStats();
        loadChallengeLeaderboard();
    }
    
    // إذا كان قسم النتائج، قم بتحميل النتائج
    if (sectionId === 'exams') {
        loadPreviousResults();
    }
}

// الحصول على اسم القسم
function getSectionName(sectionId) {
    const sections = {
        'home': 'الرئيسية',
        'exams': 'الامتحانات',
        'leaderboard': 'المتصدرين',
        'ai': 'المساعد الذكي'
    };
    
    return sections[sectionId] || sectionId;
}

// عرض نوع الامتحان المحدد
function showExamType(type) {
    // تحديث الأزرار النشطة
    document.querySelectorAll('.exam-type-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // إضافة النشط للزر المختار
    event.target.classList.add('active');
    
    // إخفاء جميع واجهات الامتحان
    document.querySelectorAll('.exam-interface').forEach(interface => {
        interface.classList.remove('active');
    });
    
    // إظهار الواجهة المختارة
    document.getElementById(type + 'Exam').classList.add('active');
}

// ==========================================
// Challenge Mode Functions
// ==========================================

// فلترة الاسم من الشتائم
function filterName(name) {
    if (!name) return '';
    
    let filteredName = name.trim();
    const lowerName = filteredName.toLowerCase();
    
    // التحقق من الكلمات الممنوعة
    for (const word of bannedWords) {
        const regex = new RegExp(word, 'gi');
        if (regex.test(lowerName) || regex.test(filteredName)) {
            return null;
        }
    }
    
    // التحقق من الأسماء القصيرة جداً أو الطويلة جداً
    if (filteredName.length < 2 || filteredName.length > 30) {
        return null;
    }
    
    // رفض الأسماء التي كلها أرقام أو كلها رموز
    const onlyNumbers = /^[0-9]+$/;
    const onlySymbols = /^[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+$/;
    if (onlyNumbers.test(filteredName) || onlySymbols.test(filteredName)) {
        return null;
    }

    // رفض الأسماء التي تحتوي على أرقام أو رموز
    const validName = /^[\u0600-\u06FFa-zA-Z ]+$/;
    if (!validName.test(filteredName)) {
        return null;
    }

    // رفض الأسماء التي فيها أكثر من 3 حروف متكررة متتالية
    if (/(.)\1{2,}/.test(filteredName)) {
        return null;
    }

    return filteredName;
}

// بدء وضع التحدي
function startChallenge() {
    const nameInput = document.getElementById('challengerName');
    let rawName = nameInput.value.trim();
    
    // إذا كان الحقل فارغاً، استخدم اسم المستخدم الحالي
    if (!rawName && appData.currentUser) {
        rawName = appData.currentUser.name;
    }
    
    if (!rawName) {
        showAlert('من فضلك أدخل اسمك للبدء!', 'error');
        nameInput.focus();
        return;
    }
    
    // فلترة الاسم
    challengerName = filterName(rawName);
    
    if (!challengerName) {
        showAlert('⚠️ الاسم غير مقبول!\n\nيرجى استخدام اسم لائق بدون ألفاظ غير مناسبة.', 'error');
        nameInput.value = '';
        nameInput.focus();
        return;
    }
    
    // خلط الأسئلة واختيار 15 سؤال عشوائي
    challengeQuestionsData = [...challengeQuestions];
    const shuffled = challengeQuestionsData.sort(() => Math.random() - 0.5);
    challengeQuestionsData = shuffled.slice(0, 15);
    
    currentChallengeIndex = 0;
    challengeAnswers = {};
    challengeTimeRemaining = 300;
    challengeStartTime = Date.now();
    
    // إخفاء المقدمة وإظهار التحدي
    document.getElementById('challengeIntro').style.display = 'none';
    document.getElementById('challengeContainer').style.display = 'block';
    document.getElementById('challengeResult').style.display = 'none';
    
    // بدء المؤقت
    startChallengeTimer();
    
    // عرض أول سؤال
    showChallengeQuestion();
    updateChallengeNav();
}

// بدء مؤقت التحدي
function startChallengeTimer() {
    const timerDisplay = document.getElementById('timerDisplay');
    const timerDiv = document.getElementById('challengeTimer');
    
    // إعادة تعيين الألوان
    timerDiv.classList.remove('warning', 'danger');
    timerDisplay.style.color = '';
    
    challengeTimerInterval = setInterval(() => {
        challengeTimeRemaining--;
        
        const minutes = Math.floor(challengeTimeRemaining / 60);
        const seconds = challengeTimeRemaining % 60;
        timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        
        // تحذير عند بقاء دقيقة واحدة
        if (challengeTimeRemaining <= 60) {
            timerDiv.classList.add('warning');
            timerDisplay.style.color = '#ffaa00';
        }
        
        // تحذير شديد عند 30 ثانية
        if (challengeTimeRemaining <= 30) {
            timerDiv.classList.add('danger');
            timerDisplay.style.color = '#ff4444';
        }
        
        // انتهاء الوقت
        if (challengeTimeRemaining <= 0) {
            clearInterval(challengeTimerInterval);
            submitChallenge();
        }
    }, 1000);
}

// عرض سؤال التحدي
function showChallengeQuestion() {
    const question = challengeQuestionsData[currentChallengeIndex];
    const questionDiv = document.getElementById('challengeQuestion');
    const optionsDiv = document.getElementById('challengeOptions');
    const progressSpan = document.getElementById('challengeProgress');
    
    // تحديث التقدم
    progressSpan.textContent = `${currentChallengeIndex + 1}/15`;
    
    // عرض السؤال
    questionDiv.innerHTML = `<span class="question-number">س${currentChallengeIndex + 1}:</span> ${question.question}`;
    
    // عرض الخيارات
    const letters = ['أ', 'ب', 'ج', 'د'];
    optionsDiv.innerHTML = question.options.map((option, i) => `
        <div class="challenge-option ${challengeAnswers[currentChallengeIndex] === i ? 'selected' : ''}" 
             onclick="selectChallengeOption(${i})">
            <span class="option-letter">${letters[i]}</span>
            <span class="option-text">${option}</span>
        </div>
    `).join('');
    
    updateChallengeNav();
}

// اختيار إجابة في التحدي
function selectChallengeOption(optionIndex) {
    challengeAnswers[currentChallengeIndex] = optionIndex;
    
    // تحديث النتيجة المباشرة
    updateChallengeScore();
    
    // إعادة عرض الخيارات
    showChallengeQuestion();
    
    // الانتقال التلقائي للسؤال التالي بعد 500ms
    if (currentChallengeIndex < challengeQuestionsData.length - 1) {
        setTimeout(() => {
            nextChallengeQuestion();
        }, 500);
    }
}

// تحديث النتيجة
function updateChallengeScore() {
    let score = 0;
    Object.keys(challengeAnswers).forEach(index => {
        if (challengeQuestionsData[index].correct === challengeAnswers[index]) {
            score++;
        }
    });
    document.getElementById('challengeScore').textContent = score;
}

// السؤال التالي في التحدي
function nextChallengeQuestion() {
    if (currentChallengeIndex < challengeQuestionsData.length - 1) {
        currentChallengeIndex++;
        showChallengeQuestion();
    }
}

// السؤال السابق في التحدي
function prevChallengeQuestion() {
    if (currentChallengeIndex > 0) {
        currentChallengeIndex--;
        showChallengeQuestion();
    }
}

// تحديث أزرار تنقل التحدي
function updateChallengeNav() {
    const prevBtn = document.getElementById('prevChallengeBtn');
    const nextBtn = document.getElementById('nextChallengeBtn');
    const submitBtn = document.getElementById('submitChallengeBtn');
    
    prevBtn.disabled = currentChallengeIndex === 0;
    
    if (currentChallengeIndex === challengeQuestionsData.length - 1) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-flex';
    } else {
        nextBtn.style.display = 'inline-flex';
        submitBtn.style.display = 'none';
    }
}

// إنهاء التحدي
function submitChallenge() {
    clearInterval(challengeTimerInterval);
    
    // حساب النتيجة
    let correctCount = 0;
    Object.keys(challengeAnswers).forEach(index => {
        if (challengeQuestionsData[index].correct === challengeAnswers[index]) {
            correctCount++;
        }
    });
    
    // حساب الوقت المستغرق
    const timeTaken = 300 - challengeTimeRemaining;
    const minutes = Math.floor(timeTaken / 60);
    const seconds = timeTaken % 60;
    const timeString = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    
    // حفظ النتيجة
    const result = {
        name: challengerName,
        score: correctCount,
        total: 15,
        time: timeString,
        timeSeconds: timeTaken,
        date: new Date().toLocaleDateString('ar-EG'),
        timestamp: Date.now(),
        isCurrentUser: challengerName === (appData.currentUser?.name || '')
    };
    
    saveChallengeResult(result);
    
    // عرض النتيجة
    showChallengeResult(correctCount, timeString);
}

// حفظ نتيجة التحدي
function saveChallengeResult(result) {
    // تحميل النتائج الحالية من localStorage
    let results = JSON.parse(localStorage.getItem('challengeResults')) || [];
    results.push(result);
    localStorage.setItem('challengeResults', JSON.stringify(results));
    
    // تحديث لوحة المتصدرين
    loadChallengeLeaderboard();
    
    // تحديث إحصائيات المستخدم
    updateChallengeUserStats();
    
    // إضافة إلى سجل التحديات للمستخدم
    if (appData.currentUser) {
        if (!appData.currentUser.challenges) {
            appData.currentUser.challenges = [];
        }
        appData.currentUser.challenges.push(result);
        
        // تحديث نقاط المستخدم
        appData.currentUser.points += result.score * 10;
        
        // حفظ بيانات المستخدم المحدثة
        localStorage.setItem('spacePlatform_userData', JSON.stringify(appData.currentUser));
        
        // تحديث لوحة المتصدرين الرئيسية
        updateLeaderboardEntry();
    }
}

// عرض نتيجة التحدي
function showChallengeResult(score, time) {
    document.getElementById('challengeContainer').style.display = 'none';
    document.getElementById('challengeResult').style.display = 'block';
    
    const resultIcon = document.getElementById('resultIcon');
    const resultTitle = document.getElementById('resultTitle');
    
    // تحديد الرمز والعنوان حسب النتيجة
    if (score >= 13) {
        resultIcon.textContent = '👑';
        resultTitle.textContent = 'ممتاز! أنت بطل الفضاء!';
        resultIcon.style.color = '#ffd700';
    } else if (score >= 10) {
        resultIcon.textContent = '🚀';
        resultTitle.textContent = 'أحسنت! نتيجة رائعة!';
        resultIcon.style.color = '#00ffff';
    } else if (score >= 7) {
        resultIcon.textContent = '🌟';
        resultTitle.textContent = 'جيد! استمر في التحسن!';
        resultIcon.style.color = '#ffaa00';
    } else {
        resultIcon.textContent = '💪';
        resultTitle.textContent = 'حاول مرة أخرى!';
        resultIcon.style.color = '#ff6666';
    }
    
    document.getElementById('finalScore').textContent = `${score}/15`;
    document.getElementById('finalTime').textContent = time;
    document.getElementById('correctAnswers').textContent = `${score}/15`;
}

// إعادة التحدي
function restartChallenge() {
    document.getElementById('challengeResult').style.display = 'none';
    document.getElementById('challengeIntro').style.display = 'block';
    
    // إعادة تعيين المؤقت
    document.getElementById('timerDisplay').textContent = '05:00';
    document.getElementById('challengeTimer').classList.remove('warning', 'danger');
}

// ==========================================
// Challenge Leaderboard System
// ==========================================

// تحميل لوحة متصدرين التحدي
function loadChallengeLeaderboard() {
    const results = JSON.parse(localStorage.getItem('challengeResults')) || [];
    challengeResults = results;
    
    if (results.length === 0) {
        document.getElementById('noChallengeRecords').style.display = 'block';
        document.getElementById('challengeLeaderboardBody').innerHTML = '';
        updateTopThreeChampions([], []);
        updateChallengeUserStats([], null);
        return;
    }
    
    document.getElementById('noChallengeRecords').style.display = 'none';
    
    // ترتيب النتائج (أعلى نتيجة أولاً، ثم أسرع وقتاً)
    const sortedResults = results.sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return a.timeSeconds - b.timeSeconds;
    });
    
    // تحديث المتصدرين الثلاثة الأوائل
    updateTopThreeChampions(sortedResults, results);
    
    // تحديث إحصائيات المستخدم
    updateChallengeUserStats(sortedResults, results);
    
    // تحديث جدول المتصدرين
    updateChallengeLeaderboardTable(sortedResults.slice(0, 50));
}

// تحديث المتصدرين الثلاثة الأوائل
function updateTopThreeChampions(sortedResults, allResults) {
    if (sortedResults.length >= 1) {
        document.getElementById('firstPlaceName').textContent = sortedResults[0].name;
        document.getElementById('firstPlaceScore').textContent = `${sortedResults[0].score}/15`;
        document.getElementById('firstPlaceTime').textContent = sortedResults[0].time;
    }
    
    if (sortedResults.length >= 2) {
        document.getElementById('secondPlaceName').textContent = sortedResults[1].name;
        document.getElementById('secondPlaceScore').textContent = `${sortedResults[1].score}/15`;
        document.getElementById('secondPlaceTime').textContent = sortedResults[1].time;
    }
    
    if (sortedResults.length >= 3) {
        document.getElementById('thirdPlaceName').textContent = sortedResults[2].name;
        document.getElementById('thirdPlaceScore').textContent = `${sortedResults[2].score}/15`;
        document.getElementById('thirdPlaceTime').textContent = sortedResults[2].time;
    }
}

// تحديث جدول المتصدرين
function updateChallengeLeaderboardTable(topResults) {
    const tbody = document.getElementById('challengeLeaderboardBody');
    tbody.innerHTML = '';
    
    topResults.forEach((result, index) => {
        const isCurrentUser = result.name === (appData.currentUser?.name || '');
        
        const row = document.createElement('tr');
        if (isCurrentUser) {
            row.classList.add('current-user');
        }
        
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${result.name} ${isCurrentUser ? ' (أنت)' : ''}</td>
            <td>${result.score}/${result.total}</td>
            <td>${result.time}</td>
            <td>${result.date}</td>
        `;
        
        tbody.appendChild(row);
    });
}

// تحديث إحصائيات المستخدم في التحدي
function updateChallengeUserStats() {
    const results = JSON.parse(localStorage.getItem('challengeResults')) || [];
    
    if (!results || results.length === 0) {
        document.getElementById('userBestScore').textContent = '0';
        document.getElementById('userTotalChallenges').textContent = '0';
        document.getElementById('userAvgScore').textContent = '0%';
        document.getElementById('userChallengeRank').textContent = '--';
        return;
    }
    
    // تصفية نتائج المستخدم الحالي
    const currentUserName = appData.currentUser?.name || '';
    const userResults = results.filter(r => r.name === currentUserName);
    
    if (userResults.length === 0) {
        document.getElementById('userBestScore').textContent = '0';
        document.getElementById('userTotalChallenges').textContent = '0';
        document.getElementById('userAvgScore').textContent = '0%';
        document.getElementById('userChallengeRank').textContent = '--';
        return;
    }
    
    // أفضل نتيجة
    const bestScore = Math.max(...userResults.map(r => r.score));
    document.getElementById('userBestScore').textContent = bestScore;
    
    // عدد المحاولات
    document.getElementById('userTotalChallenges').textContent = userResults.length;
    
    // متوسط النتائج
    const avgScore = Math.round(userResults.reduce((sum, r) => sum + r.score, 0) / userResults.length);
    document.getElementById('userAvgScore').textContent = `${avgScore}/15`;
    
    // المركز
    const sortedResults = results.sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return a.timeSeconds - b.timeSeconds;
    });
    
    const userIndex = sortedResults.findIndex(r => r.name === currentUserName);
    if (userIndex >= 0) {
        document.getElementById('userChallengeRank').textContent = `#${userIndex + 1}`;
    } else {
        document.getElementById('userChallengeRank').textContent = '--';
    }
}

// تصفية لوحة متصدرين التحدي
function filterChallengeLeaderboard(filter) {
    // تحديث الأزرار النشطة
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    event.target.classList.add('active');
    
    const results = JSON.parse(localStorage.getItem('challengeResults')) || [];
    
    let filteredResults = [...results];
    
    if (filter === 'today') {
        const today = new Date().toLocaleDateString('ar-EG');
        filteredResults = results.filter(r => r.date === today);
    } else if (filter === 'week') {
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        filteredResults = results.filter(r => new Date(r.timestamp) >= weekAgo);
    }
    
    // ترتيب النتائج
    const sortedResults = filteredResults.sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return a.timeSeconds - b.timeSeconds;
    });
    
    // تحديث العرض
    updateChallengeLeaderboardTable(sortedResults.slice(0, 50));
    updateTopThreeChampions(sortedResults, filteredResults);
}

// ==========================================
// Quick Exam System
// ==========================================

// بدء اختبار سريع
function startQuickExam() {
    const subject = document.getElementById('subjectSelect').value;
    const difficultyButtons = document.querySelectorAll('.difficulty-btn.active');
    const difficulty = difficultyButtons.length > 0 ? difficultyButtons[0].dataset.level : 'all';
    
    // إعداد الامتحان
    appData.activeExam = {
        type: 'quick',
        subject: subject,
        difficulty: difficulty,
        questions: [],
        currentQuestion: 0,
        userAnswers: [],
        startTime: new Date(),
        score: 0,
        totalQuestions: 10
    };
    
    // تجميع الأسئلة المناسبة
    let allQuestions = [];
    
    if (subject === 'all') {
        // جميع المواد
        Object.values(appData.questionsBank).forEach(subjectQuestions => {
            allQuestions = allQuestions.concat(subjectQuestions);
        });
    } else {
        // مادة محددة
        allQuestions = appData.questionsBank[subject] || [];
    }
    
    // تصفية حسب الصعوبة إذا لم تكن "all"
    if (difficulty !== 'all') {
        allQuestions = allQuestions.filter(q => q.difficulty === difficulty);
    }
    
    // خلط الأسئلة واختيار 10
    allQuestions = shuffleArray(allQuestions).slice(0, 10);
    
    if (allQuestions.length === 0) {
        showAlert('لا توجد أسئلة متاحة للاختيارات المحددة', 'error');
        return;
    }
    
    appData.activeExam.questions = allQuestions;
    
    // إخفاء إعدادات الاختبار وإظهار واجهة الامتحان
    document.querySelector('.exam-setup').style.display = 'none';
    document.getElementById('activeExam').style.display = 'block';
    
    // تحديث معلومات الامتحان
    document.getElementById('examTitle').textContent = 
        `اختبار ${getSubjectName(subject)} ${difficulty === 'all' ? '' : difficulty === 'easy' ? 'سهل' : difficulty === 'medium' ? 'متوسط' : 'صعب'}`;
    
    document.getElementById('currentScore').textContent = '0 نقطة';
    
    // بدء المؤقت (10 دقائق)
    startExamTimer(10 * 60); // 10 دقائق بالثواني
    
    // عرض السؤال الأول
    displayQuestion(0);
}

// خلط مصفوفة
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// بدء مؤقت الامتحان
function startExamTimer(seconds) {
    if (appData.examTimer) clearInterval(appData.examTimer);
    
    let timeLeft = seconds;
    
    appData.examTimer = setInterval(() => {
        timeLeft--;
        
        const minutes = Math.floor(timeLeft / 60);
        const secs = timeLeft % 60;
        
        document.getElementById('examTimer').textContent = 
            `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        
        // تحذير عند بقاء دقيقة واحدة
        if (timeLeft <= 60) {
            document.getElementById('examTimer').style.color = '#ff6666';
        }
        
        // انتهاء الوقت
        if (timeLeft <= 0) {
            clearInterval(appData.examTimer);
            finishExam();
        }
    }, 1000);
}

// عرض سؤال
function displayQuestion(questionIndex) {
    if (!appData.activeExam || questionIndex >= appData.activeExam.questions.length) {
        finishExam();
        return;
    }
    
    const question = appData.activeExam.questions[questionIndex];
    appData.activeExam.currentQuestion = questionIndex;
    
    // تحديث تقدم الامتحان
    document.getElementById('examProgress').textContent = `السؤال ${questionIndex + 1} من ${appData.activeExam.totalQuestions}`;
    
    // عرض نص السؤال
    document.getElementById('questionText').textContent = question.question;
    
    // عرض الخيارات
    const optionsContainer = document.getElementById('questionOptions');
    optionsContainer.innerHTML = '';
    
    const optionLetters = ['أ', 'ب', 'ج', 'د'];
    
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'question-option';
        
        // التحقق إذا كان المستخدم قد أجاب على هذا السؤال من قبل
        const userAnswer = appData.activeExam.userAnswers[questionIndex];
        if (userAnswer === index) {
            optionDiv.classList.add('selected');
        }
        
        optionDiv.innerHTML = `
            <span class="option-letter">${optionLetters[index]}</span>
            <span class="option-text">${option}</span>
        `;
        
        optionDiv.onclick = () => selectAnswer(index);
        optionsContainer.appendChild(optionDiv);
    });
    
    // تحديث أزرار التنقل
    updateExamNavigation();
}

// اختيار إجابة
function selectAnswer(optionIndex) {
    if (!appData.activeExam) return;
    
    const currentQuestion = appData.activeExam.currentQuestion;
    appData.activeExam.userAnswers[currentQuestion] = optionIndex;
    
    // إزالة التحديد من جميع الخيارات
    document.querySelectorAll('.question-option').forEach(option => {
        option.classList.remove('selected');
    });
    
    // إضافة التحديد للخيار المختار
    document.querySelectorAll('.question-option')[optionIndex].classList.add('selected');
}

// تحديث أزرار تنقل الامتحان
function updateExamNavigation() {
    if (!appData.activeExam) return;
    
    const currentQuestion = appData.activeExam.currentQuestion;
    const totalQuestions = appData.activeExam.totalQuestions;
    
    // زر السابق
    document.getElementById('prevQuestion').disabled = currentQuestion === 0;
    
    // زر التالي / إنهاء
    if (currentQuestion === totalQuestions - 1) {
        document.getElementById('nextQuestion').style.display = 'none';
        document.getElementById('finishExam').style.display = 'inline-flex';
    } else {
        document.getElementById('nextQuestion').style.display = 'inline-flex';
        document.getElementById('finishExam').style.display = 'none';
    }
}

// السؤال التالي
function nextQuestion() {
    if (!appData.activeExam) return;
    
    const nextIndex = appData.activeExam.currentQuestion + 1;
    
    if (nextIndex < appData.activeExam.totalQuestions) {
        displayQuestion(nextIndex);
    } else {
        finishExam();
    }
}

// السؤال السابق
function prevQuestion() {
    if (!appData.activeExam || appData.activeExam.currentQuestion === 0) return;
    
    displayQuestion(appData.activeExam.currentQuestion - 1);
}

// إنهاء الامتحان
function finishExam() {
    if (!appData.activeExam) return;
    
    // إيقاف المؤقت
    if (appData.examTimer) {
        clearInterval(appData.examTimer);
    }
    
    // حساب النتائج
    calculateExamResults();
    
    // إخفاء واجهة الامتحان
    document.getElementById('activeExam').style.display = 'none';
    
    // إظهار نافذة النتائج
    showExamResults();
    
    // إعادة عرض إعدادات الاختبار
    document.querySelector('.exam-setup').style.display = 'block';
    
    // إعادة تعيين الامتحان النشط
    appData.activeExam = null;
}

// حساب نتائج الامتحان
function calculateExamResults() {
    if (!appData.activeExam) return;
    
    let correctAnswers = 0;
    const totalQuestions = appData.activeExam.totalQuestions;
    
    for (let i = 0; i < totalQuestions; i++) {
        if (appData.activeExam.userAnswers[i] === appData.activeExam.questions[i].correct) {
            correctAnswers++;
        }
    }
    
    // كل إجابة صحيحة = 10 نقاط
    appData.activeExam.score = correctAnswers * 10;
    appData.activeExam.correctAnswers = correctAnswers;
    
    // حساب الوقت المستغرق
    const endTime = new Date();
    const timeTaken = Math.floor((endTime - appData.activeExam.startTime) / 1000); // بالثواني
    appData.activeExam.timeTaken = timeTaken;
    
    // حفظ النتائج
    saveExamResults(correctAnswers, totalQuestions);
}

// حفظ نتائج الامتحان
function saveExamResults(correctAnswers, totalQuestions) {
    if (!appData.currentUser) return;
    
    const examResult = {
        type: appData.activeExam.type,
        subject: appData.activeExam.subject,
        difficulty: appData.activeExam.difficulty,
        score: appData.activeExam.score,
        correctAnswers: correctAnswers,
        totalQuestions: totalQuestions,
        timeTaken: appData.activeExam.timeTaken,
        timestamp: new Date().toISOString(),
        date: new Date().toLocaleDateString('ar-EG')
    };
    
    // إضافة إلى سجل الامتحانات
    appData.currentUser.exams.push(examResult);
    
    // تحديث النقاط الإجمالية
    appData.currentUser.points += appData.activeExam.score;
    
    // تحديث المستوى
    updateUserLevel();
    
    // حفظ بيانات المستخدم المحدثة
    localStorage.setItem('spacePlatform_userData', JSON.stringify(appData.currentUser));
    
    // تحديث لوحة المتصدرين
    updateLeaderboardEntry();
    
    // تحديث الإحصائيات
    updateUserStats();
    
    // تحميل النتائج السابقة
    loadPreviousResults();
}

// تحديث مستوى المستخدم
function updateUserLevel() {
    if (!appData.currentUser) return;
    
    let level = 'مبتدئ';
    if (appData.currentUser.points >= 800) level = 'خبير';
    else if (appData.currentUser.points >= 500) level = 'متقدم';
    else if (appData.currentUser.points >= 200) level = 'متوسط';
    
    appData.currentUser.level = level;
}

// عرض نتائج الامتحان
function showExamResults() {
    if (!appData.activeExam) return;
    
    const accuracy = Math.round((appData.activeExam.correctAnswers / appData.activeExam.totalQuestions) * 100);
    
    // تحديث القيم في نافذة النتائج
    document.getElementById('finalScore').textContent = appData.activeExam.score;
    document.getElementById('correctAnswers').textContent = 
        `${appData.activeExam.correctAnswers}/${appData.activeExam.totalQuestions}`;
    
    // تنسيق الوقت المستغرق
    const minutes = Math.floor(appData.activeExam.timeTaken / 60);
    const seconds = appData.activeExam.timeTaken % 60;
    document.getElementById('examTime').textContent = 
        `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    document.getElementById('accuracyRate').textContent = accuracy + '%';
    
    // تحديد الرسالة والرمز المناسب
    let resultTitle = '';
    let resultMessage = '';
    let resultIcon = 'fas fa-trophy';
    let resultColor = '#00ff00';
    
    if (accuracy >= 90) {
        resultTitle = 'ممتاز! 👑';
        resultMessage = 'أداء رائع! أنت على مستوى عالٍ من المعرفة';
        resultIcon = 'fas fa-crown';
        resultColor = '#ffd700';
    } else if (accuracy >= 70) {
        resultTitle = 'جيد جداً! 👍';
        resultMessage = 'أداء قوي، استمر في التحسن';
        resultIcon = 'fas fa-star';
        resultColor = '#00ffff';
    } else if (accuracy >= 50) {
        resultTitle = 'جيد 💪';
        resultMessage = 'ليس سيئاً، ولكن يمكنك التحسن أكثر';
        resultIcon = 'fas fa-thumbs-up';
        resultColor = '#00aa00';
    } else {
        resultTitle = 'حاول مرة أخرى 📚';
        resultMessage = 'تحتاج للمزيد من المراجعة والتدريب';
        resultIcon = 'fas fa-book';
        resultColor = '#ff6666';
    }
    
    document.getElementById('resultTitle').textContent = resultTitle;
    document.getElementById('resultMessage').textContent = resultMessage;
    document.getElementById('resultTrophy').className = resultIcon;
    document.getElementById('resultTrophy').style.color = resultColor;
    
    // إظهار نافذة النتائج
    document.getElementById('examResultsModal').style.display = 'flex';
}

// مراجعة الإجابات
function reviewExam() {
    closeModal('examResultsModal');
    showAlert('ميزة مراجعة الإجابات قيد التطوير، ستتوفر قريباً!', 'info');
}

// مشاركة النتائج
function shareResults() {
    if (!appData.activeExam) return;
    
    const accuracy = Math.round((appData.activeExam.correctAnswers / appData.activeExam.totalQuestions) * 100);
    const shareText = `حصلت على ${appData.activeExam.score} نقطة في اختبار ${getSubjectName(appData.activeExam.subject)} على منصة ليالي الامتحان الفضائية! 🚀\nالدقة: ${accuracy}%`;
    
    if (navigator.share) {
        navigator.share({
            title: 'نتيجة اختباري على منصة ليالي الامتحان',
            text: shareText,
            url: window.location.href
        });
    } else {
        // نسخ إلى الحافظة
        navigator.clipboard.writeText(shareText)
            .then(() => {
                showAlert('تم نسخ النتائج إلى الحافظة! يمكنك مشاركتها الآن.', 'success');
            })
            .catch(() => {
                showAlert('يمكنك نسخ النص يدوياً: ' + shareText, 'info');
            });
    }
}

// بدء اختبار مادة محددة
function startSubjectExam(subject) {
    // تعيين المادة المختارة
    document.getElementById('subjectSelect').value = subject;
    
    // تفعيل زر الاختبار السريع
    document.querySelectorAll('.exam-type-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector('[onclick="showExamType(\'quick\')"]').classList.add('active');
    
    // إظهار قسم الامتحانات
    showSection('exams');
    
    // تفعيل مستوى متوسط افتراضياً
    document.querySelectorAll('.difficulty-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector('[data-level="medium"]').classList.add('active');
    
    // إظهار قسم الاختبار السريع
    showExamType('quick');
    
    showAlert(`تم تحضير اختبار ${getSubjectName(subject)} لك. اضغط على "ابدأ الاختبار السريع" للبدء!`, 'info');
}

// فتح المحاضرات
function openLectures(subject) {
    showAlert(`ميزة المحاضرات لـ ${getSubjectName(subject)} قيد التطوير، ستتوفر قريباً!`, 'info');
}

// ==========================================
// AI Assistant System
// ==========================================

// إرسال سؤال للمساعد الذكي
function sendAIQuestion() {
    const questionInput = document.getElementById('aiQuestionInput');
    const question = questionInput.value.trim();
    
    if (!question) {
        showAlert('من فضلك اكتب سؤالك أولاً!', 'error');
        questionInput.focus();
        return;
    }
    
    // إضافة سؤال المستخدم إلى المحادثة
    addUserMessage(question);
    
    // مسح حقل الإدخال
    questionInput.value = '';
    
    // إظهار مؤشر التفكير
    showThinkingIndicator();
    
    // محاكاة رد المساعد الذكي
    setTimeout(() => {
        // إزالة مؤشر التفكير
        removeThinkingIndicator();
        
        // إجابة ذكية بناءً على السؤال
        const aiResponse = generateAIResponse(question);
        
        // إضافة رد المساعد
        addAIMessage(aiResponse);
        
        // حفظ في سجل المحادثة
        appData.aiChatHistory.push({
            question: question,
            answer: aiResponse,
            timestamp: new Date()
        });
    }, 1500);
}

// إضافة رسالة المستخدم
function addUserMessage(message) {
    const chatMessages = document.getElementById('chatMessages');
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user-message';
    messageDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-user"></i>
        </div>
        <div class="message-content">
            <div class="message-sender">أنت</div>
            <div class="message-text">${message}</div>
            <div class="message-time">${new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}</div>
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

// إضافة رسالة المساعد الذكي
function addAIMessage(message) {
    const chatMessages = document.getElementById('chatMessages');
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message ai-message';
    messageDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-robot"></i>
        </div>
        <div class="message-content">
            <div class="message-sender">المساعد الذكي</div>
            <div class="message-text">${message}</div>
            <div class="message-time">${new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}</div>
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

// إظهار مؤشر التفكير
function showThinkingIndicator() {
    const chatMessages = document.getElementById('chatMessages');
    
    const thinkingDiv = document.createElement('div');
    thinkingDiv.className = 'message ai-message';
    thinkingDiv.id = 'thinkingIndicator';
    thinkingDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-robot"></i>
        </div>
        <div class="message-content">
            <div class="message-sender">المساعد الذكي</div>
            <div class="message-text">
                <div class="thinking-dots">
                    <span>.</span><span>.</span><span>.</span>
                </div>
            </div>
        </div>
    `;
    
    chatMessages.appendChild(thinkingDiv);
    scrollToBottom();
}

// إزالة مؤشر التفكير
function removeThinkingIndicator() {
    const thinkingDiv = document.getElementById('thinkingIndicator');
    if (thinkingDiv) {
        thinkingDiv.remove();
    }
}

// التمرير لأسفل المحادثة
function scrollToBottom() {
    const chatMessages = document.getElementById('chatMessages');
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// توليد رد المساعد الذكي
function generateAIResponse(question) {
    // تحليل السؤال لتحديد المجال
    const lowerQuestion = question.toLowerCase();
    
    // إجابات مسبقة للأسئلة الشائعة
    if (lowerQuestion.includes('نيوتن') || lowerQuestion.includes('قانون')) {
        return `بناءً على سؤالك عن القوانين الفيزيائية:

<strong>قوانين نيوتن للحركة:</strong>

1. <strong>قانون نيوتن الأول (قانون القصور الذاتي):</strong>
   "يبقى الجسم الساكن ساكناً، والجسم المتحرك في خط مستقيم بسرعة ثابتة يبقى على حالته، ما لم تؤثر عليه قوة خارجية تغير من حالته."

2. <strong>قانون نيوتن الثاني (قانون الحركة):</strong>
   "التسارع الذي يكتسبه الجسم يتناسب طردياً مع القوة المحصلة المؤثرة عليه، وعكسياً مع كتلته."
   <em>الصيغة الرياضية: F = m × a</em>

3. <strong>قانون نيوتن الثالث (الفعل ورد الفعل):</strong>
   "لكل فعل رد فعل مساوٍ له في المقدار ومعاكس له في الاتجاه."

هل تريد شرحاً مفصلاً لأي من هذه القوانين؟ 🤓`;
    }
    
    else if (lowerQuestion.includes('برمجة') || lowerQuestion.includes('كود') || lowerQuestion.includes('برنامج')) {
        return `فيما يخص سؤالك عن البرمجة:

<strong>مفاهيم أساسية في البرمجة:</strong>

1. <strong>المتغيرات (Variables):</strong> حاويات لتخزين البيانات.
2. <strong>الشروط (Conditions):</strong> if, else, switch لاتخاذ القرارات.
3. <strong>الحلقات (Loops):</strong> for, while لتكرار الأوامر.
4. <strong>الدوال (Functions):</strong> كتل من الأكواد قابلة لإعادة الاستخدام.

<strong>مثال بسيط في JavaScript:</strong>
\`\`\`javascript
// دالة لجمع رقمين
function جمع(أ, ب) {
    return أ + ب;
}

// استخدام الدالة
let النتيجة = جمع(5, 3);
console.log(النتيجة); // 8
\`\`\`

هل تريد مثالاً على موضوع برمجي محدد؟ 💻`;
    }
    
    else if (lowerQuestion.includes('رياض') || lowerQuestion.includes('معادلة') || lowerQuestion.includes('حساب')) {
        return `بالنسبة لسؤالك الرياضي:

<strong>أنواع المعادلات الأساسية:</strong>

1. <strong>المعادلات الخطية:</strong> ax + b = 0
2. <strong>المعادلات التربيعية:</strong> ax² + bx + c = 0
3. <strong>المعادلات التكعيبية:</strong> ax³ + bx² + cx + d = 0

<strong>مثال لحل معادلة تربيعية:</strong>
المعادلة: x² - 5x + 6 = 0

<strong>الحل:</strong>
1. التحليل: (x - 2)(x - 3) = 0
2. الحلول: x = 2 أو x = 3

<strong>التحقق:</strong>
عند x = 2: (2)² - 5(2) + 6 = 4 - 10 + 6 = 0 ✓
عند x = 3: (3)² - 5(3) + 6 = 9 - 15 + 6 = 0 ✓

هل تريد مساعدة في حل معادلة محددة؟ 🧮`;
    }
    
    else if (lowerQuestion.includes('شبك') || lowerQuestion.includes('انترنت') || lowerQuestion.includes('ip')) {
        return `بناءً على سؤالك عن الشبكات:

<strong>مفاهيم أساسية في الشبكات:</strong>

1. <strong>بروتوكول TCP/IP:</strong> مجموعة بروتوكولات أساسية للإنترنت.
2. <strong>عنوان IP:</strong> عنوان فريد لكل جهاز على الشبكة.
   - IPv4: 192.168.1.1 (32 بت)
   - IPv6: 2001:0db8:85a3::8a2e:0370:7334 (128 بت)
3. <strong>DNS:</strong> نظام يحول أسماء النطاقات إلى عناوين IP.
4. <strong>الراوتر:</strong> جهاز يوجه البيانات بين الشبكات.

<strong>طبقات نموذج OSI:</strong>
1. التطبيق 2. العرض 3. الجلسة 4. النقل 5. الشبكة 6. وصلة البيانات 7. المادية

هل تحتاج شرحاً مفصلاً لأي من هذه المفاهيم؟ 🌐`;
    }
    
    else if (lowerQuestion.includes('إلكترون') || lowerQuestion.includes('ديود') || lowerQuestion.includes('ترانزستور')) {
        return `بناءً على سؤالك عن الإلكترونيات:

<strong>مفاهيم أساسية في الإلكترونيات:</strong>

1. <strong>الدايود (الصمام الثنائي):</strong>
   - يسمح بمرور التيار في اتجاه واحد فقط
   - يستخدم في دوائر التقويم (تحويل AC إلى DC)
   - أنواعه: دايو د السليكون (0.7V) والجرمانيوم (0.3V)

2. <strong>الترانزستور:</strong>
   - مكون يستخدم للتضخيم والتحويل
   - له ثلاث أطراف: الباعث، القاعدة، المجمع
   - أنواعه: NPN و PNP

3. <strong>الدوائر المتكاملة (IC):</strong>
   - دوائر إلكترونية مصغرة على شريحة سليكون واحدة
   - تحتوي على آلاف أو ملايين الترانزستورات

هل تريد شرحاً مفصلاً لأي من هذه المكونات؟ 🔌`;
    }
    
    else {
        // رد عام إذا لم يتطابق مع المواضيع المعروفة
        return `شكراً لسؤالك! 🤖

سؤالك: "${question}"

أنا مساعد ذكي متخصص في المواد الدراسية لكلية الحاسبات والمعلومات. يمكنني مساعدتك في:

<strong>🔬 الفيزياء:</strong> قوانين نيوتن، الحركة، الطاقة، الكهرباء
<strong>🧮 الرياضيات:</strong> المعادلات، التفاضل، التكامل، الجبر
<strong>💻 البرمجة:</strong> أساسيات البرمجة، الخوارزميات، هياكل البيانات
<strong>🔌 الإلكترونيات:</strong> الدايود، الترانزستور، الدوائر المتكاملة
<strong>🌐 الشبكات:</strong> أساسيات الشبكات، البروتوكولات، الأمان

يمكنك صياغة سؤالك بشكل أكثر تحديداً للحصول على إجابة أدق، أو اختر أحد المواضيع المقترحة على اليسار.

هل يمكنك إعادة صياغة سؤالك أو اختيار موضوع محدد؟ 😊`;
    }
}

// سؤال مباشر من المواضيع المقترحة
function askAIQuestion(question) {
    document.getElementById('aiQuestionInput').value = question;
    sendAIQuestion();
}

// مسح المحادثة
function clearChat() {
    if (confirm('هل تريد مسح كل محادثتك مع المساعد الذكي؟')) {
        const chatMessages = document.getElementById('chatMessages');
        
        // الاحتفاظ على رسالة الترحيب الأولى فقط
        const welcomeMessage = chatMessages.querySelector('.ai-message');
        chatMessages.innerHTML = '';
        
        if (welcomeMessage) {
            chatMessages.appendChild(welcomeMessage);
        } else {
            // إضافة رسالة ترحيب إذا لم تكن موجودة
            addAIMessage('مرحباً! أنا المساعد الذكي للفضاء التعليمي. 👨‍🚀<br>كيف يمكنني مساعدتك اليوم في دراستك؟ يمكنك سؤالي عن أي موضوع في المنهج الدراسي.');
        }
        
        // مسح سجل المحادثة
        appData.aiChatHistory = [];
        
        showAlert('تم مسح المحادثة بنجاح', 'success');
    }
}

// إظهار تنبيه
function showAlert(message, type = 'info') {
    const alertContainer = document.getElementById('alertContainer');
    
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    alertContainer.appendChild(alertDiv);
    
    // إزالة التنبيه بعد 5 ثوانٍ
    setTimeout(() => {
        alertDiv.style.animation = 'slideUp 0.3s ease';
        setTimeout(() => {
            alertDiv.remove();
        }, 300);
    }, 5000);
}

// ==========================================
// تهيئة الصفحة
// ==========================================

// تهيئة أزرار نوع الامتحان
document.addEventListener('DOMContentLoaded', function() {
    // أزرار نوع الامتحان
    document.querySelectorAll('.exam-type-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            // إزالة النشط من جميع الأزرار
            document.querySelectorAll('.exam-type-btn').forEach(b => {
                b.classList.remove('active');
            });
            
            // إضافة النشط للزر المختار
            this.classList.add('active');
            
            // إخفاء جميع واجهات الامتحان
            document.querySelectorAll('.exam-interface').forEach(interface => {
                interface.classList.remove('active');
            });
            
            // إظهار الواجهة المختارة
            const examType = this.getAttribute('onclick').includes('challenge') ? 'challenge' : 'quick';
            document.getElementById(examType + 'Exam').classList.add('active');
        });
    });
    
    // أزرار مستوى الصعوبة
    document.querySelectorAll('.difficulty-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            // إزالة النشط من جميع الأزرار
            document.querySelectorAll('.difficulty-btn').forEach(b => {
                b.classList.remove('active');
            });
            
            // إضافة النشط للزر المختار
            this.classList.add('active');
        });
    });
    
    // السماح بإرسال سؤال AI بالضغط على Ctrl+Enter
    const aiInput = document.getElementById('aiQuestionInput');
    if (aiInput) {
        aiInput.addEventListener('keydown', function(e) {
            if (e.ctrlKey && e.key === 'Enter') {
                e.preventDefault();
                sendAIQuestion();
            }
        });
    }
    
    // السماح بإدخال الاسم بالضغط على Enter
    const userNameInput = document.getElementById('userName');
    if (userNameInput) {
        userNameInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                startJourney();
            }
        });
    }
    
    // السماح بإدخال الاسم الجديد بالضغط على Enter
    const newNameInput = document.getElementById('newUserName');
    if (newNameInput) {
        newNameInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                updateUserName();
            }
        });
    }
    
    // السماح بإدخال اسم التحدي بالضغط على Enter
    const challengeNameInput = document.getElementById('challengerName');
    if (challengeNameInput) {
        challengeNameInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                startChallenge();
            }
        });
    }
});