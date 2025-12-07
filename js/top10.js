
    // 1. 데이터셋 정의
    const books = [
      { id: 1, rank: 1, title: '트렌드 코리아 2026', author: '김난도 외', publisher: '미래의창', category: '경제경영', description: '2026년 대한민국 소비트렌드를 전망하는 연례 베스트셀러.', trend: '9주 연속 1위', readers: '30~40대 직장인', hot: true, grad: 'grad-orange', price: '19,800원', rating: 4.8, cover: 'im/image/트렌드코리아.png' },
      { id: 2, rank: 2, title: '절창', author: '구병모', publisher: '문학동네', category: '한국소설', description: '오늘의작가상, 김유정문학상 수상 작가의 신작.', trend: '꾸준한 상승세', readers: '전 연령대', hot: true, grad: 'grad-rose', price: '16,200원', rating: 4.7, cover: 'im/image/절창.png' },
      { id: 3, rank: 3, title: '다크 심리학', author: '다크 사이드 프로젝트', publisher: '어센딩', category: '자기계발', description: '인간 심리의 어두운 면을 탐구하는 심리학 도서.', trend: '스테디셀러', readers: '20~30대', grad: 'grad-slate', price: '17,100원', rating: 4.5,cover: 'im/image/다크심리학.png' },
      { id: 4, rank: 4, title: '위버멘쉬', author: '프리드리히 니체', publisher: '떠오름', category: '인문', description: '니체의 명언을 현대적으로 재해석한 철학 입문서.', trend: '급상승', readers: '30대 독자 인기', grad: 'grad-violet', price: '15,300원', rating: 4.6, cover: 'im/image/위버멘쉬.png'},
      { id: 5, rank: 5, title: '모순', author: '양귀자', publisher: '쓰다', category: '한국소설', description: '세월이 지나도 약해지지 않는 소설의 힘.', trend: '장기 베스트', readers: '장원영 추천', grad: 'grad-emerald', price: '14,400원', rating: 4.9, cover: 'im/image/모순.png' },
      { id: 6, rank: 6, title: '손자병법', author: '손자', publisher: '현대지성', category: '인문', description: '인생의 지혜를 살피는 교양 인문서로 재조명.', trend: '상승세', readers: '전 연령대', grad: 'grad-amber', price: '13,500원', rating: 4.7, cover: 'im/image/손자병법.png' },
      { id: 7, rank: 7, title: '소년이 온다', author: '한강', publisher: '창비', category: '한국소설', description: '2024 노벨문학상 수상작. 5·18을 다룬 작품.', trend: '상반기 1위', readers: '전 연령대', award: '노벨문학상', grad: 'grad-blue', price: '14,400원', rating: 4.9, cover: 'im/image/소년이온다.png' },
      { id: 8, rank: 8, title: '사탄탱고', author: '크러스너호르커이 라슬로', publisher: '문학동네', category: '외국소설', description: '2024 노벨문학상 수상자의 대표작.', trend: '노벨상 효과', readers: '20~30대', award: '노벨문학상', grad: 'grad-purple', price: '18,000원', rating: 4.6, cover: 'im/image/사탄탱고.png' },
      { id: 9, rank: 9, title: '급류', author: '정대건', publisher: '민음사', category: '한국소설', description: '1020세대 사이 역주행한 성장 소설.', trend: '역주행', readers: '10~20대', grad: 'grad-cyan', price: '15,300원', rating: 4.5, cover: 'im/image/급류.png' },
      { id: 10, rank: 10, title: '채식주의자', author: '한강', publisher: '창비', category: '한국소설', description: '2016년 맨부커상 인터내셔널 부문 수상작.', trend: '스테디셀러', readers: '전 연령대', award: '맨부커상', grad: 'grad-green', price: '13,500원', rating: 4.8, cover: 'im/image/채식주의자.png' }
    ];
    
    const categories = ['전체', '한국소설', '외국소설', '경제경영', '인문', '자기계발'];
    let selectedCategory = '전체';

    // 2. 렌더링 로직 (Top 10 페이지)
    function renderTop10() {
      renderFilters();
      renderTop5();
      renderBookList();
    }

    function renderFilters() {
      document.getElementById('filterBtns').innerHTML = categories.map(cat =>
        `<button class="filter-btn ${selectedCategory === cat ? 'active' : ''}" onclick="filterTop10('${cat}')">${cat}</button>`).join('');
    }
    
    function filterTop10(cat) { 
      selectedCategory = cat; 
      renderTop10(); 
    }

    function getRankClass(rank) {
      if (rank === 1) return 'rank-1';
      if (rank === 2) return 'rank-2';
      if (rank === 3) return 'rank-3';
      return 'rank-other';
    }

   function goDetail(bookTitle) {
      if (bookTitle === '트렌드 코리아 2026') {
        window.location.href = "detailpage.html"; // detailpage.html로 수정됨
        } else {
            alert("상세 페이지 준비 중입니다."); 
        }
    }

    
    function createTopCard(book) {
      // 독립 페이지이므로 상세페이지 이동 기능은 제거하거나 빈 함수로 처리
      return `
        <div class="top-card" onclick="goDetail('${book.title}')" style="cursor: ${book.title === '트렌드 코리아 2026' ? 'pointer' : 'default'}">
          <div class="top-card-cover">
            <div class="top-cover" style="background-image:url('${book.cover}')"><i data-lucide="book-open" style="width:1.5rem;height:1.5rem;opacity:0.8"></i><p>${book.publisher}</p></div>
            <div class="rank-badge ${getRankClass(book.rank)}">${book.rank}</div>${book.hot ? '<div class="hot-badge">HOT</div>' : ''}
          </div>
          <h4>${book.title}</h4><p class="author">${book.author}</p>
          <div class="trend"><i data-lucide="trending-up" style="width:0.75rem;height:0.75rem"></i><span>${book.trend}</span></div>
          ${book.award ? `<div class="award-tag"><span><i data-lucide="award" style="width:0.75rem;height:0.75rem"></i>${book.award}</span></div>` : ''}
        </div>`;
    }

    function renderTop5() {
      const filtered = selectedCategory === '전체' ? books : books.filter(b => b.category === selectedCategory);
      const isAll = selectedCategory === '전체';
      const topCount = isAll ? 10 : Math.min(5, filtered.length);
      const topBooks = filtered.slice(0, topCount);
      
      document.getElementById('hallTitle').textContent = isAll 
        ? '이번 주 가장 사랑받은 책 TOP 10' 
        : `${selectedCategory} 분야 TOP ${topCount}`;
      
      const gridEl = document.getElementById('top5Grid');
      if (isAll) {
        gridEl.style.gridTemplateColumns = 'repeat(5, 1fr)';
        const row1 = topBooks.slice(0, 5);
        const row2 = topBooks.slice(5, 10);
        let html = row1.map(book => createTopCard(book)).join('');
        if (row2.length > 0) html += `<div class="hall-row2">${row2.map(b => createTopCard(b)).join('')}</div>`;
        gridEl.innerHTML = html;
      } else {
        gridEl.style.gridTemplateColumns = `repeat(${Math.min(topCount, 5)}, 1fr)`;
        gridEl.innerHTML = topBooks.map(book => createTopCard(book)).join('');
      }
      lucide.createIcons();
    }

    function renderBookList() {
      const filtered = selectedCategory === '전체' ? books : books.filter(b => b.category === selectedCategory);
      const dividerEl = document.getElementById('top10Divider');
      const bookListEl = document.getElementById('bookList');
      
      if (selectedCategory === '전체') {
        dividerEl.style.display = 'none';
        bookListEl.innerHTML = '';
        return;
      }
      
      const rest = filtered.slice(5);
      if (rest.length === 0) {
        dividerEl.style.display = 'none';
        bookListEl.innerHTML = '';
        return;
      }
      
      dividerEl.style.display = 'flex';
      dividerEl.querySelector('span').textContent = `6위 ~ ${5 + rest.length}위`;
      
      bookListEl.innerHTML = rest.map(book => `
        <div class="list-item" onclick="goDetail()">
          <div class="list-cover">
            <div class="top-cover" style="background-image:url('${book.cover}')"><i data-lucide="book-open" style="width:1.25rem;height:1.25rem;opacity:0.8"></i><p>${book.publisher}</p></div>
            <div class="rank-badge rank-other">${book.rank}</div>
          </div>
          <div class="list-content">
            <div class="list-header"><div><h4>${book.title}${book.award ? `<span class="award-tag"><span><i data-lucide="award" style="width:0.75rem;height:0.75rem"></i>${book.award}</span></span>` : ''}</h4><p class="meta">${book.author} · ${book.publisher}</p></div><span class="cat-tag">${book.category}</span></div>
            <p class="desc">${book.description}</p>
            <div class="list-tags"><span class="trend"><i data-lucide="trending-up" style="width:0.75rem;height:0.75rem"></i>${book.trend}</span><span class="readers"><i data-lucide="users" style="width:0.75rem;height:0.75rem"></i>${book.readers}</span></div>
          </div>
          <i data-lucide="chevron-right" class="chevron" style="width:1.25rem;height:1.25rem"></i>
        </div>`).join('');
      lucide.createIcons();
    }

    // 초기화 실행
    renderTop10();
    lucide.createIcons();
