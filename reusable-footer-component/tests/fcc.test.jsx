import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, render } from '@testing-library/react'

afterEach(cleanup)

async function loadFooter() {
  const module = await import('../index.jsx')
  return module.Footer
}

async function renderFooter() {
  const Footer = await loadFooter()
  expect(typeof Footer).toBe('function')
  return render(<Footer />)
}

describe('freeCodeCamp - Build a Reusable Footer Component', () => {
  it('1. exports a Footer component', async () => {
    const Footer = await loadFooter()
    expect(Footer).toBeDefined()
    expect(typeof Footer).toBe('function')
  })

  it('2. Footer returns a footer element', async () => {
    const { container } = await renderFooter()
    expect(container.querySelector('footer')).not.toBeNull()
  })

  it('3. Footer contains only one footer element', async () => {
    const { container } = await renderFooter()
    expect(container.querySelectorAll('footer')).toHaveLength(1)
  })

  it('4. footer has no siblings', async () => {
    const { container } = await renderFooter()
    expect(container.children).toHaveLength(1)
    expect(container.children[0].tagName).toBe('FOOTER')
  })

  it('5. footer has at least three unordered lists', async () => {
    const { container } = await renderFooter()
    expect(container.querySelectorAll('footer ul').length).toBeGreaterThanOrEqual(3)
  })

  it('6. each unordered list has at least two list items', async () => {
    const { container } = await renderFooter()
    const lists = Array.from(container.querySelectorAll('footer ul'))
    expect(lists.length).toBeGreaterThanOrEqual(3)
    lists.forEach((list) => {
      const items = Array.from(list.children).filter((child) => child.tagName === 'LI')
      expect(items.length).toBeGreaterThanOrEqual(2)
    })
  })

  it('7. footer has at least one paragraph element', async () => {
    const { container } = await renderFooter()
    expect(container.querySelectorAll('footer p').length).toBeGreaterThanOrEqual(1)
  })

  it('8. a paragraph contains the copyright symbol', async () => {
    const { container } = await renderFooter()
    const paragraphs = Array.from(container.querySelectorAll('footer p'))
    expect(paragraphs.some((paragraph) => paragraph.textContent.includes('©'))).toBe(true)
  })

  it('9. footer has at least three links with href="#"', async () => {
    const { container } = await renderFooter()
    expect(container.querySelectorAll('footer a[href="#"]').length).toBeGreaterThanOrEqual(3)
  })

  it('10. links with href="#" are not empty', async () => {
    const { container } = await renderFooter()
    const links = Array.from(container.querySelectorAll('footer a[href="#"]'))
    expect(links.length).toBeGreaterThanOrEqual(3)
    links.forEach((link) => {
      const hasText = link.textContent.trim().length > 0
      const hasMedia = link.querySelector('svg, img') !== null
      expect(hasText || hasMedia).toBe(true)
    })
  })
})
