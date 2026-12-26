// 이 파일에서 따옴표 안의 내용을 수정하고 GitHub의 Commit changes를 누르세요.
// 항목을 추가하려면 { ... }, 한 묶음을 복사하세요. 홈에서는 논문 목록이 비어 있어도 Publications 제목이 표시됩니다.
// 사진과 PDF는 docs 폴더의 Add file → Upload files로 올린 후 파일명을 쓰세요.
const profile = {
  name: "Donggyu Yeo",
  role: "",
  affiliation: "Ulsan National Institute of Science and Technology",
  photo: "profile.png",
  photoZoom: 1.75, // 1은 기본 크기입니다. 숫자가 클수록 얼굴이 크게 보입니다.
  lab: {
    name: "Urban Planning and Analytics Lab(UPA Lab)",
    url: "https://sites.google.com/view/urbanplanninganalyticslab",
  },
  bio: [
    "  I am currently a M.S. student in Urban Planning and Analytics Lab(UPA Lab) at UNIST, advised by Prof. Jeongseob Kim.",
    "  My research focuses on understanding the complex dynamics between built environment and socioeconomic activities in urban phenomena through AI. I am particularly interested in Generative Agent-Baesd Modeling methodologies for social simulation. Ultimately, I aim to contribute to establishing a Planning Support System.",
    "  If you have any questions or would like to discuss ideas, feel free to reach out via email! (donggyuyeo@unist.ac.kr)",
  ],
  interests: ["GeoAI", "AI for Urban Planning", "Social Simulation", "Planning Support System"],

  email: "donggyuyeo@unist.ac.kr",
  scholar: "",    // Google Scholar 프로필 전체 주소
  github: "https://github.com/ericdong7673",
  linkedin: "https://www.linkedin.com/in/donggyu-yeo",
  youtube: "https://www.youtube.com/@donggyuyeo7041",
  cv: "",         // 예: "cv.pdf". 비워두면 아래 정보로 웹 이력서가 만들어집니다.

  news: [
    { date: "Oct 2026", text: 'Delivered a presentation on "Replicating Real Estate Consumer Sentiment via Generative Social Simulation" at the 2026 Fall Korea Planning Association(KPA)'},
    { date: "Mar 2026", text: "Started my Master's degree in Dept. of Civil, Urban, Earth, and Environmental engineering at the Ulsan National Institute of Science and Technology, joining the UPA Lab(Advisor: Prof. Jeongseob Kim)"},
  ],

  // 논문을 등록하려면 아래 예시의 각 줄 앞에서 // 를 지우고 내용을 바꾸세요.
  publications: [
    // {
    //   title: "논문 제목",
    //   authors: "Eric Dong, Coauthor",
    //   venue: "학술지 또는 학회명, 연도",
    //   image: "", abstract: "",
    //   paper: "", code: "", website: "", bibtex: "",
    {
      title: "Coming Soon!",
    }
    // },
  ],

  // 프로젝트마다 description은 한 번만 쓰고, 대괄호 안에 설명을 한 줄씩 추가하세요.
  // 설명 중 링크를 걸 부분은 [표시할 문구](https://example.com) 형식으로 쓰세요.
  projects: [
    {
      title: "Development of an AI-Based Policy Simulation and Evaluation System for Proactive Housing Policy",
      description: [
        "- Work with National Research Foundation of Korea(NRF)",
        "- Research Assistant, Urban Planning and Analytics(UPA) Lab",
      ],
      date: "Jun 2026 – now",
      status: "Ongoing", image: "housing-policy.png",
      website: "", code: "",
    },
    {
      title: "Multimodal Generative AI for Urban Commercial Vacancy Estimation and Place Image Assessment",
      description: [
        "- Work with National Research Foundation of Korea(NRF)",
        "- Research Assistant, Urban Planning and Analytics(UPA) Lab",
      ],
      date: "Mar 2026 – now",
      status: "Ongoing", image: "retail-vacancy.png",
      website: "", code: "",
    },
    {
      title: "AI-Driven Simulation Framework for Regional Disaster Risk Assessment and Adaptive Disaster Safety Management",
      description: [
        "- Work with Korea Agency for Infrastructure Technology Advancement(KAIA)",
        "- Research Assistant, Urban Planning and Analytics(UPA) Lab",
      ],
      date: "Jun 2026 – now",
      status: "Ongoing", image: "motion.svg",
      website: "", code: "",
    },
    {
      title: "Exploring Optimal Job Switching Strategies via Control Randomization Actor-Critic",
      description: [
        "- Bachelor's thesis, SNUST",
      ],
      date: "Sep 2024 – Jun 2025",
      status: "Completed", image: "job-switching.png",
      website: "", code: "",
    },
    {
      title: "Exhibition Experience Design using Audience Multidimensional Data",
      description: [
        "[- Shinmyeong: Neurofeedback Media Art Using Audience EEG Data](https://blog.naver.com/arko_korea/223750833914)",
        "- Work with Arts Council Korea & EASTHug",
        "- Research Assistant(EEG Data Scientist), SNUST Human-centered Artificial Intelligence (HAI) Lab",
      ],
      date: "Jun 2021 – Dec 2021",
      status: "Completed", image: "exhibition-experience.png",
      website: "https://hai.seoultech.ac.kr/research/project/166.html", code: "",
    },
    {
      title: "VR, EP, EEG, MRI Data Aggregation for Digital Dementia Biomarker",
      description: [
        "- Work with National Research Foundation of Korea(NRF) & Hanyang University Hospital",
        "- Research Assistant, SNUST Human-centered Artificial Intelligence (HAI) Lab",
      ],
      date: "Jun 2021 – Feb 2022",
      status: "Completed", image: "dementia-biomarker.png",
      website: "https://hai.seoultech.ac.kr/research/project/168.html", code: "",
    },
  ],

  // 홈페이지에 표시할 학력, 경력, 수상 내역입니다. 비어 있어도 제목은 표시됩니다.
  // 학력은 학교명(text), 학위와 전공(degree), 기간(date), 학교 로고(logo)를 수정하세요.
  education: [
    {
      logo: "logos/unist.png",
      text: "Ulsan National Institute of Science and Technology",
      degree: "Master’s degree, Dept. of Civil, Urban, Earth, and Environmental Engineering",
      date: "Mar 2026 – Feb 2028",
    },
    {
      logo: "logos/seoultech.png",
      text: "Seoul National University of Science and Technology",
      degree: "Bachelor’s degree, Dept. of Applied Artificial Intelligence",
      date: "Mar 2021 – Feb 2026",
    },
    {
      logo: "logos/cbsh.png",
      text: "Chungbuk Science High School",
      degree: "",
      date: "Mar 2017 – Feb 2020",
    },
  ],
  // 경력을 추가하려면 아래 { ... }, 한 묶음을 복사하세요.
  // logo에는 docs 폴더 기준 경로를 적으세요. 로고가 없으면 ""로 두세요.
  experience: [
    {
      logo: "logos/unist.png",
      text: "Research Internship @ Urban Planning & Analytics Lab",
      organization: "Ulsan National Institute of Science and Technology",
      date: "Jan 2026 – Feb 2026",
      location: "Ulsan, South Korea",
      details: ["Dept. of Civil, Urban, Earth, and Environmental Engineering", "Supervisor: Prof. Jeongseob Kim"],
    },
    {
      logo: "logos/korea.png",
      text: "Research Internship @ Data Analytics and Healthcare Systems Lab",
      organization: "Korea University",
      date: "Jun 2025 – Aug 2025",
      location: "Seoul, South Korea",
      details: ["Dept. of Industrial and Management Engineering", "Supervisor: Prof. Hyokyung Lee"],
    },
    {
      logo: "logos/seoultech.png",
      text: "Research Internship @ Data-Driven User Analysis Lab",
      organization: "Seoul National University of Science and Technology",
      date: "Jul 2024 – Jun 2025",
      location: "Seoul, South Korea",
      details: ["Dept. of Industrial and Information Systems Engineering", "Supervisor: Prof. Younghoon Lee"],
    },
    {
      logo: "logos/seoultech.png",
      text: "Research Internship @ Human-centered AI Lab",
      url: "https://hai.seoultech.ac.kr/board/news/12.html",
      organization: "Seoul National University of Science and Technology",
      date: "Mar 2021 – Feb 2022",
      location: "Seoul, South Korea",
      details: ["Dept. of Artificial Intelligence", "Supervisor: Prof. Kyoungwon Seo"],
    },
  ],
  // 수상과 장학금은 최근 항목부터 작성하세요. url은 대회명에 연결됩니다.
  honors: [
    {
      date: "2026–Present",
      text: "Government Scholarship",
      detail: "Ulsan National Institute of Science and Technology",
    },
    {
      date: "2021–2026",
      text: "AIS Scholarship (Full-Tuition Academic Scholarship)",
      detail: "Seoul National University of Science and Technology",
    },
    {
      date: "Dec 2018",
      text: "Gold Prize (1st Prize in High School Division)",
      event: "9th National Student Essay Contest on the Polar Regions",
      detail: "Awarded by the President of the Korea Supporters Association for Polar Research",
      url: "https://www.dongascience.com/en/news/25871",
    },
    {
      date: "Sep 2018",
      text: "K-water President’s Award",
      event: "Korea Junior Water Prize",
      detail: "Korea Water Resources Corporation (K-water) · “Triple S” (team project)",
      url: "https://kjwp.org/Kwater-사장상-라바크룸",
    },
    {
      date: "Jul 2018",
      text: "Excellence Award",
      event: "Global Design Thinking Hackathon",
      detail: "Organized by the Daejeon Education & Science Research Institute",
      url: "https://www.yna.co.kr/view/AKR20180713117500063",
    },
  ],
};
