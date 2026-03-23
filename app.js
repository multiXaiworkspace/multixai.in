const toolsData = [
  { id: 1, name: 'ChatGPT', category: 'Writing', desc: 'Advanced conversational AI model for coding, writing, and analysis.', price: 'Freemium', logo: 'CG', color: '#10a37f' },
  { id: 2, name: 'Midjourney', category: 'Image', desc: 'Create stunning AI-generated images from text prompts.', price: 'Paid', logo: 'MJ', color: '#ea4c89' },
  { id: 3, name: 'GitHub Copilot', category: 'Coding', desc: 'Your AI pair programmer integrated into your editor.', price: 'Paid', logo: 'GH', color: '#171515' },
  { id: 4, name: 'Canva AI', category: 'Design', desc: 'Magic design tools for social media and presentations.', price: 'Freemium', logo: 'CV', color: '#00c4cc' },
  { id: 5, name: 'Synthesia', category: 'Video', desc: 'Create professional AI videos from text in minutes.', price: 'Paid', logo: 'SY', color: '#8b5cf6' },
  { id: 6, name: 'Grammarly', category: 'Writing', desc: 'Real-time AI writing assistance and grammar checking.', price: 'Freemium', logo: 'GR', color: '#11a683' }
];

const categoriesData = [
  { name: 'AI Video Tools', icon: 'video' },
  { name: 'AI Image Tools', icon: 'image' },
  { name: 'AI Writing Tools', icon: 'pen-tool' },
  { name: 'AI Resume Builders', icon: 'file-text' },
  { name: 'AI Research Tools', icon: 'search' },
  { name: 'AI Coding Tools', icon: 'code' },
  { name: 'AI Productivity', icon: 'zap' },
  { name: 'AI Presentations', icon: 'monitor-play' }
];

const app = {
  isLoggedIn: false,
  
  init() {
    lucide.createIcons();
    this.renderCategories();
    this.renderTools();
    this.setupScrollListener();
  },

  navigate(viewId) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    
    if (viewId === 'dashboard') {
      document.getElementById('dashboard-view').classList.add('active');
      this.renderDashboard();
    } else {
      document.getElementById('home-view').classList.add('active');
    }
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  openAuth() {
    document.getElementById('auth-modal').classList.add('active');
    document.getElementById('auth-form').style.display = 'block';
    document.getElementById('otp-step').style.display = 'none';
  },

  closeAuth() {
    document.getElementById('auth-modal').classList.remove('active');
  },

  handleLogin(e) {
    e.preventDefault();
    document.getElementById('auth-form').style.display = 'none';
    document.getElementById('otp-step').style.display = 'block';
  },

  completeLogin() {
    this.isLoggedIn = true;
    this.closeAuth();
    
    // Update navbar
    const navLinks = document.querySelector('.nav-links');
    navLinks.innerHTML = `
      <a href="#" class="nav-link" onclick="app.navigate('home')">Home</a>
      <a href="#" class="nav-link active" onclick="app.navigate('dashboard')">Dashboard</a>
      <div class="logo" style="width: 40px; height: 40px; background: var(--bg-surface); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1rem; cursor: pointer; color: var(--text-primary); border: 1px solid var(--border-subtle);" onclick="app.navigate('dashboard')">JD</div>
    `;
    
    this.navigate('dashboard');
  },

  renderCategories() {
    const container = document.getElementById('categories-container');
    container.innerHTML = categoriesData.map(c => `
      <div class="category-card" onclick="alert('Filtering by ${c.name}')">
        <div class="icon-wrapper">
          <i data-lucide="${c.icon}"></i>
        </div>
        <h3>${c.name}</h3>
      </div>
    `).join('');
    lucide.createIcons();
  },

  renderTools() {
    const container = document.getElementById('tools-container');
    container.innerHTML = toolsData.map(t => this.getToolCardHTML(t)).join('');
  },

  renderDashboard() {
    const freeTools = toolsData.slice(0, 3);
    const premiumTools = toolsData.slice(3, 6);
    
    document.getElementById('free-tools-container').innerHTML = 
      freeTools.map(t => this.getToolCardHTML(t)).join('');
      
    document.getElementById('premium-tools-container').innerHTML = 
      premiumTools.map(t => `
        <div class="premium-locked" onclick="app.openUnlockModal()">
          <div class="lock-icon">
            <i data-lucide="lock"></i>
          </div>
          ${this.getToolCardHTML(t)}
        </div>
      `).join('');
      
    lucide.createIcons();
  },

  getToolCardHTML(t) {
    return `
      <a href="#" class="tool-card">
        <div class="tool-header">
           <div class="tool-logo" style="background: ${t.color}">${t.logo}</div>
           <div class="tool-info">
             <div class="tool-name">${t.name}</div>
             <div class="tool-category">${t.category}</div>
           </div>
        </div>
        <div class="tool-desc">${t.desc}</div>
        <div class="tool-footer">
          <span class="tool-price">${t.price}</span>
          <button class="btn btn-outline" style="padding: 0.25rem 0.75rem; font-size: 0.8rem;">Open</button>
        </div>
      </a>
    `;
  },

  openUnlockModal() {
    document.getElementById('unlock-modal').classList.add('active');
  },

  closeUnlockModal() {
    document.getElementById('unlock-modal').classList.remove('active');
  },

  setupScrollListener() {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.style.background = 'rgba(11, 11, 12, 0.9)';
      } else {
        navbar.style.background = 'var(--bg-glass)';
      }
    });
    
    // Auth OTP auto focus magic
    const inputs = document.querySelectorAll('#otp-step input');
    inputs.forEach((input, index) => {
      input.addEventListener('input', (e) => {
        if(e.target.value.length === 1 && index < inputs.length - 1) {
          inputs[index + 1].focus();
        }
      });
    });
  }
};

document.addEventListener('DOMContentLoaded', () => app.init());
