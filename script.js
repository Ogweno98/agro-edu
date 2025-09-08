const translations = {
  agronomy: {
    en: {
      title: "Agronomy",
      desc: "Learn crop production and soil management.",
      lesson: "Agronomy focuses on crop production and soil management. Farmers learn how to improve soil fertility, select the right seeds, and boost yields sustainably."
    },
    sw: {
      title: "Agronomia",
      desc: "Jifunze uzalishaji wa mazao na usimamizi wa udongo.",
      lesson: "Agronomia inalenga uzalishaji wa mazao na usimamizi wa udongo. Wakulima hujifunza jinsi ya kuboresha rutuba ya udongo, kuchagua mbegu bora, na kuongeza mavuno kwa njia endelevu."
    },
    fr: {
      title: "Agronomie",
      desc: "Apprenez la production végétale et la gestion des sols.",
      lesson: "L’agronomie se concentre sur la production végétale et la gestion des sols. Les agriculteurs apprennent à améliorer la fertilité des sols, à choisir les bonnes semences et à augmenter durablement les rendements."
    },
    ar: {
      title: "علم المحاصيل",
      desc: "تعلم إنتاج المحاصيل وإدارة التربة.",
      lesson: "علم المحاصيل يركز على إنتاج النباتات وإدارة التربة. يتعلم المزارعون كيفية تحسين خصوبة التربة، اختيار البذور المناسبة، وزيادة الإنتاج بشكل مستدام."
    }
  },
  irrigation: {
    en: {
      title: "Irrigation",
      desc: "Discover efficient water management.",
      lesson: "Irrigation ensures crops receive enough water for growth. Farmers discover efficient water management techniques to save resources and increase productivity."
    },
    sw: {
      title: "Umwagiliaji",
      desc: "Gundua mbinu bora za usimamizi wa maji.",
      lesson: "Umwagiliaji huhakikisha mazao yanapata maji ya kutosha kwa ukuaji. Wakulima hugundua mbinu bora za usimamizi wa maji ili kuokoa rasilimali na kuongeza uzalishaji."
    },
    fr: {
      title: "Irrigation",
      desc: "Découvrez la gestion efficace de l’eau.",
      lesson: "L’irrigation garantit aux cultures l’eau nécessaire à leur croissance. Les agriculteurs découvrent des techniques efficaces de gestion de l’eau pour économiser les ressources et accroître la productivité."
    },
    ar: {
      title: "الري",
      desc: "اكتشف الإدارة الفعّالة للمياه.",
      lesson: "الري يضمن حصول المحاصيل على كمية كافية من المياه للنمو. يكتشف المزارعون تقنيات فعّالة لإدارة المياه لتوفير الموارد وزيادة الإنتاجية."
    }
  },
  agribusiness: {
    en: {
      title: "Agri-Business",
      desc: "Turn harvests into income.",
      lesson: "Agri-business teaches how farming connects with markets. Young people learn to turn harvests into income through value addition, marketing, and entrepreneurship."
    },
    sw: {
      title: "Biashara ya Kilimo",
      desc: "Geuza mavuno kuwa kipato.",
      lesson: "Biashara ya kilimo hufundisha jinsi kilimo kinavyounganishwa na masoko. Vijana hujifunza kubadilisha mavuno kuwa kipato kupitia ongezeko la thamani, uuzaji, na ujasiriamali."
    },
    fr: {
      title: "Agro-Business",
      desc: "Transformez les récoltes en revenus.",
      lesson: "L’agro-business montre comment l’agriculture se relie aux marchés. Les jeunes apprennent à transformer les récoltes en revenus grâce à la valorisation, au marketing et à l’entrepreneuriat."
    },
    ar: {
      title: "الأعمال الزراعية",
      desc: "حوّل المحاصيل إلى دخل.",
      lesson: "الأعمال الزراعية تعلّم كيفية ربط الزراعة بالأسواق. يتعلم الشباب كيفية تحويل المحاصيل إلى دخل من خلال إضافة القيمة، التسويق، وريادة الأعمال."
    }
  }
};

const languageSelector = document.getElementById("languageSelector");
let currentLang = "en";

function setLanguage(lang) {
  currentLang = lang;
  for (let course in translations) {
    document.getElementById(course + "-title").innerText = translations[course][lang].title;
    document.getElementById(course + "-desc").innerText = translations[course][lang].desc;
  }
}

languageSelector.addEventListener("change", (e) => {
  setLanguage(e.target.value);
});

function openCourse(course) {
  document.getElementById("modal-title").innerText = translations[course][currentLang].title;
  document.getElementById("modal-text").innerText = translations[course][currentLang].lesson;
  document.getElementById("courseModal").style.display = "block";
}
function closeModal() {
  document.getElementById("courseModal").style.display = "none";
}

window.onload = () => setLanguage("en");
