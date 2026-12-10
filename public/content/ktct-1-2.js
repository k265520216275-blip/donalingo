/* Kinh tế chính trị Mác – Lênin: Chương 1 & 2 (tự soạn theo giáo trình Bộ GD&ĐT 2021, hệ không chuyên) */
window.COURSE = window.COURSE || { units: [] };

/* ===================== CHƯƠNG 1 ===================== */
COURSE.units.push({
  id: 'k1', subject: 'ktct', title: 'Chương 1', name: 'Đối tượng, phương pháp và chức năng của KTCT', icon: '📚', color: 'blue',
  lessons: [
    {
      id: 'k1l1', icon: '🏛️', title: 'KTCT trước thời cổ điển',
      cards: [
        { t: 'text', icon: '💡', h: 'Thuật ngữ “kinh tế chính trị”', body: 'Tư tưởng kinh tế có từ thời cổ đại, nhưng KTCT chỉ trở thành <b>môn khoa học độc lập</b> khi phương thức sản xuất tư bản chủ nghĩa ra đời.<br>Thuật ngữ <mark>kinh tế chính trị</mark> được <b>A. Montchrétien</b> (Pháp) dùng lần đầu năm <b>1615</b> trong tác phẩm “Chuyên luận về kinh tế chính trị”.' },
        { t: 'flow', h: 'Các trường phái tiêu biểu (theo thời gian)', steps: ['Chủ nghĩa trọng thương (thế kỷ XV – giữa thế kỷ XVII)', 'Chủ nghĩa trọng nông (giữa thế kỷ XVII – nửa đầu thế kỷ XVIII, chủ yếu ở Pháp)', 'KTCT tư sản cổ điển Anh (cuối thế kỷ XVII – nửa đầu thế kỷ XIX)', 'KTCT Mác – Lênin (từ giữa thế kỷ XIX)'] },
        { t: 'text', icon: '💰', h: 'Chủ nghĩa trọng thương', body: 'Ra đời thời kỳ <b>tích lũy nguyên thủy</b> của CNTB.<br>• Coi <mark>tiền (vàng, bạc)</mark> là của cải duy nhất.<br>• Nguồn gốc của cải là <b>lĩnh vực lưu thông</b>, chủ yếu là ngoại thương (xuất siêu).<br>• Đại biểu: <b>Thomas Mun</b> (Anh), <b>A. Montchrétien</b> (Pháp).<br>Hạn chế: chỉ mô tả hiện tượng bề ngoài, chưa đi vào sản xuất.' },
        { t: 'text', icon: '🌾', h: 'Chủ nghĩa trọng nông', body: '• Chuyển nghiên cứu từ lưu thông sang <b>lĩnh vực sản xuất</b>.<br>• Cho rằng chỉ có <mark>nông nghiệp</mark> mới tạo ra “sản phẩm thuần túy”; công nghiệp, thương nghiệp không sinh ra của cải mới.<br>• Đại biểu: <b>F. Quesnay</b> (tác giả “Biểu kinh tế”), <b>A.R.J. Turgot</b>.' },
        { t: 'table', h: 'So sánh nhanh', head: ['Trường phái', 'Nguồn gốc của cải', 'Đại biểu'], rows: [['Trọng thương', 'Lưu thông (thương nghiệp, ngoại thương)', 'T. Mun, A. Montchrétien'], ['Trọng nông', 'Sản xuất nông nghiệp', 'F. Quesnay, A.R.J. Turgot'], ['Cổ điển Anh', 'Lao động sản xuất (mọi ngành)', 'W. Petty, A. Smith, D. Ricardo']] },
        { t: 'tip', body: '<b>Mẹo nhớ:</b> Trọng <mark>thương</mark> → thương mại, vàng bạc. Trọng <mark>nông</mark> → nông nghiệp. Bẫy thi: trọng nông đã chuyển sang <b>sản xuất</b> nhưng mới chỉ ở <b>nông nghiệp</b>.' },
      ],
      quiz: [
        { t: 'mc', q: 'Ai là người đầu tiên dùng thuật ngữ “kinh tế chính trị” (1615)?', o: ['A. Montchrétien', 'A. Smith', 'F. Quesnay', 'W. Petty'], a: 0, why: 'Montchrétien (Pháp) dùng thuật ngữ này trong “Chuyên luận về kinh tế chính trị” năm 1615.' },
        { t: 'mc', q: 'Chủ nghĩa trọng thương cho rằng nguồn gốc của cải là:', o: ['Lĩnh vực lưu thông, đặc biệt là ngoại thương', 'Sản xuất nông nghiệp', 'Lao động sản xuất nói chung', 'Sản xuất công nghiệp'], a: 0, why: 'Trọng thương coi tiền là của cải, sinh ra từ lưu thông (mua rẻ bán đắt, xuất siêu).' },
        { t: 'tf', q: 'Chủ nghĩa trọng nông cho rằng chỉ nông nghiệp mới tạo ra sản phẩm thuần túy.', a: true, why: 'Đây là quan điểm cốt lõi của trọng nông (Quesnay, Turgot).' },
        { t: 'fill', q: 'Tác phẩm “Biểu kinh tế” là của ___, đại biểu của chủ nghĩa trọng nông.', o: ['F. Quesnay', 'D. Ricardo', 'Thomas Mun', 'C. Mác'], a: 0 },
        { t: 'order', q: 'Sắp xếp các trường phái theo thứ tự xuất hiện:', items: ['Chủ nghĩa trọng thương', 'Chủ nghĩa trọng nông', 'KTCT tư sản cổ điển Anh', 'KTCT Mác – Lênin'] },
        { t: 'match', q: 'Ghép trường phái với quan điểm:', pairs: [['Trọng thương', 'Của cải là tiền, sinh ra từ lưu thông'], ['Trọng nông', 'Chỉ nông nghiệp tạo sản phẩm thuần túy'], ['Cổ điển Anh', 'Lao động sản xuất là nguồn gốc giá trị']] },
      ],
    },
    {
      id: 'k1l2', icon: '📖', title: 'Cổ điển Anh đến Mác – Lênin',
      cards: [
        { t: 'text', icon: '🇬🇧', h: 'KTCT tư sản cổ điển Anh', body: '• Lần đầu nghiên cứu <b>bản chất</b> bên trong của nền sản xuất TBCN.<br>• Nêu lý thuyết <mark>giá trị – lao động</mark>: lao động là nguồn gốc của giá trị.<br>• <b>W. Petty</b> là người mở đầu, <b>A. Smith</b> (“Của cải của các dân tộc”, 1776) phát triển, <b>D. Ricardo</b> là người hoàn tất.<br>Hạn chế: chưa phân biệt được tính hai mặt của lao động, chưa thấy nguồn gốc thật của giá trị thặng dư.' },
        { t: 'text', icon: '✍️', h: 'C. Mác và Ph. Ăngghen', body: '<b>C. Mác</b> (1818–1883) và <b>Ph. Ăngghen</b> (1820–1895) kế thừa có phê phán KTCT cổ điển Anh, xây dựng KTCT trên lập trường giai cấp công nhân.<br>Tác phẩm tiêu biểu: bộ <mark>“Tư bản”</mark> (tập I xuất bản 1867; tập II, III do Ăngghen hoàn thiện và xuất bản).<br>Phát hiện lớn: <b>tính hai mặt của lao động sản xuất hàng hóa</b> và <b>học thuyết giá trị thặng dư</b>.' },
        { t: 'text', icon: '🚩', h: 'V.I. Lênin', body: 'Lênin bảo vệ và phát triển KTCT của Mác trong điều kiện mới:<br>• Phân tích CNTB chuyển sang giai đoạn <mark>độc quyền, chủ nghĩa đế quốc</mark>.<br>• Nêu lý luận về thời kỳ quá độ lên CNXH, tiêu biểu là <b>Chính sách kinh tế mới (NEP)</b> ở nước Nga Xô viết.<br>Vì vậy gọi là <b>KTCT Mác – Lênin</b>.' },
        { t: 'grid', h: 'Ai – đóng góp gì?', items: [['🧮', 'W. Petty', 'Người mở đầu KTCT cổ điển Anh'], ['🤝', 'A. Smith', '“Bàn tay vô hình”, của cải của các dân tộc'], ['📐', 'D. Ricardo', 'Hoàn tất KTCT cổ điển Anh'], ['📕', 'C. Mác', 'Bộ Tư bản, học thuyết giá trị thặng dư'], ['🏭', 'V.I. Lênin', 'CNTB độc quyền, NEP']] },
        { t: 'tip', body: '<b>Bẫy thi:</b> Người <mark>đầu tiên</mark> phát hiện tính hai mặt của lao động sản xuất hàng hóa là <b>C. Mác</b>, không phải A. Smith hay D. Ricardo.' },
      ],
      quiz: [
        { t: 'mc', q: 'Ai là người hoàn tất KTCT tư sản cổ điển Anh?', o: ['D. Ricardo', 'W. Petty', 'A. Smith', 'F. Quesnay'], a: 0, why: 'Petty mở đầu, Smith phát triển, Ricardo hoàn tất.' },
        { t: 'tf', q: 'KTCT cổ điển Anh đã chỉ ra đầy đủ nguồn gốc của giá trị thặng dư.', a: false, why: 'Đó là phát hiện của C. Mác (học thuyết giá trị thặng dư).' },
        { t: 'fill', q: 'Tác phẩm kinh tế chủ yếu của C. Mác là bộ ___.', o: ['Tư bản', 'Của cải của các dân tộc', 'Biểu kinh tế', 'Chuyên luận về kinh tế chính trị'], a: 0 },
        { t: 'mc', q: 'Đóng góp tiêu biểu của V.I. Lênin cho KTCT là:', o: ['Lý luận về CNTB độc quyền và chính sách kinh tế mới (NEP)', 'Lý thuyết giá trị – lao động đầu tiên', 'Biểu kinh tế', 'Chủ trương xuất siêu để tích lũy vàng'], a: 0, why: 'Lênin phân tích chủ nghĩa đế quốc và đề ra NEP thời quá độ.' },
        { t: 'mc', q: 'Người đầu tiên phát hiện tính hai mặt của lao động sản xuất hàng hóa là:', o: ['C. Mác', 'A. Smith', 'D. Ricardo', 'Ph. Ăngghen'], a: 0, why: 'Đây là phát hiện của C. Mác, nền tảng cho học thuyết giá trị.' },
        { t: 'match', q: 'Ghép nhân vật với đóng góp:', pairs: [['W. Petty', 'Mở đầu KTCT cổ điển Anh'], ['A. Smith', '“Bàn tay vô hình”'], ['C. Mác', 'Học thuyết giá trị thặng dư'], ['V.I. Lênin', 'Chính sách kinh tế mới']] },
      ],
    },
    {
      id: 'k1l3', icon: '🎯', title: 'Đối tượng và mục đích',
      cards: [
        { t: 'text', icon: '🎯', h: 'Đối tượng nghiên cứu', body: 'KTCT Mác – Lênin nghiên cứu <mark>các quan hệ xã hội của sản xuất và trao đổi</mark>, đặt trong <b>sự liên hệ biện chứng</b> với <b>trình độ phát triển của lực lượng sản xuất</b> và <b>kiến trúc thượng tầng</b> tương ứng của phương thức sản xuất nhất định.' },
        { t: 'tip', body: '<b>Bẫy thi:</b> Đối tượng <b>không phải</b> là lực lượng sản xuất hay “của cải vật chất” nói chung, mà là <mark>quan hệ xã hội của sản xuất và trao đổi</mark> (quan hệ giữa người với người). LLSX và KTTT chỉ là các yếu tố được đặt trong mối liên hệ.' },
        { t: 'grid', h: 'Hai cấp độ mục đích', items: [['🔍', 'Cao nhất', 'Phát hiện các quy luật kinh tế chi phối quan hệ giữa người với người trong sản xuất và trao đổi'], ['🛠️', 'Thực tiễn', 'Vận dụng quy luật để giải quyết hài hòa các quan hệ lợi ích, thúc đẩy văn minh, phát triển xã hội']] },
        { t: 'table', h: 'Quy luật kinh tế vs chính sách kinh tế', head: ['Tiêu chí', 'Quy luật kinh tế', 'Chính sách kinh tế'], rows: [['Tính chất', 'Khách quan', 'Chủ quan'], ['Phụ thuộc ý chí con người?', 'Không', 'Có, do chủ thể quản lý ban hành'], ['Có thể xóa bỏ?', 'Không, chỉ nhận thức và vận dụng', 'Có thể thay đổi, sửa đổi']] },
        { t: 'text', icon: '📌', h: 'Quy luật kinh tế là gì?', body: 'Là những mối liên hệ <b>khách quan, bản chất, phổ biến, lặp đi lặp lại</b> của các hiện tượng, quá trình kinh tế. Quy luật kinh tế tác động thông qua hoạt động của con người; khi vận dụng đúng thì có lợi, vi phạm thì phải trả giá.' },
      ],
      quiz: [
        { t: 'mc', q: 'Đối tượng nghiên cứu của KTCT Mác – Lênin là:', o: ['Các quan hệ xã hội của sản xuất và trao đổi trong liên hệ biện chứng với LLSX và KTTT', 'Lực lượng sản xuất và các công nghệ sản xuất', 'Các hoạt động mua bán trên thị trường', 'Của cải vật chất nói chung'], a: 0, why: 'Đây là cách xác định đối tượng theo giáo trình.' },
        { t: 'tf', q: 'Chính sách kinh tế mang tính khách quan, không phụ thuộc ý chí con người.', a: false, why: 'Quy luật kinh tế mới khách quan; chính sách là sản phẩm chủ quan của chủ thể quản lý.' },
        { t: 'fill', q: 'Mục đích cao nhất của KTCT Mác – Lênin là phát hiện các ___ chi phối quan hệ giữa người với người trong sản xuất và trao đổi.', o: ['quy luật kinh tế', 'chính sách kinh tế', 'công nghệ sản xuất', 'nguồn tài nguyên'], a: 0 },
        { t: 'mc', q: 'Nhận định nào đúng về quy luật kinh tế?', o: ['Con người không thể xóa bỏ, chỉ có thể nhận thức và vận dụng', 'Có thể ban hành hoặc bãi bỏ bằng văn bản pháp luật', 'Chỉ tồn tại trong nền kinh tế thị trường', 'Phụ thuộc vào ý chí của nhà nước'], a: 0, why: 'Quy luật kinh tế mang tính khách quan.' },
        { t: 'tf', q: 'Quan hệ sản xuất và trao đổi được KTCT Mác – Lênin nghiên cứu tách rời với lực lượng sản xuất.', a: false, why: 'Phải đặt trong liên hệ biện chứng với trình độ LLSX và KTTT.' },
      ],
    },
    {
      id: 'k1l4', icon: '🔬', title: 'Phương pháp nghiên cứu',
      cards: [
        { t: 'text', icon: '🧭', h: 'Phương pháp chung', body: 'KTCT Mác – Lênin sử dụng <mark>phép biện chứng duy vật</mark> làm phương pháp luận chung: xem xét các hiện tượng kinh tế trong mối liên hệ phổ biến, trong vận động, phát triển.' },
        { t: 'text', icon: '🧪', h: 'Trừu tượng hóa khoa học', body: 'Là phương pháp <b>đặc thù, quan trọng</b> của KTCT.<br>Cách làm: <b>gạt bỏ</b> những yếu tố ngẫu nhiên, tạm thời, cá biệt; <b>giữ lại</b> những yếu tố điển hình, bền vững, ổn định để nắm bản chất.<br>Lý do: không thể dùng phòng thí nghiệm hay thuốc thử như khoa học tự nhiên, phải dùng <mark>sức mạnh của tư duy trừu tượng</mark>.' },
        { t: 'grid', h: 'Các phương pháp cụ thể khác', items: [['🔗', 'Logic kết hợp lịch sử', 'Nghiên cứu theo trình tự logic nhưng phù hợp tiến trình lịch sử'], ['✂️', 'Phân tích – tổng hợp', 'Chia nhỏ để hiểu rồi khái quát lại'], ['🔁', 'Quy nạp – diễn dịch', 'Từ cái riêng đến cái chung và ngược lại'], ['📊', 'Thống kê, mô hình hóa', 'Lượng hóa, mô phỏng các quan hệ kinh tế'], ['🗂️', 'Hệ thống hóa', 'Đặt hiện tượng trong hệ thống tổng thể']] },
        { t: 'tip', body: '<b>Mẹo nhớ:</b> Phương pháp <b>chung</b> = <mark>biện chứng duy vật</mark>; phương pháp <b>đặc thù, quan trọng nhất</b> = <mark>trừu tượng hóa khoa học</mark>. Đề hay hỏi lẫn hai ý này.' },
      ],
      quiz: [
        { t: 'mc', q: 'Phương pháp quan trọng, đặc thù của KTCT Mác – Lênin là:', o: ['Trừu tượng hóa khoa học', 'Thí nghiệm trong phòng thí nghiệm', 'Điều tra xã hội học', 'Phương pháp so sánh văn học'], a: 0, why: 'KTCT không thể làm thí nghiệm nên dùng tư duy trừu tượng.' },
        { t: 'fill', q: 'Phương pháp luận chung của KTCT Mác – Lênin là phép ___.', o: ['biện chứng duy vật', 'siêu hình', 'duy tâm khách quan', 'thực chứng'], a: 0 },
        { t: 'tf', q: 'Trừu tượng hóa khoa học là gạt bỏ yếu tố điển hình, bền vững để giữ lại yếu tố ngẫu nhiên.', a: false, why: 'Ngược lại: gạt bỏ ngẫu nhiên, tạm thời; giữ lại điển hình, bền vững.' },
        { t: 'mc', q: 'Vì sao KTCT phải dùng trừu tượng hóa khoa học?', o: ['Vì không thể dùng kính hiển vi hay thuốc thử như khoa học tự nhiên', 'Vì số liệu kinh tế luôn đầy đủ', 'Vì quan hệ kinh tế là bất biến', 'Vì KTCT chỉ nghiên cứu lịch sử'], a: 0, why: 'Các quan hệ kinh tế phải nắm bằng sức mạnh tư duy trừu tượng.' },
        { t: 'match', q: 'Ghép phương pháp với nội dung:', pairs: [['Trừu tượng hóa khoa học', 'Gạt bỏ cái ngẫu nhiên, giữ cái bản chất'], ['Logic kết hợp lịch sử', 'Trình tự logic phù hợp tiến trình lịch sử'], ['Quy nạp – diễn dịch', 'Đi từ cái riêng đến cái chung và ngược lại']] },
      ],
    },
    {
      id: 'k1l5', icon: '⚙️', title: 'Chức năng của KTCT',
      cards: [
        { t: 'grid', h: '4 chức năng của KTCT Mác – Lênin', items: [['🧠', 'Nhận thức', 'Cung cấp tri thức về quy luật, quan hệ kinh tế'], ['🛠️', 'Thực tiễn', 'Vận dụng vào hoạt động kinh tế, cải tạo hiện thực'], ['🚩', 'Tư tưởng', 'Hình thành niềm tin, thế giới quan, lý tưởng CNXH'], ['🧭', 'Phương pháp luận', 'Nền tảng lý luận cho các khoa học kinh tế khác']] },
        { t: 'text', icon: '🧠', h: 'Nhận thức và thực tiễn', body: '<b>Nhận thức:</b> giúp người học hiểu bản chất các hiện tượng, quá trình kinh tế; các quy luật chi phối sản xuất và trao đổi.<br><b>Thực tiễn:</b> trên cơ sở nhận thức đúng, vận dụng quy luật vào <mark>hoạt động thực tiễn</mark>, xây dựng năng lực, kỹ năng làm kinh tế, góp phần cải tạo xã hội.' },
        { t: 'text', icon: '🚩', h: 'Tư tưởng và phương pháp luận', body: '<b>Tư tưởng:</b> góp phần xây dựng thế giới quan khoa học, niềm tin vào con đường đi lên CNXH, ý thức đấu tranh chống áp bức, bóc lột.<br><b>Phương pháp luận:</b> KTCT là <mark>nền tảng lý luận</mark> cho các khoa học kinh tế chuyên ngành (kinh tế phát triển, kinh tế quốc tế, quản trị...).' },
        { t: 'tip', body: '<b>Mẹo nhớ “N – T – T – P”:</b> <mark>N</mark>hận thức, <mark>T</mark>hực tiễn, <mark>T</mark>ư tưởng, <mark>P</mark>hương pháp luận. Chức năng “làm nền tảng cho các khoa học kinh tế ngành” là <b>phương pháp luận</b>.' },
      ],
      quiz: [
        { t: 'mc', q: 'KTCT Mác – Lênin có mấy chức năng cơ bản?', o: ['4', '3', '5', '2'], a: 0, why: 'Nhận thức, thực tiễn, tư tưởng, phương pháp luận.' },
        { t: 'mc', q: 'KTCT là nền tảng lý luận cho các khoa học kinh tế chuyên ngành. Đó là chức năng:', o: ['Phương pháp luận', 'Nhận thức', 'Tư tưởng', 'Thực tiễn'], a: 0, why: 'Chức năng phương pháp luận.' },
        { t: 'fill', q: 'Chức năng ___ góp phần xây dựng thế giới quan khoa học và niềm tin vào con đường đi lên CNXH.', o: ['tư tưởng', 'nhận thức', 'thực tiễn', 'phương pháp luận'], a: 0 },
        { t: 'tf', q: 'Chức năng thực tiễn thể hiện ở việc vận dụng các quy luật kinh tế vào hoạt động kinh tế, cải tạo xã hội.', a: true, why: 'Đúng nội dung chức năng thực tiễn.' },
        { t: 'match', q: 'Ghép chức năng với nội dung:', pairs: [['Nhận thức', 'Hiểu bản chất, quy luật kinh tế'], ['Thực tiễn', 'Vận dụng để cải tạo hiện thực'], ['Tư tưởng', 'Hình thành niềm tin, lý tưởng'], ['Phương pháp luận', 'Nền tảng cho khoa học kinh tế ngành']] },
      ],
    },
  ],
});

(window.BANK ||= {}).k1 = [
  { q: 'Thuật ngữ “kinh tế chính trị” xuất hiện lần đầu năm nào?', o: ['1615', '1776', '1867', '1758'], a: 0, why: 'A. Montchrétien dùng năm 1615.' },
  { q: 'Chủ nghĩa trọng thương coi của cải chủ yếu là:', o: ['Tiền (vàng, bạc)', 'Nông sản', 'Máy móc', 'Sức lao động'], a: 0, why: 'Trọng thương đồng nhất của cải với tiền.' },
  { q: 'Trường phái chuyển đối tượng nghiên cứu từ lưu thông sang sản xuất đầu tiên là:', o: ['Chủ nghĩa trọng nông', 'Chủ nghĩa trọng thương', 'KTCT tầm thường', 'KTCT Mác – Lênin'], a: 0, why: 'Trọng nông nghiên cứu sản xuất, nhưng chỉ ở nông nghiệp.' },
  { q: 'Đại biểu nào thuộc chủ nghĩa trọng nông?', o: ['A.R.J. Turgot', 'Thomas Mun', 'D. Ricardo', 'W. Petty'], a: 0, why: 'Quesnay và Turgot là đại biểu trọng nông.' },
  { q: 'Người mở đầu KTCT tư sản cổ điển Anh là:', o: ['W. Petty', 'A. Smith', 'D. Ricardo', 'C. Mác'], a: 0, why: 'Petty mở đầu, Ricardo hoàn tất.' },
  { q: 'KTCT tư sản cổ điển Anh có đóng góp nổi bật là:', o: ['Lý thuyết giá trị – lao động', 'Học thuyết giá trị thặng dư', 'Lý luận về chủ nghĩa đế quốc', 'Chủ trương xuất siêu'], a: 0, why: 'Cổ điển Anh coi lao động là nguồn gốc giá trị.' },
  { q: 'Tập I bộ Tư bản của C. Mác xuất bản năm:', o: ['1867', '1848', '1885', '1894'], a: 0, why: 'Tập I ra năm 1867; tập II, III do Ăngghen xuất bản sau.' },
  { q: 'Ai hoàn thiện và xuất bản tập II, III bộ Tư bản?', o: ['Ph. Ăngghen', 'V.I. Lênin', 'D. Ricardo', 'A. Smith'], a: 0, why: 'Ăngghen hoàn thiện sau khi Mác mất.' },
  { q: 'V.I. Lênin phát triển KTCT trong điều kiện CNTB chuyển sang giai đoạn:', o: ['Độc quyền (chủ nghĩa đế quốc)', 'Tích lũy nguyên thủy', 'Tự do cạnh tranh sơ khai', 'Tiền tư bản'], a: 0, why: 'Lênin phân tích CNTB độc quyền.' },
  { q: 'Đối tượng nghiên cứu của KTCT Mác – Lênin là quan hệ giữa:', o: ['Người với người trong sản xuất và trao đổi', 'Người với tự nhiên', 'Các quốc gia về chính trị', 'Máy móc và công nghệ'], a: 0, why: 'Quan hệ xã hội của sản xuất và trao đổi.' },
  { q: 'Quan hệ sản xuất và trao đổi được đặt trong liên hệ biện chứng với:', o: ['Trình độ LLSX và kiến trúc thượng tầng tương ứng', 'Điều kiện địa lý và khí hậu', 'Chính sách của từng doanh nghiệp', 'Thị hiếu người tiêu dùng'], a: 0, why: 'Theo định nghĩa đối tượng của giáo trình.' },
  { q: 'Nhận định nào đúng?', o: ['Quy luật kinh tế là khách quan, chính sách kinh tế là chủ quan', 'Cả hai đều khách quan', 'Cả hai đều chủ quan', 'Quy luật kinh tế chủ quan, chính sách khách quan'], a: 0, why: 'Chính sách do chủ thể quản lý ban hành dựa trên nhận thức quy luật.' },
  { q: 'Trừu tượng hóa khoa học là:', o: ['Gạt bỏ yếu tố ngẫu nhiên, tạm thời; giữ lại yếu tố điển hình, bền vững', 'Mô tả đầy đủ mọi hiện tượng bề ngoài', 'Làm thí nghiệm kiểm chứng', 'Chỉ dùng số liệu thống kê'], a: 0, why: 'Để nắm bản chất của quan hệ kinh tế.' },
  { q: 'Phương pháp luận chung của KTCT Mác – Lênin là:', o: ['Phép biện chứng duy vật', 'Trừu tượng hóa khoa học', 'Mô hình hóa', 'Thống kê'], a: 0, why: 'Trừu tượng hóa là phương pháp đặc thù; biện chứng duy vật là phương pháp luận chung.' },
  { q: 'Chức năng giúp hình thành thế giới quan khoa học và niềm tin vào CNXH là:', o: ['Tư tưởng', 'Nhận thức', 'Thực tiễn', 'Phương pháp luận'], a: 0, why: 'Chức năng tư tưởng.' },
];

/* ===================== CHƯƠNG 2 ===================== */
COURSE.units.push({
  id: 'k2', subject: 'ktct', title: 'Chương 2', name: 'Hàng hóa, thị trường và các chủ thể tham gia thị trường', icon: '🛒', color: 'green',
  lessons: [
    {
      id: 'k2l1', icon: '🏭', title: 'Sản xuất hàng hóa',
      cards: [
        { t: 'text', icon: '💡', h: 'Khái niệm', body: '<b>Sản xuất hàng hóa</b> là kiểu tổ chức hoạt động kinh tế mà ở đó người sản xuất làm ra sản phẩm <mark>nhằm mục đích trao đổi, mua bán</mark>.<br>Đối lập với <b>sản xuất tự cung tự cấp</b>: làm ra để tự tiêu dùng.' },
        { t: 'grid', h: 'Hai điều kiện ra đời', items: [['🔧', 'Phân công lao động xã hội', 'Chuyên môn hóa sản xuất thành các ngành, nghề khác nhau → cần trao đổi sản phẩm'], ['🧱', 'Tách biệt về kinh tế', 'Người sản xuất độc lập, sản phẩm thuộc quyền sở hữu, chi phối của họ → muốn dùng sản phẩm của người khác phải mua bán']] },
        { t: 'text', icon: '🔍', h: 'Vì sao cần đủ cả hai?', body: '<b>Phân công lao động xã hội</b> làm người sản xuất <b>phụ thuộc</b> vào nhau (cần sản phẩm của nhau).<br><b>Sự tách biệt về kinh tế</b> (do các hình thức sở hữu khác nhau về tư liệu sản xuất) làm họ <b>độc lập</b> với nhau.<br>Mâu thuẫn “vừa phụ thuộc vừa độc lập” chỉ giải quyết được qua <mark>trao đổi, mua bán</mark>.' },
        { t: 'tip', body: '<b>Bẫy thi:</b> Thiếu <b>một trong hai</b> điều kiện thì không có sản xuất hàng hóa. Ví dụ: trong công xã nguyên thủy đã có phân công lao động nhưng sản phẩm là của chung → <mark>không trao đổi như hàng hóa</mark>.' },
      ],
      quiz: [
        { t: 'mc', q: 'Sản xuất hàng hóa là kiểu tổ chức kinh tế mà sản phẩm được làm ra để:', o: ['Trao đổi, mua bán', 'Tự tiêu dùng', 'Nộp cho nhà nước', 'Dự trữ trong gia đình'], a: 0, why: 'Mục đích là trao đổi, mua bán.' },
        { t: 'mc', q: 'Điều kiện nào là điều kiện ra đời của sản xuất hàng hóa?', o: ['Phân công lao động xã hội', 'Có nhà nước quản lý', 'Có tiền giấy', 'Có máy móc hiện đại'], a: 0, why: 'Hai điều kiện: phân công lao động xã hội và tách biệt về kinh tế.' },
        { t: 'fill', q: 'Điều kiện thứ hai của sản xuất hàng hóa là sự tách biệt về mặt ___ giữa các chủ thể sản xuất.', o: ['kinh tế', 'địa lý', 'văn hóa', 'chính trị'], a: 0 },
        { t: 'tf', q: 'Chỉ cần có phân công lao động xã hội là đủ để sản xuất hàng hóa ra đời.', a: false, why: 'Phải có đồng thời cả sự tách biệt về kinh tế giữa các chủ thể.' },
        { t: 'mc', q: 'Phân công lao động xã hội làm cho những người sản xuất:', o: ['Phụ thuộc vào nhau', 'Hoàn toàn độc lập với nhau', 'Tự cung tự cấp', 'Không cần trao đổi'], a: 0, why: 'Chuyên môn hóa khiến mỗi người cần sản phẩm của người khác.' },
      ],
    },
    {
      id: 'k2l2', icon: '📦', title: 'Hàng hóa và lao động hai mặt',
      cards: [
        { t: 'text', icon: '📦', h: 'Hàng hóa là gì?', body: '<b>Hàng hóa</b> là sản phẩm của lao động, có thể thỏa mãn nhu cầu nào đó của con người, thông qua <mark>trao đổi, mua bán</mark>.<br>Hàng hóa có thể <b>hữu hình</b> (gạo, áo) hoặc <b>vô hình</b> (dịch vụ).' },
        { t: 'table', h: 'Hai thuộc tính của hàng hóa', head: ['', 'Giá trị sử dụng', 'Giá trị'], rows: [['Là gì', 'Công dụng, thỏa mãn nhu cầu', 'Lao động xã hội của người sản xuất kết tinh trong hàng hóa'], ['Do đâu', 'Thuộc tính tự nhiên của vật', 'Hao phí lao động'], ['Phạm trù', 'Vĩnh viễn', 'Lịch sử (chỉ có trong SX hàng hóa)'], ['Thực hiện ở', 'Tiêu dùng', 'Trao đổi (lưu thông)']] },
        { t: 'text', icon: '🔄', h: 'Giá trị trao đổi', body: '<b>Giá trị trao đổi</b> là quan hệ tỷ lệ về lượng khi trao đổi hàng hóa này lấy hàng hóa khác (vd: 1 m vải = 10 kg thóc).<br><mark>Giá trị là nội dung, cơ sở; giá trị trao đổi là hình thức biểu hiện</mark> của giá trị.<br>Giá trị sử dụng của hàng hóa là giá trị sử dụng <b>cho người khác, cho xã hội</b>.' },
        { t: 'table', h: 'Tính hai mặt của lao động sản xuất hàng hóa', head: ['', 'Lao động cụ thể', 'Lao động trừu tượng'], rows: [['Là gì', 'Lao động có ích dưới hình thức nghề nghiệp chuyên môn nhất định', 'Lao động xã hội nói chung, sự hao phí sức lực (cơ bắp, thần kinh)'], ['Tạo ra', 'Giá trị sử dụng', 'Giá trị'], ['Phạm trù', 'Vĩnh viễn', 'Lịch sử'], ['Phản ánh', 'Tính chất tư nhân', 'Tính chất xã hội']] },
        { t: 'text', icon: '⚡', h: 'Mâu thuẫn cơ bản', body: 'Mâu thuẫn giữa <mark>lao động tư nhân</mark> và <mark>lao động xã hội</mark>: hàng hóa người sản xuất làm ra có thể không phù hợp nhu cầu xã hội, hoặc hao phí cá biệt cao hơn hao phí xã hội chấp nhận → có thể không bán được, dẫn đến khủng hoảng thừa.' },
        { t: 'tip', body: '<b>Mẹo nhớ:</b> <mark>Cụ thể → Công dụng</mark> (giá trị sử dụng); <mark>Trừu tượng → Giá trị</mark>. Hai mặt của <b>cùng một</b> quá trình lao động, không phải hai loại lao động khác nhau.' },
      ],
      quiz: [
        { t: 'mc', q: 'Lao động cụ thể tạo ra:', o: ['Giá trị sử dụng của hàng hóa', 'Giá trị của hàng hóa', 'Giá trị thặng dư', 'Giá trị trao đổi'], a: 0, why: 'Lao động cụ thể tạo giá trị sử dụng; lao động trừu tượng tạo giá trị.' },
        { t: 'mc', q: 'Giá trị của hàng hóa là:', o: ['Lao động xã hội của người sản xuất kết tinh trong hàng hóa', 'Công dụng của hàng hóa', 'Giá cả thị trường của hàng hóa', 'Tỷ lệ trao đổi giữa hai hàng hóa'], a: 0, why: 'Giá trị trao đổi chỉ là hình thức biểu hiện của giá trị.' },
        { t: 'tf', q: 'Giá trị sử dụng là phạm trù vĩnh viễn, còn giá trị là phạm trù lịch sử.', a: true, why: 'Giá trị chỉ tồn tại trong sản xuất hàng hóa.' },
        { t: 'fill', q: 'Giá trị trao đổi là hình thức biểu hiện ra bên ngoài của ___.', o: ['giá trị', 'giá trị sử dụng', 'lao động cụ thể', 'giá cả'], a: 0 },
        { t: 'tf', q: 'Lao động cụ thể và lao động trừu tượng là hai loại lao động khác nhau của hai người khác nhau.', a: false, why: 'Đó là hai mặt của cùng một quá trình lao động sản xuất hàng hóa.' },
        { t: 'match', q: 'Ghép khái niệm với nội dung:', pairs: [['Lao động cụ thể', 'Phản ánh tính chất tư nhân'], ['Lao động trừu tượng', 'Phản ánh tính chất xã hội'], ['Giá trị sử dụng', 'Công dụng của vật phẩm'], ['Giá trị trao đổi', 'Tỷ lệ về lượng khi trao đổi']] },
      ],
    },
    {
      id: 'k2l3', icon: '⚖️', title: 'Lượng giá trị hàng hóa',
      cards: [
        { t: 'text', icon: '⏱️', h: 'Thước đo lượng giá trị', body: 'Lượng giá trị được đo bằng <mark>thời gian lao động xã hội cần thiết</mark>: thời gian cần để sản xuất một hàng hóa trong <b>điều kiện bình thường</b> của xã hội, với trình độ thành thạo trung bình, cường độ lao động trung bình.<br>Không đo bằng thời gian lao động <b>cá biệt</b> của từng người.' },
        { t: 'formula', h: 'Cấu thành lượng giá trị', eq: 'W = c + v + m', note: 'c: giá trị cũ (hao phí lao động quá khứ, tư liệu sản xuất). v + m: giá trị mới do lao động sống tạo ra.' },
        { t: 'grid', h: 'Nhân tố ảnh hưởng đến lượng giá trị', items: [['📈', 'Năng suất lao động', 'Tăng NSLĐ → giá trị 1 đơn vị hàng hóa giảm (tỷ lệ nghịch)'], ['🎓', 'Tính chất phức tạp của lao động', 'Lao động phức tạp tạo nhiều giá trị hơn lao động giản đơn trong cùng thời gian']] },
        { t: 'text', icon: '📈', h: 'Năng suất lao động', body: 'Là năng lực sản xuất của người lao động, đo bằng số sản phẩm/1 đơn vị thời gian hoặc thời gian hao phí/1 sản phẩm.<br>Phụ thuộc: trình độ khéo léo của người lao động; trình độ phát triển KH–CN và ứng dụng; trình độ tổ chức quản lý; quy mô, hiệu suất của tư liệu sản xuất; điều kiện tự nhiên.<br><b>Lao động phức tạp</b> là bội số của <b>lao động giản đơn</b>.' },
        { t: 'table', h: 'Tăng năng suất vs tăng cường độ', head: ['Khi tăng', 'Tổng sản phẩm', 'Tổng giá trị', 'Giá trị 1 đơn vị'], rows: [['Năng suất lao động', 'Tăng', 'Không đổi', 'Giảm'], ['Cường độ lao động', 'Tăng', 'Tăng', 'Không đổi']] },
        { t: 'tip', body: '<b>Bẫy thi:</b> <mark>Cường độ lao động</mark> (mức độ khẩn trương, hao phí sức lực) <b>không</b> làm thay đổi giá trị một đơn vị hàng hóa. Chỉ <b>năng suất</b> mới làm giá trị một đơn vị giảm.' },
      ],
      quiz: [
        { t: 'mc', q: 'Lượng giá trị của hàng hóa được đo bằng:', o: ['Thời gian lao động xã hội cần thiết', 'Thời gian lao động cá biệt', 'Giá cả thị trường', 'Số lượng người lao động'], a: 0, why: 'Thước đo là thời gian lao động xã hội cần thiết.' },
        { t: 'mc', q: 'Khi năng suất lao động tăng, giá trị một đơn vị hàng hóa:', o: ['Giảm', 'Tăng', 'Không đổi', 'Tăng gấp đôi'], a: 0, why: 'Lượng giá trị một đơn vị tỷ lệ nghịch với năng suất lao động.' },
        { t: 'tf', q: 'Tăng cường độ lao động làm giá trị một đơn vị hàng hóa giảm.', a: false, why: 'Tăng cường độ: tổng giá trị tăng, giá trị một đơn vị không đổi.' },
        { t: 'fill', q: 'Trong công thức W = c + v + m, bộ phận ___ là giá trị cũ của tư liệu sản xuất.', o: ['c', 'v', 'm', 'v + m'], a: 0 },
        { t: 'mc', q: 'Nhân tố nào KHÔNG làm tăng năng suất lao động?', o: ['Kéo dài thời gian làm việc trong ngày', 'Ứng dụng khoa học – công nghệ', 'Nâng cao trình độ người lao động', 'Cải tiến tổ chức quản lý'], a: 0, why: 'Kéo dài thời gian không làm tăng số sản phẩm trên một đơn vị thời gian.' },
        { t: 'fill', q: 'Lao động phức tạp là ___ của lao động giản đơn.', o: ['bội số', 'ước số', 'hiệu số', 'phần dư'], a: 0 },
      ],
    },
    {
      id: 'k2l4', icon: '💵', title: 'Tiền và hàng hóa đặc biệt',
      cards: [
        { t: 'flow', h: 'Nguồn gốc của tiền: 4 hình thái giá trị', steps: ['Giản đơn, ngẫu nhiên: 1A = 2B', 'Mở rộng, đầy đủ: 1A = 2B = 3C = ...', 'Chung: nhiều hàng hóa = 1 hàng hóa làm vật ngang giá chung', 'Tiền: vật ngang giá chung cố định ở vàng (bạc)'], note: 'Tiền là sản phẩm của quá trình phát triển lâu dài của sản xuất và trao đổi hàng hóa.' },
        { t: 'text', icon: '💎', h: 'Bản chất của tiền', body: 'Tiền là một <mark>hàng hóa đặc biệt</mark>, được tách ra làm <b>vật ngang giá chung</b> cho thế giới hàng hóa; là hình thái biểu hiện giá trị của hàng hóa.<br>Tiền phản ánh <b>quan hệ xã hội</b> giữa những người sản xuất hàng hóa.' },
        { t: 'grid', h: '5 chức năng của tiền', items: [['📏', 'Thước đo giá trị', 'Đo giá trị hàng hóa thành giá cả; không cần tiền mặt'], ['🔄', 'Phương tiện lưu thông', 'Môi giới trao đổi H – T – H; cần tiền mặt'], ['🏦', 'Phương tiện cất trữ', 'Rút khỏi lưu thông để dự trữ; phải là tiền đủ giá trị'], ['🧾', 'Phương tiện thanh toán', 'Trả nợ, nộp thuế, mua chịu'], ['🌍', 'Tiền tệ thế giới', 'Dùng trong trao đổi quốc tế']] },
        { t: 'text', icon: '🛎️', h: 'Dịch vụ', body: '<b>Dịch vụ</b> là hàng hóa <mark>vô hình</mark>: quá trình sản xuất và tiêu dùng diễn ra <b>đồng thời</b>, không thể cất trữ.' },
        { t: 'grid', h: 'Một số hàng hóa đặc biệt', items: [['🗺️', 'Quyền sử dụng đất', 'Có giá cả nhưng không do hao phí lao động tạo ra; giá chịu ảnh hưởng của địa tô'], ['🏷️', 'Thương hiệu (danh tiếng)', 'Có thể mua bán; giá cả do uy tín, công sức xây dựng tạo nên'], ['📜', 'Chứng khoán, chứng quyền, giấy tờ có giá', 'Đem lại thu nhập cho người sở hữu, gắn với tư bản thực']] },
        { t: 'tip', body: '<b>Mẹo nhớ 5 chức năng:</b> “<mark>Đo – Lưu – Trữ – Trả – Thế giới</mark>”. Chức năng <b>thước đo giá trị</b> chỉ cần tiền <b>trong ý niệm</b>; chức năng <b>cất trữ</b> đòi hỏi tiền đủ giá trị (vàng).' },
      ],
      quiz: [
        { t: 'order', q: 'Sắp xếp các hình thái giá trị theo trình tự phát triển:', items: ['Hình thái giản đơn, ngẫu nhiên', 'Hình thái mở rộng, đầy đủ', 'Hình thái chung', 'Hình thái tiền'] },
        { t: 'mc', q: 'Bản chất của tiền là:', o: ['Hàng hóa đặc biệt làm vật ngang giá chung', 'Tờ giấy do nhà nước in ra', 'Thước đo năng suất lao động', 'Dịch vụ tài chính'], a: 0, why: 'Tiền là hàng hóa đặc biệt tách ra làm vật ngang giá chung.' },
        { t: 'mc', q: 'Chức năng nào của tiền không cần tiền mặt, chỉ cần tiền trong ý niệm?', o: ['Thước đo giá trị', 'Phương tiện lưu thông', 'Phương tiện thanh toán', 'Phương tiện cất trữ'], a: 0, why: 'Định giá hàng hóa chỉ cần so sánh trong ý niệm.' },
        { t: 'tf', q: 'Tiền có 4 chức năng: thước đo giá trị, phương tiện lưu thông, phương tiện cất trữ, phương tiện thanh toán.', a: false, why: 'Có 5 chức năng, thiếu chức năng tiền tệ thế giới.' },
        { t: 'fill', q: 'Dịch vụ là hàng hóa ___, sản xuất và tiêu dùng diễn ra đồng thời.', o: ['vô hình', 'hữu hình', 'vĩnh viễn', 'cất trữ được'], a: 0 },
        { t: 'match', q: 'Ghép tình huống với chức năng của tiền:', pairs: [['Niêm yết áo giá 200.000 đ', 'Thước đo giá trị'], ['Trả tiền mua rau ngoài chợ', 'Phương tiện lưu thông'], ['Trả nợ tiền mua chịu', 'Phương tiện thanh toán'], ['Thanh toán nhập khẩu giữa hai nước', 'Tiền tệ thế giới']] },
      ],
    },
    {
      id: 'k2l5', icon: '🏪', title: 'Thị trường và KT thị trường',
      cards: [
        { t: 'text', icon: '🏪', h: 'Thị trường là gì?', body: '<b>Nghĩa hẹp:</b> nơi diễn ra trao đổi, mua bán hàng hóa giữa các chủ thể kinh tế.<br><b>Nghĩa rộng:</b> <mark>tổng hòa các mối quan hệ</mark> liên quan đến trao đổi, mua bán hàng hóa trong xã hội, hình thành do điều kiện lịch sử, kinh tế, xã hội nhất định.' },
        { t: 'grid', h: 'Vai trò của thị trường', items: [['✅', 'Thực hiện giá trị hàng hóa', 'Là điều kiện, môi trường cho sản xuất phát triển'], ['🚀', 'Kích thích sáng tạo', 'Phân bổ nguồn lực hiệu quả'], ['🧩', 'Gắn kết nền kinh tế', 'Thành một chỉnh thể; gắn kinh tế quốc gia với kinh tế thế giới']] },
        { t: 'text', icon: '🤖', h: 'Cơ chế thị trường và kinh tế thị trường', body: '<b>Cơ chế thị trường</b>: hệ thống các quan hệ kinh tế mang đặc tính <mark>tự điều chỉnh</mark> các cân đối của nền kinh tế theo yêu cầu của các quy luật kinh tế (A. Smith gọi là “bàn tay vô hình”). Giá cả thị trường là tín hiệu quan trọng nhất.<br><b>Kinh tế thị trường</b>: nền kinh tế vận hành theo cơ chế thị trường; là sản phẩm của văn minh nhân loại, phát triển cao của kinh tế hàng hóa.' },
        { t: 'text', icon: '📋', h: 'Đặc trưng chung của kinh tế thị trường', body: '• Đa dạng chủ thể, nhiều hình thức sở hữu, bình đẳng trước pháp luật.<br>• Thị trường đóng vai trò <b>quyết định</b> trong phân bổ nguồn lực.<br>• Giá cả hình thành theo nguyên tắc thị trường; cạnh tranh là môi trường và động lực.<br>• Động lực trực tiếp là <b>lợi ích kinh tế – xã hội</b>.<br>• Nhà nước quản lý, khắc phục khuyết tật thị trường.<br>• Là nền kinh tế <b>mở</b>.' },
        { t: 'table', h: 'Ưu thế và khuyết tật', head: ['Ưu thế', 'Khuyết tật'], rows: [['Tạo động lực mạnh mẽ cho sự sáng tạo', 'Luôn tiềm ẩn rủi ro khủng hoảng'], ['Phát huy tốt nhất tiềm năng của mọi chủ thể, vùng miền', 'Không tự khắc phục được xu hướng cạn kiệt tài nguyên, suy thoái môi trường'], ['Tạo phương thức thỏa mãn tối đa nhu cầu con người', 'Không tự khắc phục được sự phân hóa sâu sắc trong xã hội']] },
        { t: 'tip', body: '<b>Mẹo nhớ khuyết tật “<mark>Khủng – Cạn – Phân</mark>”:</b> khủng hoảng, cạn kiệt tài nguyên, phân hóa xã hội. Vì có khuyết tật nên cần vai trò <b>nhà nước</b>.' },
      ],
      quiz: [
        { t: 'mc', q: 'Theo nghĩa rộng, thị trường là:', o: ['Tổng hòa các mối quan hệ liên quan đến trao đổi, mua bán hàng hóa', 'Cái chợ hoặc siêu thị', 'Nơi nhà nước phân phối hàng hóa', 'Hệ thống ngân hàng'], a: 0, why: 'Nghĩa hẹp mới là nơi diễn ra mua bán.' },
        { t: 'mc', q: 'Đâu là một khuyết tật của nền kinh tế thị trường?', o: ['Không tự khắc phục được sự phân hóa sâu sắc trong xã hội', 'Tạo động lực cho sáng tạo', 'Phát huy tiềm năng của các chủ thể', 'Thỏa mãn tối đa nhu cầu'], a: 0, why: 'Ba phương án còn lại là ưu thế.' },
        { t: 'tf', q: 'Trong kinh tế thị trường, thị trường đóng vai trò quyết định trong phân bổ nguồn lực xã hội.', a: true, why: 'Đây là một đặc trưng chung của kinh tế thị trường.' },
        { t: 'fill', q: 'Cơ chế thị trường là hệ thống các quan hệ kinh tế mang đặc tính ___ các cân đối của nền kinh tế.', o: ['tự điều chỉnh', 'kế hoạch hóa', 'mệnh lệnh hành chính', 'bao cấp'], a: 0 },
        { t: 'mc', q: 'Động lực trực tiếp của các chủ thể trong kinh tế thị trường là:', o: ['Lợi ích kinh tế – xã hội', 'Mệnh lệnh của nhà nước', 'Truyền thống gia đình', 'Chỉ tiêu kế hoạch'], a: 0, why: 'Lợi ích là động lực trực tiếp.' },
        { t: 'match', q: 'Ghép:', pairs: [['Ưu thế', 'Tạo động lực cho sáng tạo'], ['Khuyết tật', 'Tiềm ẩn rủi ro khủng hoảng'], ['“Bàn tay vô hình”', 'Cơ chế thị trường (A. Smith)']] },
      ],
    },
    {
      id: 'k2l6', icon: '📐', title: 'Các quy luật kinh tế',
      cards: [
        { t: 'text', icon: '⚖️', h: 'Quy luật giá trị', body: '<b>Yêu cầu:</b> sản xuất và trao đổi hàng hóa phải dựa trên cơ sở <mark>hao phí lao động xã hội cần thiết</mark>. Người sản xuất phải giữ hao phí cá biệt ≤ hao phí xã hội cần thiết; trao đổi theo nguyên tắc ngang giá.<br><b>Cơ chế hoạt động:</b> giá cả lên xuống <b>xoay quanh giá trị</b> dưới tác động của cung – cầu, cạnh tranh.' },
        { t: 'grid', h: '3 tác động của quy luật giá trị', items: [['🔀', 'Điều tiết', 'Điều tiết sản xuất và lưu thông hàng hóa'], ['🛠️', 'Kích thích', 'Cải tiến kỹ thuật, hợp lý hóa sản xuất, tăng năng suất lao động'], ['⚖️', 'Phân hóa', 'Phân hóa người sản xuất thành giàu – nghèo']] },
        { t: 'text', icon: '📊', h: 'Quy luật cung – cầu', body: 'Điều tiết quan hệ giữa cung và cầu hàng hóa; đòi hỏi cung – cầu phải thống nhất.<br>• Cung &gt; cầu → giá cả &lt; giá trị.<br>• Cung &lt; cầu → giá cả &gt; giá trị.<br>• Cung = cầu → giá cả = giá trị.<br>Tác động: điều tiết sản xuất và lưu thông; làm biến đổi cơ cấu, dung lượng thị trường; quyết định giá cả thị trường.' },
        { t: 'formula', h: 'Quy luật lưu thông tiền tệ', eq: 'M = (P × Q) / V', note: 'M: lượng tiền cần cho lưu thông; P: mức giá; Q: khối lượng hàng hóa; V: số vòng quay của đồng tiền. Khi có thanh toán chịu: M = [P×Q − (G1 + G2) + G3] / V, với G1 là hàng bán chịu, G2 là khoản khấu trừ cho nhau, G3 là khoản bán chịu đến kỳ thanh toán.' },
        { t: 'text', icon: '🏁', h: 'Quy luật cạnh tranh', body: '<b>Cạnh tranh</b> là sự ganh đua giữa các chủ thể kinh tế nhằm giành ưu thế về sản xuất và tiêu thụ để thu lợi ích tối đa.<br>• <b>Trong nội bộ ngành:</b> hình thành <mark>giá trị thị trường</mark>.<br>• <b>Giữa các ngành:</b> tự do di chuyển nguồn lực → phân bổ nguồn lực hợp lý, hình thành tỷ suất lợi nhuận bình quân.<br>Tích cực: thúc đẩy LLSX, phát triển KTTT, phân bổ nguồn lực linh hoạt, thỏa mãn nhu cầu tốt hơn. Tiêu cực: cạnh tranh không lành mạnh gây tổn hại môi trường kinh doanh, lãng phí nguồn lực, tổn hại phúc lợi xã hội.' },
        { t: 'tip', body: '<b>Mẹo nhớ tác động quy luật giá trị “<mark>Điều – Kích – Phân</mark>”</b>. Bẫy thi: trong công thức lưu thông tiền tệ, M tỷ lệ <b>nghịch</b> với V (tiền quay càng nhanh, cần càng ít tiền).' },
      ],
      quiz: [
        { t: 'mc', q: 'Yêu cầu của quy luật giá trị là sản xuất và trao đổi dựa trên:', o: ['Hao phí lao động xã hội cần thiết', 'Hao phí lao động cá biệt', 'Ý muốn của người mua', 'Giá do nhà nước quy định'], a: 0, why: 'Đó là yêu cầu cốt lõi của quy luật giá trị.' },
        { t: 'fill', q: 'Cơ chế hoạt động của quy luật giá trị: giá cả lên xuống xoay quanh ___.', o: ['giá trị', 'giá trị sử dụng', 'chi phí quảng cáo', 'lượng tiền lưu thông'], a: 0 },
        { t: 'tf', q: 'Khi cung lớn hơn cầu, giá cả hàng hóa có xu hướng cao hơn giá trị.', a: false, why: 'Cung > cầu thì giá cả thấp hơn giá trị.' },
        { t: 'mc', q: 'Theo công thức M = P.Q/V, nếu V tăng (các yếu tố khác không đổi) thì lượng tiền cần cho lưu thông:', o: ['Giảm', 'Tăng', 'Không đổi', 'Tăng gấp đôi'], a: 0, why: 'M tỷ lệ nghịch với số vòng quay V.' },
        { t: 'mc', q: 'Cạnh tranh trong nội bộ ngành dẫn đến:', o: ['Hình thành giá trị thị trường', 'Xóa bỏ hoàn toàn rủi ro', 'Giá cả do nhà nước ấn định', 'Các ngành có lợi nhuận khác nhau mãi mãi'], a: 0, why: 'Cạnh tranh nội bộ ngành hình thành giá trị thị trường của từng loại hàng hóa.' },
        { t: 'match', q: 'Ghép quy luật với nội dung:', pairs: [['Quy luật giá trị', 'Phân hóa người sản xuất giàu – nghèo'], ['Quy luật cung – cầu', 'Quyết định giá cả thị trường'], ['Quy luật lưu thông tiền tệ', 'Xác định lượng tiền cần cho lưu thông'], ['Quy luật cạnh tranh', 'Ganh đua giành ưu thế sản xuất, tiêu thụ']] },
      ],
    },
    {
      id: 'k2l7', icon: '👥', title: 'Các chủ thể tham gia thị trường',
      cards: [
        { t: 'grid', h: '4 nhóm chủ thể', items: [['🏭', 'Người sản xuất', 'Cung cấp hàng hóa, dịch vụ cho xã hội'], ['🛍️', 'Người tiêu dùng', 'Mua hàng hóa để thỏa mãn nhu cầu'], ['🔗', 'Chủ thể trung gian', 'Cầu nối giữa sản xuất và tiêu dùng'], ['🏛️', 'Nhà nước', 'Quản lý, tạo môi trường, khắc phục khuyết tật']] },
        { t: 'text', icon: '🏭', h: 'Người sản xuất và người tiêu dùng', body: '<b>Người sản xuất</b>: dùng các yếu tố đầu vào để sản xuất, kinh doanh, thu lợi nhuận; phải có <mark>trách nhiệm xã hội</mark>: không gây hại sức khỏe con người, môi trường.<br><b>Người tiêu dùng</b>: sức mua của họ <b>quyết định sự phát triển bền vững</b> của người sản xuất; nhu cầu của họ là cơ sở <b>định hướng sản xuất</b>. Cần tiêu dùng có trách nhiệm.' },
        { t: 'text', icon: '🔗', h: 'Chủ thể trung gian', body: 'Cá nhân, tổ chức làm <b>cầu nối</b> giữa người sản xuất và người tiêu dùng: thương nhân, môi giới chứng khoán, nhà đất, khoa học công nghệ...<br>Vai trò: kết nối, cung cấp thông tin, làm thị trường linh hoạt, hiệu quả hơn.<br>Lưu ý: có thể có trung gian <mark>vi phạm đạo đức</mark> (lừa đảo, buôn lậu, môi giới bất chính).' },
        { t: 'text', icon: '🏛️', h: 'Nhà nước', body: '• Thực hiện <b>quản lý nhà nước</b> về kinh tế bằng pháp luật, chính sách, công cụ.<br>• Tạo <b>môi trường thuận lợi</b> cho hoạt động kinh tế.<br>• <mark>Khắc phục khuyết tật của thị trường</mark>, bảo đảm công bằng xã hội.' },
        { t: 'tip', body: '<b>Bẫy thi:</b> Vai trò “<mark>định hướng sản xuất</mark>” thuộc về <b>người tiêu dùng</b> (qua nhu cầu), còn “<mark>khắc phục khuyết tật thị trường</mark>” thuộc về <b>nhà nước</b>.' },
      ],
      quiz: [
        { t: 'mc', q: 'Chủ thể có vai trò khắc phục khuyết tật của thị trường là:', o: ['Nhà nước', 'Người tiêu dùng', 'Chủ thể trung gian', 'Người sản xuất'], a: 0, why: 'Nhà nước quản lý và khắc phục khuyết tật thị trường.' },
        { t: 'mc', q: 'Sức mua của chủ thể nào quyết định sự phát triển bền vững của người sản xuất?', o: ['Người tiêu dùng', 'Nhà nước', 'Ngân hàng trung ương', 'Chủ thể trung gian'], a: 0, why: 'Nhu cầu, sức mua của người tiêu dùng định hướng và quyết định sản xuất.' },
        { t: 'tf', q: 'Chủ thể trung gian luôn đóng vai trò tích cực, không thể có hành vi tiêu cực.', a: false, why: 'Có thể có trung gian lừa đảo, môi giới bất chính.' },
        { t: 'fill', q: 'Người sản xuất ngoài mục tiêu lợi nhuận còn phải có trách nhiệm ___.', o: ['xã hội', 'quân sự', 'ngoại giao', 'tôn giáo'], a: 0 },
        { t: 'match', q: 'Ghép chủ thể với vai trò:', pairs: [['Người sản xuất', 'Cung cấp hàng hóa, dịch vụ'], ['Người tiêu dùng', 'Định hướng sản xuất qua nhu cầu'], ['Chủ thể trung gian', 'Cầu nối, cung cấp thông tin'], ['Nhà nước', 'Tạo môi trường, khắc phục khuyết tật']] },
      ],
    },
  ],
});

(window.BANK ||= {}).k2 = [
  { q: 'Sản xuất hàng hóa ra đời khi có:', o: ['Phân công lao động xã hội và sự tách biệt về kinh tế giữa các chủ thể', 'Chỉ cần phân công lao động xã hội', 'Chỉ cần có tiền tệ', 'Nhà nước và pháp luật'], a: 0, why: 'Cần đủ hai điều kiện.' },
  { q: 'Thuộc tính nào của hàng hóa là phạm trù lịch sử?', o: ['Giá trị', 'Giá trị sử dụng', 'Công dụng', 'Thuộc tính tự nhiên'], a: 0, why: 'Giá trị chỉ tồn tại trong sản xuất hàng hóa.' },
  { q: 'Lao động trừu tượng tạo ra:', o: ['Giá trị của hàng hóa', 'Giá trị sử dụng', 'Công dụng của sản phẩm', 'Nghề nghiệp chuyên môn'], a: 0, why: 'Lao động cụ thể tạo giá trị sử dụng.' },
  { q: 'Mâu thuẫn cơ bản của sản xuất hàng hóa giản đơn là mâu thuẫn giữa:', o: ['Lao động tư nhân và lao động xã hội', 'Người mua và người bán', 'Cung và cầu', 'Tiền và hàng'], a: 0, why: 'Thể hiện qua tính hai mặt của lao động.' },
  { q: 'Thời gian lao động xã hội cần thiết là thời gian sản xuất một hàng hóa trong điều kiện:', o: ['Bình thường của xã hội, trình độ thành thạo và cường độ trung bình', 'Tốt nhất của doanh nghiệp hiện đại nhất', 'Kém nhất trong ngành', 'Do nhà nước quy định'], a: 0, why: 'Điều kiện trung bình, bình thường của xã hội.' },
  { q: 'Tăng cường độ lao động thì:', o: ['Tổng giá trị tăng, giá trị một đơn vị không đổi', 'Giá trị một đơn vị giảm', 'Tổng giá trị không đổi', 'Tổng sản phẩm giảm'], a: 0, why: 'Tăng cường độ tương tự kéo dài thời gian lao động.' },
  { q: 'Trong W = c + v + m, giá trị mới do lao động sống tạo ra là:', o: ['v + m', 'c', 'c + v', 'c + m'], a: 0, why: 'c là giá trị cũ chuyển vào sản phẩm.' },
  { q: 'Hình thái giá trị nào ngay trước hình thái tiền?', o: ['Hình thái chung', 'Hình thái mở rộng', 'Hình thái giản đơn', 'Hình thái ngẫu nhiên'], a: 0, why: 'Giản đơn → mở rộng → chung → tiền.' },
  { q: 'Chức năng phương tiện cất trữ đòi hỏi:', o: ['Tiền đủ giá trị (vàng, bạc)', 'Chỉ cần tiền trong ý niệm', 'Tiền phải vận động liên tục', 'Tiền phải là ngoại tệ'], a: 0, why: 'Cất trữ là rút tiền khỏi lưu thông, cần tiền có giá trị thực.' },
  { q: 'Đặc điểm của dịch vụ là:', o: ['Sản xuất và tiêu dùng diễn ra đồng thời, không cất trữ được', 'Luôn là hàng hóa hữu hình', 'Có thể cất trữ lâu dài', 'Không phải là hàng hóa'], a: 0, why: 'Dịch vụ là hàng hóa vô hình.' },
  { q: 'Giá cả của quyền sử dụng đất:', o: ['Không do hao phí lao động tạo ra, chịu ảnh hưởng của địa tô', 'Hoàn toàn do hao phí lao động quyết định', 'Do người mua tự định', 'Bằng giá trị sử dụng của đất'], a: 0, why: 'Đất không do lao động tạo ra.' },
  { q: 'Đâu là ưu thế của nền kinh tế thị trường?', o: ['Tạo động lực mạnh mẽ cho sự sáng tạo', 'Tự khắc phục được suy thoái môi trường', 'Không bao giờ có khủng hoảng', 'Tự xóa bỏ phân hóa giàu nghèo'], a: 0, why: 'Ba phương án còn lại là những điều KTTT không tự làm được.' },
  { q: 'Tác động nào KHÔNG phải của quy luật giá trị?', o: ['Xác định số vòng quay của đồng tiền', 'Điều tiết sản xuất và lưu thông', 'Kích thích cải tiến kỹ thuật', 'Phân hóa người sản xuất'], a: 0, why: 'Vòng quay tiền thuộc quy luật lưu thông tiền tệ.' },
  { q: 'Cạnh tranh giữa các ngành được thực hiện chủ yếu bằng biện pháp:', o: ['Tự do di chuyển nguồn lực từ ngành này sang ngành khác', 'Cải tiến kỹ thuật để hạ giá trị cá biệt', 'Nhà nước phân bổ vốn', 'Giữ nguyên quy mô sản xuất'], a: 0, why: 'Kết quả là phân bổ nguồn lực hợp lý giữa các ngành.' },
  { q: 'Chủ thể đóng vai trò cầu nối giữa người sản xuất và người tiêu dùng là:', o: ['Chủ thể trung gian', 'Nhà nước', 'Người lao động làm thuê', 'Ngân hàng trung ương'], a: 0, why: 'Thương nhân, môi giới... là chủ thể trung gian.' },
];
