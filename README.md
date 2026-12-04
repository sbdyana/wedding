# 김동오 ♥ 양수빈 모바일 청첩장

## 폴더 구조
```
wedding-invitation/
├── index.html      # 전체 구조/텍스트
├── css/style.css   # 디자인 (색상, 폰트, 레이아웃)
├── js/script.js    # 날짜/카운트다운/갤러리/공유 기능
└── images/         # 사진 넣는 곳
```

## 1. 사진 추가하기
`images` 폴더에 아래 파일명 그대로 넣으면 자동으로 반영됩니다. (현재 제공해주신 사진으로 이미 채워져 있습니다)

- `images/cover.jpg` — 첫 화면(대문) 사진
- `images/gallery1.jpg` ~ `images/gallery15.jpg` — 갤러리 사진 15장

사진이 없으면 안내 문구가 있는 placeholder 박스가 대신 보입니다.
갤러리 사진 개수를 바꾸고 싶으면 `js/script.js`의 `buildGallery()` 함수 안 `GALLERY_COUNT` 값을 원하는 개수로 바꾸면 됩니다.
사진 교체는 같은 파일명으로 덮어쓰기만 하면 됩니다.

## 2. 정보 수정하기
- 날짜/이름/장소: `js/script.js` 맨 위 `WEDDING` 객체
- 인사말, 부모님 성함 등 텍스트: `index.html` 안의 한글 문구를 직접 수정
- 색상(핑크 톤 등): `css/style.css` 맨 위 `:root` 변수

## 3. 계좌번호
`index.html`의 `.acc-row` 안 `000-000000-00-000` 부분을 실제 계좌번호로 바꿔주세요.
(개인정보이므로 임의로 채우지 않았습니다)

## 4. 지도
카카오맵/네이버맵/티맵 버튼은 주소 검색 링크로 연결되어 있어 별도 설정 없이 바로 동작합니다.
지도를 화면에 직접 띄우고 싶다면 카카오맵 또는 네이버맵의 JavaScript API 키를 발급받아
`.map-box` 안에 지도 SDK를 연결하면 됩니다.

## 5. 카카오톡 공유
"카카오톡으로 청첩장 전하기" 버튼을 실제로 동작시키려면
[Kakao Developers](https://developers.kakao.com)에서 앱을 생성하고 JavaScript 키를 발급받아
`index.html`의 `<head>`에 아래 스크립트를 추가한 뒤, `js/script.js` 상단에
`Kakao.init('발급받은_JS_키')`를 호출해야 합니다.

```html
<script src="https://t1.kakaocdn.net/kakao_js_sdk/2.7.2/kakao.min.js"></script>
```

## 6. 미리보기
`index.html` 파일을 브라우저로 더블클릭해서 열거나,
VS Code의 Live Server 확장을 사용하면 실시간으로 수정 사항을 확인할 수 있습니다.

## 7. 배포
완성 후에는 Netlify, Vercel, GitHub Pages 같은 무료 호스팅에 올려서
카카오톡 등으로 링크를 공유할 수 있습니다.
