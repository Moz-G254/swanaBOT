document.addEventListener("DOMContentLoaded", function () {
  // FAQ Accordion
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", function () {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      document
        .querySelectorAll(".faq-question")
        .forEach((b) => b.setAttribute("aria-expanded", "false"));
      if (!expanded) btn.setAttribute("aria-expanded", "true");
    });
  });

  // Section fade-in animation
  document.querySelectorAll("main > section").forEach((section) => {
    section.style.opacity = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.transition = "opacity 0.8s";
            entry.target.style.opacity = 1;
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(section);
  });

  // Floating support button
  if (!document.querySelector(".fab-support")) {
    const fab = document.createElement("div");
    fab.className = "fab-support";
    fab.title = "Contact Support";
    fab.innerHTML =
      '<img src="images/support-icon.png" alt="Support" style="height:30px;width:30px;">';
    fab.onclick = function () {
      document
        .querySelector(".support-section")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    };
    document.body.appendChild(fab);
  }

  // Personal Details Form
  const form = document.getElementById("personal-details-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      let valid = true;
      let firstInvalid = null;
      [...form.elements].forEach((el) => {
        if (el.required && !el.value) {
          el.classList.add("input-error");
          if (!firstInvalid) firstInvalid = el;
          valid = false;
        } else {
          el.classList.remove("input-error");
        }
      });
      if (!valid) {
        if (firstInvalid) firstInvalid.focus();
        return;
      }
      const formData = new FormData(form);
      formData.forEach((value, key) => {
        sessionStorage.setItem(key, value);
      });
      window.location.href = "loanamount.html";
    });
  }

  // Loan Amount Page
  if (window.location.pathname.includes("loanamount.html")) {
    const fullname = sessionStorage.getItem("fullname");
    if (document.getElementById("welcome-message")) {
      document.getElementById("welcome-message").innerText = fullname
        ? `Welcome ${fullname}, please select your loan type.`
        : "Welcome";
    }
  }

  // Payment Instructions Page
  if (window.location.pathname.includes("paymentinstructions.html")) {
    const processingFee = parseFloat(
      sessionStorage.getItem("processingFee") || "0"
    );
    if (document.getElementById("processing-fee-amount")) {
      document.getElementById(
        "processing-fee-amount"
      ).innerText = `BWP ${processingFee.toFixed(2)}`;
    }

    const confirmForm = document.getElementById("confirm-payment-form");
    if (confirmForm) {
      confirmForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const responseDiv = document.getElementById("confirmation-response");
        responseDiv.style.display = "block";
        confirmForm.style.display = "none";
        responseDiv.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }
  }

  // Side menu navigation setup
  const sideMenuLinks = document.querySelectorAll(".side-menu-links a");
  sideMenuLinks.forEach((link) => {
    link.addEventListener("click", closeSideMenu);
  });

  // Close side menu on escape key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeSideMenu();
    }
  });
});

// Loan functions
function showLoanForm(type) {
  document.getElementById("loan-form-container").style.display = "block";
  document.getElementById("loan-type-title").innerText =
    type === "personal"
      ? "Personal Loan (BWP 2,000 - 50,000)"
      : "Business Loan (BWP 20,000 - 500,000)";
  window.loanType = type;

  const fullname = sessionStorage.getItem("fullname");
  document.getElementById("welcome-message").innerText = fullname
    ? `Welcome ${fullname}, please select your loan.`
    : "Welcome";
  document.getElementById("loan-amount").value = "";
  calculateFee();
}

function calculateFee() {
  let amount = parseFloat(document.getElementById("loan-amount").value) || 0;
  let fee = (amount * 0.15).toFixed(2);
  document.getElementById("processing-fee").innerText = fee;
  window.processingFee = fee;
  window.loanAmount = amount;
}

function proceedPayment() {
  if (!window.loanAmount || window.loanAmount <= 0) {
    alert("Please enter a valid loan amount.");
    return;
  }
  if (window.loanType === "personal" && window.loanAmount < 2000) {
    alert("Minimum amount for a personal loan is BWP 2,000.");
    return;
  }
  if (window.loanType === "business" && window.loanAmount < 20000) {
    alert("Minimum amount for a business loan is BWP 20,000.");
    return;
  }
  sessionStorage.setItem("loanAmount", window.loanAmount);
  sessionStorage.setItem("processingFee", window.processingFee);
  sessionStorage.setItem("loanType", window.loanType);
  window.location.href = "paymentinstructions.html";
}

// Navigation Functions
function toggleSideMenu() {
  const sideMenu = document.getElementById("sideMenu");
  const overlay = document.querySelector(".side-menu-overlay");
  const hamburger = document.querySelector(".hamburger-menu");

  if (sideMenu && overlay && hamburger) {
    sideMenu.classList.toggle("open");
    overlay.classList.toggle("active");
    hamburger.classList.toggle("active");
  }
}

function closeSideMenu() {
  const sideMenu = document.getElementById("sideMenu");
  const overlay = document.querySelector(".side-menu-overlay");
  const hamburger = document.querySelector(".hamburger-menu");

  if (sideMenu && overlay && hamburger) {
    sideMenu.classList.remove("open");
    overlay.classList.remove("active");
    hamburger.classList.remove("active");
  }
}

function goBack() {
  if (window.history.length > 1) {
    window.history.back();
  } else {
    window.location.href = "index.html";
  }
}

function showComingSoon(feature) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = `${feature} feature coming soon!`;

  document.body.appendChild(toast);

  setTimeout(() => toast.classList.add("show"), 100);

  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => {
      if (document.body.contains(toast)) {
        document.body.removeChild(toast);
      }
    }, 300);
  }, 3000);

  closeSideMenu();
}
