const PDF_PATH = "assets/rideshare-analysis-packet.pdf";
const PDF_FILENAME = "Rideshare-Analysis-Packet.pdf";

const downloadForm = document.getElementById("download-form");
const downloadSuccess = document.getElementById("download-success");
const successName = document.getElementById("success-name");

function triggerPdfDownload() {
  const link = document.createElement("a");
  link.href = PDF_PATH;
  link.download = PDF_FILENAME;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

if (downloadForm && downloadSuccess) {
  downloadForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const firstName = downloadForm.firstName.value.trim();
    const lastName = downloadForm.lastName.value.trim();
    const email = downloadForm.email.value.trim();
    const organization = downloadForm.organization.value.trim();

    if (!firstName || !lastName || !email || !organization) {
      return;
    }

    if (successName) {
      successName.textContent = firstName;
    }

    downloadForm.hidden = true;
    downloadSuccess.hidden = false;
    triggerPdfDownload();
  });
}
