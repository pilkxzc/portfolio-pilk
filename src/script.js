// Smooth scroll для навігації
document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    }
  });
});

// Анімація появи секцій при скролі
const observerOptions = {
  threshold: 0.2,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.querySelectorAll('.glass-section').forEach(section => {
  section.style.opacity = '0';
  section.style.transform = 'translateY(30px)';
  section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(section);
});

// Динамічний ефект для логотипу
const logo = document.querySelector('.logo');
if (logo) {
  logo.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.1)';
  });
  
  logo.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1)';
  });
}

// Рандомні спалахи на фоні
function createSpark() {
  const spark = document.createElement('div');
  spark.style.position = 'fixed';
  spark.style.width = '2px';
  spark.style.height = '2px';
  spark.style.background = '#ff0033';
  spark.style.borderRadius = '50%';
  spark.style.boxShadow = '0 0 10px #ff0033, 0 0 20px #ff0033';
  spark.style.left = Math.random() * window.innerWidth + 'px';
  spark.style.top = Math.random() * window.innerHeight + 'px';
  spark.style.pointerEvents = 'none';
  spark.style.zIndex = '0';
  spark.style.opacity = '0';
  spark.style.transition = 'opacity 0.5s';
  
  document.body.appendChild(spark);
  
  setTimeout(() => {
    spark.style.opacity = '1';
  }, 10);
  
  setTimeout(() => {
    spark.style.opacity = '0';
  }, 1000);
  
  setTimeout(() => {
    spark.remove();
  }, 1500);
}

// Створюємо спалахи кожні 2 секунди
setInterval(createSpark, 2000);

// Typewriter ефект для тексту з курсором
function typeWriter(element, text, speed = 50, showCursor = false) {
  let i = 0;
  element.innerHTML = '';
  
  // Додаємо курсор якщо потрібно
  if (showCursor) {
    const cursor = document.createElement('span');
    cursor.className = 'typing-cursor';
    element.appendChild(cursor);
  }
  
  function type() {
    if (i < text.length) {
      const textNode = document.createTextNode(text.charAt(i));
      if (showCursor) {
        element.insertBefore(textNode, element.querySelector('.typing-cursor'));
      } else {
        element.appendChild(textNode);
      }
      i++;
      setTimeout(type, speed);
    } else if (showCursor) {
      // Прибираємо курсор після завершення друку заголовка
      setTimeout(() => {
        const cursor = element.querySelector('.typing-cursor');
        if (cursor) cursor.remove();
      }, 1000);
    }
  }
  
  type();
}

// Застосовуємо typewriter ефект до заголовка та тексту
document.addEventListener('DOMContentLoaded', function() {
  const title = document.querySelector('.about-text h1');
  const paragraph = document.querySelector('.about-text p');
  
  if (title) {
    const originalTitle = title.textContent;
    setTimeout(() => {
      typeWriter(title, originalTitle, 80, true); // З курсором для заголовка
    }, 500);
  }
  
  if (paragraph) {
    const originalText = paragraph.textContent;
    setTimeout(() => {
      typeWriter(paragraph, originalText, 30, false); // Без курсора для параграфа
    }, 2500);
  }
});

// Функція для кнопки "Детальна інформація - історія"
function showDetailedInfo() {
  const modal = document.createElement('div');
  modal.className = 'info-modal';
  modal.innerHTML = `
    <div class="modal-content">
      <div class="modal-header">
        <h2>Детальна інформація - історія</h2>
        <button class="close-btn" onclick="this.parentElement.parentElement.parentElement.remove()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
          </svg>
        </button>
      </div>
      <div class="modal-body">
        <h3>Про мене</h3>
        <p>Привіт! Мене звати Pilk, і я розробник з пристрастю до створення унікальних цифрових рішень.</p>
        
        <h3>Мій шлях у розробці</h3>
        <ul>
          <li><strong>2023-2024:</strong> Почав вивчати веб-розробку та програмування</li>
          <li><strong>Vibecoding:</strong> Активно використовую для швидкої розробки проєктів</li>
          <li><strong>Власні проєкти:</strong> Створюю унікальні рішення власними руками</li>
          <li><strong>Контент:</strong> Ділюся знаннями та досвідом через різні платформи</li>
        </ul>
        
        <h3>Технології та навички</h3>
        <div class="tech-list">
          <span class="tech-tag">HTML/CSS</span>
          <span class="tech-tag">JavaScript</span>
          <span class="tech-tag">React</span>
          <span class="tech-tag">Node.js</span>
          <span class="tech-tag">Git</span>
          <span class="tech-tag">Vibecoding</span>
        </div>
        
        <h3>Контент-мейкінг</h3>
        <p>Окрім розробки, я також займаюся створенням контенту - ділюся своїм досвідом, навчаю інших та показую процес створення проєктів.</p>
      </div>
    </div>
  `;
  
  // Додаємо стилі для модального вікна
  const style = document.createElement('style');
  style.textContent = `
    .info-modal {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.8);
      backdrop-filter: blur(10px);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 1000;
      animation: modalFadeIn 0.3s ease;
    }
    
    @keyframes modalFadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    
    .modal-content {
      background: linear-gradient(135deg, rgba(255, 0, 51, 0.1), rgba(255, 0, 51, 0.05));
      border: 2px solid var(--main-red);
      backdrop-filter: blur(20px);
      padding: 2rem;
      max-width: 600px;
      width: 90%;
      max-height: 80vh;
      overflow-y: auto;
      border-radius: 0;
      box-shadow: 0 0 30px rgba(255, 0, 51, 0.5);
      animation: modalSlideIn 0.3s ease;
    }
    
    @keyframes modalSlideIn {
      from { transform: translateY(-50px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    
    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
      border-bottom: 1px solid rgba(255, 0, 51, 0.3);
      padding-bottom: 1rem;
    }
    
    .modal-header h2 {
      color: var(--main-red);
      font-size: 1.5rem;
      margin: 0;
      text-shadow: 0 0 10px rgba(255, 0, 51, 0.5);
    }
    
    .close-btn {
      background: none;
      border: none;
      color: var(--main-red);
      font-size: 1.5rem;
      cursor: pointer;
      transition: all 0.3s ease;
      padding: 0.5rem;
    }
    
    .close-btn:hover {
      color: var(--white);
      transform: scale(1.1);
    }
    
    .modal-body h3 {
      color: var(--main-red);
      font-size: 1.2rem;
      margin: 1.5rem 0 0.5rem 0;
      text-shadow: 0 0 5px rgba(255, 0, 51, 0.5);
    }
    
    .modal-body p {
      color: var(--white);
      line-height: 1.6;
      margin-bottom: 1rem;
      opacity: 0.9;
    }
    
    .modal-body ul {
      color: var(--white);
      padding-left: 1.5rem;
      opacity: 0.9;
    }
    
    .modal-body li {
      margin-bottom: 0.5rem;
      line-height: 1.6;
    }
    
    .tech-list {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin: 1rem 0;
    }
    
    .tech-tag {
      background: rgba(255, 0, 51, 0.2);
      color: var(--main-red);
      padding: 0.3rem 0.8rem;
      border: 1px solid var(--main-red);
      font-size: 0.8rem;
      font-weight: bold;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    
    @media (max-width: 768px) {
      .modal-content {
        padding: 1.5rem;
        width: 95%;
      }
      
      .modal-header h2 {
        font-size: 1.2rem;
      }
    }
  `;
  
  document.head.appendChild(style);
  document.body.appendChild(modal);
  
  // Закриття при кліку поза модальним вікном
  modal.addEventListener('click', function(e) {
    if (e.target === modal) {
      modal.remove();
      style.remove();
    }
  });
}

console.log('🔥 Portfolio loaded with style! 🔥');
