# 사진 포트폴리오

`index.html`을 브라우저에서 열면 볼 수 있는 반응형 포트폴리오입니다.

## 현재 연결된 계정

- Instagram: `@yu.me_film`
- Instagram 프로필과 DM 문의 링크가 모두 해당 계정으로 연결되어 있습니다.

## 연락처 바꾸기

- 이메일: `snowumcha@gmail.com`
- 네이버 폼: `https://naver.me/FWTwujXf`

## 사진 바꾸기

메인 벚꽃 사진은 전달받은 원본을 `hero-cherry-original.jpg`로 보관하고, 원본에서 제작한 고화질 웹용 파일 `hero-cherry.jpg`를 화면에 사용합니다.

현재 `assets` 폴더에는 `@yu.me_film`의 게시물 대표 사진을 저장해 두었으며, `Portrait stories`에는 최신 게시물 6개만 게시물 순서대로 표시됩니다. 각 사진은 해당 Instagram 게시물로 직접 연결됩니다.

`script.js`의 `instagramPosts` 배열에서 사진 경로, 제목, 날짜를 교체할 수 있습니다. 최신 Instagram 게시물을 계속 자동으로 가져오려면 Meta Instagram API와 서버 측 액세스 토큰 보관이 필요합니다.
