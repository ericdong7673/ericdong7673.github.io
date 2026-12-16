// 이 파일에서 따옴표 안의 내용을 수정하고 GitHub의 Commit changes를 누르세요.
// 항목을 추가하려면 { ... }, 한 묶음을 복사하세요. 홈에서는 논문 목록이 비어 있어도 Publications 제목이 표시됩니다.
// 사진과 PDF는 docs 폴더의 Add file → Upload files로 올린 후 파일명을 쓰세요.
const profile = {
  name: "Eric Dong",
  role: "Researcher in Future Technology & AI",
  affiliation: "",
  photo: "profile.png",
  photoZoom: 1.75, // 1은 기본 크기입니다. 숫자가 클수록 얼굴이 크게 보입니다.
  bio: [
    "복잡한 시스템을 분석하고 사용자 경험을 혁신하는 기술을 연구합니다. 지속 가능한 코드를 작성하고 사회적 가치를 창출하는 것이 저의 목표입니다.",
  ],
  interests: ["AI Robotics", "Data Analysis", "Web Architecture"],

  email: "",
  scholar: "",    // Google Scholar 프로필 전체 주소
  github: "https://github.com/ericdong7673",
  linkedin: "",
  cv: "",         // 예: "cv.pdf". 비워두면 아래 정보로 웹 이력서가 만들어집니다.

  news: [
    { date: "Dec 2026", text: "개인 홈페이지를 새롭게 단장했습니다.", url: "" },
    { date: "Jan 2026", text: "포트폴리오에 프로젝트 두 개를 추가했습니다.", url: "#projects" },
  ],

  // 논문을 등록하려면 아래 예시의 각 줄 앞에서 // 를 지우고 내용을 바꾸세요.
  publications: [
    // {
    //   title: "논문 제목",
    //   authors: "Eric Dong, Coauthor",
    //   venue: "학술지 또는 학회명, 연도",
    //   image: "", abstract: "",
    //   paper: "", code: "", website: "", bibtex: "",
    // },
  ],

  projects: [
    {
      title: "Next-Gen AI Motion",
      description: "실시간 동작 추적 알고리즘 개발 프로젝트",
      status: "Ongoing", image: "motion.svg",
      website: "", code: "",
    },
    {
      title: "Spatial Data Viz",
      description: "도시 공간 데이터 시각화 라이브러리 제작",
      status: "Completed", image: "spatial.svg",
      website: "", code: "",
    },
  ],

  // 이력서에 표시할 항목입니다. 아래 예시도 앞의 // 를 지우면 표시됩니다.
  education: [
    // { date: "2024 – 2026", text: "Degree, Department, University" },
  ],
  experience: [
    // { date: "2026 – Present", text: "Position, Organization" },
  ],
  honors: [
    // { date: "2026", text: "Award, Organization" },
  ],
};
