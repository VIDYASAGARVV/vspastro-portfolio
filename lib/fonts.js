// Full literal class names so Tailwind can detect them.
export const fontsFor = (lang) =>
  lang === "te"
    ? { display: "font-teluguDisplay", body: "font-teluguBody" }
    : lang === "hi"
    ? { display: "font-hindiDisplay", body: "font-hindiBody" }
    : { display: "font-display", body: "font-body" };
