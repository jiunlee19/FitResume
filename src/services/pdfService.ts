import html2pdf from 'html2pdf.js'

export async function downloadAsPdf(content: string, filename: string): Promise<void> {
  const htmlContent = `
    <div style="font-family: 'Noto Sans KR', sans-serif; padding: 40px; line-height: 1.8; color: #333;">
      <style>
        h1 { font-size: 24px; color: #0064FF; margin-bottom: 24px; }
        h2 { font-size: 18px; color: #333; margin-top: 24px; margin-bottom: 12px; border-bottom: 2px solid #0064FF; padding-bottom: 8px; }
        p { margin-bottom: 12px; text-align: justify; }
        strong { color: #0064FF; }
      </style>
      <h1>자기소개서</h1>
      ${content
        .split('\n')
        .map((line) => {
          if (line.startsWith('## ') || line.startsWith('**') && line.endsWith('**')) {
            const title = line.replace(/^## /, '').replace(/\*\*/g, '')
            return `<h2>${title}</h2>`
          }
          if (line.trim()) {
            return `<p>${line}</p>`
          }
          return ''
        })
        .join('')}
    </div>
  `

  const element = document.createElement('div')
  element.innerHTML = htmlContent
  document.body.appendChild(element)

  const options = {
    margin: 10,
    filename: `${filename}.pdf`,
    image: { type: 'jpeg' as const, quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' as const },
  }

  await html2pdf().set(options).from(element).save()
  document.body.removeChild(element)
}
