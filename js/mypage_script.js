  // 1. 데이터 정의
  let userData = { name: '김독서', email: 'booklover@email.com', avatar: '📚', level: '골드 리더 Lv.12', bio: '책과 함께하는 일상'};

  const avatars = ['📚', '📖', '🦉', '🌟', '🎓', '🧠', '💡', '🌈'];
  let selectedAvatar = '📚';

  const likedBooks = [
    { id: 1, title: '트렌드 코리아 2026', author: '김난도 외', img: 'im/bookcover/트렌드코리아.png' },
    { id: 2, title: '절창', author: '구병모', img: 'im/bookcover/절창.png' },
    { id: 3, title: '소년이 온다', author: '한강', img: 'im/bookcover/소년이온다.png' },
    { id: 4, title: '위버멘쉬', author: '니체', img: 'im/bookcover/위버멘쉬.png' },
    { id: 5, title: '모순', author: '양귀자', img: 'im/bookcover/모순.png' },
    { id: 6, title: '다크 심리학', author: '다크 사이드', img: 'im/bookcover/다크심리학.png' },
    { id: 7, title: '손자병법', author: '손자', img: 'im/bookcover/손자병법.png' },
    { id: 8, title: '급류', author: '정대건', img: 'im/bookcover/급류.png' }
  ];

  let reviews = [
    { id: 1, bookTitle: '트렌드 코리아 2026', author: '김난도 외', rating: 5, text: 'AI 시대를 살아가는 우리에게 정말 필요한 인사이트가 가득합니다.', date: '2025.11.28', img: 'im/bookcover/트렌드코리아.png' },
    { id: 2, bookTitle: '소년이 온다', author: '한강', rating: 5, text: '노벨문학상 수상작답게 깊은 감동을 주는 작품입니다.', date: '2025.11.20', img: 'im/bookcover/소년이온다.png' },
    { id: 3, bookTitle: '절창', author: '구병모', rating: 4, text: '구병모 작가 특유의 서늘한 문체가 돋보이는 작품.', date: '2025.11.15', img: 'im/bookcover/절창.png' },
    { id: 4, bookTitle: '위버멘쉬', author: '니체', rating: 4, text: '니체 철학을 현대적으로 재해석한 좋은 입문서.', date: '2025.11.10', img: 'im/bookcover/위버멘쉬.png' },
    { id: 5, bookTitle: '모순', author: '양귀자', rating: 5, text: '오래된 책이지만 여전히 울림이 있습니다.', date: '2025.11.05', img: 'im/bookcover/모순.png' }
  ];

  let currentReviewSort = 'all';

  // 2. 렌더링 및 기능 로직
  function renderMyPage() {
    renderLikedBooks();
    renderReviewList();
  }

  function renderLikedBooks() {
    const container = document.getElementById('likedBooks');
    container.innerHTML = likedBooks
      .map(book => `
        <div class="book-item">
          <div class="mypage-book-cover">
            <img src="${book.img}" alt="${book.title}" class="book-img" />
            <div class="like-badge">❤️</div>
          </div>
          <p class="mypage-book-title">${book.title}</p>
          <p class="mypage-book-author">${book.author}</p>
        </div>
      `)
      .join('');
    document.getElementById('statLikes').textContent = likedBooks.length;
    lucide.createIcons();
  }

  function renderReviewList() {
    const container = document.getElementById('reviewList');
    let sorted = [...reviews];

    if (currentReviewSort === 'recent') {
      sorted.sort(
        (a, b) =>
          new Date(b.date.replace(/\./g, '-')) -
          new Date(a.date.replace(/\./g, '-'))
      );
    } else if (currentReviewSort === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating);
    }

    container.innerHTML = sorted
      .map(
        r => `
        <div class="review-item">
          <div class="review-cover">
            <img src="${r.img}" alt="${r.bookTitle}" class="review-book-img" />
          </div>
          <div class="review-content">
            <div class="review-header">
              <div>
                <p class="review-book-title">${r.bookTitle}</p>
                <p class="review-book-author">${r.author}</p>
              </div>
              <div class="review-rating">
                <span class="stars">${'★'.repeat(r.rating)}${'☆'.repeat(
          5 - r.rating
        )}</span>
                <span class="rating-num">${r.rating}.0</span>
              </div>
            </div>
            <p class="review-text">${r.text}</p>
            <p class="review-date">${r.date}</p>
          </div>
        </div>
      `
      )
      .join('');

    document.getElementById('statReviews').textContent = reviews.length;
  }

  function switchReviewTab(el, sort) {
    currentReviewSort = sort;
    document.querySelectorAll('.mypage-tab').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
    renderReviewList();
  }

  // 3. 모달 및 프로필 수정 로직
  function renderAvatarSelect() {
    document.getElementById('avatarSelect').innerHTML = avatars
      .map(
        a =>
          `<div class="avatar-option ${a === selectedAvatar ? 'selected' : ''}" onclick="selectAvatar('${a}')">${a}</div>`
      )
      .join('');
  }

  function selectAvatar(a) {
    selectedAvatar = a;
    renderAvatarSelect();
  }

  function openModal() {
    document.getElementById('editModal').classList.add('active');
    document.getElementById('editName').value = userData.name;
    document.getElementById('editEmail').value = userData.email;
    document.getElementById('editBio').value = userData.bio || '';
    selectedAvatar = userData.avatar;
    renderAvatarSelect();
  }

  function closeModal() {
    document.getElementById('editModal').classList.remove('active');
  }

  function saveProfile() {
    userData.name = document.getElementById('editName').value || userData.name;
    userData.email = document.getElementById('editEmail').value || userData.email;
    userData.bio = document.getElementById('editBio').value;
    userData.avatar = selectedAvatar;

    document.getElementById('profileName').textContent = userData.name;
    document.getElementById('profileEmail').textContent = userData.email;
    document.getElementById('profileAvatar').textContent = userData.avatar;

    closeModal();
    alert('프로필이 저장되었습니다! ✨');
  }

  // 모달 배경 클릭 시 닫기
  document.getElementById('editModal').addEventListener('click', function (e) {
    if (e.target === this) closeModal();
  });

  // 초기화 실행
  renderMyPage();
  lucide.createIcons();