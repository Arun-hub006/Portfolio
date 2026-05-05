document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenu && navLinks) {
        mobileMenu.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close mobile menu when a link is clicked
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // Scroll Animation (Intersection Observer)
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    fadeElements.forEach(element => {
        appearOnScroll.observe(element);
    });

    // Navbar background change on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 15, 0.95)';
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
        } else {
            navbar.style.background = 'rgba(10, 10, 15, 0.8)';
            navbar.style.boxShadow = 'none';
        }
    });
});

// Modal Logic for Certificates
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImg");
const modalPdf = document.getElementById("modalPdf");
const modalDownload = document.getElementById("modalDownload");
const modalTabs = document.getElementById("modalTabs");
const captionText = document.getElementById("caption");
const closeBtn = document.getElementsByClassName("close")[0];

let currentFiles = [];
let currentTitles = [];

function openModal(fileSrc, title1, title2) {
    if (modal) {
        modal.style.display = "block";
        modalTabs.style.display = "none"; // Hide tabs for single items
        
        let actualTitle = title2 ? title2 : title1;
        setModalContent(fileSrc, actualTitle);
    }
}

function openCertGallery(files, titles) {
    if (modal) {
        modal.style.display = "block";
        modalTabs.style.display = "flex";
        currentFiles = files;
        currentTitles = titles;
        
        // Generate Tabs
        modalTabs.innerHTML = "";
        files.forEach((file, index) => {
            const btn = document.createElement("button");
            btn.innerText = titles[index].split(' ')[2] || titles[index]; // Use shorter name if possible
            btn.className = "btn btn-secondary small-btn";
            btn.onclick = () => setModalContent(file, titles[index]);
            modalTabs.appendChild(btn);
        });

        // Set initial content to first file
        setModalContent(files[0], titles[0]);
    }
}

function setModalContent(fileSrc, title) {
    captionText.innerHTML = title;
    
    if (modalDownload) {
        modalDownload.href = fileSrc;
    }

    modalImg.style.display = "none";
    modalPdf.style.display = "none";

    if (fileSrc.toLowerCase().endsWith('.pdf')) {
        modalPdf.src = fileSrc;
        modalPdf.style.display = "block";
    } else {
        modalImg.src = fileSrc;
        modalImg.style.display = "block";
    }
}

if (closeBtn) {
    closeBtn.onclick = function() {
        modal.style.display = "none";
        if(modalPdf) modalPdf.src = "";
    }
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
        if(modalPdf) modalPdf.src = "";
    }
}
