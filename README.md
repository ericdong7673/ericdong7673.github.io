# ericdong7673.github.io

[홈페이지 보기](https://ericdong7673.github.io/) · [내용 수정하기](https://github.com/ericdong7673/ericdong7673.github.io/edit/main/docs/content.js) · [배포 상태](https://github.com/ericdong7673/ericdong7673.github.io/actions)

## 내용 바꾸기

1. 위의 **내용 수정하기**를 열어 `docs/content.js`에서 따옴표 안의 내용을 수정합니다.
2. **Commit changes**를 눌러 `main`에 저장합니다. GitHub Pages가 `docs` 폴더의 변경 사항을 자동으로 게시합니다.
3. 배포가 완료되면 홈페이지를 새로고침합니다. 이 저장소와 사이트는 공개되어 있으므로 공개할 정보만 올리세요.

| 항목 | 바꾸는 곳 |
| --- | --- |
| 이름, 직함, 소속, 소개, 관심 분야 | `name`, `role`, `affiliation`, `bio`, `interests` |
| 연락처와 외부 링크 | `email`, `scholar`, `github`, `linkedin` |
| 소식과 프로젝트 | `news`, `projects` |
| 논문 | `publications` |
| 학력, 경력, 수상 | `education`, `experience`, `honors` |

- **사진과 CV**는 [docs 폴더](docs)에서 **Add file → Upload files**로 올립니다. `photo`에 `profile.jpg`, `cv`에 `cv.pdf`처럼 실제 파일명과 확장자를 대소문자까지 맞춰 적으세요. `cv`를 비워두면 웹 이력서가 열립니다.
- **프로필 사진 크기**는 `photoZoom`에서 조절합니다. `1`이면 원형 틀에 맞고 `1.75`이면 1.75배 확대됩니다. 사진을 교체할 때는 `1`부터 조절하세요. 원형으로 보이는 부분 외에도 업로드한 파일 전체가 공개됩니다.
- **논문 추가**는 `publications` 안의 예시에서 각 줄 맨 앞의 `//`를 지우고 내용을 교체하면 됩니다. 여러 항목을 추가하려면 중괄호부터 마지막 쉼표까지 복사하세요. `image`에는 docs에 올린 그림 파일명을 적습니다. 홈에서는 논문이 없어도 Publications 메뉴와 제목이 표시됩니다.
- **글을 여러 문단으로 나누려면** `bio`에 따옴표로 감싼 문장을 쉼표로 구분해 추가하세요. 따옴표, 대괄호, 쉼표가 빠지면 화면이 열리지 않을 수 있습니다.

설치나 빌드 없이 `docs/index.html`을 브라우저에서 열어 미리 볼 수 있습니다. 디자인은 `docs/style.css`, 페이지 동작은 `docs/site.js`에서 관리합니다.
