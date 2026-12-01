"use strict";

const scenarioData = {
  structuring: {
    input: {
      event: "TRANSFER_REQUEST",
      customer_reference: "synthetic_customer_994821",
      tax_identifier: "SYNTHETIC-TAX-ID-001",
      amount: 9950.00,
      currency: "USD",
      event_sequence: "synthetic transfer sequence; see test-suite assertion"
    },
    output: {
      event: "TRANSFER_REQUEST",
      customer_reference_token: "illustrative_hmac_token_customer",
      tax_identifier_token: "illustrative_hmac_token_identifier",
      amount: 9950.00,
      currency: "USD",
      identity_linkage: "stable reference illustrated; not generated at runtime"
    },
    alerts: [
      { title: "AML STRUCTURING TEST CASE", description: "The supplied suite reports an alert on band transaction #3. This panel does not execute the rule.", type: "danger" },
      { title: "DETERMINISTIC MAPPING OBJECTIVE", description: "Validate stable identity references without persisting raw identifiers in the tested database scope.", type: "success" }
    ]
  },
  card_testing: {
    input: {
      event: "CARD_PROBE_BURST",
      card_reference: "SYNTHETIC-CARD-001",
      probe_sequence: [1, 2, 3, 4, 5],
      merchant_reference: "synthetic_merchant_micro_auth"
    },
    output: {
      event: "CARD_PROBE_BURST",
      card_reference_token: "illustrative_hmac_token_card",
      probe_sequence: [1, 2, 3, 4, 5],
      merchant_reference: "synthetic_merchant_micro_auth"
    },
    alerts: [
      { title: "CARD TESTING TEST CASE", description: "The supplied suite reports detection on probe #5, with suppression logic tested for subsequent probes.", type: "warning" },
      { title: "AUDITABILITY TEST OBJECTIVE", description: "The suite includes token revocation and audit-related assertions. This example is not a live audit record.", type: "success" }
    ]
  },
  isolation_forest: {
    input: {
      event: "ANOMALY_SCORING",
      feature_dimensions: 12,
      amount_zscore: 4.85,
      is_new_device: 1,
      geo_region_changed: 1
    },
    output: {
      event: "ANOMALY_SCORING",
      feature_vector: [4.85, 1, 1, 0.12, 0.05, 0.98, 0.44, 0.11, 0, 0.87, 0.23, 0.65],
      model_persistence: "representative test objective; not a live model response"
    },
    alerts: [
      { title: "ISOLATION FOREST TEST CASE", description: "The supplied suite tests anomaly scoring and model persistence. No model is invoked by this page.", type: "danger" },
      { title: "FEATURE CONTEXT", description: "Amount z-score and device novelty are example features, not model-generated feature attributions.", type: "success" }
    ]
  }
};

const inputEl = document.getElementById("input-json");
const outputEl = document.getElementById("output-json");
const alertEl = document.getElementById("alert-box");

function renderScenario(name) {
  const scenario = scenarioData[name];
  if (!scenario || !inputEl || !outputEl || !alertEl) return;

  inputEl.textContent = JSON.stringify(scenario.input, null, 2);
  outputEl.textContent = JSON.stringify(scenario.output, null, 2);
  alertEl.replaceChildren();

  scenario.alerts.forEach((item) => {
    const card = document.createElement("article");
    card.className = `alert ${item.type === "danger" ? "danger" : item.type === "warning" ? "warning" : ""}`.trim();
    const title = document.createElement("strong");
    title.textContent = item.title;
    const description = document.createElement("p");
    description.textContent = item.description;
    card.append(title, description);
    alertEl.append(card);
  });

  document.querySelectorAll("[data-scenario]").forEach((button) => {
    const active = button.dataset.scenario === name;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

document.querySelectorAll("[data-scenario]").forEach((button) => {
  button.addEventListener("click", () => renderScenario(button.dataset.scenario));
});
renderScenario("structuring");

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.getElementById("nav-links");
if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    navLinks.classList.toggle("is-open", open);
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });
}

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

const form = document.getElementById("partner-form");
const formStatus = document.getElementById("form-status");
if (form && formStatus) {
  form.addEventListener("submit", (event) => {
    const email = document.getElementById("email");
    if (!email || !email.checkValidity()) {
      event.preventDefault();
      formStatus.textContent = "Please enter a valid work email address.";
      email?.focus();
      return;
    }
    formStatus.textContent = "Submitting your enquiry to the external form provider…";
  });
}
