/**
 * Shared lead submission: emails the lead via FormSubmit and logs it to the Google Sheet.
 * Every website form should call submitLead so all enquiries reach the same inbox.
 */
export const LEAD_EMAIL = "hamza@nexttabagency.com";
export const FORMSUBMIT_URL = `https://formsubmit.co/ajax/${LEAD_EMAIL}`;
export const GOOGLE_SHEET_URL =
  "https://script.google.com/macros/s/AKfycbzQqu9re6Gsg-fuQxhzh3uJn1TG4wG60OVTcmfC8ja6fL1kk0H-qEcRJ3fubUa59DSU/exec";

export async function submitLead(data: Record<string, string>, subject: string) {
  const payload = { ...data, page: window.location.pathname };
  await Promise.all([
    fetch(FORMSUBMIT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...payload, _subject: subject, _template: "table" }),
    }),
    fetch(GOOGLE_SHEET_URL, { method: "POST", mode: "no-cors", body: JSON.stringify(payload) }),
  ]);
}
