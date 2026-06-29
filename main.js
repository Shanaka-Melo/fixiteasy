import './style.css'

// Theme Management
function initTheme() {
  const savedTheme = localStorage.getItem('theme')
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches

  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    document.documentElement.setAttribute('data-theme', 'dark')
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme')
  const newTheme = current === 'dark' ? 'light' : 'dark'
  document.documentElement.setAttribute('data-theme', newTheme)
  localStorage.setItem('theme', newTheme)
}

// Mobile Menu
function toggleMobileMenu() {
  const mobileNav = document.querySelector('.mobile-nav')
  mobileNav?.classList.toggle('open')
}

// FAQ Accordion
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item')
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question')
    question?.addEventListener('click', () => {
      item.classList.toggle('open')
    })
  })
}

// Header Scroll Effect
function initHeaderScroll() {
  const header = document.querySelector('.header')
  if (!header) return

  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      header.classList.add('scrolled')
    } else {
      header.classList.remove('scrolled')
    }
  })
}

// Search Functionality
function initSearch() {
  const searchForm = document.querySelector('.search-wrapper')
  const searchInput = document.querySelector('.search-bar input')

  searchForm?.addEventListener('submit', (e) => {
    e.preventDefault()
    const query = searchInput?.value.trim()
    if (query) {
      // In a real app, this would search or redirect
      console.log('Searching for:', query)
      alert(`Search functionality would search for: "${query}"`)
    }
  })
}

// Cost Calculator
function initCalculator() {
  const roomSelect = document.getElementById('room-type')
  const projectSelect = document.getElementById('project-type')
  const calculateBtn = document.getElementById('calculate-btn')
  const resultDiv = document.getElementById('calculator-result')

  if (!roomSelect || !projectSelect || !calculateBtn || !resultDiv) return

  const costData = {
    bathroom: {
      painting: { low: 150, high: 400 },
      flooring: { low: 400, high: 1200 },
      plumbing: { low: 200, high: 800 },
      electrical: { low: 150, high: 500 },
      storage: { low: 100, high: 400 }
    },
    kitchen: {
      painting: { low: 200, high: 600 },
      flooring: { low: 600, high: 2000 },
      plumbing: { low: 300, high: 1200 },
      electrical: { low: 200, high: 800 },
      storage: { low: 200, high: 800 }
    },
    bedroom: {
      painting: { low: 150, high: 450 },
      flooring: { low: 300, high: 1000 },
      plumbing: { low: 0, high: 0 },
      electrical: { low: 100, high: 400 },
      storage: { low: 150, high: 600 }
    },
    living_room: {
      painting: { low: 200, high: 600 },
      flooring: { low: 500, high: 1800 },
      plumbing: { low: 0, high: 0 },
      electrical: { low: 150, high: 500 },
      storage: { low: 100, high: 500 }
    },
    basement: {
      painting: { low: 300, high: 900 },
      flooring: { low: 800, high: 3000 },
      plumbing: { low: 500, high: 2000 },
      electrical: { low: 400, high: 1500 },
      storage: { low: 300, high: 1200 }
    },
    garage: {
      painting: { low: 200, high: 600 },
      flooring: { low: 600, high: 2000 },
      plumbing: { low: 300, high: 1000 },
      electrical: { low: 200, high: 800 },
      storage: { low: 200, high: 1000 }
    }
  }

  calculateBtn.addEventListener('click', () => {
    const room = roomSelect.value
    const project = projectSelect.value

    if (!room || !project) {
      alert('Please select both a room and project type')
      return
    }

    const costs = costData[room]?.[project]
    if (!costs || costs.low === 0) {
      resultDiv.innerHTML = `
        <p class="result-label">Estimated Cost</p>
        <p class="result-value">N/A</p>
        <p class="result-range">This project type isn't typical for this room.</p>
      `
      return
    }

    resultDiv.innerHTML = `
      <p class="result-label">Estimated Cost Range</p>
      <p class="result-value">$${costs.low.toLocaleString()} - $${costs.high.toLocaleString()}</p>
      <p class="result-range">Costs vary based on size, materials, and local labor rates.</p>
    `
  })
}

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
  initTheme()
  initHeaderScroll()
  initSearch()
  initFAQ()
  initCalculator()

  // Theme toggle button
  document.querySelector('.theme-toggle')?.addEventListener('click', toggleTheme)

  // Mobile menu button
  document.querySelector('.mobile-menu-btn')?.addEventListener('click', toggleMobileMenu)
})

// Make functions available globally for inline handlers
window.toggleTheme = toggleTheme
window.toggleMobileMenu = toggleMobileMenu
