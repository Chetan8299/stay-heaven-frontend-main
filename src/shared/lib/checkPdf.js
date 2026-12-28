const MAX_BYTES = 5 * 1024 * 1024;

/** Returns why a chosen file can't be used as a PDF document, or null. */
export default function checkPdf(file) {
    if (file?.type !== "application/pdf") return "Please upload a valid PDF file.";
    if (file.size > MAX_BYTES) return "The PDF file must be smaller than 5MB.";
    return null;
}
