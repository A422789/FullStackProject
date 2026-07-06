const fs = require('fs');
const path = require('path');

const dir = 'd:/FullStackProject/Frontend/pages';
const files = fs.readdirSync(dir).filter(f => f.startsWith('our-work') && f.endsWith('.html'));

const correctLinks = {
  'Home': 'home.html',
  'About Us': 'about-us.html',
  'Services': 'services.html',
  'Our Work': 'our-work.html',
  'Team': 'team.html',
  'FAQ': 'faq.html',
  'Blog': 'blog.html',
  'Contact Us': 'contact-us.html',
  'Privacy Policy': 'team1.html'
};

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  let replaced = false;

  // 1. Fix navigation menu links in <nav> or <header>
  // We want to replace href="#" with correct links based on their text inside <a href="#">Text</a>
  content = content.replace(/(<nav[^>]*>[\s\S]*?<\/nav>|<header[^>]*>[\s\S]*?<\/header>)/gi, (navBlock) => {
    return navBlock.replace(/<a\s+([^>]*?)href="#"([^>]*?)>([\s\S]*?)<\/a>/gi, (match, before, after, text) => {
      const cleanText = text.replace(/<[^>]*>/g, '').trim();
      const targetLink = correctLinks[cleanText];
      if (targetLink) {
        replaced = true;
        return `<a ${before}href="${targetLink}"${after}>${text}</a>`;
      }
      return match;
    });
  });

  // 2. Fix footer brand logo or nav link placeholders if any (specifically the brand link)
  content = content.replace(/<a\s+([^>]*?)class="logo"([^>]*?)href="#"([^>]*?)>/gi, (match, before, mid, after) => {
    replaced = true;
    return `<a ${before}class="logo"${mid}href="home.html"${after}>`;
  });
  content = content.replace(/<a\s+([^>]*?)href="#"([^>]*?)class="logo"([^>]*?)>/gi, (match, before, mid, after) => {
    replaced = true;
    return `<a ${before}href="home.html"${mid}class="logo"${after}>`;
  });

  // 3. Fix footer links
  content = content.replace(/(<footer[^>]*>[\s\S]*?<\/footer>)/gi, (footerBlock) => {
    return footerBlock.replace(/<a\s+([^>]*?)href="#"([^>]*?)>([\s\S]*?)<\/a>/gi, (match, before, after, text) => {
      const cleanText = text.replace(/<[^>]*>/g, '').trim();
      
      // Let's match correctLinks keys or do direct translation
      let targetLink = correctLinks[cleanText];
      if (!targetLink) {
        // Handle variations
        if (cleanText === 'Logo Desing' || cleanText === 'Logo Design') {
          targetLink = 'services.html'; // or our-work10.html
        } else if (cleanText === 'Web Development') {
          targetLink = 'our-work13.html';
        } else if (cleanText === 'UXUI Design') {
          targetLink = 'our-work13.html'; // or services.html
        } else if (cleanText === 'Graphic Design') {
          targetLink = 'our-work1.html';
        } else if (cleanText === 'Motion Graphic Design' || cleanText === 'Motion Grapgic Design') {
          targetLink = 'services1.html';
        }
      }

      if (targetLink) {
        replaced = true;
        return `<a ${before}href="${targetLink}"${after}>${text}</a>`;
      }
      return match;
    });
  });

  if (replaced) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated links in: ${file}`);
  }
});
