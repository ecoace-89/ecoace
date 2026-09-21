import { TournamentFormat, WorkflowStep, FeatureItem, ComparisonRow, Testimonial, FaqItem } from '../types';

export const TOURNAMENT_FORMATS: TournamentFormat[] = [
  {
    id: 'preset-doubles',
    index: '01',
    title: {
      en: 'Pre-set Partner Doubles',
      vi: 'Đăng ký theo cặp sẵn',
    },
    description: {
      en: 'Athletes register with their designated partner from the start. Ideal for Men’s, Women’s, and Mixed doubles competitive divisions.',
      vi: 'Vận động viên chọn đối tác từ đầu, phù hợp giải đôi Nam, đôi Nữ hoặc đôi hỗn hợp thi đấu tranh hạng.',
    },
    tag: {
      en: 'Fixed Teams',
      vi: 'Cố định cặp',
    },
    iconName: 'Users',
    idealFor: {
      en: 'Championship divisions & official league brackets',
      vi: 'Giải vô địch và các hạng đấu tranh cúp chính thức',
    },
  },
  {
    id: 'random-pairing',
    index: '02',
    title: {
      en: 'Blind Draw & Random Pairing',
      vi: 'Ghép cặp ngẫu nhiên',
    },
    description: {
      en: 'Solo registration. The system automatically creates fair random pairings and publishes matchups instantly across devices.',
      vi: 'Đăng ký cá nhân, ban tổ chức ghép ngẫu nhiên và có thể công bố cặp ngay trên hệ thống một cách minh bạch.',
    },
    tag: {
      en: 'Blind Draw',
      vi: 'Bốc thăm ngẫu nhiên',
    },
    iconName: 'Shuffle',
    idealFor: {
      en: 'Community mixers & icebreaker club events',
      vi: 'Giải giao lưu gắn kết và sự kiện mở màn câu lạc bộ',
    },
  },
  {
    id: 'skill-based',
    index: '03',
    title: {
      en: 'Skill-Tiered Matchmaking',
      vi: 'Ghép theo trình độ',
    },
    description: {
      en: 'Classify players by skill rating (A/B/C or DUPR 2.5–5.0). Automatically balances pairings like A+ with A- or groups into balanced tiers.',
      vi: 'Khai báo A/B/C và ghép theo công thức như A+ với A− hoặc quy tắc riêng của giải để đảm bảo cân bằng trình độ.',
    },
    tag: {
      en: 'Rating Balanced',
      vi: 'Cân bằng trình độ',
    },
    iconName: 'Award',
    idealFor: {
      en: 'Club ladder tournaments & multi-level cups',
      vi: 'Giải câu lạc bộ phân hạng và đấu trình nhiều bảng',
    },
  },
  {
    id: 'rotating-doubles',
    index: '04',
    title: {
      en: 'Rotating Partner Mixer',
      vi: 'Cá nhân xoay cặp',
    },
    description: {
      en: 'Players switch partners every round. Individual game points are accumulated; top individual scorers advance to the championship finals.',
      vi: 'Mỗi vòng đổi bạn thi đấu, tính điểm cá nhân; nhóm dẫn đầu có thể vào bán kết và chung kết tranh cúp.',
    },
    tag: {
      en: 'King of Court',
      vi: 'Xoay cặp tính điểm',
    },
    iconName: 'Repeat',
    idealFor: {
      en: 'Social Friday nights & corporate internal fun days',
      vi: 'Sự kiện giao lưu cuối tuần và ngày hội thể thao công ty',
    },
  },
  {
    id: 'mixed-gender',
    index: '05',
    title: {
      en: 'Gender-Balanced Mixed Pairings',
      vi: 'Ghép Nam / Nữ',
    },
    description: {
      en: 'Automated roster verification ensures exact Male/Female team balance for mixed doubles divisions without manual spreadsheet math.',
      vi: 'Tự động kiểm soát giới tính khi ghép đội cho các nội dung đôi hỗn hợp, không lo thiếu hoặc lệch cặp.',
    },
    tag: {
      en: 'Mixed Doubles',
      vi: 'Đôi hỗn hợp',
    },
    iconName: 'HeartHandshake',
    idealFor: {
      en: 'Mixed doubles tournaments & company sports cups',
      vi: 'Các giải đôi nam nữ và hội thao phong trào doanh nghiệp',
    },
  },
  {
    id: 'custom-pools',
    index: '06',
    title: {
      en: 'Custom Pools to Knockout',
      vi: 'Tùy chỉnh thủ công & Chia bảng',
    },
    description: {
      en: 'Directors have full control to manually seed brackets, assign custom pool sizes, and route top seeds into single or double elimination.',
      vi: 'Ban tổ chức chủ động chọn đội, chia bảng và sửa cấu hình với những trường hợp đặc biệt, liên kết vào vòng knock-out.',
    },
    tag: {
      en: 'Full Flexibility',
      vi: 'Linh hoạt tối đa',
    },
    iconName: 'Settings2',
    idealFor: {
      en: 'Multi-day invitationals with special local tournament rules',
      vi: 'Giải mở rộng quy mô lớn có điều lệ đặc thù',
    },
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: '01',
    title: {
      en: 'Configure Tournament',
      vi: 'Thiết lập giải',
    },
    subtitle: {
      en: 'Categories, skill tiers, courts & custom rules',
      vi: 'Nội dung, trình, sân và luật thi đấu',
    },
    details: {
      en: ['Define points (11, 15, or 21)', 'Set court count & availability', 'Custom tiebreak algorithms'],
      vi: ['Thiết lập điểm chạm (11, 15 hoặc 21)', 'Cấu hình số sân và khung giờ', 'Quy tắc tính chỉ số phụ tự động'],
    },
    icon: 'Sliders',
  },
  {
    step: '02',
    title: {
      en: 'Register Athletes',
      vi: 'Nhập Vận động viên',
    },
    subtitle: {
      en: 'Singles, doubles pairs, or corporate teams',
      vi: 'Cá nhân, cặp hoặc đội tuyển',
    },
    details: {
      en: ['Excel / CSV batch import', 'DUPR / skill tier tagging', 'Instant partner check-in status'],
      vi: ['Nhập file Excel/CSV siêu tốc', 'Gắn nhãn trình độ & phân hạt giống', 'Theo dõi trạng thái điểm danh tức thì'],
    },
    icon: 'UserPlus',
  },
  {
    step: '03',
    title: {
      en: 'Intelligent Auto-Schedule',
      vi: 'Sinh lịch thông minh',
    },
    subtitle: {
      en: 'Matches, court slots & mandatory rest buffers',
      vi: 'Ghép trận, lượt và điều phối sân',
    },
    details: {
      en: ['Zero athlete overlaps', 'Balanced court rest intervals', 'One-click live publish'],
      vi: ['Chống trùng vận động viên 100%', 'Tự động tính thời gian nghỉ hồi sức', 'Xuất bản lịch đấu tức thì cho toàn giải'],
    },
    icon: 'Calendar',
  },
  {
    step: '04',
    title: {
      en: 'Court-Side Operations',
      vi: 'Điều hành & Chấm điểm',
    },
    subtitle: {
      en: 'Live match dispatch & digital umpire scoring',
      vi: 'Gọi trận và cập nhật điểm trực tiếp',
    },
    details: {
      en: ['Mobile referee scorekeeper', 'Instant court call notifications', 'Public live TV leaderboard stream'],
      vi: ['Trọng tài nhập điểm trên điện thoại', 'Thông báo gọi sân tức thì', 'Màn hình TV công cộng hiển thị điểm realtime'],
    },
    icon: 'Activity',
  },
  {
    step: '05',
    title: {
      en: 'Trophies & Archive',
      vi: 'Trao giải & Lưu trữ',
    },
    subtitle: {
      en: 'Automatic podium, stats & permanent history',
      vi: 'Kết quả, cúp vàng và lịch sử giải',
    },
    details: {
      en: ['Instant champion calculations', 'Downloadable bracket & medal reports', 'Reusable configuration for next season'],
      vi: ['Xác định nhà vô địch trong 1 giây', 'Xuất báo cáo tổng kết và hình ảnh', 'Lưu trữ dữ liệu để tái sử dụng mùa sau'],
    },
    icon: 'Trophy',
  },
];

export const FEATURE_ITEMS: FeatureItem[] = [
  {
    icon: 'Layers',
    title: {
      en: 'Multi-Division Concurrent Events',
      vi: 'Cấu hình nhiều nội dung',
    },
    description: {
      en: 'Run Men’s Doubles 3.0, Mixed 3.5, and Open divisions simultaneously on the same venue without scheduling friction.',
      vi: 'Tổ chức nhiều trình và nhiều nội dung thi song song trong cùng một giải đấu với lịch điều phối mượt mà.',
    },
    badge: {
      en: 'TOURNAMENT FLEXIBILITY',
      vi: 'LINH HOẠT THEO GIẢI',
    },
    highlight: true,
  },
  {
    icon: 'Zap',
    title: {
      en: 'Smart Conflict-Free Scheduling',
      vi: 'Sinh lịch thông minh',
    },
    description: {
      en: 'Eliminate manual math. The algorithm guarantees fair court distribution, handles player rest breaks, and optimizes venue runtime.',
      vi: 'Giảm thao tác ghép trận, chia lượt và điều phối sân bằng tay. Ngăn chặn triệt để tình trạng một VĐV bị gọi 2 sân cùng lúc.',
    },
    badge: {
      en: 'ZERO SCHEDULING ERRORS',
      vi: 'GIẢM SAI SÓT',
    },
  },
  {
    icon: 'Radio',
    title: {
      en: 'Real-Time Public Scoring',
      vi: 'Kết quả trực tiếp Real-Time',
    },
    description: {
      en: 'Scores, live standings, and dynamic bracket progression are streamed to athletes and fans on any smartphone instantly.',
      vi: 'Tỷ số, bảng xếp hạng và nhánh đấu được cập nhật liên tục trên trang công khai để khán giả và VĐV chủ động theo dõi.',
    },
    badge: {
      en: 'REAL-TIME TRANSPARENCY',
      vi: 'MINH BẠCH REALTIME',
    },
  },
  {
    icon: 'ShieldCheck',
    title: {
      en: 'Role-Based Access Control',
      vi: 'Phân quyền rõ ràng theo vai trò',
    },
    description: {
      en: 'Directors manage brackets, court umpires enter set scores, while players and spectators view public tournament hubs without clutter.',
      vi: 'Ban tổ chức, trọng tài, vận động viên và người xem chỉ thấy đúng chức năng cần thiết, bảo mật và chuẩn xác.',
    },
    badge: {
      en: 'RIGHT PERSON · RIGHT TOOL',
      vi: 'ĐÚNG NGƯỜI · ĐÚNG VIỆC',
    },
    highlight: true,
  },
  {
    icon: 'Tv',
    title: {
      en: 'Court TV & Venue Public Display',
      vi: 'Màn hình công cộng tại sân',
    },
    description: {
      en: 'Turn any TV, tablet, or projector into a grand live tournament scoreboard showing current court status, next matches, and rankings.',
      vi: 'Trình chiếu lịch đấu, trận tiếp theo và kết quả trên TV tại khu vực thi đấu giúp khán giả và vận động viên luôn chủ động.',
    },
    badge: {
      en: 'SPECTATOR ENGAGEMENT',
      vi: 'KHÁN GIẢ CHỦ ĐỘNG',
    },
    highlight: true,
  },
  {
    icon: 'DownloadCloud',
    title: {
      en: 'Export & Permanent Tournament History',
      vi: 'Xuất và lưu trữ dữ liệu tập trung',
    },
    description: {
      en: 'Preserve complete player records, game statistics, and bracket archives. Re-seed future tournaments or export data to Excel anytime.',
      vi: 'Giữ lại toàn bộ lịch đấu, kết quả và thông tin giải để tra cứu, báo cáo thành tích hoặc tái sử dụng cấu hình mùa sau.',
    },
    badge: {
      en: 'PERSISTENT RECORDS',
      vi: 'KHÔNG MẤT LỊCH SỬ',
    },
  },
];

export const COMPARISON_DATA: ComparisonRow[] = [
  {
    aspect: {
      en: 'Bracket & Scheduling',
      vi: 'Chia bảng & Xếp lịch',
    },
    traditional: {
      en: 'Disjointed Excel sheets, messy copy-pasting, manual time calculation',
      vi: 'File Excel phức tạp, copy-paste dễ nhầm, tính giờ thủ công',
    },
    ecoace: {
      en: 'Configured in 1 automated stream with instant conflict checks',
      vi: 'Cấu hình thể thức trong một luồng, tự động hóa toàn bộ lịch đấu',
    },
  },
  {
    aspect: {
      en: 'Player & Score Updates',
      vi: 'Cập nhật điểm & Lịch thi',
    },
    traditional: {
      en: 'Spamming Zalo / Messenger chats, paper whiteboards, confused players',
      vi: 'Nhắn Zalo thông báo từng thay đổi, loa gọi sân hỗn loạn',
    },
    ecoace: {
      en: 'Live tournament web page updates in real-time on any phone',
      vi: 'Trang giải trực tiếp cập nhật realtime, VĐV tự xem trên điện thoại',
    },
  },
  {
    aspect: {
      en: 'Leaderboard & Standings',
      vi: 'Bảng xếp hạng & Điểm số',
    },
    traditional: {
      en: 'Manual sum formulas prone to broken cell references and tiebreaker disputes',
      vi: 'Tổng hợp điểm bằng tay, dễ sai sót chỉ số phụ và gây tranh cãi',
    },
    ecoace: {
      en: 'Instant automated standings by win rate, point differential & head-to-head',
      vi: 'Bảng xếp hạng tự động tính toán tức thì theo kết quả từng game',
    },
  },
  {
    aspect: {
      en: 'Data & Archives',
      vi: 'Lưu trữ & Dữ liệu sau giải',
    },
    traditional: {
      en: 'Spread across multiple laptops, lost files, difficult to reconstruct history',
      vi: 'File nằm rải rác ở nhiều người, dễ thất lạc dữ liệu sau giải',
    },
    ecoace: {
      en: 'Secure cloud archive, permanent shareable links, one-click export',
      vi: 'Dữ liệu lưu tập trung trên mây, sẵn sàng tái sử dụng cho mùa giải sau',
    },
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    quote: {
      en: 'EcoAce turned what used to be 4 days of stressful Excel scheduling into a 20-minute setup. Our 48-team Corporate Cup ran like clockwork, finished 45 minutes ahead of schedule, and our executive sponsors were blown away by the live TV scoreboard.',
      vi: 'EcoAce biến công việc xếp lịch Excel căng thẳng cả tuần thành thiết lập 20 phút. Giải đấu 48 đội của công ty diễn ra chuẩn xác từng phút, kết thúc sớm hơn 45 phút và ban lãnh đạo cực kỳ ấn tượng với màn hình TV trực tiếp.',
    },
    author: 'Tran Tuan Kiet',
    role: {
      en: 'Tournament Director & Sports Committee Head',
      vi: 'Trưởng ban Thể thao & Trưởng ban Tổ chức',
    },
    organization: 'FPT Software Pickleball Open 2026',
    tournamentType: {
      en: 'Corporate Championship · 96 Athletes',
      vi: 'Hội thao Doanh nghiệp · 96 Vận động viên',
    },
    stats: '96 Athletes · 8 Courts · Zero Delays',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80',
  },
  {
    id: 'test-2',
    quote: {
      en: 'The Rotating Partner format is pure gold for our club social mixers. In the past, people would constantly argue about court assignments. With EcoAce, everyone checks their own phone, plays with new partners, and watches the podium race in real time!',
      vi: 'Thể thức Cá nhân Xoay Cặp thực sự là cứu cánh cho các buổi giao lưu câu lạc bộ của chúng tôi. Người chơi mở điện thoại tự biết sân của mình, đổi bạn đấu mỗi hiệp và theo dõi thứ hạng tranh cúp cực kỳ hào hứng!',
    },
    author: 'Le Hoang Mai',
    role: {
      en: 'Founder & Head Organizer',
      vi: 'Chủ nhiệm & Trưởng ban Vận hành',
    },
    organization: 'Saigon Smashers Pickleball Club',
    tournamentType: {
      en: 'Weekly Club Mixers & Open Ladders',
      vi: 'Giao lưu Cuối tuần & Giải Mở rộng',
    },
    stats: '24+ Weekly Tournaments Hosted',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80',
  },
  {
    id: 'test-3',
    quote: {
      en: 'What impressed me most was that nobody needed to install an app. Spectators in the bleachers scanned the QR code and saw the live bracket immediately. Digital referee entry eliminated all paper scorecards at our tournament!',
      vi: 'Điều tôi đánh giá cao nhất là người tham gia không phải tải thêm ứng dụng. Khán giả và phụ huynh chỉ cần quét mã QR là theo dõi được toàn bộ nhánh đấu. Trọng tài nhập điểm trên web loại bỏ hoàn toàn việc chấm sổ tay.',
    },
    author: 'Nguyen Vu Phong',
    role: {
      en: 'Operations Director',
      vi: 'Giám đốc Vận hành Sự kiện',
    },
    organization: 'Vietnam Youth Pickleball Series',
    tournamentType: {
      en: 'Regional Invitational Tournament',
      vi: 'Giải Giao hữu Khu vực Mở rộng',
    },
    stats: '128 Players · 140+ Matches Managed',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: {
      en: 'Does EcoAce require downloading an app from the App Store or Google Play?',
      vi: 'EcoAce có cần cài đặt ứng dụng trên điện thoại không?',
    },
    answer: {
      en: 'No! EcoAce runs 100% web-first. Tournament directors, court umpires, athletes, and spectators simply open a clean browser link or scan a court QR code on any phone, tablet, or laptop. No account creation is required for spectators.',
      vi: 'Không cần! Ban tổ chức, trọng tài, vận động viên và khán giả sử dụng trực tiếp trên trình duyệt web của điện thoại hoặc máy tính. Khán giả không cần tạo tài khoản hay tải bất kỳ ứng dụng nào.',
    },
  },
  {
    question: {
      en: 'Which pickleball formats and match scoring modes are supported?',
      vi: 'EcoAce hỗ trợ những thể thức Pickleball nào?',
    },
    answer: {
      en: 'EcoAce supports all popular competitive and recreational formats: Round Robin, Pool Play to Single/Double Elimination, Blind Draw, Rotating Partner Mixers (King of the Court), Skill-balanced Tiering (A/B/C), and Mixed Doubles gender balancing. Scoring rules (games to 11, 15, or 21, win by 2) are fully customizable.',
      vi: 'EcoAce hỗ trợ đa dạng thể thức: Vòng tròn tính điểm, chia bảng kết hợp loại trực tiếp, loại trực tiếp, cá nhân xoay cặp, bốc thăm ngẫu nhiên, ghép theo trình độ A/B/C và các cấu hình ghép cặp đặc thù theo yêu cầu của từng giải.',
    },
  },
  {
    question: {
      en: 'Can EcoAce be used for internal corporate tournaments and amateur club events?',
      vi: 'Có thể sử dụng EcoAce cho giải nội bộ doanh nghiệp không?',
    },
    answer: {
      en: 'Absolutely. In fact, internal corporate cups, company sports days, and community clubs are our primary focus. EcoAce is designed to deploy within minutes, handle unique custom office rules, and provide a professional, polished sports experience for employees.',
      vi: 'Hoàn toàn phù hợp! Đây chính là phân khúc thế mạnh của EcoAce: các giải đấu nội bộ công ty, câu lạc bộ phong trào cần triển khai nhanh, minh bạch, tạo sân chơi gắn kết chuyên nghiệp cho cán bộ nhân viên.',
    },
  },
  {
    question: {
      en: 'Do match results update live for spectators and remote followers?',
      vi: 'Kết quả có được cập nhật trực tiếp cho người xem không?',
    },
    answer: {
      en: 'Yes. As soon as court marshals or umpires record points on their phone, the live scoreboard, standings table, and bracket progressions update in real-time across all public viewers and venue TV screens.',
      vi: 'Có. Khi trọng tài hoặc ban tổ chức nhập tỷ số trên điện thoại, kết quả trận đấu, bảng xếp hạng và nhánh đấu sẽ được đồng bộ trực tiếp lên trang công khai và màn hình TV sân thi đấu tức thì.',
    },
  },
  {
    question: {
      en: 'Does the EcoAce team provide tournament configuration assistance?',
      vi: 'Ban tổ chức có được hỗ trợ cấu hình giải trước ngày thi đấu không?',
    },
    answer: {
      en: 'Yes! During setup and trial onboarding, our tournament operations team reviews your tournament format, player rosters, court allocations, and schedule rules to ensure your event runs flawlessly on game day.',
      vi: 'Có. Đội ngũ chuyên môn của EcoAce sẽ đồng hành cùng bạn để rà soát thể thức, quy mô vận động viên, số lượng sân và phương án sinh lịch tối ưu nhất trước khi giải đấu chính thức khởi tranh.',
    },
  },
];
