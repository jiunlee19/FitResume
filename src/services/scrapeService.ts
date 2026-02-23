export async function scrapeJobPosting(url: string): Promise<string> {
  // CORS 프록시를 사용하여 URL 내용 가져오기
  const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`

  const response = await fetch(proxyUrl)

  if (!response.ok) {
    throw new Error('채용 공고를 가져올 수 없습니다.')
  }

  const html = await response.text()

  // HTML에서 텍스트 추출
  const text = extractTextFromHtml(html)

  if (!text || text.length < 100) {
    throw new Error('채용 공고 내용을 추출할 수 없습니다.')
  }

  return text
}

function extractTextFromHtml(html: string): string {
  // 임시 DOM 요소 생성
  const doc = new DOMParser().parseFromString(html, 'text/html')

  // 불필요한 요소 제거
  const selectorsToRemove = [
    'script',
    'style',
    'nav',
    'header',
    'footer',
    'aside',
    'iframe',
    'noscript',
    'svg',
    'img',
    'video',
    'audio',
  ]

  selectorsToRemove.forEach((selector) => {
    doc.querySelectorAll(selector).forEach((el) => el.remove())
  })

  // 본문 텍스트 추출
  const body = doc.body
  if (!body) return ''

  // 텍스트 추출 및 정리
  let text = body.innerText || body.textContent || ''

  // 여러 줄 공백을 하나로
  text = text.replace(/\n{3,}/g, '\n\n')

  // 앞뒤 공백 제거
  text = text.trim()

  // 너무 긴 경우 잘라내기 (Gemini API 제한 고려)
  if (text.length > 10000) {
    text = text.substring(0, 10000) + '...'
  }

  return text
}
