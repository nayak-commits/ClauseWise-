// List of sample scholarships
const scholarships = [
  {
    title: "Global Scholars Award",
    description: "Awarded to outstanding international students with academic excellence and leadership qualities.",
    link: "https://example.com/global-scholars-award"
  },
  {
    title: "STEM Innovators Scholarship",
    description: "For students pursuing degrees in Science, Technology, Engineering, and Mathematics fields.",
    link: "https://example.com/stem-innovators"
  },
  {
    title: "Arts and Humanities Grant",
    description: "Supporting creative students in arts, literature, and humanities programs worldwide.",
    link: "https://example.com/arts-humanities"
  },
  {
    title: "Community Leaders Fund",
    description: "Recognizes students making positive social impacts in their communities through volunteer work.",
    link: "https://example.com/community-leaders"
  },
  {
    title: "Women in Tech Scholarship",
    description: "Empowering women to pursue careers in technology and related disciplines.",
    link: "https://example.com/women-in-tech"
  }
];

// Select the container where scholarship cards will be added
const scholarshipList = document.getElementById('scholarship-list');

// Generate scholarship cards dynamically
scholarships.forEach(scholarship => {
  const card = document.createElement('div');
  card.classList.add('card');

  card.innerHTML = `
    <h3>${scholarship.title}</h3>
    <p>${scholarship.description}</p>
    <a href="${scholarship.link}" target="_blank" rel="noopener noreferrer">Learn More</a>
  `;

  scholarshipList.appendChild(card);
});
