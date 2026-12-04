const WEB3FORMS_ACCESS_KEY = "761ac851-a89a-4e04-9ebe-e04353947f3c";
const WHATSAPP_NUMBER = "27672901090";

let selectedOption = "4-Saturday Monthly Pass (R440)";

function toggleMenu() {
  const nav = document.getElementById("navLinks");
  const btn = document.getElementById("menuToggle");
  if (!nav || !btn) return;

  const isOpen = nav.classList.toggle("open");
  btn.setAttribute("aria-expanded", String(isOpen));
}

function closeMenu() {
  const nav = document.getElementById("navLinks");
  const btn = document.getElementById("menuToggle");
  if (!nav || !btn) return;

  nav.classList.remove("open");
  btn.setAttribute("aria-expanded", "false");
}

function openInquiry(optionLabel) {
  selectedOption = optionLabel;
  document.getElementById("modalPackageLabel").textContent = selectedOption;

  const selectEl = document.getElementById("pkgSelect");
  if (selectEl) {
    selectEl.value = selectedOption;
  }

  document.getElementById("inquiryForm").style.display = "block";
  document.getElementById("successState").style.display = "none";
  document.getElementById("inquiryModal").classList.add("open");
}

function syncPackageSelect() {
  selectedOption = document.getElementById("pkgSelect").value;
  document.getElementById("modalPackageLabel").textContent = selectedOption;
}

function closeInquiry() {
  document.getElementById("inquiryModal").classList.remove("open");
}

function handleBackdropClick(event) {
  if (event.target.id === "inquiryModal") {
    closeInquiry();
  }
}

async function sendToWeb3Forms(payload) {
  if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === "YOUR_WEB3FORMS_ACCESS_KEY_HERE") {
    return;
  }

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        from_name: "Solace & Flow Yoga Website",
        ...payload
      })
    });

    const data = await response.json();
    if (!response.ok || !data.success) {
      console.error("Web3Forms rejected submission:", data);
    }
  } catch (err) {
    console.error("Web3Forms submission failed:", err);
  }
}

async function submitModalQuery(event) {
  event.preventDefault();

  const name = document.getElementById("clientName").value.trim();
  const email = document.getElementById("clientEmail").value.trim();
  const phone = document.getElementById("clientPhone").value.trim();
  const preferredSlot = document.getElementById("startDate").value;
  const message = document.getElementById("clientMessage").value.trim() || "No extra message";
  const ref = "SF" + Math.floor(1000 + Math.random() * 9000);
  const btn = document.getElementById("querySubmitBtn");

  btn.disabled = true;
  btn.textContent = "Sending...";

  await sendToWeb3Forms({
    subject: `Yoga Inquiry: ${selectedOption} [#${ref}]`,
    name,
    email,
    whatsapp: phone,
    selected_option: selectedOption,
    preferred_slot: preferredSlot,
    message,
    reference: `#${ref}`
  });

  btn.disabled = false;
  btn.textContent = "Send Inquiry";

  document.getElementById("refCode").textContent = ref;
  document.getElementById("confirmationText").textContent =
    `Thanks ${name}! Your inquiry for ${selectedOption} (${preferredSlot}) has been sent.`;

  const waText = encodeURIComponent(
    `Hi! I sent a yoga inquiry (${selectedOption}).\nName: ${name}\nWhatsApp: ${phone}\nSlot: ${preferredSlot}\nMessage: ${message}\nRef: #${ref}`
  );
  document.getElementById("waConfirmBtn").href = `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`;

  document.getElementById("inquiryForm").style.display = "none";
  document.getElementById("successState").style.display = "block";
}

async function submitPageQuery(event) {
  event.preventDefault();

  const name = document.getElementById("pageName").value.trim();
  const email = document.getElementById("pageEmail").value.trim();
  const phone = document.getElementById("pagePhone").value.trim();
  const topic = document.getElementById("pageTopic").value;
  const message = document.getElementById("pageMessage").value.trim();
  const ref = "SF" + Math.floor(1000 + Math.random() * 9000);
  const btn = document.getElementById("pageSubmitBtn");

  btn.disabled = true;
  btn.textContent = "Sending...";

  await sendToWeb3Forms({
    subject: `Yoga Question (${topic}) [#${ref}]`,
    name,
    email,
    whatsapp: phone,
    topic,
    message,
    reference: `#${ref}`
  });

  btn.disabled = false;
  btn.textContent = "Send Query";

  document.getElementById("pageRefCode").textContent = ref;
  document.getElementById("pageConfirmationText").textContent =
    `Thanks ${name}! We've received your question about ${topic} and will reply shortly.`;

  const waText = encodeURIComponent(
    `Hi! Question about ${topic}:\n${message}\nName: ${name}\nRef: #${ref}`
  );
  document.getElementById("pageWaBtn").href = `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`;

  document.getElementById("pageQueryForm").style.display = "none";
  document.getElementById("pageSuccessState").style.display = "block";
}