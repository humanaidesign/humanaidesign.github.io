// Load and render people
async function loadPeople() {
  try {
    const response = await fetch('people.json')
    const people = await response.json()
    renderPeople(people)
  } catch (error) {
    console.error('Error loading people:', error)
  }
}

function renderPeople(people) {
  const container = document.getElementById('people-list')

  people.forEach((person) => {
    const personCard = document.createElement('a')
    personCard.className = 'person-card'
    personCard.href = person.url
    personCard.target = '_blank'
    personCard.rel = 'noopener noreferrer'

    personCard.innerHTML = `
      <div>
        <img src="${person.image}" alt="${person.name}">
      </div>
      <div>
        <h3>${person.name}</h3>
        <p class="role">${person.role}</p>
      </div>
    `

    container.appendChild(personCard)
  })
}

// Load and render publications
async function loadPublications() {
  try {
    const response = await fetch('publications.json')
    const publications = await response.json()
    renderPublications(publications)
  } catch (error) {
    console.error('Error loading publications:', error)
  }
}

function renderPublications(publications) {
  const container = document.getElementById('publications-list')

  publications.forEach((pub) => {
    const pubDiv = document.createElement('div')
    pubDiv.className = 'publication-card'

    pubDiv.innerHTML = `
      <div class="pub-image">
        <img src="${pub.image || 'placeholder.jpg'}" alt="${pub.title}">
      </div>
      <div class="pub-info">
        <h4>
          <span class="venue">${pub.venue}</span> ${
      pub.award ? `<span class="award">${pub.award}</span>` : ''
    }
        </h4>
        <h3>
          <a href="${pub.acmLink}" target="_blank" rel="noopener noreferrer">
            ${pub.title}
          </a>
        </h3>
        <p class="authors">${pub.authors}</p>
        <div class="pub-links">
          ${
            pub.pdf
              ? `<a href="${pub.pdf}" target="_blank" rel="noopener noreferrer">pdf</a>`
              : ''
          }
          ${
            pub.video
              ? `<a href="${pub.video}" target="_blank" rel="noopener noreferrer">video</a>`
              : ''
          }
        </div>
      </div>
    `

    container.appendChild(pubDiv)
  })
}

// Mobile menu toggle
function initMobileMenu() {
  const navToggle = document.querySelector('.nav-toggle')
  const navMenu = document.querySelector('.nav-menu')
  const navLinks = document.querySelectorAll('.nav-menu a')

  // Toggle menu when hamburger is clicked
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active')
    navMenu.classList.toggle('active')
  })

  // Close menu when a link is clicked
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active')
      navMenu.classList.remove('active')
    })
  })

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
      navToggle.classList.remove('active')
      navMenu.classList.remove('active')
    }
  })
}

// Animate human emoji
function animateHumanEmoji() {
  const humanEmojis = ['🙋‍♀️', '👨‍⚕️', '👩‍💻', '👨‍⚖️', '👩‍🎨', '👩‍🔬', '👨‍💻']
  const humanEmojiElement = document.querySelector('.human-emoji')

  if (!humanEmojiElement) return

  let currentIndex = 0

  setInterval(() => {
    // Flip out the current emoji
    humanEmojiElement.classList.add('flip-out')

    // After flip-out animation completes, change emoji and flip in
    setTimeout(() => {
      currentIndex = (currentIndex + 1) % humanEmojis.length
      humanEmojiElement.textContent = humanEmojis[currentIndex]

      // Remove flip-out and add flip-in
      humanEmojiElement.classList.remove('flip-out')
      humanEmojiElement.classList.add('flip-in')

      // Small delay to trigger the flip-in animation
      setTimeout(() => {
        humanEmojiElement.classList.remove('flip-in')
      }, 10)
    }, 200)
  }, 3000)
}

// Set current year in footer
function setCurrentYear() {
  const yearElement = document.getElementById('year')
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear()
  }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu()
  loadPeople()
  loadPublications()
  animateHumanEmoji()
  setCurrentYear()
})
