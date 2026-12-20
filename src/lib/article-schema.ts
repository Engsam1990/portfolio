export function buildFaqSchema(faqs: unknown) {
  if (!Array.isArray(faqs) || faqs.length === 0) return null

  const valid = faqs.filter(
    (item) =>
      item &&
      typeof item === "object" &&
      typeof item.question === "string" &&
      typeof item.answer === "string" &&
      item.question.trim().length > 0 &&
      item.answer.trim().length > 0
  )

  if (!valid.length) return null

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: valid.slice(0, 10).map((item: any) => ({
      "@type": "Question",
      name: item.question.trim(),
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer.trim(),
      },
    })),
  }
}
