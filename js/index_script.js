// 데이터 정의 (메인 페이지용)
// [이미지 관련 주석 3] 'img' 속성에 실제 책 표지 이미지의 URL을 넣으세요.
const books = [
  { id: 1, rank: 1, title: '트렌드 코리아 2026', author: '김난도 외', publisher: '미래의창', category: '경제경영', img: './im/images/book1.png', price: '19,800원', rating: '⭐️ 4.8', hot: true },
  { id: 2, rank: 2, title: '절창', author: '구병모', publisher: '문학동네', category: '한국소설', img: './im/images/book2.png', price: '16,200원', rating: '⭐️ 4.7', hot: true },
  { id: 3, rank: 3, title: '다크 심리학', author: '다크 사이드 프로젝트', publisher: '어센딩', category: '자기계발', img: './im/images/book3.png', price: '17,100 원', rating: '⭐️4.5' },
  { id: 4, rank: 4, title: '위버멘쉬', author: '프리드리히 니체', publisher: '떠오름', category: '인문', img: './im/images/book4.png', price: '15,300원', rating: '⭐️ 4.6' },
  { id: 5, rank: 5, title: '모순', author: '양귀자', publisher: '쓰다', category: '한국소설', img: './im/images/book5.png', price: '14,400원', rating: '⭐️ 4.9' },
  { id: 6, rank: 6, title: '손자병법', author: '손자', publisher: '현대지성', category: '인문', img: './im/images/book6.png', price: '13,500원', rating: '⭐️ 4.7' },
  { id: 7, rank: 7, title: '소년이 온다', author: '한강', publisher: '창비', category: '한국소설', img: './im/images/book7.png', price: '14,400원', rating: '⭐️ 4.9' },
  { id: 8, rank: 8, title: '사탄탱고', author: '크러스너호르커이 라슬로', publisher: '문학동네', category: '외국소설', img: './im/images/book8.png', price: '18,000원', rating: '⭐️ 4.6' },
  { id: 9, rank: 9, title: '급류', author: '정대건', publisher: '민음사', category: '한국소설', img: './im/images/book9.png', price: '15,300원', rating: '⭐️ 4.5' },
  { id: 10, rank: 10, title: '채식주의자', author: '한강', publisher: '창비', category: '한국소설', img: './im/images/book10.png', price: '13,500원', rating: '⭐️ 4.8' }
];

const categories = ['전체', '한국소설', '외국소설', '경제경영', '인문', '자기계발'];
let selectedCategory = '전체';
let currentSlide = 0;
const totalSlides = 3;

// 캐러셀 로직
function updateCarousel() {
  document.getElementById('carousel').style.transform = `translateX(-${currentSlide * 100}%)`;
  document.querySelectorAll('.carousel-dot').forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));
}
function nextSlide() { currentSlide = (currentSlide + 1) % totalSlides; updateCarousel(); }
function prevSlide() { currentSlide = (currentSlide - 1 + totalSlides) % totalSlides; updateCarousel(); }
function goToSlide(i) { currentSlide = i; updateCarousel(); }

function renderCarouselNav() {
  document.getElementById('carouselNav').innerHTML = Array.from({length: totalSlides}, (_, i) => 
    `<div class="carousel-dot ${i === 0 ? 'active' : ''}" onclick="goToSlide(${i})"></div>`).join('');
}

// 메인 페이지 렌더링 로직
function renderCategoryTabs() {
  document.getElementById('categoryTabs').innerHTML = categories.map(cat =>
    `<div class="cat-tab ${selectedCategory === cat ? 'active' : ''}" onclick="selectCategory('${cat}')">${cat}</div>`).join('');
}

function selectCategory(cat) { 
  selectedCategory = cat; 
  renderCategoryTabs(); 
  renderBestGrid(); 
}

function renderBestGrid() {
  const filtered = selectedCategory === '전체' ? books : books.filter(b => b.category === selectedCategory);
  
  document.getElementById('bestGrid').innerHTML = filtered.map(book => `
    <div class="book-card">
      <div class="book-cover">
        <div class="book-cover-img">
          <img src="${book.img}" alt="${book.title} 표지">
        </div>
        <div class="book-rank">${book.rank}</div>${book.hot ? '<div class="book-badge">HOT</div>' : ''}
      </div>
      <div class="book-info"><h3>${book.title}</h3><p class="author">${book.author}</p><p class="price">${book.price}</p><div class="rating"><i data-lucide="star" style="width:0.75rem;height:0.75rem;fill:#f59e0b"></i> ${book.rating}</div></div>
    </div>`).join('');
  lucide.createIcons();
}

// 초기화
lucide.createIcons();
renderCarouselNav();
renderCategoryTabs();
renderBestGrid();
setInterval(nextSlide, 5000);