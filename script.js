/**
 * Currency Converter - Presentation Website
 * Interactive features for the coursework defense
 */

// ========================================
// Smooth scrolling for anchor links
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// Navbar background change on scroll
// ========================================
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.style.background = 'rgba(10, 12, 14, 0.98)';
        navbar.style.backdropFilter = 'blur(12px)';
    } else {
        navbar.style.background = 'rgba(10, 12, 14, 0.95)';
        navbar.style.backdropFilter = 'blur(12px)';
    }
    
    lastScroll = currentScroll;
});

// ========================================
// Intersection Observer for fade-in animations
// ========================================
const fadeElements = document.querySelectorAll('.overview-card, .feature-item, .screen-card, .code-block, .db-table');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

fadeElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
});

// ========================================
// Dynamic counter animation for stats
// ========================================
const statNumbers = document.querySelectorAll('.stat-number');

const animateNumber = (element, target) => {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 20);
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const element = entry.target;
            const target = parseInt(element.textContent);
            if (!isNaN(target)) {
                animateNumber(element, target);
            }
            statsObserver.unobserve(element);
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(num => {
    const value = num.textContent;
    if (!isNaN(parseInt(value))) {
        statsObserver.observe(num);
    }
});

// ========================================
// Copy code functionality
// ========================================
const addCopyButtons = () => {
    const codeBlocks = document.querySelectorAll('.code-block pre');
    
    codeBlocks.forEach(block => {
        const wrapper = block.parentElement;
        const copyBtn = document.createElement('button');
        copyBtn.textContent = 'Копировать';
        copyBtn.className = 'copy-btn';
        copyBtn.style.cssText = `
            position: absolute;
            top: 12px;
            right: 12px;
            background: var(--bybit-orange);
            border: none;
            border-radius: 6px;
            padding: 4px 12px;
            font-size: 11px;
            color: var(--bybit-bg);
            cursor: pointer;
            font-weight: 600;
            transition: opacity 0.2s ease;
        `;
        
        wrapper.style.position = 'relative';
        wrapper.appendChild(copyBtn);
        
        copyBtn.addEventListener('click', () => {
            const code = block.innerText;
            navigator.clipboard.writeText(code).then(() => {
                copyBtn.textContent = 'Скопировано!';
                setTimeout(() => {
                    copyBtn.textContent = 'Копировать';
                }, 2000);
            });
        });
    });
};

// Apply copy buttons after DOM loads
document.addEventListener('DOMContentLoaded', addCopyButtons);

// ========================================
// Terminal typing effect for hero badge
// ========================================
const heroBadge = document.querySelector('.hero-badge span:last-child');
if (heroBadge) {
    const originalText = heroBadge.textContent;
    heroBadge.style.opacity = '0';
    
    setTimeout(() => {
        let i = 0;
        heroBadge.style.opacity = '1';
        const typing = setInterval(() => {
            if (i <= originalText.length) {
                heroBadge.textContent = originalText.substring(0, i);
                i++;
            } else {
                clearInterval(typing);
            }
        }, 50);
    }, 500);
}

// ========================================
// Tooltip for tech stack items
// ========================================
const techItems = document.querySelectorAll('.tech-item');
techItems.forEach(item => {
    const techName = item.querySelector('span').textContent;
    item.setAttribute('data-tooltip', techName);
    
    item.addEventListener('mouseenter', (e) => {
        const tooltip = document.createElement('div');
        tooltip.className = 'custom-tooltip';
        tooltip.textContent = techName;
        tooltip.style.cssText = `
            position: fixed;
            background: var(--bybit-orange);
            color: var(--bybit-bg);
            padding: 4px 12px;
            border-radius: 100px;
            font-size: 12px;
            font-weight: 600;
            z-index: 1000;
            pointer-events: none;
            white-space: nowrap;
        `;
        document.body.appendChild(tooltip);
        
        const updatePosition = (e) => {
            tooltip.style.left = e.clientX + 15 + 'px';
            tooltip.style.top = e.clientY - 30 + 'px';
        };
        
        updatePosition(e);
        
        const moveHandler = (e) => updatePosition(e);
        window.addEventListener('mousemove', moveHandler);
        
        item.addEventListener('mouseleave', () => {
            tooltip.remove();
            window.removeEventListener('mousemove', moveHandler);
        }, { once: true });
    });
});

// ========================================
// Live indicator animation for hero badge
// ========================================
const liveDot = document.querySelector('.live-dot');
if (liveDot) {
    setInterval(() => {
        liveDot.style.animation = 'none';
        setTimeout(() => {
            liveDot.style.animation = 'pulse 1.5s infinite';
        }, 10);
    }, 3000);
}

// ========================================
// Scroll to top button (appears after scrolling)
// ========================================
const createScrollTopButton = () => {
    const btn = document.createElement('button');
    btn.innerHTML = '↑';
    btn.className = 'scroll-top-btn';
    btn.style.cssText = `
        position: fixed;
        bottom: 24px;
        right: 24px;
        width: 48px;
        height: 48px;
        border-radius: 50%;
        background: var(--bybit-orange);
        border: none;
        color: var(--bybit-bg);
        font-size: 24px;
        font-weight: bold;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 100;
        box-shadow: 0 4px 12px rgba(247, 166, 0, 0.3);
    `;
    
    document.body.appendChild(btn);
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            btn.style.opacity = '1';
            btn.style.visibility = 'visible';
        } else {
            btn.style.opacity = '0';
            btn.style.visibility = 'hidden';
        }
    });
    
    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
};

createScrollTopButton();

// ========================================
// Console greeting (for developer tools)
// ========================================
console.log('%c💱 Currency Converter | Премиальное приложение для конвертации валют', 'color: #F7A600; font-size: 16px; font-weight: bold;');
console.log('%cКурсовая работа | Защита проекта 2026', 'color: #8A8F98; font-size: 12px;');
console.log('%c📊 42 Java класса | 291 файл | 15+ экранов | 6 таблиц БД', 'color: #00C48C; font-size: 12px;');

// ========================================
// Add active state to navigation links based on scroll position
// ========================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${current}`) {
            link.style.color = 'var(--bybit-orange)';
        }
    });
});

// ========================================
// Architecture Section - Premium Features
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Проверяем, есть ли секция архитектуры на странице, прежде чем инициировать
    if (document.getElementById('architecture')) {
        initArchitectureFeatures();
    }
});

function initArchitectureFeatures() {
    initTreeToggles();
    initSearchFilter();
    initViewToggle();
    initInfoButtons();
    initModal();
}

// 1. Древесные переключатели (сворачивание папок)
function initTreeToggles() {
    const toggles = document.querySelectorAll('.tree-toggle');
    toggles.forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            e.stopPropagation();
            this.classList.toggle('collapsed');
            const parentNode = this.closest('.tree-node');
            // Ищем следующий элемент, который является контейнером детей
            let nextEl = parentNode.nextElementSibling;
            if (nextEl && nextEl.classList.contains('tree-children')) {
                nextEl.classList.toggle('collapsed');
            }
        });
    });
}

// 2. Поиск и фильтрация
function initSearchFilter() {
    const searchInput = document.getElementById('archSearch');
    const filterBtns = document.querySelectorAll('.filter-btn');
    let currentFilter = 'all';
    let currentSearch = '';

    // Фильтрация по категориям
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentFilter = this.dataset.filter;
            applyFilters(currentFilter, currentSearch);
        });
    });

    // Поиск
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            currentSearch = this.value.toLowerCase();
            applyFilters(currentFilter, currentSearch);
        });
    }

    function applyFilters(category, searchTerm) {
        const treeView = document.getElementById('treeView');
        const gridView = document.getElementById('gridView');
        
        // Определяем, какой вид активен
        const isTreeView = treeView && treeView.style.display !== 'none';

        if (isTreeView) {
            // --- Логика для Дерева ---
            const allItems = document.querySelectorAll('.tree-node.sub');
            
            allItems.forEach(item => {
                const className = item.dataset.class || '';
                const classText = item.innerText.toLowerCase();
                const itemCategory = item.dataset.category || '';
                
                // Проверка соответствия категории
                // Если фильтр 'all' или категория элемента совпадает с фильтром
                // Также проверяем родительские категории (например, если фильтр 'activity', а элемент имеет category='activity')
                const matchesCategory = category === 'all' || itemCategory.includes(category);
                
                // Проверка поиска
                const matchesSearch = !searchTerm || classText.includes(searchTerm);

                if (matchesCategory && matchesSearch) {
                    item.style.display = '';
                    if (searchTerm) highlightText(item, searchTerm);
                    else removeHighlight(item);
                } else {
                    item.style.display = 'none';
                }
            });

            // Управление видимостью колонок и папок
            const cols = document.querySelectorAll('.tree-col');
            cols.forEach(col => {
                const visibleItems = col.querySelectorAll('.tree-node.sub:not([style*="display: none"])');
                // Если в колонке нет видимых элементов, скрываем всю колонку
                col.style.display = visibleItems.length > 0 ? '' : 'none';
            });

        } else {
            // --- Логика для Сетки ---
            const categories = document.querySelectorAll('.grid-category');
            categories.forEach(cat => {
                const catType = cat.dataset.category;
                // Для сетки категория может быть множественной или одиночной
                const matchesCategory = category === 'all' || catType === category;

                if (!matchesCategory) {
                    cat.style.display = 'none';
                    return;
                }

                cat.style.display = ''; // Показываем категорию

                if (searchTerm) {
                    const items = cat.querySelectorAll('.grid-item');
                    let hasMatch = false;
                    items.forEach(item => {
                        const itemText = item.innerText.toLowerCase();
                        if (itemText.includes(searchTerm)) {
                            item.style.display = '';
                            highlightText(item, searchTerm);
                            hasMatch = true;
                        } else {
                            item.style.display = 'none';
                        }
                    });
                    // Если в категории нет совпадений, скрываем саму категорию
                    if (!hasMatch) cat.style.display = 'none';
                } else {
                    // Если поиска нет, показываем все элементы в разрешенных категориях
                    const items = cat.querySelectorAll('.grid-item');
                    items.forEach(item => {
                        item.style.display = '';
                        removeHighlight(item);
                    });
                }
            });
        }
    }

    function highlightText(element, term) {
        // Простая подсветка: оборачиваем совпадение в <mark>
        // Внимание: это может сбросить другие обработчики событий внутри элемента, если они есть
        // Но для текстовых узлов в нашем случае это безопасно
        const originalText = element.innerText;
        if (!originalText.toLowerCase().includes(term)) return;
        
        const regex = new RegExp(`(${term})`, 'gi');
        // Заменяем только если еще не подсвечено
        if (!element.innerHTML.includes('<mark')) {
             element.innerHTML = originalText.replace(regex, '<mark class="highlight">$1</mark>');
        }
    }

    function removeHighlight(element) {
        if (element.innerHTML.includes('<mark')) {
            element.innerHTML = element.innerText;
        }
    }
}

// 3. Переключение вида (Дерево / Сетка)
function initViewToggle() {
    const viewBtns = document.querySelectorAll('.view-btn');
    const treeView = document.getElementById('treeView');
    const gridView = document.getElementById('gridView');

    if (!treeView || !gridView) return;

    viewBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            viewBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const view = this.dataset.view;
            if (view === 'tree') {
                treeView.style.display = 'block';
                gridView.style.display = 'none';
            } else {
                treeView.style.display = 'none';
                gridView.style.display = 'flex'; // или block, зависит от CSS
            }
        });
    });
}

// 4. Данные для модальных окон (База знаний о классах)
const classData = {
    BaseActivity: {
        package: 'com.example.currencyconverter',
        type: 'Activity',
        size: '~4.0 KB',
        lines: '~120',
        description: 'Абстрактный базовый класс для всех Activity. Реализует единую навигацию через BottomNavigationView, обеспечивая консистентность UI и DRY принцип.',
        methods: ['onCreate() - инициализация layout', 'getContentLayoutId() - абстрактный метод для дочерних классов', 'setupBottomNavigation() - логика переключения табов']
    },
    BrokerActivity: {
        package: 'com.example.currencyconverter',
        type: 'Activity',
        size: '~28.5 KB',
        lines: '~780',
        description: 'Самый сложный экран приложения. Брокерский кабинет с графиками, списками акций/облигаций и новостной лентой.',
        methods: ['setupMarketData() - парсинг и отображение котировок', 'setupNews() - адаптер новостей', 'showBuyDialog() - модальное окно покупки']
    },
    AISupportService: {
        package: 'com.example.currencyconverter.services',
        type: 'Service',
        size: '~13.0 KB',
        lines: '~350',
        description: 'Локальный AI-ассистент. Использует базу ключевых слов для имитации интеллекта и ответов на финансовые вопросы.',
        methods: ['getAIResponse() - основной метод обработки', 'initializeKnowledgeBase() - загрузка шаблонов ответов']
    },
    DatabaseHelper: {
        package: 'com.example.currencyconverter.database',
        type: 'Database',
        size: '~16.5 KB',
        lines: '~450',
        description: 'Центральный класс для работы с SQLite. Управляет созданием таблиц, миграциями и CRUD операциями.',
        methods: ['onCreate() - создание схемы БД', 'registerUser() - добавление пользователя', 'addTransaction() - запись операции']
    },
    SessionManager: {
        package: 'com.example.currencyconverter.utils',
        type: 'Utils',
        size: '~2.0 KB',
        lines: '~60',
        description: 'Обертка над SharedPreferences для хранения состояния авторизации.',
        methods: ['saveSession() - сохранение токена/ID', 'isLoggedIn() - проверка флага входа']
    },
    // Дефолтные данные для остальных классов можно добавить сюда
};

// 5. Инициализация кнопок информации и модального окна
function initInfoButtons() {
    const infoBtns = document.querySelectorAll('.info-btn');
    infoBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const className = this.dataset.class;
            showModal(className);
        });
    });

    // Клик по элементам сетки
    const gridItems = document.querySelectorAll('.grid-item');
    gridItems.forEach(item => {
        item.addEventListener('click', function() {
            const className = this.dataset.class || this.innerText;
            showModal(className);
        });
    });
}

function showModal(className) {
    const modal = document.getElementById('classModal');
    if (!modal) return;

    const data = classData[className];

    // Заполнение данными
    document.getElementById('modalTitle').innerText = className + (className.endsWith('.java') ? '' : '.java');
    
    if (data) {
        document.getElementById('modalPackage').innerText = data.package;
        document.getElementById('modalType').innerHTML = `<span class="badge-type">${data.type}</span>`;
        document.getElementById('modalSize').innerText = data.size;
        document.getElementById('modalLines').innerText = data.lines;
        document.getElementById('modalDescription').innerText = data.description;
        
        const methodsList = document.getElementById('modalMethods');
        methodsList.innerHTML = '';
        data.methods.forEach(method => {
            const li = document.createElement('li');
            li.innerText = method;
            methodsList.appendChild(li);
        });
    } else {
        // Fallback для классов без описания
        document.getElementById('modalPackage').innerText = 'com.example.currencyconverter...';
        document.getElementById('modalType').innerHTML = `<span class="badge-type">Class</span>`;
        document.getElementById('modalSize').innerText = 'N/A';
        document.getElementById('modalLines').innerText = 'N/A';
        document.getElementById('modalDescription').innerText = `Класс ${className} является частью модульной архитектуры приложения. Отвечает за специфическую бизнес-логику в рамках своего пакета.`;
        document.getElementById('modalMethods').innerHTML = '<li>Информация загружается из исходного кода...</li>';
    }

    modal.classList.add('show');
}

function initModal() {
    const modal = document.getElementById('classModal');
    if (!modal) return;

    // Закрытие по крестику и кнопке
    const closeButtons = modal.querySelectorAll('.modal-close, .close-btn');
    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            modal.classList.remove('show');
        });
    });

    // Закрытие по клику вне окна
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
        }
    });

    // Кнопка копирования
    const copyBtn = document.getElementById('copyClassInfo');
    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            const title = document.getElementById('modalTitle').innerText;
            const desc = document.getElementById('modalDescription').innerText;
            const textToCopy = `Class: ${title}\nDescription: ${desc}`;
            
            navigator.clipboard.writeText(textToCopy).then(() => {
                const originalText = copyBtn.innerText;
                copyBtn.innerText = '✓ Скопировано';
                setTimeout(() => {
                    copyBtn.innerText = originalText;
                }, 2000);
            });
        });
    }
}

// ========================================
// Features Animation Observer
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    const featureCards = document.querySelectorAll('.bento-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    featureCards.forEach((card, index) => {
        // Начальное состояние для анимации
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) ${index * 0.1}s`;
        
        observer.observe(card);
    });
});

// ========================================
// Footer - Premium Features
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    initFooterFeatures();
});

function initFooterFeatures() {
    // Установка текущего года
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
    
    // Инициализация социальных иконок
    initSocialIcons();
    
    // Инициализация копирования контактов
    initContactCopy();
    
    // Анимация появления при скролле
    initFooterScrollAnimation();
}

// Социальные иконки с уведомлениями
function initSocialIcons() {
    const socialIcons = document.querySelectorAll('.social-icon');
    const toast = document.getElementById('footerToast');
    
    const socialMessages = {
        telegram: 'Telegram канал открыт!',
        github: 'GitHub репозиторий открыт!',
        linkedin: 'LinkedIn профиль открыт!',
        youtube: 'YouTube канал открыт!'
    };
    
    socialIcons.forEach(icon => {
        icon.addEventListener('click', function(e) {
            e.preventDefault();
            const social = this.dataset.social;
            const message = socialMessages[social] || `Страница в ${social} открыта!`;
            
            showToast(message);
            
            // Имитация открытия ссылки (в реальном проекте здесь будет реальная ссылка)
            console.log(`Opening ${social} page...`);
        });
    });
}

// Копирование контактов при клике
function initContactCopy() {
    const contactItems = document.querySelectorAll('.contact-item');
    const toast = document.getElementById('footerToast');
    
    contactItems.forEach(item => {
        item.addEventListener('click', async function() {
            const text = this.querySelector('span:last-child')?.innerText || '';
            if (text) {
                try {
                    await navigator.clipboard.writeText(text);
                    showToast(`✓ "${text}" скопировано!`);
                    
                    // Визуальный фидбек
                    this.style.transform = 'scale(0.98)';
                    setTimeout(() => {
                        this.style.transform = '';
                    }, 200);
                } catch (err) {
                    showToast('❌ Не удалось скопировать');
                }
            }
        });
        
        // Добавляем курсор pointer
        item.style.cursor = 'pointer';
    });
}

// Показ toast уведомления
function showToast(message) {
    const toast = document.getElementById('footerToast');
    if (!toast) return;
    
    const messageSpan = toast.querySelector('.toast-message');
    if (messageSpan) {
        messageSpan.textContent = message;
    }
    
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

// Анимация при скролле
function initFooterScrollAnimation() {
    const footer = document.querySelector('.footer');
    if (!footer) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                footer.style.animation = 'none';
                footer.offsetHeight; // reflow
                footer.style.animation = null;
                
                // Добавляем класс для анимации элементов
                const cols = document.querySelectorAll('.footer-col');
                cols.forEach((col, index) => {
                    col.style.animation = `fadeInUp 0.5s ease ${index * 0.1}s backwards`;
                });
            }
        });
    }, { threshold: 0.1 });
    
    observer.observe(footer);
}

// Дополнительная анимация для бейджей
document.addEventListener('DOMContentLoaded', () => {
    const badges = document.querySelectorAll('.badge');
    badges.forEach(badge => {
        badge.addEventListener('mouseenter', () => {
            badge.style.transform = 'translateY(-2px)';
            badge.style.transition = 'all 0.2s ease';
        });
        badge.addEventListener('mouseleave', () => {
            badge.style.transform = 'translateY(0)';
        });
    });
    
    // Анимация для технологических пилюль
    const techPills = document.querySelectorAll('.tech-pill');
    techPills.forEach(pill => {
        pill.addEventListener('mouseenter', () => {
            const dot = pill.querySelector('.tech-dot');
            if (dot) {
                dot.style.animation = 'pulse 0.5s ease';
                setTimeout(() => {
                    dot.style.animation = '';
                }, 500);
            }
        });
    });
});

// ========================================
// Code Section - Premium Features
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    initCodeFeatures();
});

function initCodeFeatures() {
    initCodeTabs();
    initCopyButtons();
    initExpandButtons();
    initCodeHighlight();
}

// Переключение табов
function initCodeTabs() {
    const tabs = document.querySelectorAll('.code-tab');
    const panels = document.querySelectorAll('.code-panel');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabId = this.dataset.tab;
            
            // Убираем активные классы
            tabs.forEach(t => t.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));
            
            // Добавляем активные
            this.classList.add('active');
            const activePanel = document.getElementById(`panel-${tabId}`);
            if (activePanel) {
                activePanel.classList.add('active');
            }
        });
    });
}

// Кнопки копирования
function initCopyButtons() {
    const copyButtons = document.querySelectorAll('.copy-code-btn');
    
    copyButtons.forEach(btn => {
        btn.addEventListener('click', async function() {
            const codeId = this.dataset.code;
            const codeElement = document.getElementById(codeId);
            
            if (codeElement) {
                // Получаем чистый текст без HTML тегов
                let codeText = codeElement.innerText;
                
                try {
                    await navigator.clipboard.writeText(codeText);
                    
                    // Визуальный фидбек
                    const originalText = this.innerHTML;
                    this.innerHTML = `
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        Скопировано!
                    `;
                    this.classList.add('copy-success');
                    
                    setTimeout(() => {
                        this.innerHTML = originalText;
                        this.classList.remove('copy-success');
                    }, 2000);
                    
                    // Показываем toast
                    showCodeToast('✓ Код скопирован в буфер обмена');
                    
                } catch (err) {
                    showCodeToast('❌ Ошибка копирования');
                }
            }
        });
    });
}

// Кнопки расширения (полноэкранный режим)
function initExpandButtons() {
    const expandBtns = document.querySelectorAll('.expand-code-btn');
    
    expandBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const panel = this.closest('.code-panel');
            const codeBody = panel.querySelector('.code-body');
            
            if (codeBody) {
                codeBody.classList.toggle('fullscreen');
                
                if (codeBody.classList.contains('fullscreen')) {
                    this.innerHTML = `
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="4 14 10 14 10 20"></polyline>
                            <polyline points="20 10 14 10 14 4"></polyline>
                            <line x1="14" y1="10" x2="21" y2="3"></line>
                            <line x1="3" y1="21" x2="10" y2="14"></line>
                        </svg>
                    `;
                    
                    // Добавляем кнопку закрытия
                    const closeBtn = document.createElement('button');
                    closeBtn.innerHTML = '✕ Закрыть';
                    closeBtn.className = 'fullscreen-close';
                    closeBtn.style.cssText = `
                        position: fixed;
                        top: 20px;
                        right: 20px;
                        background: var(--bybit-orange);
                        border: none;
                        border-radius: 8px;
                        padding: 8px 16px;
                        color: var(--bybit-bg);
                        font-weight: bold;
                        cursor: pointer;
                        z-index: 1001;
                    `;
                    closeBtn.onclick = () => {
                        codeBody.classList.remove('fullscreen');
                        closeBtn.remove();
                        this.innerHTML = `
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="15 3 21 3 21 9"></polyline>
                                <polyline points="9 21 3 21 3 15"></polyline>
                                <line x1="21" y1="3" x2="14" y2="10"></line>
                                <line x1="3" y1="21" x2="10" y2="14"></line>
                            </svg>
                        `;
                    };
                    document.body.appendChild(closeBtn);
                } else {
                    this.innerHTML = `
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="15 3 21 3 21 9"></polyline>
                            <polyline points="9 21 3 21 3 15"></polyline>
                            <line x1="21" y1="3" x2="14" y2="10"></line>
                            <line x1="3" y1="21" x2="10" y2="14"></line>
                        </svg>
                    `;
                    const closeBtn = document.querySelector('.fullscreen-close');
                    if (closeBtn) closeBtn.remove();
                }
            }
        });
    });
}

// Подсветка синтаксиса (расширенная)
function initCodeHighlight() {
    // Простая подсветка для демо, в реальном проекте используйте highlight.js
    const codeBlocks = document.querySelectorAll('.code-body code');
    
    codeBlocks.forEach(block => {
        let html = block.innerHTML;
        
        // Подсветка ключевых слов
        const keywords = ['public', 'private', 'protected', 'static', 'final', 'abstract', 
                         'class', 'interface', 'extends', 'implements', 'return', 'new', 
                         'this', 'super', 'if', 'else', 'switch', 'case', 'break', 'for', 
                         'while', 'do', 'try', 'catch', 'finally', 'throw', 'throws', 
                         'void', 'int', 'long', 'double', 'float', 'boolean', 'char', 
                         'byte', 'short', 'true', 'false', 'null', 'package', 'import'];
        
        keywords.forEach(keyword => {
            const regex = new RegExp(`\\b${keyword}\\b`, 'g');
            html = html.replace(regex, `<span class="code-keyword">${keyword}</span>`);
        });
        
        // Подсветка аннотаций
        html = html.replace(/@\w+/g, match => `<span class="code-annotation">${match}</span>`);
        
        // Подсветка строк
        html = html.replace(/"[^"]*"/g, match => `<span class="code-string">${match}</span>`);
        
        // Подсветка классов
        html = html.replace(/\b([A-Z][a-zA-Z0-9]+)\b/g, match => {
            if (!keywords.includes(match.toLowerCase()) && !match.startsWith('@')) {
                return `<span class="code-class">${match}</span>`;
            }
            return match;
        });
        
        // Подсветка методов
        html = html.replace(/\.(\w+)\s*\(/g, (match, p1) => {
            return `<span class="code-method">.${p1}</span>(`;
        });
        
        block.innerHTML = html;
    });
}

// Toast уведомление для кода
function showCodeToast(message) {
    // Удаляем существующий toast если есть
    const existingToast = document.querySelector('.code-toast');
    if (existingToast) existingToast.remove();
    
    const toast = document.createElement('div');
    toast.className = 'code-toast';
    toast.innerHTML = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, var(--bybit-orange), var(--bybit-orange-dark));
        color: var(--bybit-bg);
        padding: 10px 20px;
        border-radius: 100px;
        font-size: 0.875rem;
        font-weight: 500;
        z-index: 1000;
        animation: fadeInUp 0.3s ease;
        box-shadow: 0 4px 20px rgba(247, 166, 0, 0.4);
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(20px)';
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

// Анимация появления при скролле
const codeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.code-panel, .code-stats, .code-flow').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    codeObserver.observe(el);
});

// ========================================
// Database Section - Premium Features
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    initDatabaseFeatures();
});

function initDatabaseFeatures() {
    initFieldModal();
    initSQLCopy();
    initRelationHover();
    initTableHover();
}

// Данные о полях таблиц
const fieldData = {
    'id': {
        type: 'INTEGER',
        constraints: 'PRIMARY KEY AUTOINCREMENT',
        description: 'Уникальный идентификатор записи, автоматически увеличивается'
    },
    'user_id': {
        type: 'INTEGER',
        constraints: 'FOREIGN KEY REFERENCES users(id)',
        description: 'Внешний ключ, связывающий транзакцию с пользователем'
    },
    'full_name': {
        type: 'TEXT',
        constraints: 'NOT NULL',
        description: 'Полное имя пользователя'
    },
    'email': {
        type: 'TEXT',
        constraints: 'UNIQUE NOT NULL',
        description: 'Email адрес пользователя, используется для входа'
    },
    'password': {
        type: 'TEXT',
        constraints: 'NOT NULL',
        description: 'Хешированный пароль пользователя'
    },
    'phone': {
        type: 'TEXT',
        constraints: '',
        description: 'Номер телефона пользователя'
    },
    'balance_usd': {
        type: 'REAL',
        constraints: 'DEFAULT 1000.0',
        description: 'Баланс пользователя в долларах США'
    },
    'currency': {
        type: 'TEXT',
        constraints: 'DEFAULT "RUB"',
        description: 'Основная валюта пользователя'
    },
    'is_premium': {
        type: 'INTEGER',
        constraints: 'DEFAULT 0',
        description: 'Флаг премиум-статуса (0 - нет, 1 - да)'
    },
    'title': {
        type: 'TEXT',
        constraints: 'NOT NULL',
        description: 'Название транзакции'
    },
    'amount_out': {
        type: 'REAL',
        constraints: '',
        description: 'Сумма списания'
    },
    'amount_in': {
        type: 'REAL',
        constraints: '',
        description: 'Сумма зачисления'
    },
    'type': {
        type: 'TEXT',
        constraints: '',
        description: 'Тип транзакции (exchange, deposit, withdrawal, transfer)'
    },
    'status': {
        type: 'TEXT',
        constraints: 'DEFAULT "pending"',
        description: 'Статус транзакции (pending, completed, failed)'
    },
    'timestamp': {
        type: 'INTEGER',
        constraints: 'NOT NULL',
        description: 'Временная метка в миллисекундах'
    },
    'message': {
        type: 'TEXT',
        constraints: 'NOT NULL',
        description: 'Текст сообщения чата'
    },
    'is_user': {
        type: 'INTEGER',
        constraints: 'NOT NULL',
        description: 'Отправитель (1 - пользователь, 0 - AI)'
    }
};

// Модальное окно для полей
function initFieldModal() {
    const fields = document.querySelectorAll('.er-field');
    const modal = document.getElementById('fieldModal');
    const closeBtn = document.querySelector('.field-modal-close');
    
    if (!modal) return;
    
    fields.forEach(field => {
        field.addEventListener('click', function(e) {
            e.stopPropagation();
            const fieldName = this.querySelector('.field-name')?.innerText;
            const fieldType = this.querySelector('.field-type')?.innerText;
            const isPrimary = this.classList.contains('primary');
            const isForeign = this.classList.contains('foreign');
            
            if (fieldName && fieldData[fieldName]) {
                const data = fieldData[fieldName];
                document.getElementById('modalFieldName').innerText = fieldName;
                document.getElementById('modalFieldType').innerText = data.type;
                document.getElementById('modalFieldConstraints').innerText = data.constraints || '—';
                document.getElementById('modalFieldDesc').innerText = data.description;
                
                let icon = '📁';
                if (isPrimary) icon = '🔑';
                else if (isForeign) icon = '🔗';
                document.getElementById('modalFieldIcon').innerHTML = icon;
            } else {
                // Дефолтные данные
                document.getElementById('modalFieldName').innerText = fieldName || 'unknown';
                document.getElementById('modalFieldType').innerText = fieldType || 'TEXT';
                document.getElementById('modalFieldConstraints').innerText = '—';
                document.getElementById('modalFieldDesc').innerText = `Поле ${fieldName} в таблице базы данных`;
            }
            
            modal.classList.add('show');
        });
    });
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('show');
        });
    }
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
        }
    });
}

// Копирование SQL запросов
function initSQLCopy() {
    const copyButtons = document.querySelectorAll('.sql-copy');
    
    copyButtons.forEach(btn => {
        btn.addEventListener('click', async function() {
            const sqlId = this.dataset.sql;
            const sqlElement = document.getElementById(sqlId);
            
            if (sqlElement) {
                let sqlText = sqlElement.innerText;
                
                try {
                    await navigator.clipboard.writeText(sqlText);
                    
                    const originalText = this.innerHTML;
                    this.innerHTML = '✓';
                    this.style.background = '#00C48C';
                    this.style.color = '#0A0C0E';
                    
                    setTimeout(() => {
                        this.innerHTML = originalText;
                        this.style.background = '';
                        this.style.color = '';
                    }, 2000);
                    
                    showDatabaseToast('✓ SQL запрос скопирован');
                } catch (err) {
                    showDatabaseToast('❌ Ошибка копирования');
                }
            }
        });
    });
}

// Ховер эффект для связей
function initRelationHover() {
    const relations = document.querySelectorAll('.relation-badge');
    
    relations.forEach(relation => {
        relation.addEventListener('mouseenter', function() {
            const relationType = this.dataset.relation;
            if (relationType === 'users-transactions') {
                highlightTables(['users', 'transactions']);
            } else if (relationType === 'users-chat') {
                highlightTables(['users', 'chat_history']);
            }
        });
        
        relation.addEventListener('mouseleave', () => {
            removeHighlight();
        });
    });
}

function highlightTables(tableNames) {
    const tables = document.querySelectorAll('.er-table');
    tables.forEach(table => {
        const tableName = table.querySelector('.er-table-name')?.innerText;
        if (tableNames.includes(tableName)) {
            table.style.borderColor = '#F7A600';
            table.style.boxShadow = '0 8px 25px rgba(247, 166, 0, 0.2)';
        } else {
            table.style.opacity = '0.5';
        }
    });
}

function removeHighlight() {
    const tables = document.querySelectorAll('.er-table');
    tables.forEach(table => {
        table.style.borderColor = '';
        table.style.boxShadow = '';
        table.style.opacity = '';
    });
}

// Ховер эффект для таблиц
function initTableHover() {
    const tables = document.querySelectorAll('.er-table');
    
    tables.forEach(table => {
        table.addEventListener('mouseenter', function() {
            const tableName = this.querySelector('.er-table-name')?.innerText;
            if (tableName === 'users') {
                highlightRelatedTables(['transactions', 'chat_history']);
            } else if (tableName === 'transactions') {
                highlightRelatedTables(['users']);
            } else if (tableName === 'chat_history') {
                highlightRelatedTables(['users']);
            }
        });
        
        table.addEventListener('mouseleave', () => {
            removeHighlight();
        });
    });
}

function highlightRelatedTables(tableNames) {
    const tables = document.querySelectorAll('.er-table');
    tables.forEach(table => {
        const tableName = table.querySelector('.er-table-name')?.innerText;
        if (tableNames.includes(tableName)) {
            table.style.borderColor = '#00C48C';
            table.style.boxShadow = '0 8px 25px rgba(0, 196, 140, 0.2)';
        } else {
            table.style.opacity = '0.6';
        }
    });
}

// Toast уведомление
function showDatabaseToast(message) {
    const existingToast = document.querySelector('.db-toast');
    if (existingToast) existingToast.remove();
    
    const toast = document.createElement('div');
    toast.className = 'db-toast';
    toast.innerHTML = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #00C48C, #00A876);
        color: #0A0C0E;
        padding: 10px 20px;
        border-radius: 100px;
        font-size: 0.875rem;
        font-weight: 500;
        z-index: 1000;
        animation: fadeInUp 0.3s ease;
        box-shadow: 0 4px 20px rgba(0, 196, 140, 0.4);
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(20px)';
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

// Анимация при скролле
const dbObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.er-table, .sql-card, .db-feature, .relation-badge').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    dbObserver.observe(el);
});

// ========================================
// Screens Section - Premium Features
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    initScreensFeatures();
});

function initScreensFeatures() {
    initScreenFilter();
    initScreenHover();
    initMockupAnimations();
}

// Фильтрация экранов
function initScreenFilter() {
    const filterBtns = document.querySelectorAll('.screen-filter-btn');
    const screenCards = document.querySelectorAll('.screen-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.dataset.screen;
            
            // Обновляем активную кнопку
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Фильтруем карточки
            screenCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.4s ease';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Hover эффекты для мокапов
function initScreenHover() {
    const cards = document.querySelectorAll('.screen-card');
    
    cards.forEach(card => {
        const mockup = card.querySelector('.mockup-phone');
        
        card.addEventListener('mouseenter', () => {
            if (mockup) {
                mockup.style.transform = 'scale(1.02)';
                mockup.style.transition = 'transform 0.3s ease';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            if (mockup) {
                mockup.style.transform = 'scale(1)';
            }
        });
    });
}

// Анимации внутри мокапов
function initMockupAnimations() {
    // Анимация кнопки CONVERT
    const convertBtn = document.querySelector('.mockup-convert-btn');
    if (convertBtn) {
        setInterval(() => {
            convertBtn.style.transform = 'scale(1.02)';
            setTimeout(() => {
                convertBtn.style.transform = 'scale(1)';
            }, 200);
        }, 3000);
    }
    
    // Анимация live бейджа
    const liveBadge = document.querySelector('.live-badge');
    if (liveBadge) {
        setInterval(() => {
            liveBadge.style.opacity = '0.7';
            setTimeout(() => {
                liveBadge.style.opacity = '1';
            }, 500);
        }, 2000);
    }
    
    // Анимация цен в брокерском кабинете
    const stockItems = document.querySelectorAll('.stock-item .positive, .stock-item .negative');
    if (stockItems.length) {
        setInterval(() => {
            stockItems.forEach(item => {
                const originalText = item.innerText;
                const value = parseFloat(originalText);
                if (!isNaN(value)) {
                    const delta = (Math.random() - 0.5) * 0.5;
                    const newValue = (value + delta).toFixed(2);
                    item.innerText = (delta > 0 ? '+' : '') + newValue + '%';
                    
                    if (delta > 0) {
                        item.className = 'positive';
                    } else {
                        item.className = 'negative';
                    }
                }
            });
        }, 4000);
    }
    
    // Анимация курсов валют
    const currencyRates = document.querySelectorAll('.mockup-converter-result .result-amount');
    if (currencyRates.length) {
        setInterval(() => {
            const currentText = currencyRates[0].innerText;
            const currentValue = parseFloat(currentText.replace(/[^0-9.-]/g, ''));
            if (!isNaN(currentValue)) {
                const newValue = currentValue + (Math.random() - 0.5) * 50;
                currencyRates[0].innerText = newValue.toFixed(2) + ' RUB';
                
                // Анимация изменения
                currencyRates[0].style.transform = 'scale(1.05)';
                setTimeout(() => {
                    currencyRates[0].style.transform = 'scale(1)';
                }, 200);
            }
        }, 5000);
    }
    
    // Анимация баланса
    const balanceElements = document.querySelectorAll('.mockup-balance, .mockup-wallet-balance, .mockup-broker-price');
    if (balanceElements.length) {
        setInterval(() => {
            balanceElements.forEach(el => {
                el.style.transform = 'scale(1.02)';
                setTimeout(() => {
                    el.style.transform = 'scale(1)';
                }, 300);
            });
        }, 6000);
    }
    
    // Анимация сообщений в чате
    const chatMessages = document.querySelector('.mockup-chat-messages');
    if (chatMessages) {
        let messageIndex = 0;
        const newMessages = [
            'Какой курс евро?',
            '1 EUR = 98.2 RUB',
            'Спасибо!',
            'Пожалуйста! Еще вопросы?'
        ];
        
        setInterval(() => {
            const newMsg = document.createElement('div');
            newMsg.className = messageIndex % 2 === 0 ? 'message user' : 'message ai';
            newMsg.innerHTML = `<span>${newMessages[messageIndex % newMessages.length]}</span>`;
            newMsg.style.opacity = '0';
            newMsg.style.transform = 'translateY(10px)';
            chatMessages.appendChild(newMsg);
            
            setTimeout(() => {
                newMsg.style.opacity = '1';
                newMsg.style.transform = 'translateY(0)';
                newMsg.style.transition = 'all 0.3s ease';
            }, 50);
            
            chatMessages.scrollTop = chatMessages.scrollHeight;
            messageIndex++;
            
            // Удаляем старые сообщения
            if (chatMessages.children.length > 6) {
                chatMessages.removeChild(chatMessages.children[0]);
            }
        }, 8000);
    }
}

// Анимация при скролле
const screensObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.screen-card, .design-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    screensObserver.observe(el);
});

// Добавляем случайные задержки для анимации
document.querySelectorAll('.screen-card').forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.05}s`;
});

// ========================================
// Features Section - Premium Bento Grid
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    initFeatures();
});

function initFeatures() {
    initCardInteractions();
    initTickerAnimation();
    initTypingAnimation();
    initChartAnimation();
}

// Карточки с интерактивом
function initCardInteractions() {
    const cards = document.querySelectorAll('.bento-card');
    const toast = document.getElementById('featureToast');
    
    cards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Не показываем тост если клик на внутренние элементы
            if (e.target.closest('.ticker-item')) return;
            if (e.target.closest('.chat-message')) return;
            
            const feature = this.dataset.feature;
            const featureNames = {
                'wallet': 'Умный кошелек',
                'broker': 'Брокерский терминал',
                'ai': 'AI Ассистент',
                'converter': 'Конвертер валют',
                'security': 'Безопасность',
                'analytics': 'Финансовая аналитика',
                'notifications': 'Push уведомления'
            };
            
            const message = featureNames[feature] || 'Эта функция';
            showFeatureToast(`✨ ${message} — премиум возможность`);
        });
    });
}

// Анимация тикера
function initTickerAnimation() {
    const tickerItems = document.querySelectorAll('.ticker-item');
    
    setInterval(() => {
        tickerItems.forEach(item => {
            const changeSpan = item.querySelector('.ticker-change');
            if (changeSpan) {
                const currentText = changeSpan.innerText;
                const value = parseFloat(currentText);
                if (!isNaN(value)) {
                    const delta = (Math.random() - 0.5) * 0.8;
                    const newValue = (value + delta).toFixed(2);
                    const isPositive = delta > 0;
                    
                    changeSpan.innerText = (isPositive ? '+' : '') + newValue + '%';
                    changeSpan.className = `ticker-change ${isPositive ? 'positive' : 'negative'}`;
                    
                    // Анимация
                    changeSpan.style.transform = 'scale(1.1)';
                    setTimeout(() => {
                        changeSpan.style.transform = 'scale(1)';
                    }, 200);
                }
            }
        });
    }, 3000);
}

// Анимация печатания в чате
function initTypingAnimation() {
    const typingIndicator = document.querySelector('.typing-indicator');
    if (!typingIndicator) return;
    
    const messages = [
        'Курс биткоина вырос на 3.2%',
        'Лучший курс USD/RUB сейчас 90.45',
        'Вы можете конвертировать в разделе Конвертер'
    ];
    
    let messageIndex = 0;
    
    setInterval(() => {
        const typingSpan = typingIndicator;
        typingSpan.style.opacity = '0.5';
        
        setTimeout(() => {
            const newMessage = messages[messageIndex % messages.length];
            typingSpan.innerText = newMessage;
            typingSpan.style.opacity = '1';
            messageIndex++;
            
            // Анимация появления
            typingSpan.style.transform = 'scale(1.02)';
            setTimeout(() => {
                typingSpan.style.transform = 'scale(1)';
            }, 200);
        }, 800);
    }, 5000);
}

// Анимация графика
function initChartAnimation() {
    const chartBars = document.querySelectorAll('.chart-bar');
    const chartContainer = document.querySelector('.chart-preview');
    
    if (!chartContainer) return;
    
    setInterval(() => {
        chartBars.forEach(bar => {
            const newHeight = Math.floor(Math.random() * 80) + 20;
            bar.style.height = newHeight + 'px';
        });
    }, 4000);
}

// Показ тоста
function showFeatureToast(message) {
    const toast = document.getElementById('featureToast');
    if (!toast) return;
    
    const messageSpan = toast.querySelector('.toast-message');
    if (messageSpan) {
        messageSpan.innerText = message;
    }
    
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

// Анимация при скролле
const featureObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.bento-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    featureObserver.observe(card);
});

// Статистика для кошелька (анимация чисел)
const statValues = document.querySelectorAll('.stat-value');
statValues.forEach(stat => {
    const targetText = stat.innerText;
    const targetNum = parseFloat(targetText.replace(/[^0-9.]/g, ''));
    if (!isNaN(targetNum)) {
        let current = 0;
        const increment = targetNum / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= targetNum) {
                stat.innerText = targetText;
                clearInterval(timer);
            } else {
                if (targetText.includes('k')) {
                    stat.innerText = current.toFixed(1) + 'k';
                } else {
                    stat.innerText = Math.floor(current);
                }
            }
        }, 30);
    }
});

// ========================================
// Overview Section - Premium Features
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    initOverviewFeatures();
});

function initOverviewFeatures() {
    initGlobalStatsCounter();
    initCardTooltips();
    initHero3DEffect();
    initCardHoverSound();
}

// Анимация счетчиков глобальной статистики
function initGlobalStatsCounter() {
    const statValues = document.querySelectorAll('.global-stat-value');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const target = parseInt(element.dataset.target);
                const suffix = element.dataset.suffix || '';
                
                if (!isNaN(target)) {
                    let current = 0;
                    const increment = target / 60;
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            element.innerText = target.toLocaleString() + suffix;
                            clearInterval(timer);
                        } else {
                            if (target > 1000) {
                                element.innerText = Math.floor(current).toLocaleString() + suffix;
                            } else if (target % 1 !== 0) {
                                element.innerText = current.toFixed(1) + suffix;
                            } else {
                                element.innerText = Math.floor(current) + suffix;
                            }
                        }
                    }, 25);
                }
                
                observer.unobserve(element);
            }
        });
    }, { threshold: 0.5 });
    
    statValues.forEach(stat => observer.observe(stat));
}

// Карточки с тултипами
function initCardTooltips() {
    const cards = document.querySelectorAll('.overview-card.premium');
    const tooltip = document.getElementById('cardTooltip');
    
    const cardMessages = {
        converter: 'Мгновенная конвертация 50+ валют',
        broker: 'Реальные котировки с бирж',
        ai: 'GPT-powered AI ассистент',
        security: 'Банковский уровень защиты'
    };
    
    cards.forEach(card => {
        const cardType = card.dataset.card;
        
        card.addEventListener('mouseenter', (e) => {
            if (tooltip && cardMessages[cardType]) {
                const tooltipText = tooltip.querySelector('.tooltip-text');
                if (tooltipText) {
                    tooltipText.innerText = cardMessages[cardType];
                }
                tooltip.style.left = e.clientX + 15 + 'px';
                tooltip.style.top = e.clientY - 40 + 'px';
                tooltip.classList.add('show');
            }
        });
        
        card.addEventListener('mousemove', (e) => {
            if (tooltip && tooltip.classList.contains('show')) {
                tooltip.style.left = e.clientX + 15 + 'px';
                tooltip.style.top = e.clientY - 40 + 'px';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            if (tooltip) {
                tooltip.classList.remove('show');
            }
        });
    });
}

// 3D эффект для hero карточки
function initHero3DEffect() {
    const heroCard = document.getElementById('heroCard');
    if (!heroCard) return;
    
    heroCard.addEventListener('mousemove', (e) => {
        const rect = heroCard.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        const inner = heroCard.querySelector('.hero-card-inner');
        if (inner) {
            inner.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        }
    });
    
    heroCard.addEventListener('mouseleave', () => {
        const inner = heroCard.querySelector('.hero-card-inner');
        if (inner) {
            inner.style.transform = 'rotateX(0) rotateY(0)';
        }
    });
}

// Звуковой эффект при наведении (опционально, имитация)
function initCardHoverSound() {
    const cards = document.querySelectorAll('.overview-card.premium');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Визуальная обратная связь без звука
            card.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
}

// Анимация прогресс-баров
function initProgressBars() {
    const progressBars = document.querySelectorAll('.progress-bar');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.style.width;
                bar.style.width = '0%';
                setTimeout(() => {
                    bar.style.width = width;
                }, 100);
                observer.unobserve(bar);
            }
        });
    }, { threshold: 0.5 });
    
    progressBars.forEach(bar => observer.observe(bar));
}

// Анимация при скролле
const overviewObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.overview-card.premium, .global-stat, .tech-partners').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    overviewObserver.observe(el);
});

// Добавляем случайные задержки для карточек
document.querySelectorAll('.overview-card.premium').forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.05}s`;
});

// Клик по карточке с уведомлением
const overviewCards = document.querySelectorAll('.overview-card.premium');
overviewCards.forEach(card => {
    card.addEventListener('click', () => {
        const cardType = card.dataset.card;
        const messages = {
            converter: '💱 Открыть конвертер валют?',
            broker: '📈 Перейти в брокерский кабинет?',
            ai: '🤖 Задать вопрос AI-ассистенту?',
            security: '🔒 Настроить безопасность?'
        };
        
        if (messages[cardType]) {
            // Имитация уведомления
            const notification = document.createElement('div');
            notification.className = 'card-notification';
            notification.innerHTML = `
                <span class="notif-icon">✨</span>
                <span>${messages[cardType]}</span>
            `;
            notification.style.cssText = `
                position: fixed;
                bottom: 30px;
                left: 50%;
                transform: translateX(-50%);
                background: linear-gradient(135deg, #1E2226, #13161C);
                border: 1px solid rgba(247, 166, 0, 0.3);
                border-radius: 60px;
                padding: 12px 24px;
                display: flex;
                align-items: center;
                gap: 10px;
                z-index: 1000;
                animation: fadeInUp 0.3s ease;
                font-size: 0.85rem;
            `;
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.style.opacity = '0';
                notification.style.transform = 'translateX(-50%) translateY(20px)';
                setTimeout(() => notification.remove(), 300);
            }, 2500);
        }
    });
});

// Запускаем прогресс-бары
initProgressBars();

// ========================================
// Hero Section - Premium Features
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    initHeroFeatures();
});

function initHeroFeatures() {
    initParticles();
    initTypingEffect();
    initParallaxEffect();
}

// Генерация частиц
function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 4 + 1;
        const duration = Math.random() * 15 + 10;
        const delay = Math.random() * 20;
        const left = Math.random() * 100;
        
        particle.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${left}%;
            animation-duration: ${duration}s;
            animation-delay: ${delay}s;
            opacity: ${Math.random() * 0.5 + 0.2};
        `;
        
        container.appendChild(particle);
    }
}

// Эффект печатания для заголовка
function initTypingEffect() {
    const titleLine = document.querySelector('.title-line');
    if (!titleLine) return;
    
    // Эффект мерцания курсора
    const style = document.createElement('style');
    style.textContent = `
        .hero-title {
            position: relative;
        }
        .hero-title::after {
            content: '';
            position: absolute;
            right: -10px;
            top: 50%;
            transform: translateY(-50%);
            width: 3px;
            height: 1.2em;
            background: var(--bybit-orange);
            animation: blink 1s step-end infinite;
        }
        @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

// Параллакс эффект для фона
function initParallaxEffect() {
    const hero = document.querySelector('.hero');
    const gradients = document.querySelectorAll('.bg-gradient-1, .bg-gradient-2, .bg-gradient-3');
    
    if (!hero) return;
    
    window.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        gradients.forEach((gradient, index) => {
            const speed = 20 + index * 10;
            const moveX = (x - 0.5) * speed;
            const moveY = (y - 0.5) * speed;
            gradient.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    });
}

// Анимация при скролле для заголовка
const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.hero-badge, .hero-title, .hero-subtitle, .hero-cta, .hero-platforms').forEach(el => {
    if (el) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        heroObserver.observe(el);
    }
});

// Эффект пульсации для кнопок при наведении
const ctaButtons = document.querySelectorAll('.cta-primary, .cta-secondary');
ctaButtons.forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        btn.style.transform = 'translateY(-3px)';
    });
    
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translateY(0)';
    });
});

// Клик по кнопке с эффектом загрузки
const ctaPrimary = document.querySelector('.cta-primary');
if (ctaPrimary) {
    ctaPrimary.addEventListener('click', (e) => {
        e.preventDefault();
        ctaPrimary.classList.add('loading');
        setTimeout(() => {
            ctaPrimary.classList.remove('loading');
            const target = document.getElementById('screens');
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }, 800);
    });
}

const ctaSecondary = document.querySelector('.cta-secondary');
if (ctaSecondary) {
    ctaSecondary.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.getElementById('architecture');
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// Анимация для бейджей при наведении
const badges = document.querySelectorAll('.platform-badge');
badges.forEach(badge => {
    badge.addEventListener('mouseenter', () => {
        badge.style.transform = 'translateY(-3px)';
    });
    badge.addEventListener('mouseleave', () => {
        badge.style.transform = 'translateY(0)';
    });
});

// ========================================
// Navigation - Premium Features
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
});

function initNavigation() {
    initScrollSpy();
    initMobileMenu();
    initNavbarScroll();
}

// Подсветка активного пункта при скролле
function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    function updateActiveLink() {
        const scrollPosition = window.scrollY + 150;
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink();
}

// Мобильное меню
function initMobileMenu() {
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!mobileBtn || !navMenu) return;
    
    mobileBtn.addEventListener('click', () => {
        mobileBtn.classList.toggle('active');
        navMenu.classList.toggle('open');
        
        // Блокировка скролла при открытом меню
        if (navMenu.classList.contains('open')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });
    
    // Закрытие меню при клике на ссылку
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('open')) {
                mobileBtn.classList.remove('active');
                navMenu.classList.remove('open');
                document.body.style.overflow = '';
            }
        });
    });
}

// Изменение стиля навбара при скролле
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Анимация для логотипа при наведении
const brandIcon = document.querySelector('.brand-icon');
if (brandIcon) {
    brandIcon.addEventListener('mouseenter', () => {
        brandIcon.style.transform = 'rotate(5deg) scale(1.05)';
        setTimeout(() => {
            brandIcon.style.transform = '';
        }, 300);
    });
}