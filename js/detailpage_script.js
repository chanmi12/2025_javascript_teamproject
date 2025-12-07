// Lucide 아이콘 초기화
if (window.lucide) lucide.createIcons();

const userData = { name: "김독서" };

let detailLiked = false;
let detailLikeCount = 127;

let detailReviews = [
  { name: '트렌드러버', date: '2025.10.15', rating: 5, text: '매년 기다리는 시리즈! AI 전환 핵심 정리가 최고.' },
  { name: '비즈니스맨', date: '2025.10.10', rating: 4, text: '트렌드 분석과 전략 수립에 실제 도움됨.' },
  { name: '마케터김', date: '2025.10.05', rating: 5, text: 'HORSE POWER 키워드 정말 인상적!' }
];

function escapeHtml(t){
  return String(t)
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll("\"","&quot;")
    .replaceAll("'","&#039;");
}

function renderDetailReviews(){
  const list=document.getElementById("detailReviewsList");
  list.innerHTML = detailReviews.map(r => `
    <div class="detail-review-item">
      <div style="display:flex;justify-content:space-between;margin-bottom:.45rem">
        <strong>${escapeHtml(r.name)}</strong>
        <small style="color:#94a3b8">${escapeHtml(r.date)}</small>
      </div>
      <div style="color:#f59e0b;margin-bottom:.45rem">
        ${"★".repeat(r.rating)}${"☆".repeat(5-r.rating)}
      </div>
      <div>${escapeHtml(r.text)}</div>
    </div>
  `).join('');
}

function updateDetailAvgRating(){
  const avgEl=document.getElementById("detailAvgRating");
  const starsEl=document.getElementById("detailAvgStars");
  const countEl=document.getElementById("detailReviewCount");

  const avg = detailReviews.reduce((s,r)=>s+r.rating,0)/detailReviews.length;
  avgEl.textContent = avg.toFixed(1);

  const rounded=Math.round(avg);
  starsEl.textContent="★".repeat(rounded)+"☆".repeat(5-rounded);
  countEl.textContent=detailReviews.length;
}

renderDetailReviews();
updateDetailAvgRating();

document.getElementById("detailLikeCount").textContent=`${detailLikeCount}명이 좋아합니다`;

const likeBtn=document.getElementById("detailLikeBtn");
likeBtn.addEventListener("click",()=>{
  detailLiked=!detailLiked;
  detailLikeCount+= detailLiked?1:-1;

  document.getElementById("detailHeartIcon").textContent = detailLiked ? "♥" : "♡";
  document.getElementById("detailLikeCount").textContent = `${detailLikeCount}명이 좋아합니다`;

  likeBtn.classList.toggle("liked", detailLiked);
});

let currentUserRating = 0;
const stars = document.querySelectorAll("#starRating span");
const userStarShow = document.getElementById("userStarShow");

stars.forEach(star=>{
  star.addEventListener("mouseenter",()=>{
    highlightStars(Number(star.dataset.value));
  });
  star.addEventListener("mouseleave",()=>{
    highlightStars(currentUserRating);
  });
  star.addEventListener("click",()=>{
    currentUserRating = Number(star.dataset.value);
    userStarShow.textContent = currentUserRating;
    highlightStars(currentUserRating);
  });
});

function highlightStars(n){
  stars.forEach(s=>{
    const v=Number(s.dataset.value);
    if(v<=n) s.classList.add("active");
    else s.classList.remove("active");
  });
}

document.getElementById("submitReviewBtn").addEventListener("click",()=>{
  const txt=document.getElementById("detailReviewText");
  const text = txt.value.trim();
  if(!text){
    alert("리뷰 내용을 입력하세요!");
    txt.focus();
    return;
  }

  if(currentUserRating===0){
    if(!confirm("별점을 선택하지 않았습니다. 기본 3점으로 등록할까요?")) return;
    currentUserRating=3;
  }

  const now = new Date();
  const y=now.getFullYear();
  const m=String(now.getMonth()+1).padStart(2,"0");
  const d=String(now.getDate()).padStart(2,"0");
  const date=`${y}.${m}.${d}`;

  detailReviews.unshift({
    name:userData.name,
    date,
    rating:currentUserRating,
    text
  });

  txt.value="";
  currentUserRating=0;
  userStarShow.textContent="0";
  highlightStars(0);

  renderDetailReviews();
  updateDetailAvgRating();
});

const gSearch=document.getElementById("globalSearch");
gSearch.addEventListener("focus",()=>gSearch.placeholder="");
gSearch.addEventListener("blur",()=>gSearch.placeholder="책 제목, 저자, 출판사 검색");
gSearch.addEventListener("keydown",(e)=>{
  if(e.key==="Enter"){
    e.preventDefault();
    if(!gSearch.value.trim()){
      alert("검색어를 입력하세요!");
      return;
    }
    alert("검색 기능은 현재 준비 중입니다!");
  }
});

document.getElementById("keywords").addEventListener("click",e=>{
  if(e.target.classList.contains("detail-keyword")){
    e.target.animate(
      [{transform:"translateY(0)"},{transform:"translateY(-6px)"},{transform:"translateY(0)"}],
      {duration:260}
    );
  }
});