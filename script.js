
// =============================================
// ESPAÇO ARTE - JAVASCRIPT
// =============================================

const WHATSAPP_NUMBER = "5514998115546";

document.addEventListener("DOMContentLoaded", () => {

  // ANO AUTOMÁTICO NO RODAPÉ

  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  // MENU PARA CELULAR

  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  const navLinks = nav
    ? nav.querySelectorAll("a")
    : [];

  function closeMenu() {

    nav?.classList.remove("is-open");

    menuToggle?.classList.remove("is-active");

    menuToggle?.setAttribute("aria-expanded", "false");

    menuToggle?.setAttribute("aria-label", "Abrir menu");

    document.body.classList.remove("menu-open");
  }


  menuToggle?.addEventListener("click", () => {

    const isOpen = nav.classList.toggle("is-open");

    menuToggle.classList.toggle("is-active", isOpen);

    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Fechar menu" : "Abrir menu"
    );

    document.body.classList.toggle("menu-open", isOpen);

  });


  navLinks.forEach(link => {

    link.addEventListener("click", closeMenu);

  });


  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
      closeMenu();
    }

  });


  // CARDS INTERATIVOS DAS MODALIDADES

  document.querySelectorAll(".modality-card").forEach(card => {

    const toggleCard = () => {

      const willOpen = !card.classList.contains("is-open");

      card.classList.toggle("is-open", willOpen);

      card.setAttribute(
        "aria-expanded",
        String(willOpen)
      );

      const plus = card.querySelector(".card-more b");

      if (plus) {
        plus.textContent = willOpen ? "−" : "＋";
      }

    };


    card.addEventListener("click", toggleCard);


    card.addEventListener("keydown", event => {

      if (event.key === "Enter" || event.key === " ") {

        event.preventDefault();

        toggleCard();

      }

    });

  });


  // ANIMAÇÕES AO ROLAR A PÁGINA

  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
      (entries, obs) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            obs.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12
      }
    );


    revealItems.forEach(item => {

      observer.observe(item);

    });

  } else {

    revealItems.forEach(item => {

      item.classList.add("visible");

    });

  }


  // BOTÃO FLUTUANTE DO WHATSAPP

  const whatsappFloat = document.getElementById("whatsapp-float");

  if (whatsappFloat) {

    const message =
      "Olá! Gostaria de informações sobre as aulas do Espaço Arte.";

    whatsappFloat.href =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  }


  // FORMULÁRIO DE AULA EXPERIMENTAL

  const form = document.getElementById("booking-form");

  const feedback = document.getElementById("form-feedback");


  form?.addEventListener("submit", event => {

    event.preventDefault();

    if (!form.reportValidity()) {
      return;
    }


    const formData = new FormData(form);

    const student = String(
      formData.get("student") || ""
    ).trim();

    const age = String(
      formData.get("age") || ""
    ).trim();

    const responsible = String(
      formData.get("responsible") || ""
    ).trim();

    const modality = String(
      formData.get("modality") || ""
    ).trim();

    const phone = String(
      formData.get("phone") || ""
    ).trim();


    // MENSAGEM AUTOMÁTICA

    const message = [

      "Olá! Gostaria de solicitar uma aula experimental no Espaço Arte.",

      "",

      `Nome do aluno: ${student}`,

      `Idade: ${age}`,

      responsible
        ? `Responsável: ${responsible}`
        : "",

      `Modalidade de interesse: ${modality}`,

      `WhatsApp para contato: ${phone}`,

      "",

      "Podem me passar as opções para agendamento?"

    ].filter(Boolean).join("\n");


    // LINK DO WHATSAPP

    const whatsappUrl =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;


    // AVISO

    if (feedback) {

      feedback.textContent =
        "Abrindo o WhatsApp para concluir sua solicitação...";

    }


    // ABRIR WHATSAPP

    window.open(
      whatsappUrl,
      "_blank",
      "noopener,noreferrer"
    );

  });

});
