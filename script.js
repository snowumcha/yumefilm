// 실제 Instagram API를 연결할 때는 아래 배열을 API 응답으로 교체하면 됩니다.
const instagramUrl = "https://www.instagram.com/yu.me_film/";

const instagramPosts = [
  {
    image: "./assets/post-01.jpg",
    alt: "초여름 자연광 속 인물 사진",
    title: "초여름",
    date: "Post · 01",
    url: "https://www.instagram.com/yu.me_film/p/DZ-T9X3iaGX/"
  },
  {
    image: "./assets/post-02.jpg",
    alt: "벚꽃 아래 한복 인물",
    title: "교토의 봄",
    date: "Post · 02",
    url: "https://www.instagram.com/yu.me_film/p/DXbOQemkfMf/"
  },
  {
    image: "./assets/post-03.jpg",
    alt: "봄빛 속 한복 인물",
    title: "봄이 오며",
    date: "Post · 03",
    url: "https://www.instagram.com/yu.me_film/p/DVVmWQDEWXM/"
  },
  {
    image: "./assets/post-04.jpg",
    alt: "가을 풍경 속 인물 사진",
    title: "가을이 가기 전에",
    date: "Post · 04",
    url: "https://www.instagram.com/yu.me_film/p/DRmoVkVkV9Z/"
  },
  {
    image: "./assets/post-05.jpg",
    alt: "깊어진 가을날의 인물 사진",
    title: "가을이 깊어지는 어느 날",
    date: "Post · 05",
    url: "https://www.instagram.com/yu.me_film/p/DQ4Rd1siXnt/"
  },
  {
    image: "./assets/post-06.jpg",
    alt: "여름 담벼락과 수국",
    title: "햇빛이 강했던 여름",
    date: "Post · 06",
    url: "https://www.instagram.com/yu.me_film/p/DM7jkBWRlCc/"
  },
  {
    image: "./assets/post-07.jpg",
    alt: "여름 바다의 풍경",
    title: "낭만이 가득했던 여름 바다",
    date: "Post · 07",
    url: "https://www.instagram.com/yu.me_film/p/DMIk093Jq11/"
  },
  {
    image: "./assets/post-08.jpg",
    alt: "필름으로 담은 순간의 빛",
    title: "그 순간의 빛과 느낌",
    date: "Post · 08",
    url: "https://www.instagram.com/yu.me_film/p/DL3mkW7TJxB/"
  },
  {
    image: "./assets/post-09.jpg",
    alt: "시원한 여름 바다",
    title: "더우면서도 시원했던 바다",
    date: "Post · 09",
    url: "https://www.instagram.com/yu.me_film/p/DLDCOxrJHND/"
  },
  {
    image: "./assets/post-10.jpg",
    alt: "벚꽃 아래의 인물 사진",
    title: "벚꽃, 너, 나",
    date: "Post · 10",
    url: "https://www.instagram.com/yu.me_film/p/DKb9O_RRPyJ/"
  },
  {
    image: "./assets/post-11.jpg",
    alt: "조명을 활용한 인물 화보",
    title: "Portrait Seminar",
    date: "Post · 11",
    url: "https://www.instagram.com/yu.me_film/p/DJ-oaZcz7An/"
  },
  {
    image: "./assets/post-12.jpg",
    alt: "해운대의 풍경",
    title: "해운대",
    date: "Post · 12",
    url: "https://www.instagram.com/yu.me_film/p/DIqYzf7xI37/"
  },
  {
    image: "./assets/post-13.jpg",
    alt: "전포 카페거리의 스트리트 인물 사진",
    title: "Street Portrait",
    date: "Post · 13",
    url: "https://www.instagram.com/yu.me_film/p/DDZRO0Hvoqp/"
  },
  {
    image: "./assets/post-14.jpg",
    alt: "해운대의 갈매기",
    title: "끼룩",
    date: "Post · 14",
    url: "https://www.instagram.com/yu.me_film/p/DCouztNTxZY/"
  }
];

const grid = document.querySelector("#instagram-grid");

if (grid) {
  instagramPosts.slice(0, 6).forEach((post) => {
    const card = document.createElement("figure");
    card.className = "photo-card";
    card.innerHTML = `
      <a class="photo-wrap" href="${post.url}" target="_blank" rel="noreferrer" aria-label="Instagram에서 ${post.title} 보기">
        <img src="${post.image}" alt="${post.alt}" loading="lazy">
      </a>
      <figcaption><span>${post.title}</span><span>${post.date}</span></figcaption>
    `;
    grid.appendChild(card);
  });
}

const alignAboutCopy = () => {
  const anchor = document.querySelector("#memory-anchor");
  const details = document.querySelector(".about-details");
  if (!anchor || !details || window.innerWidth <= 760) return;

  const start = anchor.getBoundingClientRect().left - details.getBoundingClientRect().left;
  if (start > 0) details.style.setProperty("--memory-start", `${start}px`);
};

if (document.fonts?.ready) {
  document.fonts.ready.then(alignAboutCopy);
} else {
  window.addEventListener("load", alignAboutCopy, { once: true });
}
window.addEventListener("resize", alignAboutCopy);
