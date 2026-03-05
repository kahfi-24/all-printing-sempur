/**
 * =====================================================
 * ALL PRINTING SEMPUR - Marketplace Template Desain
 * Main JavaScript File - Connect to Server API
 * =====================================================
 */

// =====================================================
// API Configuration
// =====================================================
const API_BASE_URL = 'http://localhost:3000/api';

// =====================================================
// Design Templates Data (Default - will be loaded from server)
// =====================================================
let designTemplates = [
    {
        id: 1,
        title: "Banner Promo Grand Opening",
        category: "banner",
        categoryLabel: "Banner / Spanduk",
        description: "Template banner promo grand opening toko dengan desain modern dan menarik.",
        image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&h=400&fit=crop",
        format: ["CDR", "PSD"],
        downloads: 1250,
        date: "2024-01-15"
    },
    {
        id: 2,
        title: "Kartu Nama Minimalis Elegan",
        category: "kartu-nama",
        categoryLabel: "Kartu Nama",
        description: "Kartu nama desain minimalis elegan cocok untuk profesional.",
        image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=600&h=400&fit=crop",
        format: ["CDR", "PSD"],
        downloads: 980,
        date: "2024-01-14"
    },
    {
        id: 3,
        title: "ID Card Karyawan Perusahaan",
        category: "id-card",
        categoryLabel: "ID Card",
        description: "Template ID card karyawan dengan desain profesional.",
        image: "https://images.unsplash.com/photo-1569982175971-d92b01cf8694?w=600&h=400&fit=crop",
        format: ["CDR", "PSD"],
        downloads: 756,
        date: "2024-01-13"
    },
    {
        id: 4,
        title: "Papan Nama Meeting Room",
        category: "papan-nama",
        categoryLabel: "Papan Nama",
        description: "Papan nama ruang meeting desain modern.",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop",
        format: ["CDR", "PSD"],
        downloads: 432,
        date: "2024-01-12"
    },
    {
        id: 5,
        title: "Sertifikat Penghargaan",
        category: "sertifikat",
        categoryLabel: "Sertifikat",
        description: "Template sertifikat penghargaan premium dengan desain elegan.",
        image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=400&fit=crop",
        format: ["CDR", "PSD"],
        downloads: 890,
        date: "2024-01-11"
    },
    {
        id: 6,
        title: "Stempel Toko Resmi",
        category: "stempel",
        categoryLabel: "Stempel",
        description: "Desain stempel toko resmi dengan bentuk klasik dan modern.",
        image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=600&h=400&fit=crop",
        format: ["CDR", "PSD"],
        downloads: 567,
        date: "2024-01-10"
    },
    {
        id: 7,
        title: "Stiker Motor Racing",
        category: "stiker",
        categoryLabel: "Stiker",
        description: "Koleksi stiker motor racing desain sporty.",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
        format: ["CDR", "PSD"],
        downloads: 1100,
        date: "2024-01-09"
    },
    {
        id: 8,
        title: "Undangan Pernikahan Modern",
        category: "undangan",
        categoryLabel: "Undangan",
        description: "Undangan pernikahan desain modern elegan.",
        image: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600&h=400&fit=crop",
        format: ["CDR", "PSD"],
        downloads: 2100,
        date: "2024-01-08"
    },
    {
        id: 9,
        title: "Banner Makanan Sehat",
        category: "banner",
        categoryLabel: "Banner / Spanduk",
        description: "Banner promo makanan sehat dan organik.",
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop",
        format: ["CDR", "PSD"],
        downloads: 678,
        date: "2024-01-07"
    },
    {
        id: 10,
        title: "Kartu Nama Creative Studio",
        category: "kartu-nama",
        categoryLabel: "Kartu Nama",
        description: "Kartu nama untuk studio kreatif dan freelancer.",
        image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&h=400&fit=crop",
        format: ["CDR", "PSD"],
        downloads: 543,
        date: "2024-01-06"
    },
    {
        id: 11,
        title: "Undangan Ulang Tahun",
        category: "undangan",
        categoryLabel: "Undangan",
        description: "Undangan ulang tahun colorful dan fun.",
        image: "https://images.unsplash.com/photo-1530103862676-de3c9a59af38?w=600&h=400&fit=crop",
        format: ["CDR", "PSD"],
        downloads: 1567,
        date: "2024-01-05"
    },
    {
        id: 12,
        title: "Spanduk Diskon Besar",
        category: "banner",
        categoryLabel: "Banner / Spanduk",
        description: "Spanduk diskon besar-besaran dengan desain eye-catching.",
        image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=600&h=400&fit=crop",
        format: ["CDR", "PSD"],
        downloads: 1890,
        date: "2024-01-04"
    }
];

// =====================================================
// DOM Elements
// =====================================================
const galleryGrid = document.getElementById('galleryGrid');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const categoryFilters = document.getElementById('categoryFilters');
const categoryBtns = document.querySelectorAll('.category-btn');
const resultsCount = document.getElementById('resultsCount');
const noResults = document.getElementById('noResults');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const sortSelect = document.getElementById('sortSelect');
const modal = document.getElementById('previewModal');
const modalClose = document.getElementById('modalClose');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalCategory = document.getElementById('modalCategory');
const modalDescription = document.getElementById('modalDescription');
const modalDownloadCdr = document.getElementById('modalDownloadCdr');
const modalDownloadPsd = document.getElementById('modalDownloadPsd');
const scrollToTop = document.getElementById('scrollToTop');
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');
const header = document.getElementById('header');

// =====================================================
// State Variables
// =====================================================
let currentCategory = 'all';
let searchQuery = '';
let currentSort = 'newest';
let visibleTemplates = 12;
let filteredTemplates = [...designTemplates];

// =====================================================
// API Functions
// =====================================================

// Fetch templates from server
async function fetchTemplates() {
    try {
        const response = await fetch(`${API_BASE_URL}/templates`);
        if (response.ok) {
            const serverTemplates = await response.json();
            if (serverTemplates.length > 0) {
                // Combine server templates with default templates
                designTemplates = [...designTemplates, ...serverTemplates];
            }
        }
    } catch (error) {
        console.log('Server not running, loading from localStorage');
    }
    
    // Also check localStorage
    loadFromLocalStorage();
    renderTemplates();
}

// Load from localStorage
function loadFromLocalStorage() {
    const localTemplates = JSON.parse(localStorage.getItem('templates') || '[]');
    if (localTemplates.length > 0) {
        designTemplates = [...designTemplates, ...localTemplates];
    }
}

// Upload template to server
async function uploadTemplate(formData) {
    try {
        const response = await fetch(`${API_BASE_URL}/upload`, {
            method: 'POST',
            body: formData
        });
        if (response.ok) {
            const result = await response.json();
            console.log('Upload successful:', result);
            return true;
        }
    } catch (error) {
        console.log('Server not running, upload failed');
    }
    return false;
}

// =====================================================
// Initialize
// =====================================================
document.addEventListener('DOMContentLoaded', async () => {
    await fetchTemplates();
    setupEventListeners();
    setupLazyLoading();
    setupScrollEffects();
});

// =====================================================
// Render Templates
// =====================================================
function renderTemplates() {
    // Filter templates
    filteredTemplates = filterTemplates(designTemplates, currentCategory, searchQuery);
    
    // Sort templates
    filteredTemplates = sortTemplates(filteredTemplates, currentSort);
    
    // Limit visible templates
    const templatesToShow = filteredTemplates.slice(0, visibleTemplates);
    
    // Update results count
    resultsCount.textContent = `Menampilkan ${templatesToShow.length} dari ${filteredTemplates.length} template`;
    
    // Show/hide no results message
    if (filteredTemplates.length === 0) {
        noResults.style.display = 'block';
        galleryGrid.innerHTML = '';
    } else {
        noResults.style.display = 'none';
        
        // Clear and render
        galleryGrid.innerHTML = '';
        templatesToShow.forEach((template, index) => {
            const card = createTemplateCard(template, index);
            galleryGrid.appendChild(card);
        });
        
        // Setup lazy loading for new images
        setupLazyLoading();
    }
    
    // Show/hide load more button
    loadMoreBtn.style.display = filteredTemplates.length > visibleTemplates ? 'block' : 'none';
}

// =====================================================
// Create Template Card
// =====================================================
function createTemplateCard(template, index) {
    const card = document.createElement('div');
    card.className = 'design-card';
    card.style.animationDelay = `${index * 0.1}s`;
    
    // Check if image is from server uploads
    const imageUrl = template.image && template.image.startsWith('http') 
        ? template.image 
        : (template.image ? `uploads/images/${template.image}` : template.image);
    
    card.innerHTML = `
        <div class="card-image">
            <img src="${template.image}" alt="${template.title}" loading="lazy">
            <span class="card-category">${template.categoryLabel}</span>
            <div class="card-overlay">
                <button class="preview-btn" data-id="${template.id}">
                    <i class="fas fa-eye"></i> Lihat Preview
                </button>
            </div>
        </div>
        <div class="card-content">
            <h3 class="card-title">${template.title}</h3>
            <div class="card-meta">
                <div class="card-format">
                    ${template.format.map(f => `<span class="format-badge">${f}</span>`).join('')}
                </div>
                <div class="card-download">
                    <a href="${template.file ? 'uploads/files/' + template.file : '#'}" class="download-btn-small" title="Download" download>
                        <i class="fas fa-file-download"></i>
                    </a>
                </div>
            </div>
        </div>
    `;
    
    // Add click event for preview
    card.addEventListener('click', (e) => {
        if (!e.target.closest('.download-btn-small')) {
            openModal(template);
        }
    });
    
    return card;
}

// =====================================================
// Filter Templates
// =====================================================
function filterTemplates(templates, category, query) {
    return templates.filter(template => {
        const matchesCategory = category === 'all' || template.category === category;
        const matchesQuery = template.title.toLowerCase().includes(query.toLowerCase()) ||
                           (template.description && template.description.toLowerCase().includes(query.toLowerCase())) ||
                           template.categoryLabel.toLowerCase().includes(query.toLowerCase());
        return matchesCategory && matchesQuery;
    });
}

// =====================================================
// Sort Templates
// =====================================================
function sortTemplates(templates, sortType) {
    const sorted = [...templates];
    switch(sortType) {
        case 'newest':
            return sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
        case 'oldest':
            return sorted.sort((a, b) => new Date(a.date) - new Date(b.date));
        case 'az':
            return sorted.sort((a, b) => a.title.localeCompare(b.title));
        case 'za':
            return sorted.sort((a, b) => b.title.localeCompare(a.title));
        default:
            return sorted;
    }
}

// =====================================================
// Modal Functions
// =====================================================
function openModal(template) {
    modalImage.src = template.image;
    modalImage.alt = template.title;
    modalTitle.textContent = template.title;
    modalCategory.textContent = template.categoryLabel || template.category;
    modalDescription.textContent = template.description || 'Deskripsi tidak tersedia';
    
    // Update download links
    if (template.file) {
        modalDownloadCdr.href = `uploads/files/${template.file}`;
        modalDownloadPsd.style.display = 'none';
    } else {
        modalDownloadCdr.href = `desain/${template.id}-design.cdr`;
        modalDownloadPsd.href = `desain/${template.id}-design.psd`;
        modalDownloadPsd.style.display = 'flex';
    }
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// =====================================================// =====================================================

// Download Function
function downloadFile(templateId, format) {
    event.preventDefault();
    const template = designTemplates.find(t => t.id == templateId);
    if (template) {
        alert(`Mulai download ${template.title} format ${format.toUpperCase()}...`);
    }
}

// =====================================================
// Event Listeners
// =====================================================
function setupEventListeners() {
    // Search
    searchBtn.addEventListener('click', () => {
        searchQuery = searchInput.value.trim();
        visibleTemplates = 12;
        renderTemplates();
    });
    
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchQuery = searchInput.value.trim();
            visibleTemplates = 12;
            renderTemplates();
        }
    });
    
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchInput.debounceTimer);
        searchInput.debounceTimer = setTimeout(() => {
            searchQuery = e.target.value.trim();
            visibleTemplates = 12;
            renderTemplates();
        }, 300);
    });
    
    // Category Filters
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            visibleTemplates = 12;
            renderTemplates();
        });
    });
    
    // Sort
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderTemplates();
    });
    
    // Load More
    loadMoreBtn.addEventListener('click', () => {
        visibleTemplates += 12;
        renderTemplates();
    });
    
    // Modal
    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Keyboard events
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
    
    // Mobile Menu Toggle
    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// =====================================================
// Lazy Loading
// =====================================================
function setupLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px 0px',
        threshold: 0.01
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// =====================================================
// Scroll Effects
// =====================================================
function setupScrollEffects() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollToTop.classList.add('visible');
        } else {
            scrollToTop.classList.remove('visible');
        }
        
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    scrollToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// =====================================================
// Smooth Scroll for Navigation
// =====================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '#home') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    });
});

// =====================================================
// Mobile Menu Dropdown Toggle
// =====================================================
document.querySelectorAll('.dropdown > .nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            e.preventDefault();
            const dropdown = link.parentElement;
            dropdown.classList.toggle('active');
        }
    });
});

// =====================================================
// Utility: Add New Template
// =====================================================
function addNewTemplate(templateData) {
    const newTemplate = {
        id: designTemplates.length + 1,
        ...templateData
    };
    designTemplates.push(newTemplate);
    renderTemplates();
}

// =====================================================
// Export for Global Access
// =====================================================
window.openModal = openModal;
window.closeModal = closeModal;
window.downloadFile = downloadFile;
window.addNewTemplate = addNewTemplate;

