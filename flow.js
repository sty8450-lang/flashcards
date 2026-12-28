// 암기카드 학습 순서: 도메인 → [묶음 이름, [토픽...]]. 여기 없는 토픽은 도메인 맨 뒤 "기타"로 나옵니다.
const STUDY_FLOW = {
 "DB": [
  [
   "DB 구조와 모델링",
   [
    "3단계 스키마·데이터 독립성",
    "데이터 모델링 (단계·식별/비식별 관계)",
    "논리 데이터 모델링·이력 관리",
    "데이터베이스 키 (Key)",
    "릴레이션 무결성 제약",
    "CRUD Matrix",
    "DA (Data Architect)",
    "DBA (Database Administrator)"
   ]
  ],
  [
   "정규화",
   [
    "함수적 종속·이상현상",
    "정규화",
    "제4정규형 (4NF, 4차 정규화)",
    "제5정규형 (5NF)",
    "반정규화"
   ]
  ],
  [
   "트랜잭션",
   [
    "트랜잭션",
    "트랜잭션 상태전이"
   ]
  ],
  [
   "병행제어 문제점 (갱현모연)",
   [
    "병행제어",
    "갱신 손실 (Lost Update)",
    "현황 파악 오류 (Dirty Read)",
    "모순성 (Inconsistency)",
    "연쇄 복귀 (Cascading Rollback)"
   ]
  ],
  [
   "병행제어 기법 (락2낙타다)",
   [
    "로킹 (Locking)",
    "2PL",
    "낙관적 검증 기법",
    "타임스탬프 순서 기법",
    "MVCC"
   ]
  ],
  [
   "격리수준",
   [
    "트랜잭션 격리 수준 (Isolation Level)",
    "팬텀 충돌 (Phantom Conflict)"
   ]
  ],
  [
   "회복기법 (회로체그)",
   [
    "데이터베이스 회복기법",
    "REDO·UNDO",
    "로그 기반 회복",
    "체크포인트",
    "그림자 페이징"
   ]
  ],
  [
   "인덱스와 튜닝",
   [
    "선형·비선형 자료구조",
    "인덱스",
    "B-Tree·B+Tree",
    "클러스터드·논클러스터드 인덱스",
    "다차원 색인구조",
    "공간 DB",
    "LSM-Tree (Log-Structured Merge Tree)",
    "블룸 필터 (Bloom Filter)",
    "조인 (Join)",
    "옵티마이저",
    "DB 튜닝 (성능 향상 기법)",
    "최단경로 알고리즘"
   ]
  ],
  [
   "분산 DB와 확장",
   [
    "분산 데이터베이스",
    "분산 DB 5대 투명성",
    "2PC (Two-Phase Commit)",
    "파티셔닝",
    "샤딩",
    "DB 복제·이중화 (Replication·HA)",
    "CAP 이론",
    "PACELC 이론"
   ]
  ],
  [
   "DBMS 유형",
   [
    "NoSQL",
    "MongoDB",
    "NewSQL",
    "오픈소스 DBMS",
    "DB 암호화",
    "블록·파일·오브젝트 스토리지"
   ]
  ],
  [
   "벡터·그래프 검색",
   [
    "지식그래프",
    "LOD (Linked Open Data)",
    "벡터 DB",
    "ANN (근사 최근접 이웃 검색)",
    "하이브리드 검색 (Hybrid Search)"
   ]
  ],
  [
   "분석 저장소",
   [
    "데이터 통합 및 마이그레이션",
    "ETL·ELT",
    "CDC (Change Data Capture)",
    "데이터 웨어하우스 (DW)",
    "OLAP",
    "데이터 레이크(Data Lake)",
    "데이터 늪(Data Swamp)",
    "데이터 레이크하우스·Apache Iceberg",
    "빅데이터 플랫폼 아키텍처 설계"
   ]
  ],
  [
   "데이터 아키텍처",
   [
    "Data Mesh",
    "DaaP",
    "데이터 패브릭 (Data Fabric)",
    "데이터옵스 (DataOps)",
    "데이터 관측가능성 (Data Observability)"
   ]
  ],
  [
   "거버넌스와 품질",
   [
    "데이터 거버넌스",
    "메타데이터·데이터 카탈로그",
    "데이터 리니지",
    "마스터 데이터",
    "데이터 표준화",
    "공공기관 데이터베이스 표준화지침",
    "DQM (데이터 품질관리)",
    "데이터 프로파일링·클렌징",
    "DQ 인증",
    "공공데이터 품질인증"
   ]
  ],
  [
   "데이터 분석",
   [
    "빅데이터 분석기법",
    "표본추출 (데이터 기반 의사결정·AI 학습데이터)",
    "데이터 마이닝",
    "정형 데이터 마이닝",
    "연관규칙 분석",
    "군집분석",
    "비정형 데이터 마이닝",
    "텍스트 마이닝",
    "오피니언 마이닝",
    "시계열 데이터 실시간 이상치 탐지",
    "빅데이터 시각화"
   ]
  ],
  [
   "데이터 유통과 가치",
   [
    "데이터 가치평가·자산화",
    "데이터 거래소",
    "데이터 스페이스 (Data Space)",
    "데이터 안심구역 (Data Safe Zone)"
   ]
  ]
 ],
 "PM": [
  [
   "사업 구조",
   [
    "포트폴리오·프로그램·프로젝트 관리",
    "ISO21500",
    "PMC (사업관리 컨설팅)",
    "전자정부 사업관리 위탁 제도 (PMO)"
   ]
  ],
  [
   "범위",
   [
    "WBS",
    "Scope Creep (범위 확대)",
    "Gold Plating (과잉 구현)"
   ]
  ],
  [
   "일정과 원가",
   [
    "크리티컬 체인 (CCPM)",
    "프로젝트 납기지연 법칙 (파킨슨·학생 증후군)",
    "EVM"
   ]
  ],
  [
   "위험·품질·조달",
   [
    "프로젝트 위험관리",
    "정성적 위험분석",
    "정량적 위험분석",
    "품질비용",
    "조달관리"
   ]
  ],
  [
   "팀",
   [
    "터크만 사다리 모델(Tuckman Ladder Model)",
    "동기부여"
   ]
  ],
  [
   "애자일",
   [
    "애자일 개발방법론",
    "스크럼",
    "칸반 (Kanban)",
    "애자일 추정 (스토리 포인트·속도)"
   ]
  ]
 ],
 "통계": [
  [
   "기술통계와 추론통계",
   [
    "기술통계 (Descriptive Statistics)",
    "추론통계 (Inferential Statistics)",
    "노이즈"
   ]
  ],
  [
   "분포와 정리",
   [
    "정규 분포 특징",
    "대수의 법칙 (Law of Large Numbers)",
    "중심극한정리, t-검정, z-검정",
    "베이즈 정리 (Bayes Theorem)"
   ]
  ],
  [
   "추정과 검정",
   [
    "불편추정량 (Unbiased Estimator)",
    "점추정 (Point Estimation)",
    "구간추정 (Interval Estimation)",
    "편향 감소와 분산 추정을 위한 잭나이프(Jackknife) 기법",
    "가설검증"
   ]
  ],
  [
   "상관과 회귀",
   [
    "상관관계 (Correlation)",
    "회귀분석 (다중 회귀·로지스틱 회귀)",
    "등분산성",
    "다중공선성"
   ]
  ],
  [
   "시계열",
   [
    "자기회귀모형 (AR)",
    "이동평균모형 (MA)"
   ]
  ],
  [
   "다변량",
   [
    "다변량 분석·주성분분석(PCA)·다차원척도법(MDS)"
   ]
  ]
 ],
 "네트워크": [
  [
   "계층과 프로토콜",
   [
    "네트워크 프로토콜 (3대 요소·기능)",
    "OSI 7계층",
    "소켓 통신 (TCP·UDP·WebSocket)",
    "DNS",
    "ICMP (Internet Control Message Protocol)",
    "IGMP (Internet Group Management Protocol)"
   ]
  ],
  [
   "IP 주소",
   [
    "서브네팅 (Subnetting)",
    "VLSM (Variable Length Subnet Mask)",
    "슈퍼네팅 (CIDR 경로 요약)"
   ]
  ],
  [
   "라우팅",
   [
    "IGP (Interior Gateway Protocol)",
    "RIP (거리 벡터 라우팅)",
    "OSPF (링크 상태 라우팅)",
    "EGP (Exterior Gateway Protocol)"
   ]
  ],
  [
   "데이터링크와 오류제어",
   [
    "HDLC",
    "프레임 릴레이",
    "데이터링크 계층 오류제어",
    "FEC (전진오류수정)",
    "ARQ (Automatic Repeat reQuest)",
    "HARQ (Hybrid ARQ)",
    "전송 계층 종단 간 오류제어"
   ]
  ],
  [
   "TCP와 전송 계층",
   [
    "TCP 3-Way Handshake",
    "TCP 4-Way Handshake (TIME_WAIT)",
    "TCP 흐름제어 (슬라이딩 윈도우·SWS)",
    "TCP 혼잡제어",
    "SCTP"
   ]
  ],
  [
   "QoS와 트래픽",
   [
    "QoS 모델 (IntServ·DiffServ)",
    "WFQ (가중 공정 큐잉)",
    "트래픽 폴리싱 (토큰 버킷)",
    "트래픽 쉐이핑 (리키 버킷)",
    "로드 밸런싱 (Load Balancing)",
    "서버 이중화 구성 방안",
    "CDN 트래픽 최적화"
   ]
  ],
  [
   "가상화 네트워크",
   [
    "언더레이 네트워크 (Spine-Leaf)",
    "오버레이 네트워크 (VXLAN)",
    "SDN (소프트웨어 정의 네트워크)",
    "IBN (의도 기반 네트워킹)",
    "NaaS"
   ]
  ],
  [
   "이동통신",
   [
    "무선 다중접속 (CSMA/CA·CDMA·TDMA)",
    "NOMA (비직교 다중접속)",
    "5G 네트워크 슬라이싱",
    "5G 특화망 (이음5G)",
    "Open RAN (개방형 무선 접속망)",
    "AI-RAN (인공지능 무선접속망)",
    "6G 이동통신 (IMT-2030)",
    "저궤도 위성통신 (LEO)",
    "SATIN (위성·공중·지상 통합망)",
    "SDR (Software Defined Radio)"
   ]
  ],
  [
   "무선랜과 IoT",
   [
    "Wi-Fi 7 (IEEE 802.11be)",
    "IEEE 802.11bn (Wi-Fi 8, UHR)",
    "AIoT (개념·취약점·보안기술)",
    "MQTT",
    "CoAP"
   ]
  ]
 ],
 "CA/OS": [
  [
   "프로세스와 스케줄링",
   [
    "프로세스 메모리 4대 영역",
    "문맥교환 (Context Switching)",
    "인터럽트 (종류·처리 과정)",
    "인터럽트 판별 기법",
    "CPU 스케줄링 (선점·비선점 알고리즘)",
    "HRN 스케줄링 (Highest Response-ratio Next)",
    "기아현상 (Starvation)",
    "우선순위 역전 (Priority Inversion)",
    "좀비 프로세스 (Zombie Process)"
   ]
  ],
  [
   "동기화와 교착상태",
   [
    "경쟁조건 (Race Condition)",
    "동기화 기법 (뮤텍스·세마포어·모니터·스핀락·RCU)",
    "교착상태 (Deadlock)",
    "은행가 알고리즘 (Banker's Algorithm)"
   ]
  ],
  [
   "메모리 관리",
   [
    "가상 메모리 (페이징·세그멘테이션)",
    "MMU (Memory Management Unit)",
    "TLB (Translation Lookaside Buffer)",
    "스레싱 (Thrashing)",
    "메모리 단편화",
    "메모리 누수 (Memory Leak)"
   ]
  ],
  [
   "캐시와 CPU 구조",
   [
    "캐시 메모리 (사상·교체·지역성)",
    "캐시 일관성 (MESI 프로토콜)",
    "파이프라인 해저드",
    "병렬 컴퓨팅 (플린 분류)"
   ]
  ],
  [
   "신기술 하드웨어",
   [
    "멀티 GPU 기술",
    "CXL 3.0 (메모리 풀링·공유)",
    "HBF (고대역폭 플래시)",
    "ASIC (주문형 집적회로)",
    "큐비트 (Qubit)",
    "TPM(Trusted Platform Module)"
   ]
  ],
  [
   "가용성과 스토리지",
   [
    "DAS·NAS·SAN",
    "결함허용시스템 (FTS)",
    "고가용성 (HA) 클러스터링",
    "UPS (무정전 전원공급장치)"
   ]
  ]
 ],
 "국제표준": [
  [
   "표준 요약",
   [
    "요약"
   ]
  ]
 ],
 "IT경영": [
  [
   "환경 분석",
   [
    "경영전략 수립 절차",
    "PESTEL",
    "5 Forces (산업구조 분석)",
    "3C",
    "SWOT",
    "7S 모델",
    "BCG 매트릭스",
    "Value Chain 가치사슬",
    "MECE(Mutually Exclusive, Collectively Exhaustive)",
    "AHP",
    "제약조건 이론 (TOC)",
    "백캐스팅"
   ]
  ],
  [
   "마케팅과 고객",
   [
    "STP·4P 마케팅 전략",
    "시장규모 측정 (TAM·SAM·SOM)",
    "화이트 레이블 마케팅",
    "고객여정지도",
    "카노 모델",
    "그로스해킹"
   ]
  ],
  [
   "비즈니스 모델과 혁신",
   [
    "비즈니스 모델 캔버스",
    "린 스타트업",
    "디자인싱킹",
    "TRIZ",
    "SCAMPER",
    "개방형 혁신 (Open Innovation)",
    "리빙랩",
    "COE (Center of Excellence)"
   ]
  ],
  [
   "기술경영",
   [
    "기술경영 (MOT)",
    "기술수용모델(TAM)",
    "캐즘·기술수용주기",
    "추격자·선도자 전략",
    "기술가치평가",
    "지식재산권",
    "특허·FRAND"
   ]
  ],
  [
   "IT 전략 수립",
   [
    "EA",
    "Architect",
    "ISP",
    "ISMP",
    "BABOK",
    "차세대 시스템 전환"
   ]
  ],
  [
   "성과와 투자",
   [
    "MBO",
    "KPI",
    "OKR",
    "BSC (균형성과기록표)",
    "IT-BSC",
    "SEM (전략적 기업경영)",
    "IT 투자평가",
    "IT ROI (모델·측정지표)",
    "VDS (가치전달체계)",
    "AI 과제 성과관리",
    "전자정부 정보시스템 운영성과",
    "전자정부 평가 지수"
   ]
  ],
  [
   "IT 거버넌스",
   [
    "IT거버넌스",
    "ISO38500",
    "COBIT",
    "Val IT",
    "IT 컴플라이언스·IT 감사",
    "IEEE·IEC 표준"
   ]
  ],
  [
   "IT 서비스 관리",
   [
    "ITSM",
    "ITIL 4",
    "ISO 20000",
    "인시던트 관리",
    "문제 관리",
    "SLA",
    "공공SLA",
    "SLM·XLA",
    "IT 아웃소싱",
    "eSCM"
   ]
  ],
  [
   "업무 연속성",
   [
    "ISO 31000",
    "BCM",
    "BCP",
    "BIA",
    "RTO·RPO·RSO·RCO",
    "DRP",
    "DRS",
    "클라우드DR",
    "멀티리전 Active-Active DR",
    "재해 대비 데이터센터 위치선정",
    "정보시스템 등급제 A1~A4·등급별 RTO",
    "디지털안전3법"
   ]
  ],
  [
   "프로세스 혁신",
   [
    "BPR·PI",
    "AI 기반 BPR",
    "BPM",
    "프로세스 마이닝"
   ]
  ],
  [
   "기업 솔루션",
   [
    "ERP",
    "SCM",
    "CRM",
    "VRM·PRM",
    "PLM",
    "POP(Point of Production)",
    "BI",
    "EAI·ESB",
    "다크 팩토리(Dark Factory)"
   ]
  ],
  [
   "디지털 전환",
   [
    "디지털 트랜스포메이션 (DX)",
    "AX",
    "가트너 2027 전략기술 트렌드",
    "AI 워싱 (AI Washing)",
    "디지털 리터러시",
    "디지털 역기능"
   ]
  ],
  [
   "플랫폼과 경제",
   [
    "플랫폼 경제 (다면 플랫폼)",
    "슈퍼앱",
    "커머스 유형 (앰비언트·퀵·메타커머스)",
    "O2O·O4O",
    "데이터 커머스(Data Commerce)",
    "데이터경제",
    "구독경제",
    "공유경제",
    "의도경제",
    "핀테크·인슈어테크·리걸테크",
    "레그테크·섭테크",
    "다크패턴",
    "EU DSA·플랫폼 자율규제",
    "디지털세"
   ]
  ],
  [
   "공공과 정책",
   [
    "디지털플랫폼정부",
    "GovTech",
    "지능정보화기본법",
    "규제샌드박스",
    "디지털 권리장전",
    "디지털 포용법",
    "AI 디지털교과서",
    "고영향 인공지능",
    "소버린 테크 (Sovereign Tech)",
    "국가 AI 컴퓨팅센터",
    "반도체 산업 생태계"
   ]
  ],
  [
   "지속가능경영",
   [
    "ESG",
    "ISO 26000 (CSR)",
    "ISO 14000",
    "RE100·기후테크"
   ]
  ]
 ],
 "SW공학": [
  [
   "SW공학 기초",
   [
    "소프트웨어 공학",
    "SW 주요 특성",
    "좋은  SW 조건",
    "SW 설계원리",
    "ISO/IEC 12207 (SW 생명주기 프로세스)",
    "레만의 SW 변화 법칙"
   ]
  ],
  [
   "개발 모델",
   [
    "폭포수 개발방법론",
    "V-모델",
    "프로토타이핑 모델",
    "나선형 모델 (Spiral Model)",
    "반복적·점진적 개발 모델",
    "RAD (Rapid Application Development)",
    "테일러링"
   ]
  ],
  [
   "개발 방법론",
   [
    "구조적 방법론",
    "정보공학 방법론",
    "객체지향",
    "상속 (Inheritance)",
    "조합 (Composition)",
    "CBD (컴포넌트 기반 개발)",
    "RUP (Rational Unified Process)",
    "제품계열(Product Line)",
    "도메인 공학",
    "MDA·MDD (모델 주도 개발)",
    "SDD (명세 주도 개발, Spec-Driven Development)"
   ]
  ],
  [
   "요구공학",
   [
    "요구공학",
    "요구사항 도출 기법",
    "명세서(SRS)",
    "요구사항 추적표 RTM",
    "요구사항 관리 (변경 통제)",
    "성능 요구사항 작성 시 고려할 성능 지표 및 내용",
    "IOPS (Input/Output Operations Per Second)",
    "Throughput (처리량)"
   ]
  ],
  [
   "UML",
   [
    "UML",
    "유스케이스 다이어그램",
    "클래스 다이어그램",
    "순차 다이어그램 (목적, 작성순서, 구성요소별 표기법)",
    "상태 다이어그램"
   ]
  ],
  [
   "모듈 설계",
   [
    "모듈화",
    "응집도",
    "결합도",
    "팬인·팬아웃 (Fan-in·Fan-out)",
    "정보은닉",
    "캡슐화",
    "SOLID 원칙",
    "디미터 법칙 (Law of Demeter)",
    "의존성 주입 (Dependency Injection)",
    "AOP (Aspect Oriented Programming)"
   ]
  ],
  [
   "디자인 패턴",
   [
    "디자인 패턴",
    "GoF 생성 패턴",
    "GoF 구조 패턴",
    "GoF 행위 패턴"
   ]
  ],
  [
   "아키텍처 설계",
   [
    "아키텍처 설계 절차",
    "ISO/IEC/IEEE 42010",
    "SAD (SW 아키텍처 문서)",
    "4+1 뷰 모델",
    "아키텍처 스타일",
    "클린 아키텍처",
    "ADR (Architecture Decision Record)"
   ]
  ],
  [
   "아키텍처 평가",
   [
    "아키텍처 평가기법",
    "SAAM",
    "ATAM",
    "CBAM",
    "ARID"
   ]
  ],
  [
   "서비스 아키텍처",
   [
    "SOA",
    "모듈러 모놀리식 (Modular Monolith)",
    "MSA",
    "DDD (도메인 주도 설계)",
    "서비스 메시 (Service Mesh)",
    "서킷브레이커",
    "SAGA Pattern",
    "이벤트기반아키텍처(EDA)",
    "CQRS",
    "Polyglot Persistence"
   ]
  ],
  [
   "UI/UX",
   [
    "UI/UX",
    "전자정부 UI/UX 가이드",
    "휴리스틱 평가"
   ]
  ],
  [
   "구현과 코드 품질",
   [
    "클린 코드",
    "코드스멜",
    "리팩토링",
    "기술부채",
    "맥케이브 순환 복잡도",
    "할스테드 지표 (Halstead Metrics)",
    "페어 프로그래밍",
    "로우코드",
    "노코드",
    "바이브코딩"
   ]
  ],
  [
   "테스트 기초",
   [
    "SW 테스트",
    "ISO 29119",
    "테스트 오라클 (Test Oracle)",
    "테스트 커버리지",
    "MC/DC (변경 조건/결정 커버리지)"
   ]
  ],
  [
   "블랙박스 테스트",
   [
    "블랙박스 테스트",
    "동등 분할 (Equivalence Partitioning)",
    "경계값 분석 (Boundary Value Analysis)",
    "결정 테이블 테스트",
    "상태 전이 테스트",
    "페어와이즈 테스트 (Pairwise)",
    "분류 트리 기법 (Classification Tree)"
   ]
  ],
  [
   "화이트박스·통합 테스트",
   [
    "화이트박스 테스트",
    "콘콜릭 테스트 (Concolic Testing)",
    "뮤테이션 테스트(Mutation Test)",
    "통합 테스트",
    "상향식 통합 테스트",
    "하향식 통합 테스트",
    "회귀 테스트",
    "스모크·Sanity 테스트",
    "백투백 테스트 (Back-to-Back)"
   ]
  ],
  [
   "특수 목적 테스트",
   [
    "위험 기반 테스트 (Risk-Based Testing)",
    "탐색적 테스트 (Exploratory Testing)",
    "모델 기반 테스트 (MBT)",
    "키워드 기반 테스트 (KDT)",
    "퍼즈 테스트 (Fuzzing)",
    "몽키 테스트",
    "카오스테스트",
    "성능 테스트",
    "임베디드 소프트웨어 테스트(Embedded Software Test)",
    "A/B Test",
    "PoC (개념검증)",
    "파일럿 테스트",
    "BMT (SW 품질성능 평가시험)"
   ]
  ],
  [
   "AI 테스트",
   [
    "인공지능 SW 테스트 (메타모픽·뉴런 커버리지·안전반경)",
    "ISO/IEC TR 29119-11 (AI 시스템 테스트)",
    "메타모픽 테스트"
   ]
  ],
  [
   "테스트 주도 개발",
   [
    "TDD",
    "BDD"
   ]
  ],
  [
   "DevOps와 배포",
   [
    "DevOps",
    "CI/CD(Continuous Integration/Continuous Delivery)",
    "무중단배포",
    "카나리 배포 (Canary)",
    "SRE (Site Reliability Engineering)",
    "SLO·에러 버짓 (Error Budget)",
    "DevRel (Developer Relations)"
   ]
  ],
  [
   "보안 개발",
   [
    "Secure SDLC (위협 모델링)",
    "DevSecOps",
    "SAST",
    "DAST"
   ]
  ],
  [
   "품질",
   [
    "ISO25000 SQuRE",
    "ISO/IEC 25010의 주특성 및 부특성",
    "ISO 25041/25051",
    "품질보증(QA)",
    "품질통제(QC)",
    "QC 7가지 도구",
    "동료 검토 (워크스루)",
    "인스펙션",
    "정형 검증 (Formal Verification)",
    "CMMI",
    "ISO 15504 (SPICE)",
    "SP 인증",
    "GS 인증"
   ]
  ],
  [
   "SW 안전성",
   [
    "SW 안전성 분석",
    "FTA",
    "FMEA",
    "HAZOP",
    "STPA",
    "SW 안전성 확보 지침 (SW 안전진단)"
   ]
  ],
  [
   "유지보수",
   [
    "소프트웨어 유지보수 유형",
    "형상관리",
    "형상 베이스라인",
    "3R",
    "역공학",
    "재공학",
    "정보시스템 장애예방 및 대응"
   ]
  ],
  [
   "오픈소스",
   [
    "오픈소스 (개념, 특징, 현황, 4차산업혁명 시사점)",
    "OSS 오픈 소스 소프트웨어 라이선스",
    "OSS 라이선스 양립성",
    "오픈소스 라이선스 정책 변경",
    "OSPO (오픈소스 프로그램 오피스)",
    "이너소스 (InnerSource)"
   ]
  ],
  [
   "비용 산정",
   [
    "소프트웨어 비용 산정",
    "기능점수 (FP, Function Point)",
    "SW사업 대가산정 가이드",
    "소프트웨어(이하 SW) 운영단계 대가산정",
    "정보시스템 하드웨어 규모산정 지침"
   ]
  ],
  [
   "공공 SW사업",
   [
    "소프트웨어 진흥법",
    "공공 SW사업 추진 프로세스",
    "소프트웨어사업 영향평가",
    "분할발주",
    "상용SW 직접구매",
    "민간투자형 SW사업",
    "소프트웨어기술성평가기준지침",
    "제안서 평가 세부기준",
    "과업변경심의",
    "공공SW 과업변경·계약금액조정",
    "SW 에스크로 (임치제도)"
   ]
  ],
  [
   "감리",
   [
    "정보시스템 감리",
    "상주감리",
    "운영, 유지보수 감리",
    "클라우드 정보화 사업 감리 점검가이드",
    "빅데이터 정보화 사업 감리점검 가이드"
   ]
  ]
 ],
 "AI": [
  [
   "AI 개요",
   [
    "AI 발전 단계 (ANI·AGI·ASI)",
    "튜링 테스트",
    "지식 표현 (Knowledge Representation)",
    "전문가 시스템 (Expert System)",
    "퍼지 이론 (Fuzzy Logic)",
    "메타휴리스틱스(Metaheuristics)",
    "유전알고리즘",
    "귀납적사고(Inductive Reasoning)와 기계학습",
    "DSML(Data Science & Machine Learning) 프로젝트"
   ]
  ],
  [
   "데이터 준비",
   [
    "인공지능 학습용 데이터 구축",
    "데이터 전처리 (결측치 처리)",
    "이상치 (Outlier)",
    "원핫 인코딩 (One-hot Encoding)",
    "데이터 라벨링 (어노테이션)",
    "클래스 불균형",
    "합성 데이터 (Synthetic Data)",
    "데이터 차원 축소",
    "PCA (주성분 분석)",
    "모델중심AI",
    "데이터 중심 AI",
    "AI 데이터 품질관리 가이드라인",
    "생성형 인공지능 학습을 위한 멀티모달 데이터의 품질검증 방법(TTAK.KO-10.1558)"
   ]
  ],
  [
   "지도학습",
   [
    "지도학습",
    "선형 회귀 (릿지·라쏘)",
    "로지스틱 회귀",
    "머신러닝 의사결정나무 모델",
    "SVM",
    "KNN (K-최근접 이웃)",
    "배깅·랜덤포레스트",
    "부스팅 (AdaBoost·XGBoost)",
    "스태킹 (Stacking)"
   ]
  ],
  [
   "비지도학습",
   [
    "비지도학습",
    "K-means",
    "계층적 군집 (덴드로그램)",
    "DBSCAN",
    "EM 클러스터링 (GMM)",
    "SOM (자기조직화 지도)",
    "실루엣 계수"
   ]
  ],
  [
   "기타 학습 방식",
   [
    "준지도학습 (Semi-supervised)",
    "자기지도학습 (Self-supervised)",
    "능동학습 (Active Learning)",
    "Few-shot 학습 (Zero·One·Few-shot)",
    "전이학습(Transfer Learning)",
    "연합 학습"
   ]
  ],
  [
   "강화학습",
   [
    "강화학습",
    "Q-Learning",
    "DQN (Deep Q-Network)",
    "MCTS (몬테카를로 트리 탐색)",
    "역강화학습 (IRL)",
    "Sim2Real"
   ]
  ],
  [
   "모델 평가",
   [
    "과적합 (Overfitting)",
    "ML 편향 (AI 편향)",
    "K-fold Cross Validation",
    "혼동행렬",
    "머신러닝(Machine Learning) 성능지표",
    "ROC 곡선·AUC",
    "PR 곡선 (Precision-Recall)"
   ]
  ],
  [
   "신경망 기초",
   [
    "인공신경망 (Artificial Neural Network)",
    "퍼셉트론",
    "피드 포워드 뉴럴 네트워크",
    "활성화함수",
    "손실 함수 (Loss Function)",
    "역전파 Backpropagation",
    "경사하강법 (Gradient Descent)",
    "기울기 소실 (Vanishing Gradient)",
    "딥러닝 (Deep Learning)",
    "파라미터",
    "하이퍼파라미터",
    "베이지안 최적화(Bayesain Optimization)",
    "정규화 (L1·L2 Regularization)",
    "드롭아웃 (Dropout)",
    "파괴적 망각 (Catastrophic Forgetting)"
   ]
  ],
  [
   "CNN과 비전",
   [
    "CNN (합성곱 신경망)",
    "EfficientNet",
    "R-CNN (객체 탐지)",
    "YOLO",
    "IoU (Intersection over Union)",
    "U-Net",
    "VIT"
   ]
  ],
  [
   "순환·그래프 신경망",
   [
    "RNN (순환 신경망)",
    "LSTM (장단기 메모리)",
    "GRU (게이트 순환 유닛)",
    "GNN",
    "SNN(Spiking Neural Networks)"
   ]
  ],
  [
   "생성 모델",
   [
    "오토인코더 (Autoencoder) - 생성형AI 기술",
    "VAE(Variational AutoEncoder)",
    "GAN (생성적 적대 신경망)",
    "디퓨전 모델 (Stable Diffusion)",
    "딥페이크"
   ]
  ],
  [
   "자연어 처리",
   [
    "자연어 처리",
    "TF-IDF",
    "워드임베딩",
    "임베딩(Embedding)",
    "기계 독해 (MRC)",
    "음성 인식 (STT)",
    "음성 추론 모델 (Speech Reasoning Model)",
    "자연어모델 (언어모델, Language Model)"
   ]
  ],
  [
   "트랜스포머와 LLM",
   [
    "Self-Attention 메커니즘",
    "트랜스포머 (Transformer)",
    "BERT",
    "GPT (Generative Pre-trained Transformer)",
    "LLM (거대언어모델)",
    "인공지능 파운데이션 모델",
    "생성형 인공지능 학습 (사전학습·SFT·선호 정렬)",
    "MoE (Mixture of Experts)",
    "sLLM(small Large Language Model)",
    "오픈 웨이트",
    "멀티모달(Multimodal) LLM",
    "LQM (대규모 정량 모델, Large Quantitative Model)",
    "LAM (대규모 행동 모델)",
    "버티컬 AI (Vertical AI)",
    "프론티어 AI (미토스)"
   ]
  ],
  [
   "LLM 튜닝과 정렬",
   [
    "파인튜닝",
    "PEFT",
    "RLHF (인간 피드백 강화학습)",
    "DPO (직접 선호 최적화)",
    "머신 언러닝"
   ]
  ],
  [
   "LLM 경량화와 추론",
   [
    "경량 AI 모델 (모델 경량화)",
    "지식 증류 (Knowledge Distillation)",
    "터보퀀트",
    "페이지드 어텐션 (Paged Attention)",
    "AI 추론 인프라스트럭처 벤치마크 평가지표"
   ]
  ],
  [
   "프롬프트와 RAG",
   [
    "프롬프트 엔지니어링",
    "CoT (Chain-of-Thought)",
    "AI 환각 (Hallucination)",
    "RAG",
    "Advanced RAG",
    "Modular RAG",
    "GraphRAG",
    "Agentic RAG",
    "RIG (Retrieval Interleaved Generation)",
    "LangChain 프레임워크",
    "TEXT2SQL",
    "AI 컨텍스트 플랫폼 (AI Context Platform)",
    "하네스 엔지니어링 (Harness Engineering)"
   ]
  ],
  [
   "에이전트",
   [
    "Agentic AI",
    "MAS 다중 에이전트 시스템",
    "MCP (Model Context Protocol)",
    "A2A·AP2 (에이전트 간 통신·결제)",
    "AgenticOps"
   ]
  ],
  [
   "월드 모델",
   [
    "VLM·VLA",
    "월드 모델 (World Model)",
    "월드 모델·공간지능·LGM"
   ]
  ],
  [
   "AI 운영과 품질",
   [
    "MLOps (ModelOps)",
    "데이터·컨셉 드리프트",
    "LLMOps (FMOps)",
    "LLM 벤치마크",
    "AI 테스트 (AI 품질 검증)",
    "AI 품질보증",
    "AI 감리",
    "AI 대가산정"
   ]
  ],
  [
   "AI 반도체",
   [
    "GPU·GPGPU",
    "GPUaaS (서비스형 GPU)",
    "TPU (Tensor Processing Unit)",
    "NPU(Neural Processing Unit)",
    "뉴로모픽칩",
    "HBM (고대역폭 메모리)",
    "PIM (Processing-in-Memory)",
    "AIaaS(개념, 특징, 고려사항)",
    "양자머신러닝(주요기술, 알고리즘, 기존 머신러닝과 비교)"
   ]
  ],
  [
   "AI 보안",
   [
    "적대적공격",
    "프롬프트 인젝션(Prompt Injection)",
    "탈옥 (Jailbreak)",
    "OWASP LLM Top 10",
    "MCP 보안 취약점",
    "고성능 AI 모델의 보안 위협과 대응",
    "인공지능 가드레일",
    "AI 레드티밍"
   ]
  ],
  [
   "신뢰성과 거버넌스",
   [
    "AI 리스크 (보안, 프라이버시, 사회적)",
    "AI 역기능의 주요 유형 (사회·윤리·정보·기술·환경)",
    "XAI (설명 가능한 AI)",
    "인공지능 신뢰성 (AI Trustworthiness)",
    "AI 신뢰성 검인증제도 CAT",
    "AI TRiSM",
    "AI 거버넌스",
    "ISO 42001:2023",
    "AI RMF(Risk Management Framework)",
    "범용 인공지능 위험관리 프레임워크",
    "ISO/PAS 8800:2024 AI 안전 확보"
   ]
  ],
  [
   "윤리와 법제도",
   [
    "인공지능 윤리기준 (2020)",
    "대한민국 인공지능 윤리원칙 (2026 제정·3대 가치 7대 원칙)",
    "AI 기본법",
    "EU AI Act",
    "AI 워터마크 (비가시성 워터마크)",
    "AI 창작물 지식재산권",
    "AI 프라이버시 리스크 관리 모델",
    "생성형 AI 개인정보 처리 안내서",
    "자동화된 결정 대응권",
    "생성형AI 서비스 이용자보호 가이드라인",
    "인공지능 리터러시"
   ]
  ],
  [
   "공공과 산업 활용",
   [
    "소버린ai",
    "범정부 AI 공통기반",
    "공공 부문 초거대 AI 도입·활용 가이드라인",
    "의료 AX (의료 AI 전환)",
    "CDSS (임상의사결정지원시스템)",
    "협업 필터링 (추천 시스템)",
    "정서인공지능 Affective Artificial Intelligence"
   ]
  ]
 ],
 "보안": [
  [
   "정보보안 기초",
   [
    "정보보안",
    "심층방어 (계층적 방어체계)",
    "보안 위험관리 (SRM)",
    "NIST CSF",
    "사이버 레질리언스"
   ]
  ],
  [
   "대칭키 암호",
   [
    "대칭키 암호",
    "스트림 암호 Stream Cipher",
    "블록 암호 (Block Cipher)",
    "Feistel",
    "SPN",
    "블록 암호 운용모드",
    "형태보존암호 (FPE)"
   ]
  ],
  [
   "공개키 암호",
   [
    "공개키 암호 (RSA)",
    "디피-헬만 키 교환",
    "타원곡선 암호 (ECC)",
    "전자봉투",
    "해시함수",
    "메시지 인증 코드(Message Authentication Code)",
    "전자서명",
    "이중서명",
    "PKI (공개키 기반구조)",
    "SSL/TLS (TLS 1.3)",
    "KCMVP"
   ]
  ],
  [
   "양자와 차세대 암호",
   [
    "HNDL(Harvest Now Decrypt Later) 공격",
    "PQC 양자내성암호",
    "QKD 양자키분배",
    "암호 민첩성 (Crypto Agility)",
    "암호 전환 (암호 민첩성)",
    "AI 기반 암호 분석",
    "동형암호 (Homomorphic Encryption)",
    "영지식증명 (ZKP)"
   ]
  ],
  [
   "인증",
   [
    "사용자인증",
    "OTP",
    "FIDO",
    "패스키 (Passkey)",
    "무자각 지속인증",
    "안면인식 결제서비스",
    "SSO",
    "커버로스 (Kerberos)",
    "OAuth 2.0",
    "JWT (Json Web Token)",
    "RADIUS·DIAMETER",
    "NIST SP 800-63-4 디지털 신원 가이드라인"
   ]
  ],
  [
   "접근통제와 제로 트러스트",
   [
    "접근통제",
    "접근통제 모델 (BLP·Biba·클락윌슨·만리장성)",
    "IAM (IDaaS·PMI·EAM)",
    "비인간 신원(NHI)의 보안 취약점",
    "AI 에이전트 아이덴티티",
    "제로 트러스트(Zero Trust)",
    "제로 트러스트 가이드라인 2.0",
    "CARTA",
    "보안 운영체제 (Secure OS)"
   ]
  ],
  [
   "네트워크 공격",
   [
    "포트·취약점 스캐닝",
    "스니핑",
    "스푸핑",
    "변조·위조 공격",
    "DDoS",
    "DRDoS",
    "미라이 봇넷",
    "DDoS 사이버대피소",
    "DNS 보안 (DNSSEC·DNS 터널링)",
    "동적 WEP키 (Dynamic WEP Key)",
    "Tor (양파 라우팅)"
   ]
  ],
  [
   "네트워크 보안",
   [
    "방화벽",
    "IDS",
    "IPS",
    "웹방화벽",
    "리버스 프록시 (Reverse Proxy)",
    "VPN",
    "IPSec",
    "NAC (Network Access Control)",
    "허니팟·사이버 디셉션",
    "망분리",
    "금융망분리규제완화 방안",
    "N2SF"
   ]
  ],
  [
   "시스템 공격",
   [
    "버퍼 오버플로우",
    "부채널 공격",
    "스펙터·멜트다운",
    "EMP 공격 (ElectroMagnetic Pulse)",
    "제로데이 (Zero-Day) 취약점"
   ]
  ],
  [
   "악성코드",
   [
    "악성코드 유형 (웜·바이러스·트로이목마)",
    "랜섬웨어",
    "RaaS",
    "인포스틸러(InfoStealer)",
    "파일리스 악성코드",
    "BPF(Berkeley Packet Filter) door",
    "자율형 AI 악성코드 (에이전틱 멀웨어·오펜시브 AI)",
    "악성코드 분석기법",
    "샌드박스",
    "CDR"
   ]
  ],
  [
   "사회공학과 계정 탈취",
   [
    "사회공학 (비즈니스 스캠·BEC)",
    "피싱 (스미싱·파밍·큐싱)",
    "크리덴셜 스터핑(Credential Stuffing)"
   ]
  ],
  [
   "웹 보안",
   [
    "OWASP Top 10",
    "SQL 인젝션",
    "XSS",
    "CSRF",
    "PHP2Shell (CVE-2026-109618·109619)",
    "시큐어코딩"
   ]
  ],
  [
   "APT와 위협 대응",
   [
    "APT공격",
    "사이버 킬체인",
    "MITRE ATT&CK",
    "TTPs (Tactics, Techniques and Procedures)",
    "침해지표 (IoC, Indicators of Compromise)",
    "위협헌팅",
    "취약점 공유체계 (CVE·CWE·C-TAS)",
    "사이버전 (탈린 매뉴얼)"
   ]
  ],
  [
   "보안 관제",
   [
    "보안관제서비스",
    "ESM·UTM",
    "SIEM",
    "SOAR",
    "EDR",
    "XDR",
    "FDS"
   ]
  ],
  [
   "노출 관리와 모의 침투",
   [
    "ASM·CTEM",
    "자율 노출 교정 (AER, Autonomous Exposure Remediation)",
    "BAS (Breach and Attack Simulation)",
    "AI 퍼플티밍 (AI Purple Teaming)",
    "AI 기반 자율 침투테스트 (Autonomous Penetration Testing)"
   ]
  ],
  [
   "공급망과 OT",
   [
    "공급망 보안 (Supply Chain Security)",
    "SBOM",
    "AI 공급망 보안 (데이터 포이즈닝·AI-BOM)",
    "OT 보안"
   ]
  ],
  [
   "데이터 보호",
   [
    "DLP",
    "DRM",
    "디지털 워터마킹·핑거프린팅",
    "스테가노그래피"
   ]
  ],
  [
   "디지털 포렌식",
   [
    "디지털포렌식",
    "파일 슬랙 (File Slack)",
    "파일 카빙 (File Carving) 기법",
    "안티포렌식",
    "E-discovery"
   ]
  ],
  [
   "AI 보안",
   [
    "생성형AI 보안 가이드라인",
    "ISO/IEC 27090 (AI 보안 위협 대응 지침)",
    "모델 전도 공격 (Model Inversion)",
    "AI 추론 공격·프라이버시 침해",
    "Model DoS",
    "AI 하이재킹 (에이전트 하이재킹)",
    "AI 에이전트 보안 (OWASP Agentic Top 10)"
   ]
  ],
  [
   "개인정보 법제도",
   [
    "OECD 프라이버시 8원칙",
    "개인정보보호법",
    "2026 개인정보 보호법 개정",
    "개인정보의 안전성 확보조치 기준",
    "데이터 3법",
    "GDPR",
    "CBPR",
    "개인정보 중심설계 (PbD)",
    "개인정보 영향평가 (PIA)",
    "CCTV 개인정보보호 (영상정보처리기기)",
    "공개된 개인정보 처리 안내서",
    "공공 AX 프라이버시 보호 안내서",
    "공공 마이데이터",
    "마이데이터 전송 보안 안내서"
   ]
  ],
  [
   "개인정보 비식별",
   [
    "PET",
    "가명처리 (비식별 조치 가이드)",
    "가명정보 처리 가이드라인 (2026 전면 개정·위험도 3단계)",
    "프라이버시 보호모델 (K-익명성·L-다양성·T-근접성)",
    "차분 프라이버시 (Differential Privacy)",
    "합성데이터 (Synthetic Data)",
    "MPC (다자간 안전 연산)",
    "개인정보 안심구역"
   ]
  ],
  [
   "침해 사고 사례",
   [
    "개인정보 유출사고 대응",
    "SKT 유심 해킹 사고 (2025)",
    "KT 펨토셀 해킹 사고 (2025)",
    "쿠팡 개인정보 유출 사고 (2025)"
   ]
  ],
  [
   "보안 관리체계와 인증",
   [
    "ISO 27001",
    "ISMS-P",
    "CC 인증",
    "정보보호 제품 신속 확인 제도",
    "정보보호공시",
    "CISO·CPO",
    "정보통신기반보호법",
    "국내 규제에 따른 정보보호 컴플라이언스"
   ]
  ]
 ],
 "디지털서비스": [
  [
   "클라우드 기초",
   [
    "클라우드 서비스 모델 (IaaS·PaaS·SaaS)",
    "클라우드 구축 유형 (배포 모델)",
    "Daas",
    "VDI (데스크톱 가상화)",
    "SBC (Server Based Computing)",
    "응용프로그램 가상화 (Application Virtualization)",
    "CSP·CSB·MSP (클라우드 사업자 유형)",
    "멀티클라우드",
    "Cloud Agnostic (클라우드 종속성 회피 설계)",
    "소버린 클라우드",
    "지오패트리에이션",
    "산업 클라우드 플랫폼"
   ]
  ],
  [
   "가상화와 컨테이너",
   [
    "가상화",
    "하이퍼바이저(Hypervisor)",
    "스토리지 가상화 (Storage Virtualization)",
    "오픈스택 (OpenStack)",
    "컨테이너",
    "도커 (Docker)",
    "쿠버네티스",
    "Helm",
    "쿠버네티스 보안"
   ]
  ],
  [
   "클라우드 네이티브",
   [
    "클라우드 네이티브",
    "서버리스 컴퓨팅",
    "오토스케일링 (Auto Scaling)",
    "IaC",
    "플랫폼 엔지니어링(Platform Engineering)",
    "AI 네이티브 개발 플랫폼",
    "일회용 애플리케이션 (Disposable App)"
   ]
  ],
  [
   "클라우드 전환과 운영",
   [
    "클라우드 마이그레이션 (6R)",
    "랜딩존 (Landing Zone)",
    "클라우드 상호운용성",
    "CMP (클라우드 관리 플랫폼)",
    "FinOps",
    "FOCUS (FinOps 비용 데이터 표준)"
   ]
  ],
  [
   "클라우드 보안",
   [
    "CSAP (클라우드 보안인증)",
    "ISO/IEC 27017·27018",
    "CASB",
    "SASE",
    "CSPM·CWPP",
    "SECaaS (Security as a Service)",
    "기밀 컴퓨팅 (Confidential Computing)"
   ]
  ],
  [
   "공공 클라우드",
   [
    "클라우드컴퓨팅법",
    "공공기관 클라우드 컴퓨팅 서비스 이용",
    "디지털서비스 전문 계약제도",
    "PPP 클라우드 (민관협력형)"
   ]
  ],
  [
   "데이터센터",
   [
    "SDDC",
    "HCI (하이퍼컨버지드 인프라)",
    "DCIM",
    "마이크로 데이터센터",
    "AI 데이터센터 (AI 팩토리)",
    "AI 슈퍼컴퓨팅 플랫폼",
    "에너지 효율 컴퓨팅"
   ]
  ],
  [
   "컴퓨팅 패러다임",
   [
    "그리드 컴퓨팅",
    "유틸리티 컴퓨팅",
    "자율 컴퓨팅 (Autonomic Computing)",
    "인메모리 컴퓨팅",
    "패브릭 컴퓨팅",
    "하이브리드 컴퓨팅",
    "인터미턴트 컴퓨팅",
    "양자 얽힘 (Quantum Entanglement)"
   ]
  ],
  [
   "엣지와 상황인식",
   [
    "엣지컴퓨팅",
    "포그 컴퓨팅 (Fog Computing)",
    "MEC (Multi-access Edge Computing)",
    "엣지 AI (Edge AI)",
    "온디바이스 AI (On-Device AI)",
    "DSLM (도메인 특화 언어모델)",
    "상황인식 컴퓨팅 (Context-Aware)",
    "앰비언트 컴퓨팅(Ambient Computing)",
    "환경 통합 지능 (Ambient Invisible Intelligence)",
    "행동인터넷(IoB, Internet of Behavior)"
   ]
  ],
  [
   "API와 메시징",
   [
    "Rest API",
    "SOAP",
    "OAS (OpenAPI Specification)",
    "API Gate",
    "APIM",
    "메시지 큐잉 (Message Queuing)"
   ]
  ],
  [
   "웹 기술",
   [
    "HTML5",
    "반응형 웹 (Responsive Web)",
    "웹 스토리지·쿠키",
    "웹소켓 (WebSocket)",
    "WebRTC",
    "서비스 워커·PWA",
    "검색엔진",
    "크롤링·스크래핑",
    "딥웹·다크웹",
    "시맨틱웹·온톨로지",
    "웹 3.0",
    "Agentic Web",
    "전자정부 웹사이트 품질관리지침",
    "웹진단지표"
   ]
  ],
  [
   "블록체인",
   [
    "블록체인 (분산원장)",
    "머클 트리 (Merkle Tree)",
    "합의 알고리즘 (Consensus)",
    "비트코인 (UTXO)",
    "하드포크·소프트포크",
    "세그윗 (SegWit)",
    "라이트닝 네트워크",
    "이더리움",
    "스마트 계약 (Smart Contract)",
    "하이퍼레저 패브릭",
    "DAG 기반 분산원장"
   ]
  ],
  [
   "디지털 자산",
   [
    "DID (분산 신원증명)",
    "DeFi (탈중앙화 금융)",
    "NFT (대체불가능토큰)",
    "STO (증권형 토큰 발행)",
    "스테이블코인",
    "CBDC"
   ]
  ],
  [
   "XR과 메타버스",
   [
    "XR (확장현실: VR·AR·MR)",
    "공간 컴퓨팅 (Spatial Computing)",
    "HMD (Head Mounted Display)",
    "스마트 글래스",
    "AI 안경 (스마트 글래스)",
    "홀로그램",
    "실감 콘텐츠 (6DoF·MIV)",
    "촉각 인터넷 (Tactile Internet)",
    "메타버스",
    "디지털 휴먼",
    "가상융합산업진흥법"
   ]
  ],
  [
   "측위와 공간정보",
   [
    "GPS (GNSS)",
    "DGPS (Differential GPS)",
    "SBAS (위성기반 보강시스템)",
    "셀 기반 측위 (Cell-ID·AoA·TDoA)",
    "핑거프린팅 측위",
    "IPS (실내 측위 시스템)",
    "RTLS (실시간 위치추적시스템)",
    "SLAM (동시적 위치추정·지도작성)",
    "GIS (지리정보시스템)",
    "CityGML·IndoorGML"
   ]
  ],
  [
   "인식과 인터페이스",
   [
    "RFID",
    "NFC",
    "QR코드·바코드",
    "Zero UI",
    "BCI (뇌-컴퓨터 인터페이스)",
    "휴먼 증강 (Human Augmentation)",
    "웨트웨어 서비스 (WaaS, Wetware as a Service)",
    "에이블테크 (AbleTech)"
   ]
  ],
  [
   "스마트 제조",
   [
    "스마트 팩토리",
    "인더스트리 5.0",
    "CPS (사이버물리시스템)",
    "디지털 트윈",
    "도시 디지털 트윈 (UDT)",
    "SDM (Software Defined Manufacturing)",
    "ISA-95",
    "SCADA",
    "산업제어시스템 퍼듀모델",
    "IEC 62443",
    "스턱스넷 (Stuxnet)"
   ]
  ],
  [
   "기능안전",
   [
    "기능안전 (Functional Safety)",
    "IEC 61508 (SIL)",
    "ISO26262 ASIL"
   ]
  ],
  [
   "자율주행과 교통",
   [
    "ADAS",
    "ADS",
    "라이다 (LiDAR)",
    "HD맵 (정밀지도)",
    "SDV (소프트웨어 정의 차량)",
    "AUTOSAR",
    "TARA (위협 분석 및 위험 평가)",
    "ITS (지능형교통체계)",
    "C-ITS (협력 지능형교통체계)",
    "MaaS (서비스형 모빌리티)",
    "스마트시티 통합플랫폼",
    "자율운항선박 (MASS) 사이버보안"
   ]
  ],
  [
   "드론",
   [
    "드론 (UAV)",
    "CNPC (제어·비제어 통신)",
    "안티드론",
    "UAM (도심항공교통)",
    "밀리테크 (MilTech)"
   ]
  ],
  [
   "로봇",
   [
    "RPA (로보틱 프로세스 자동화)",
    "피지컬AI",
    "로봇 파운데이션 모델",
    "로봇 SW 플랫폼·URC",
    "휴머노이드 로봇",
    "다기능 로봇 (Polyfunctional Robot)",
    "지능형 로봇법",
    "기계 고객 (Machine Customer)"
   ]
  ],
  [
   "에너지",
   [
    "스마트그리드",
    "AMI",
    "마이크로- 그리드",
    "ESS (에너지저장장치)",
    "VPP (가상발전소)",
    "에너지 하베스팅",
    "지속가능 기술 (Sustainable Technology)"
   ]
  ],
  [
   "의료",
   [
    "EMR·OCS (전자의무기록·처방전달)",
    "PHR (개인건강기록)",
    "PACS (의료영상저장전송시스템)",
    "DICOM",
    "HL7 FHIR",
    "디지털 치료기기 (DTx, Digital Therapeutics)"
   ]
  ],
  [
   "AI 신뢰와 보안",
   [
    "AI 보안 플랫폼",
    "선제적 사이버보안 (Preemptive Cybersecurity)",
    "디지털 출처 확인 (Digital Provenance)",
    "허위정보 보안 (Disinformation Security)"
   ]
  ]
 ]
};
