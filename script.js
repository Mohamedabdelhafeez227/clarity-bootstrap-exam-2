// ================= NAVBAR SCROLL & SCROLLSPY =================
const navbar = document.getElementById("navbar");
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function handleScroll() {
  const scrollY = window.scrollY;

  // 1. إضافة ظل خفيف للـ Navbar أثناء السكرول
  if (scrollY > 20) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  // 2. تحديث اللينك النشط في الـ Navbar حسب السيكشن الحالي (Scrollspy)
  let currentSectionId = "home";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 140; // تعويض ارتفاع الـ Navbar
    const sectionHeight = section.offsetHeight;

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      currentSectionId = section.getAttribute("id");
    }
  });

  // التأكد من تفعيل آخر سيكشن عند الوصول لآخر الصفحة بالكامل
  if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 10) {
    currentSectionId = sections[sections.length - 1].getAttribute("id");
  }

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${currentSectionId}`) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", handleScroll);
window.addEventListener("load", handleScroll);

// ================= TECHNOLOGY TABS =================
const techTabs = document.querySelectorAll(".tech-tab");
const techPanels = document.querySelectorAll(".tech-panel");

techTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    // 1. إزالة الـ active من كل التابات والبانلز
    techTabs.forEach((item) => item.classList.remove("active"));
    techPanels.forEach((panel) => panel.classList.remove("active"));

    // 2. تفعيل التاب اللي اتضغط عليه وإظهار البانل الخاص بيه
    tab.classList.add("active");
    const targetPanel = document.getElementById(`panel-${tab.dataset.target}`);
    if (targetPanel) {
      targetPanel.classList.add("active");
    }
  });
});

// ================= TESTIMONIALS SLIDER (AUTO 3s + DOTS) =================
const testimonialsTrack = document.getElementById("testimonialsTrack");
const testimonialDots = document.querySelectorAll(".t-dot");

if (testimonialsTrack && testimonialDots.length > 0) {
  let currentSlide = 0;
  const totalSlides = testimonialDots.length;
  let sliderTimer;

  function goToSlide(index) {
    currentSlide = (index + totalSlides) % totalSlides;
    testimonialsTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

    testimonialDots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentSlide);
    });
  }

  function startAutoSlide() {
    clearInterval(sliderTimer);
    sliderTimer = setInterval(() => {
      goToSlide(currentSlide + 1);
    }, 3000); // ينقل تلقائي كل 3 ثواني
  }

  // التنقل عند الضغط على أي نقطة من الـ 5 نقط + إعادة ضبط العداد
  testimonialDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const targetIndex = Number(dot.dataset.index);
      goToSlide(targetIndex);
      startAutoSlide();
    });
  });

  // تشغيل السلايدر تلقائياً أول ما الصفحة تفتح
  startAutoSlide();
}

// ================= FAQ ACCORDION =================
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const questionBtn = item.querySelector(".faq-question");

  questionBtn.addEventListener("click", () => {
    const isAlreadyOpen = item.classList.contains("active");

    // قفل باقي الأسئلة المفتوحة
    faqItems.forEach((otherItem) => {
      otherItem.classList.remove("active");
      const otherBtn = otherItem.querySelector(".faq-question");
      if (otherBtn) {
        otherBtn.setAttribute("aria-expanded", "false");
      }
    });

    // لو السؤال اللي اتضغط عليه كان مقفول، نفتحه
    if (!isAlreadyOpen) {
      item.classList.add("active");
      questionBtn.setAttribute("aria-expanded", "true");
    }
  });
});

// ================= CONTACT BUDGET CARDS & FORM =================
const budgetCards = document.querySelectorAll(".budget-card");
const selectedBudgetInput = document.getElementById("selectedBudget");
const consultationForm = document.getElementById("consultationForm");

budgetCards.forEach((card) => {
  card.addEventListener("click", () => {
    // إزالة التحديد من باقي الكروت وتحديد الكارت المضغوط عليه فقط
    budgetCards.forEach((item) => item.classList.remove("active"));
    card.classList.add("active");

    if (selectedBudgetInput) {
      selectedBudgetInput.value = card.dataset.budget;
    }
  });
});

if (consultationForm) {
  consultationForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you for your message! We'll get back to you soon.");
    consultationForm.reset();
    budgetCards.forEach((item) => item.classList.remove("active"));
    if (selectedBudgetInput) {
      selectedBudgetInput.value = "";
    }
  });
}