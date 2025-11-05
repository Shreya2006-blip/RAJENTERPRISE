async function handleForm(formId, resultId) {
  const form = document.getElementById(formId);
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const resEl = document.getElementById(resultId);

    try {
      const r = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      const j = await r.json();
      resEl.innerText = r.ok ? j.message : (j.error || "Error");
      if (r.ok) form.reset();
    } catch {
      resEl.innerText = "Network error";
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("contactForm")) handleForm("contactForm","contactResult");
  if (document.getElementById("inquiryForm")) handleForm("inquiryForm","inquiryResult");
});
