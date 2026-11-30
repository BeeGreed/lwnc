# Little World — Cha-Jinho NFC Profile

사용자가 제공한 `꿀벌 테마의 나만의 소개 카드.png`를 기준으로 새로 구성한 정적 웹사이트입니다. 이전 작업의 꿀벌 그림과 대체 아이콘은 재사용하지 않았습니다.

## 파일 구성

- `index.html` — 페이지 구조, 검색엔진 `noindex` 설정
- `style.css` — 참고 이미지 색상과 배치, 모바일 반응형 디자인, 꿀벌 부유/비행 궤적 효과
- `script.js` — 햄버거 메뉴 및 SNS 링크 활성화
- `assets/bee.png` — 참고 이미지에서 꿀벌 본체를 추출한 투명 PNG
- `assets/icons/bee-interest.png`, `dice.png`, `bars.png`, `palette.png` — 참고 이미지 속 관심 분야 아이콘을 각각 추출한 투명 PNG
- `assets/icons/person.png`, `email.png`, `instagram.png`, `globe.png` — 참고 이미지 속 연락 아이콘 추출본
- `assets/icons/honeycomb.svg`, `spark.svg` — 벌집/강조 장식 SVG
- `contact.vcf` — 차진호 연락처
- `robots.txt` — 페이지 크롤링 허용. 색인 제외는 HTML `noindex`가 담당

## 연락처 공개 전 확인

현재 VCF에는 사용자가 제공한 이름 `차진호`, 전화번호 `010-000-0000`, 이메일 `xxx@naver.com`이 들어 있습니다. 실제 공개용 정보인지 확인한 뒤 배포하세요. GitHub Pages 사이트와 저장소는 공개되며, VCF 파일도 누구나 내려받을 수 있습니다.

## SNS 링크 설정

`script.js`의 `SOCIAL_URL`을 실제 공개할 주소로 바꾸면 Social 버튼이 활성화됩니다. 비워 두면 버튼은 비활성 상태로 보입니다.

```js
const SOCIAL_URL = 'https://instagram.com/your-id';
```

## Linux Mint에서 미리보기

프로젝트 폴더에서 실행합니다.

```bash
python3 -m http.server 8000
```

브라우저에서 `http://localhost:8000`을 엽니다. 종료는 터미널에서 `Ctrl+C`입니다.

## GitHub Pages 배포

1. GitHub에서 새 공개 저장소를 만듭니다. 예: `little-world-nfc-card`.
2. ZIP 파일 자체가 아니라 압축을 푼 **폴더 안의 파일 전체**를 저장소 최상위(root)에 업로드합니다.
3. 저장소 `Settings → Pages`로 이동합니다.
4. `Build and deployment`에서 `Deploy from a branch`를 선택합니다.
5. Branch는 `main`, Folder는 `/(root)`로 선택한 뒤 저장합니다.
6. 배포가 끝나면 `https://GITHUB-USERNAME.github.io/little-world-nfc-card/` 형태의 주소를 확인합니다.
7. 사이트와 VCF 버튼을 테스트한 다음 해당 HTTPS 주소를 NTAG215의 URI 레코드에 기록합니다.

공식 가이드: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## 검색엔진 색인 제외

`index.html`에는 다음 메타 태그가 있습니다.

```html
<meta name="robots" content="noindex, nofollow, noarchive">
<meta name="googlebot" content="noindex, nofollow, noarchive">
```

검색엔진이 해당 페이지를 다시 크롤링해야 검색 결과에서 빠집니다. 비밀번호 보호 기능은 아닙니다. `robots.txt`에서 크롤링을 차단하면 검색엔진이 `noindex`를 읽지 못할 수 있어 접근을 허용했습니다.
