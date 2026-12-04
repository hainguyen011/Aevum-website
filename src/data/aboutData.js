export const getAboutContent = (isVi) => ({
  architecturePillars: [
    {
      code: '01',
      title: isVi ? 'Bộ não chung cho mọi IDE' : 'One brain across every IDE',
      summary: isVi
        ? 'Chạy độc lập qua cổng MCP cục bộ (Port 3344) để Cursor, Claude Desktop, VS Code và CLI chia sẻ cùng một trí nhớ.'
        : 'Runs locally over open MCP (Port 3344) so Cursor, Claude Desktop, VS Code, and CLI share one continuous memory.'
    },
    {
      code: '02',
      title: isVi ? 'Trí nhớ sống Neural Brain v3.0' : 'Living memory with Neural Brain v3.0',
      summary: isVi
        ? 'Lưu quy ước dự án và bài học sửa lỗi trong .aevum/, truy hồi bằng Rust WASM dưới 50ms mà không phải nhắc lại từ đầu.'
        : 'Anchors project rules and debugging lessons inside .aevum/, recalled under 50ms via Rust WASM without repeating prompts.'
    },
    {
      code: '03',
      title: isVi ? 'An toàn trên máy cá nhân' : 'Safe on your own machine',
      summary: isVi
        ? 'Thử nghiệm thay đổi trong vùng RAM cô lập và chỉ ghi xuống đĩa khi bạn đồng ý, giữ nguyên chủ quyền dữ liệu.'
        : 'Tests edits inside isolated RAM and writes to disk only with your approval, keeping full data sovereignty.'
    }
  ],

  timelineMilestones: [
    {
      id: 'genesis',
      era: 'past',
      year: '2025',
      period: isVi ? 'Cuối 2025' : 'Late 2025',
      phaseTag: isVi ? 'Mục tiêu 01' : 'Goal 01',
      shortTitle: isVi ? 'Khai sinh Aevum OS' : 'Birth of Aevum OS',
      statusLabel: isVi ? 'MỤC TIÊU 01 • KHỞI NGUỒN' : 'GOAL 01 • GENESIS',
      title: isVi ? 'Đặt nền móng cho bộ nhớ làm việc độc lập của AI' : 'Laying the foundation for independent AI memory',
      desc: isVi
        ? 'Khởi nguồn từ cuối năm 2025 tại I2FLabs Việt Nam với mục tiêu giúp AI không quên ngữ cảnh công việc mỗi khi người dùng đổi phiên hay đổi công cụ.'
        : 'Born in late 2025 at I2FLabs Vietnam with one goal: stop forcing people to re-explain their work across fresh tabs and tools.',
      details: isVi
        ? [
            'Hình thành ý tưởng tách bộ nhớ làm việc ra khỏi từng cửa sổ chat rời rạc.',
            'Lưu giữ toàn bộ quy ước và lịch sử quyết định ngay trên máy cá nhân.',
            'Đặt viên gạch đầu tiên cho cộng sự AI hiểu bối cảnh dài hạn cùng con người.'
          ]
        : [
            'Conceived an independent memory layer outside disposable chat tabs.',
            'Kept working rules and past decisions anchored safely on your own machine.',
            'Laid the groundwork for AI companions that remember across long horizons.'
          ],
      impact: isVi
        ? 'Mở ra hướng đi mới để AI thực sự nhớ việc thay vì trả lời rời rạc từng lượt.'
        : 'Set a new direction where AI retains continuous context instead of starting blank.'
    },
    {
      id: 'dual-memory',
      era: 'past',
      year: '2026',
      period: isVi ? 'Giữa 2026' : 'Mid 2026',
      phaseTag: isVi ? 'Mục tiêu 02' : 'Goal 02',
      shortTitle: isVi ? 'AI tự nhớ và rút kinh nghiệm' : 'Learn From Real Work',
      statusLabel: isVi ? 'MỤC TIÊU 02 • NỀN MÓNG' : 'GOAL 02 • FOUNDATION',
      title: isVi ? 'Biến kinh nghiệm thực tế thành tri thức dùng lại lâu dài' : 'Turn real experience into lasting knowledge',
      desc: isVi
        ? 'Giúp cộng sự AI phân biệt rõ việc đang làm và bài học dài hạn, từ đó tự đúc kết kinh nghiệm sau mỗi vấn đề được giải quyết.'
        : 'Enabled AI companions to separate active tasks from durable lessons and retain practical experience after solving hard challenges.',
      details: isVi
        ? [
            'Ghi nhớ thói quen và sở thích làm việc riêng của từng người dùng.',
            'Chủ động nạp đúng bối cảnh cần thiết ngay khi bắt đầu phiên làm việc.',
            'Biến các ca xử lý khó thành kinh nghiệm chuẩn để không lặp lại sai sót cũ.'
          ]
        : [
            'Remember each person’s working habits and preferences naturally.',
            'Load the right project context automatically as soon as work begins.',
            'Turn solved problems into repeatable lessons to avoid past mistakes.'
          ],
      impact: isVi
        ? 'Cộng sự AI ngày càng hiểu bạn hơn theo thời gian đồng hành.'
        : 'Your AI companion grows more aligned with how you work over time.'
    },
    {
      id: 'oddd-kernel',
      era: 'present',
      year: '2026',
      period: 'Q4/2026',
      phaseTag: isVi ? 'Mục tiêu 03' : 'Goal 03',
      shortTitle: isVi ? 'Vận hành bền và an toàn' : 'Reliable & Safe Core',
      statusLabel: isVi ? 'MỤC TIÊU 03 • ỔN ĐỊNH & AN TOÀN' : 'GOAL 03 • RELIABILITY',
      title: isVi ? 'Phân vai rõ ràng và bảo vệ tuyệt đối dữ liệu trên máy bạn' : 'Clear roles and strict protection on your machine',
      desc: isVi
        ? 'Chuyển từ một trợ lý đơn lẻ sang đội ngũ cộng sự phối hợp có kỷ luật, kiểm thử mọi thử nghiệm trong vùng an toàn trước khi lưu chính thức.'
        : 'Moved from a single generalist assistant to a coordinated team that verifies every change safely before touching real files.',
      details: isVi
        ? [
            'Chia rõ vai trò giữa phân tích, triển khai, thiết kế và kiểm tra chất lượng.',
            'Kiểm thử mọi thay đổi trong vùng an toàn trước khi lưu xuống thiết bị.',
            'Tăng tốc độ truy xuất ký ức để phản hồi tức thì ngay trên máy cá nhân.'
          ]
        : [
            'Assign clear responsibilities across planning, design, execution, and review.',
            'Test risky actions in an isolated space before saving to disk.',
            'Accelerate memory recall for instant responses right on your hardware.'
          ],
      impact: isVi
        ? 'Người dùng yên tâm giao việc lớn mà vẫn nắm toàn quyền kiểm soát.'
        : 'Confidence to delegate complex work while staying in complete control.'
    },
    {
      id: 'semantic-workspace',
      era: 'present',
      isAnchor: true,
      year: '2026',
      period: '12/2026',
      phaseTag: isVi ? 'Mục tiêu 04' : 'Goal 04',
      shortTitle: isVi ? 'Trải nghiệm mượt và đồng hành' : 'Smooth Daily Flow',
      statusLabel: isVi ? 'MỤC TIÊU HIỆN TẠI • ĐANG VẬN HÀNH' : 'CURRENT GOAL • LIVE NOW',
      title: isVi ? 'Hoàn thiện trải nghiệm trực quan và đồng hành mỗi ngày' : 'Refined daily flow and effortless collaboration',
      desc: isVi
        ? 'Mốc trọng tâm hiện tại của đội ngũ: làm cho quá trình phối hợp với AI trở nên dễ hiểu, nhẹ máy và tự nhiên trong từng thao tác hàng ngày.'
        : 'Our current focus: making day-to-day AI collaboration clear, lightweight, and natural across every routine task.',
      details: isVi
        ? [
            'Hiển thị tiến trình làm việc của AI bằng ngôn ngữ tự nhiên, dễ theo dõi.',
            'Tối ưu giao diện mượt mà và tiết kiệm tài nguyên khi làm việc nhiều giờ.',
            'Duy trì nhịp phối hợp đồng nhất và ổn định xuyên suốt cả dự án dài ngày.'
          ]
        : [
            'Show AI progress in plain, readable steps instead of noisy technical logs.',
            'Keep the interface fluid and lightweight across long working sessions.',
            'Maintain a steady, consistent collaboration rhythm across long projects.'
          ],
      impact: isVi
        ? 'Mọi thao tác hàng ngày trở nên nhẹ nhàng, minh bạch và đáng tin cậy.'
        : 'Everyday work feels calmer, clearer, and consistently dependable.'
    },
    {
      id: 'multi-domain',
      era: 'future',
      year: '2027',
      period: '2027',
      phaseTag: isVi ? 'Mục tiêu 05' : 'Goal 05',
      shortTitle: isVi ? 'Mở rộng mọi ngành nghề' : 'For Every Profession',
      statusLabel: isVi ? 'MỤC TIÊU 05 • MỞ RỘNG ĐA NGÀNH' : 'GOAL 05 • EXPANSION',
      title: isVi ? 'Đưa cộng sự AI có trí nhớ đến mọi ngành nghề' : 'Bring lasting AI companions to every profession',
      desc: isVi
        ? 'Mở rộng từ nhóm kỹ thuật sang tài chính, giáo dục, nghiên cứu và vận hành doanh nghiệp, nơi bất kỳ ai cũng làm việc tự nhiên với AI.'
        : 'Expanding beyond software into finance, education, research, and operations so anyone can collaborate naturally with AI.',
      details: isVi
        ? [
            'Thiết kế quy trình làm quen trong 3 phút, không cần kiến thức lập trình.',
            'Điều chỉnh không gian làm việc phù hợp với từng nghề nghiệp cụ thể.',
            'Đơn giản hóa toàn bộ thuật ngữ để người dùng ở mọi độ tuổi đều tự tin.'
          ]
        : [
            'Three-minute onboarding requiring zero programming background.',
            'Adapt workspaces cleanly to the workflows of each profession.',
            'Keep language approachable so people of every generation feel confident.'
          ],
      impact: isVi
        ? 'Mở rộng tập người dùng phổ thông và đưa AI thành bạn đồng hành thực thụ.'
        : 'Opens durable AI companionship to everyday professionals everywhere.'
    },
    {
      id: 'pipernet',
      era: 'future',
      year: '2028+',
      period: '2028+',
      phaseTag: isVi ? 'Mục tiêu 06' : 'Goal 06',
      shortTitle: isVi ? 'Hướng tới IoA & Internet mới' : 'IoA & Intelligent Internet',
      statusLabel: isVi ? 'MỤC TIÊU 06 • KỶ NGUYÊN IoA' : 'GOAL 06 • IoA ERA',
      title: isVi ? 'Kiến tạo hạ tầng IoA cho kỷ nguyên Internet thông minh mới' : 'Shaping IoA for the new Intelligent Internet era',
      desc: isVi
        ? 'Kết nối các cộng sự AI và mạng lưới tri thức thành Internet of Agents (IoA), mở ra kỷ nguyên Internet thông minh mới nơi con người làm chủ hoàn toàn dữ liệu riêng.'
        : 'Connecting autonomous companions into the Internet of Agents (IoA), ushering in a new Intelligent Internet era where people keep full ownership of private data.',
      details: isVi
        ? [
            'Liên kết các cộng sự AI cộng tác xuyên ranh giới cá nhân, nhóm và tổ chức.',
            'Chia sẻ kinh nghiệm và năng lực đã chưng cất mà dữ liệu gốc vẫn ở lại trên máy bạn.',
            'Đặt nền tảng cho kỷ nguyên Internet thông minh mới lấy chủ quyền con người làm trung tâm.'
          ]
        : [
            'Connect AI companions across individuals, teams, and organizations seamlessly.',
            'Exchange distilled capabilities while raw files and private data stay on your device.',
            'Build the foundation for a human-centered Intelligent Internet era.'
          ],
      impact: isVi
        ? 'Đưa Aevum OS trở thành mắt xích nền tảng của kỷ nguyên Internet thông minh mới (IoA).'
        : 'Establishes Aevum OS as a foundational pillar of the Internet of Agents.'
    }
  ],

  teamGoals: [
    {
      index: '01',
      title: isVi ? 'Bắt đầu dễ dàng trong 3 phút' : 'Three-minute onboarding',
      desc: isVi
        ? 'Giảm tối đa thuật ngữ phức tạp để cả người mới lẫn kỹ sư lâu năm đều làm chủ ngay từ lần đầu.'
        : 'Remove technical jargon so newcomers and seasoned engineers alike feel productive right away.'
    },
    {
      index: '02',
      title: isVi ? 'Chủ quyền dữ liệu trên máy bạn' : 'Data stays on your hardware',
      desc: isVi
        ? 'Trí nhớ tích lũy theo năm tháng thuộc toàn quyền sở hữu của bạn, thử nghiệm an toàn trong RAM cô lập.'
        : 'Your accumulated knowledge belongs strictly to you, tested safely in isolated volatile memory.'
    },
    {
      index: '03',
      title: isVi ? 'Kiểm chứng bằng số liệu thực tế' : 'Evidence-driven reliability',
      desc: isVi
        ? 'Mọi nâng cấp trí nhớ và hiệu năng đều qua đo kiểm độ trễ, ranh giới kiến trúc và độ bền dài hạn.'
        : 'Every memory and runtime upgrade must pass latency benchmarks, boundary checks, and stress tests.'
    },
    {
      index: '04',
      title: isVi ? 'Hướng tới IoA và Internet thông minh mới' : 'Toward IoA and a new Intelligent Internet',
      desc: isVi
        ? 'Kết nối các cộng sự AI thành mạng lưới cộng tác mở (IoA), lan tỏa tri thức nhưng vẫn giữ nguyên chủ quyền dữ liệu tại máy.'
        : 'Connecting AI companions into an open Internet of Agents (IoA) while preserving strict local data ownership.'
    }
  ]
});
