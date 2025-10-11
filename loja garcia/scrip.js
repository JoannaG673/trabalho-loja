
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({
        behavior: 'smooth'
    });
}


class CommentSystem {
    constructor() {
        this.comments = JSON.parse(localStorage.getItem('lojaComments')) || [];
        this.currentRating = 0;
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.displayComments();
    }
    
    setupEventListeners() {
  
        document.querySelectorAll('.star').forEach(star => {
            star.addEventListener('click', () => {
                this.currentRating = parseInt(star.dataset.rating);
                this.updateStars();
            });
        });
        
     
        document.getElementById('commentForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addComment();
        });
    }
    
    updateStars() {
        document.querySelectorAll('.star').forEach((star, index) => {
            if (index < this.currentRating) {
                star.textContent = '★';
                star.classList.add('active');
            } else {
                star.textContent = '☆';
                star.classList.remove('active');
            }
        });
    }
    
    addComment() {
        const name = document.getElementById('clientName').value.trim();
        const comment = document.getElementById('clientComment').value.trim();
        
        if (!name || !comment || this.currentRating === 0) {
            alert('Por favor, preencha todos os campos e dê uma avaliação!');
            return;
        }
        
        const newComment = {
            id: Date.now(),
            name: name,
            comment: comment,
            rating: this.currentRating,
            date: new Date().toLocaleDateString('pt-BR')
        };
        
        this.comments.unshift(newComment);
        this.saveComments();
        this.displayComments();
        
   
        document.getElementById('commentForm').reset();
        this.currentRating = 0;
        this.updateStars();
        
        alert('Comentário enviado com sucesso! Obrigada! 💖');
    }
    
    saveComments() {
        localStorage.setItem('lojaComments', JSON.stringify(this.comments));
    }
    
    displayComments() {
        const container = document.getElementById('commentsDisplay');
        
        if (this.comments.length === 0) {
            container.innerHTML = '<p>Seja o primeiro a comentar! 😊</p>';
            return;
        }
        
        container.innerHTML = this.comments.map(comment => `
            <div class="comment-item">
                <div class="comment-header">
                    <span class="client-name">${comment.name}</span>
                    <span class="comment-date">${comment.date}</span>
                </div>
                <div class="comment-rating">
                    ${'★'.repeat(comment.rating)}${'☆'.repeat(5 - comment.rating)}
                </div>
                <p class="comment-text">"${comment.comment}"</p>
            </div>
        `).join('');
    }
}


document.addEventListener('DOMContentLoaded', function() {
    new CommentSystem();
    

    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-menu a');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });
    
    const heroText = document.querySelector('.hero-text h2');
    const originalText = heroText.innerHTML;
    heroText.innerHTML = '';
    
    let i = 0;
    function typeWriter() {
        if (i < originalText.length) {
            heroText.innerHTML += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    }
    
  
    setTimeout(typeWriter, 1000);
});


if (!localStorage.getItem('visitCount')) {
    localStorage.setItem('visitCount', '0');
}
let visitCount = parseInt(localStorage.getItem('visitCount'));
visitCount++;
localStorage.setItem('visitCount', visitCount.toString());

console.log(🌸 Bem-vinda à loja da Joanna! Visita número: ${visitCount})