/* Kinh tế chính trị Mác – Lênin: Chương 3 & 4 (tự soạn theo giáo trình Bộ GD&ĐT 2021, hệ không chuyên) */
window.COURSE = window.COURSE || { units: [] };

COURSE.units.push({
  id: 'k3', subject: 'ktct', title: 'Chương 3', name: 'Giá trị thặng dư trong nền kinh tế thị trường', icon: '💰', color: 'orange',
  lessons: [
    /* ---------- BÀI 1 ---------- */
    {
      id: 'k3l1', icon: '🔁', title: 'Công thức chung của tư bản',
      cards: [
        { t: 'table', h: 'Hai công thức lưu thông', head: ['', 'Lưu thông hàng hóa giản đơn', 'Lưu thông của tư bản'],
          rows: [
            ['Công thức', 'H – T – H', "T – H – T'"],
            ['Điểm bắt đầu / kết thúc', 'Bắt đầu bằng bán, kết thúc bằng mua', 'Bắt đầu bằng mua, kết thúc bằng bán'],
            ['Vai trò của tiền', 'Chỉ là trung gian trao đổi', 'Là điểm xuất phát và điểm kết thúc'],
            ['Mục đích', 'Giá trị sử dụng (thỏa mãn nhu cầu)', 'Giá trị lớn hơn (tiền đẻ ra tiền)'],
            ['Giới hạn', 'Có giới hạn', 'Không có giới hạn'],
          ] },
        { t: 'formula', h: 'Công thức chung của tư bản', eq: "T – H – T',  với T' = T + ΔT", note: 'ΔT là số tiền trội hơn so với số tiền ứng ra, C.Mác gọi là giá trị thặng dư (m). Tiền ứng ra nhằm thu về giá trị thặng dư thì trở thành tư bản. Ví dụ: ứng 100 triệu, thu về 120 triệu thì ΔT = 20 triệu.' },
        { t: 'text', icon: '💡', h: 'Tư bản là gì?', body: 'Tư bản là <mark>giá trị mang lại giá trị thặng dư</mark>. Công thức T – H – T\' được gọi là <b>công thức chung</b> vì mọi loại tư bản (công nghiệp, thương nghiệp, cho vay) đều vận động theo hình thức này.' },
        { t: 'text', icon: '⚖️', h: 'Mâu thuẫn của công thức chung', body: 'Trong lưu thông, dù trao đổi <b>ngang giá</b> hay <b>không ngang giá</b> (mua rẻ, bán đắt) thì tổng giá trị trong xã hội cũng <b>không tăng thêm</b>. Ngoài lưu thông, tiền nằm im cũng không tự lớn lên.<br><mark>Giá trị thặng dư không sinh ra trong lưu thông, nhưng cũng không thể xuất hiện ở bên ngoài lưu thông.</mark>' },
        { t: 'tip', body: 'Chìa khóa giải mâu thuẫn: nhà tư bản phải tìm được trên thị trường một loại hàng hóa đặc biệt mà khi sử dụng tạo ra giá trị lớn hơn giá trị bản thân nó — đó là <b>hàng hóa sức lao động</b>.' },
      ],
      quiz: [
        { t: 'mc', q: 'Công thức chung của tư bản là gì?', o: ["T – H – T'", 'H – T – H', 'H – H', 'T – T'], a: 0, why: "T – H – T' là hình thức vận động chung của mọi loại tư bản." },
        { t: 'mc', q: 'Mục đích của lưu thông hàng hóa giản đơn H – T – H là gì?', o: ['Giá trị sử dụng để thỏa mãn nhu cầu', 'Giá trị thặng dư', 'Tích lũy tiền tệ', 'Lợi nhuận bình quân'], a: 0, why: 'Lưu thông giản đơn kết thúc bằng mua hàng để tiêu dùng, mục đích là giá trị sử dụng.' },
        { t: 'tf', q: 'Trong lưu thông, nếu mua rẻ bán đắt thì tổng giá trị của toàn xã hội sẽ tăng lên.', a: false, why: 'Mua rẻ bán đắt chỉ phân phối lại giá trị giữa các bên, tổng giá trị xã hội không tăng.' },
        { t: 'fill', q: 'Giá trị thặng dư không sinh ra trong lưu thông nhưng cũng không thể xuất hiện ở ___ lưu thông.', o: ['bên ngoài', 'trước', 'sau', 'cuối'], a: 0 },
        { t: 'mc', q: 'Tư bản được hiểu là:', o: ['Giá trị mang lại giá trị thặng dư', 'Toàn bộ tiền trong xã hội', 'Máy móc và nhà xưởng', 'Hàng hóa đem ra trao đổi'], a: 0, why: 'Tiền chỉ trở thành tư bản khi được dùng để mang lại giá trị thặng dư.' },
        { t: 'match', q: 'Ghép đặc điểm với công thức:', pairs: [['Mục đích là giá trị sử dụng', 'H – T – H'], ['Mục đích là giá trị tăng thêm', "T – H – T'"], ['Phần tiền trội hơn ΔT', 'Giá trị thặng dư']] },
      ],
    },

    /* ---------- BÀI 2 ---------- */
    {
      id: 'k3l2', icon: '💪', title: 'Hàng hóa sức lao động',
      cards: [
        { t: 'text', icon: '💡', h: 'Sức lao động là gì?', body: 'Sức lao động là <b>toàn bộ năng lực thể chất và tinh thần</b> tồn tại trong cơ thể con người đang sống, được người đó đem ra vận dụng khi sản xuất ra giá trị sử dụng.' },
        { t: 'grid', h: 'Hai điều kiện để sức lao động trở thành hàng hóa', items: [
          ['🕊️', 'Tự do về thân thể', 'Người lao động làm chủ sức lao động của mình, có quyền đem bán nó như một hàng hóa.'],
          ['🚫', 'Không có tư liệu sản xuất', 'Người lao động không đủ tư liệu sản xuất để tự sản xuất, buộc phải bán sức lao động để sống.'],
        ] },
        { t: 'text', icon: '🏷️', h: 'Giá trị của hàng hóa sức lao động', body: 'Do thời gian lao động xã hội cần thiết để sản xuất và tái sản xuất sức lao động quyết định; đo <b>gián tiếp</b> qua giá trị tư liệu sinh hoạt. Gồm:<br>• Giá trị tư liệu sinh hoạt (vật chất, tinh thần) cần thiết cho người lao động<br>• Phí tổn đào tạo người lao động<br>• Giá trị tư liệu sinh hoạt nuôi con của người lao động<br>Khác hàng hóa thông thường: bao hàm cả <mark>yếu tố tinh thần và lịch sử</mark>.' },
        { t: 'text', icon: '✨', h: 'Giá trị sử dụng đặc biệt', body: 'Giá trị sử dụng của sức lao động thể hiện khi người mua <b>tiêu dùng</b> nó, tức là bắt người lao động làm việc. Điểm đặc biệt: khi được sử dụng, nó <mark>tạo ra một lượng giá trị mới lớn hơn giá trị của bản thân nó</mark>. Phần lớn hơn đó chính là giá trị thặng dư.' },
        { t: 'tip', body: 'Mẹo nhớ: <b>"Tự do + Trắng tay"</b> = hai điều kiện. Bẫy đề thi: giá trị sử dụng của sức lao động <b>là nguồn gốc</b> sinh ra giá trị thặng dư, không phải giá trị của nó.' },
      ],
      quiz: [
        { t: 'mc', q: 'Điều kiện nào sau đây là một trong hai điều kiện để sức lao động trở thành hàng hóa?', o: ['Người lao động không có đủ tư liệu sản xuất cần thiết', 'Người lao động có trình độ chuyên môn cao', 'Nhà nước quy định tiền lương tối thiểu', 'Thị trường lao động có nhiều doanh nghiệp'], a: 0, why: 'Hai điều kiện: tự do về thân thể và không có đủ tư liệu sản xuất.' },
        { t: 'tf', q: 'Giá trị hàng hóa sức lao động bao hàm cả yếu tố tinh thần và lịch sử.', a: true, why: 'Nhu cầu của người lao động phụ thuộc điều kiện lịch sử, văn hóa từng nước, từng thời kỳ.' },
        { t: 'mc', q: 'Thuộc tính nào của hàng hóa sức lao động là chìa khóa giải quyết mâu thuẫn của công thức chung?', o: ['Giá trị sử dụng: tạo ra giá trị mới lớn hơn giá trị bản thân nó', 'Giá trị: bằng giá trị tư liệu sinh hoạt', 'Giá cả: biến động theo cung cầu', 'Tính khan hiếm trên thị trường'], a: 0, why: 'Khi sử dụng, sức lao động tạo ra giá trị lớn hơn giá trị của nó, nên sinh ra giá trị thặng dư.' },
        { t: 'fill', q: 'Giá trị hàng hóa sức lao động được đo ___ thông qua giá trị các tư liệu sinh hoạt.', o: ['gián tiếp', 'trực tiếp', 'bằng giá cả', 'bằng tiền công danh nghĩa'], a: 0 },
        { t: 'mc', q: 'Bộ phận nào KHÔNG thuộc cơ cấu giá trị hàng hóa sức lao động?', o: ['Giá trị máy móc người lao động sử dụng', 'Phí tổn đào tạo người lao động', 'Tư liệu sinh hoạt nuôi con người lao động', 'Tư liệu sinh hoạt vật chất và tinh thần của người lao động'], a: 0, why: 'Máy móc là tư liệu sản xuất, thuộc tư bản bất biến, không thuộc giá trị sức lao động.' },
        { t: 'tf', q: 'Sức lao động chỉ là năng lực thể chất (cơ bắp) của con người.', a: false, why: 'Sức lao động gồm toàn bộ năng lực thể chất và tinh thần.' },
      ],
    },

    /* ---------- BÀI 3 ---------- */
    {
      id: 'k3l3', icon: '⚙️', title: 'Sản xuất giá trị thặng dư',
      cards: [
        { t: 'flow', h: 'Ngày lao động chia làm hai phần', steps: ['Thời gian lao động tất yếu: tạo ra lượng giá trị ngang với giá trị sức lao động (bù lại tiền công)', 'Thời gian lao động thặng dư: tạo ra giá trị dôi ra, bị nhà tư bản chiếm không', 'Giá trị hàng hóa: G = c + v + m'], note: 'Ví dụ: ngày làm 8 giờ, sau 4 giờ đầu công nhân đã tạo ra đủ giá trị bằng tiền công; 4 giờ sau tạo ra giá trị thặng dư.' },
        { t: 'text', icon: '💡', h: 'Giá trị thặng dư (m)', body: 'Là <mark>bộ phận giá trị mới dôi ra ngoài giá trị sức lao động</mark> do công nhân tạo ra, thuộc về nhà tư bản. Nguồn gốc của m là <b>lao động không được trả công</b> của công nhân làm thuê.' },
        { t: 'table', h: 'Tư bản bất biến và tư bản khả biến', head: ['', 'Tư bản bất biến (c)', 'Tư bản khả biến (v)'],
          rows: [
            ['Hình thái tồn tại', 'Tư liệu sản xuất (máy móc, nguyên liệu...)', 'Sức lao động'],
            ['Cách chuyển giá trị', 'Lao động cụ thể chuyển nguyên vẹn giá trị sang sản phẩm', 'Lao động trừu tượng tạo ra giá trị mới lớn hơn'],
            ['Thay đổi về lượng', 'Không thay đổi', 'Tăng lên trong sản xuất'],
            ['Vai trò', 'Điều kiện để sản xuất m', 'Nguồn gốc tạo ra m'],
          ] },
        { t: 'text', icon: '💵', h: 'Tiền công', body: 'Tiền công là <b>giá cả của hàng hóa sức lao động</b>. Vì tiền công được trả <i>sau khi</i> lao động và trả theo thời gian hoặc theo sản phẩm, nên dễ gây <mark>lầm tưởng tiền công là giá cả của lao động</mark>, che giấu quan hệ bóc lột.' },
        { t: 'tip', body: 'Bẫy hay gặp: <b>"Tiền công là giá cả của lao động"</b> → SAI. Lao động không phải hàng hóa; người công nhân bán <b>sức lao động</b>. Căn cứ chia c và v: <b>vai trò</b> của từng bộ phận trong việc tạo ra giá trị thặng dư.' },
      ],
      quiz: [
        { t: 'mc', q: 'Bộ phận tư bản nào là nguồn gốc tạo ra giá trị thặng dư?', o: ['Tư bản khả biến (v)', 'Tư bản bất biến (c)', 'Tư bản cố định', 'Tư bản tiền tệ'], a: 0, why: 'Chỉ sức lao động (v) mới tạo ra giá trị mới lớn hơn giá trị bản thân nó.' },
        { t: 'tf', q: 'Tiền công là giá cả của lao động.', a: false, why: 'Tiền công là giá cả của hàng hóa sức lao động; lầm tưởng này do cách trả lương che giấu.' },
        { t: 'fill', q: 'Giá trị của tư liệu sản xuất được ___ của công nhân chuyển nguyên vẹn vào sản phẩm.', o: ['lao động cụ thể', 'lao động trừu tượng', 'lao động thặng dư', 'lao động quá khứ'], a: 0 },
        { t: 'mc', q: 'Giá trị của một hàng hóa trong sản xuất tư bản chủ nghĩa được biểu thị là:', o: ['c + v + m', 'c + v', 'v + m', 'c + m'], a: 0, why: 'G = c + v + m; trong đó v + m là giá trị mới do công nhân tạo ra.' },
        { t: 'mc', q: 'Căn cứ để chia tư bản thành tư bản bất biến và tư bản khả biến là:', o: ['Vai trò của từng bộ phận trong việc tạo ra giá trị thặng dư', 'Phương thức chuyển giá trị vào sản phẩm', 'Tốc độ chu chuyển', 'Hình thái vật chất của tư bản'], a: 0, why: 'Phương thức chuyển giá trị là căn cứ chia tư bản cố định – lưu động, đừng nhầm.' },
        { t: 'match', q: 'Ghép khái niệm với nội dung:', pairs: [['Thời gian lao động tất yếu', 'Tạo ra giá trị bằng giá trị sức lao động'], ['Thời gian lao động thặng dư', 'Tạo ra giá trị thặng dư'], ['Tiền công', 'Giá cả của hàng hóa sức lao động']] },
      ],
    },

    /* ---------- BÀI 4 ---------- */
    {
      id: 'k3l4', icon: '🔄', title: 'Tuần hoàn và chu chuyển tư bản',
      cards: [
        { t: 'flow', h: 'Tuần hoàn của tư bản (3 giai đoạn)', steps: ['Mua: T – H (TLSX + SLĐ) → tư bản tiền tệ', 'Sản xuất: H … SX … H\' → tư bản sản xuất', 'Bán: H\' – T\' → tư bản hàng hóa'], note: 'Tuần hoàn là sự vận động liên tục của tư bản qua 3 giai đoạn, lần lượt mang 3 hình thái rồi quay về hình thái ban đầu có kèm giá trị thặng dư.' },
        { t: 'text', icon: '🔁', h: 'Chu chuyển của tư bản', body: 'Chu chuyển là <b>tuần hoàn tư bản được xét như một quá trình định kỳ, thường xuyên lặp đi lặp lại</b>.<br>Thời gian chu chuyển = <mark>thời gian sản xuất + thời gian lưu thông</mark>.' },
        { t: 'formula', h: 'Tốc độ chu chuyển', eq: 'n = CH / ch', note: 'n: số vòng chu chuyển trong năm; CH: thời gian trong năm (12 tháng); ch: thời gian một vòng chu chuyển. Ví dụ: ch = 3 tháng thì n = 12/3 = 4 vòng/năm. Tốc độ chu chuyển càng nhanh, hiệu quả sử dụng tư bản càng cao.' },
        { t: 'table', h: 'Tư bản cố định và tư bản lưu động', head: ['', 'Tư bản cố định', 'Tư bản lưu động'],
          rows: [
            ['Ví dụ', 'Máy móc, nhà xưởng, thiết bị', 'Nguyên, nhiên vật liệu; sức lao động'],
            ['Cách chuyển giá trị', 'Chuyển dần từng phần qua nhiều chu kỳ', 'Chuyển toàn bộ sau một chu kỳ sản xuất'],
            ['Đặc điểm', 'Bị hao mòn hữu hình và hao mòn vô hình', 'Chu chuyển nhanh'],
          ] },
        { t: 'grid', h: 'Hai loại hao mòn tư bản cố định', items: [
          ['🔧', 'Hao mòn hữu hình', 'Hao mòn về vật chất, giá trị sử dụng do sử dụng và tác động tự nhiên.'],
          ['📉', 'Hao mòn vô hình', 'Mất giá trị do xuất hiện máy móc mới rẻ hơn hoặc hiện đại hơn.'],
        ] },
        { t: 'tip', body: 'Đừng nhầm hai cách chia: <b>c – v</b> theo <i>vai trò tạo m</i>; <b>cố định – lưu động</b> theo <i>phương thức chuyển giá trị</i>. Tư bản khả biến (v) luôn thuộc <b>tư bản lưu động</b>; nguyên liệu thuộc c nhưng cũng là tư bản lưu động.' },
      ],
      quiz: [
        { t: 'order', q: 'Sắp xếp các hình thái tư bản trong tuần hoàn của tư bản công nghiệp:', items: ['Tư bản tiền tệ', 'Tư bản sản xuất', 'Tư bản hàng hóa', 'Tư bản tiền tệ có thêm giá trị thặng dư'] },
        { t: 'mc', q: 'Một vòng chu chuyển của tư bản mất 4 tháng. Tốc độ chu chuyển trong năm là:', o: ['3 vòng', '4 vòng', '2 vòng', '6 vòng'], a: 0, why: 'n = 12/4 = 3 vòng/năm.' },
        { t: 'mc', q: 'Căn cứ để chia tư bản sản xuất thành tư bản cố định và tư bản lưu động là:', o: ['Phương thức chuyển giá trị vào sản phẩm', 'Vai trò tạo ra giá trị thặng dư', 'Nguồn gốc của tư bản', 'Quy mô của tư bản'], a: 0, why: 'Cố định chuyển dần, lưu động chuyển toàn bộ trong một chu kỳ.' },
        { t: 'tf', q: 'Tiền mua sức lao động thuộc tư bản lưu động.', a: true, why: 'Giá trị sức lao động được hoàn lại toàn bộ sau một chu kỳ sản xuất nên thuộc tư bản lưu động.' },
        { t: 'fill', q: 'Máy móc bị mất giá do có máy mới rẻ hơn, hiện đại hơn ra đời gọi là hao mòn ___.', o: ['vô hình', 'hữu hình', 'tự nhiên', 'vật lý'], a: 0 },
        { t: 'mc', q: 'Thời gian chu chuyển của tư bản bằng:', o: ['Thời gian sản xuất + thời gian lưu thông', 'Thời gian lao động + thời gian nghỉ', 'Thời gian mua + thời gian bán', 'Thời gian lao động tất yếu + thặng dư'], a: 0, why: 'Chu chuyển gồm cả khâu sản xuất và khâu lưu thông.' },
      ],
    },

    /* ---------- BÀI 5 ---------- */
    {
      id: 'k3l5', icon: '📊', title: 'Bản chất và phương pháp SX m',
      cards: [
        { t: 'text', icon: '💡', h: 'Bản chất giá trị thặng dư', body: 'Giá trị thặng dư là kết quả của lao động không công của công nhân, phản ánh <mark>quan hệ bóc lột của nhà tư bản đối với công nhân làm thuê</mark>.' },
        { t: 'formula', h: 'Tỷ suất giá trị thặng dư', eq: "m' = m / v × 100%  (hoặc  m' = t' / t × 100%)", note: "t: thời gian lao động tất yếu; t': thời gian lao động thặng dư. m' phản ánh TRÌNH ĐỘ bóc lột. Ví dụ: v = 100, m = 200 thì m' = 200%." },
        { t: 'formula', h: 'Khối lượng giá trị thặng dư', eq: "M = m' × V", note: "V là tổng tư bản khả biến. M phản ánh QUY MÔ bóc lột. Ví dụ: m' = 150%, V = 2.000 thì M = 3.000." },
        { t: 'table', h: 'Hai phương pháp sản xuất giá trị thặng dư', head: ['', 'GTTD tuyệt đối', 'GTTD tương đối'],
          rows: [
            ['Cách làm', 'Kéo dài ngày lao động (hoặc tăng cường độ lao động)', 'Rút ngắn thời gian lao động tất yếu'],
            ['Điều kiện', 'Thời gian lao động tất yếu không đổi', 'Độ dài ngày lao động không đổi'],
            ['Cơ sở', 'Bóc lột thêm thời gian, sức lực', 'Tăng năng suất lao động xã hội → hạ giá trị sức lao động'],
            ['Ví dụ (ngày 8h, tất yếu 4h)', "Kéo lên 10h: thặng dư 6h, m' = 150%", "Tất yếu giảm còn 2h: thặng dư 6h, m' = 300%"],
          ] },
        { t: 'text', icon: '🚀', h: 'Giá trị thặng dư siêu ngạch', body: 'Là phần GTTD thu được do <b>tăng năng suất lao động cá biệt</b>, làm giá trị cá biệt thấp hơn giá trị xã hội. Ví dụ: giá trị xã hội 10, giá trị cá biệt 8 → siêu ngạch 2/sản phẩm.<br>Đặc điểm: <mark>tạm thời</mark> với từng nhà tư bản, nhưng <mark>thường xuyên</mark> với toàn xã hội; là <b>hình thức biến tướng của GTTD tương đối</b> và là động lực mạnh nhất thúc đẩy cải tiến kỹ thuật.' },
        { t: 'tip', body: 'Mẹo: <b>Tuyệt đối = kéo dài ngày</b>, <b>Tương đối = tăng năng suất xã hội</b>, <b>Siêu ngạch = tăng năng suất cá biệt</b>. Giới hạn của phương pháp tuyệt đối: thể chất, tinh thần người lao động và sự đấu tranh của công nhân.' },
      ],
      quiz: [
        { t: 'mc', q: "Biết v = 100, m = 200. Tỷ suất giá trị thặng dư m' là:", o: ['200%', '50%', '100%', '300%'], a: 0, why: "m' = 200/100 × 100% = 200%." },
        { t: 'mc', q: "Biết m' = 150% và tổng tư bản khả biến V = 2.000. Khối lượng giá trị thặng dư M là:", o: ['3.000', '1.333', '2.150', '1.500'], a: 0, why: 'M = 150% × 2.000 = 3.000.' },
        { t: 'mc', q: 'Ngày lao động 8 giờ, thời gian lao động tất yếu 4 giờ. Nhà tư bản kéo dài ngày lao động lên 10 giờ. Tỷ suất GTTD mới là:', o: ['150%', '100%', '250%', '125%'], a: 0, why: "Thặng dư = 10 – 4 = 6 giờ; m' = 6/4 = 150%." },
        { t: 'tf', q: 'Giá trị thặng dư tương đối thu được nhờ tăng năng suất lao động xã hội làm giảm giá trị sức lao động.', a: true, why: 'Năng suất xã hội tăng → tư liệu sinh hoạt rẻ → thời gian lao động tất yếu rút ngắn.' },
        { t: 'fill', q: 'Giá trị thặng dư siêu ngạch là hình thức biến tướng của giá trị thặng dư ___.', o: ['tương đối', 'tuyệt đối', 'bình quân', 'độc quyền'], a: 0 },
        { t: 'match', q: 'Ghép chỉ tiêu với ý nghĩa:', pairs: [["m' = m/v", 'Trình độ bóc lột'], ["M = m'.V", 'Quy mô bóc lột'], ['GTTD siêu ngạch', 'Do năng suất lao động cá biệt']] },
      ],
    },

    /* ---------- BÀI 6 ---------- */
    {
      id: 'k3l6', icon: '🏦', title: 'Tích lũy tư bản',
      cards: [
        { t: 'text', icon: '💡', h: 'Bản chất của tích lũy tư bản', body: 'Tích lũy tư bản là <mark>tư bản hóa giá trị thặng dư</mark>, tức là biến một phần giá trị thặng dư thành tư bản phụ thêm để <b>tái sản xuất mở rộng</b>.<br>Nguồn gốc duy nhất của tích lũy tư bản là <b>giá trị thặng dư</b>.' },
        { t: 'grid', h: 'Nhân tố ảnh hưởng quy mô tích lũy', items: [
          ['⛏️', 'Trình độ khai thác sức lao động', "Tỷ suất m' càng cao, quy mô tích lũy càng lớn."],
          ['📈', 'Năng suất lao động xã hội', 'Tư liệu sản xuất, tiêu dùng rẻ đi → cùng lượng m mua được nhiều hơn.'],
          ['🛠️', 'Sử dụng hiệu quả máy móc', 'Chênh lệch giữa tư bản sử dụng và tư bản tiêu dùng càng lớn càng có lợi.'],
          ['💼', 'Đại lượng tư bản ứng trước', 'Tư bản ứng trước (nhất là v) càng lớn thì m và tích lũy càng lớn.'],
        ] },
        { t: 'formula', h: 'Cấu tạo hữu cơ của tư bản', eq: 'Cấu tạo hữu cơ = c / v', note: 'Là cấu tạo giá trị do cấu tạo kỹ thuật quyết định và phản ánh sự biến đổi của cấu tạo kỹ thuật. Ví dụ: c = 900, v = 100 thì c/v = 9/1. Tích lũy làm c/v có xu hướng tăng.' },
        { t: 'table', h: 'Tích tụ và tập trung tư bản', head: ['', 'Tích tụ tư bản', 'Tập trung tư bản'],
          rows: [
            ['Cách thức', 'Tư bản hóa giá trị thặng dư', 'Hợp nhất nhiều tư bản cá biệt (sáp nhập, thôn tính)'],
            ['Nguồn', 'Giá trị thặng dư', 'Các tư bản cá biệt có sẵn'],
            ['Quy mô tư bản xã hội', 'Làm tăng', 'Không làm tăng'],
          ] },
        { t: 'flow', h: 'Hệ quả của tích lũy tư bản', steps: ['Tăng cấu tạo hữu cơ của tư bản (c/v)', 'Tăng tích tụ và tập trung tư bản', 'Tăng bần cùng hóa người lao động làm thuê (tuyệt đối và tương đối)'], note: 'c/v tăng làm cầu về sức lao động giảm tương đối, dẫn tới nhân khẩu thừa tương đối (thất nghiệp).' },
        { t: 'tip', body: 'Bẫy: <b>Tập trung</b> tư bản KHÔNG làm tăng tư bản xã hội, chỉ phân phối lại. Mẹo: <b>tích tụ = tự tích</b> (từ m của chính mình), <b>tập trung = gom lại</b>.' },
      ],
      quiz: [
        { t: 'mc', q: 'Bản chất của tích lũy tư bản là:', o: ['Tư bản hóa giá trị thặng dư', 'Tiết kiệm tiêu dùng của nhà tư bản', 'Vay vốn ngân hàng để mở rộng', 'Hợp nhất các doanh nghiệp'], a: 0, why: 'Nguồn gốc duy nhất của tích lũy là giá trị thặng dư.' },
        { t: 'tf', q: 'Tập trung tư bản làm tăng quy mô tư bản xã hội.', a: false, why: 'Tập trung chỉ hợp nhất tư bản có sẵn; tích tụ mới làm tăng tư bản xã hội.' },
        { t: 'mc', q: 'Một doanh nghiệp có c = 900, v = 100. Cấu tạo hữu cơ của tư bản là:', o: ['9/1', '1/9', '10/1', '9/10'], a: 0, why: 'c/v = 900/100 = 9/1.' },
        { t: 'fill', q: 'Cấu tạo hữu cơ là cấu tạo giá trị do cấu tạo ___ quyết định.', o: ['kỹ thuật', 'kinh tế', 'xã hội', 'tổ chức'], a: 0 },
        { t: 'mc', q: 'Nhân tố nào KHÔNG được xem là nhân tố ảnh hưởng quy mô tích lũy?', o: ['Giá cả độc quyền', 'Trình độ khai thác sức lao động', 'Năng suất lao động xã hội', 'Đại lượng tư bản ứng trước'], a: 0, why: 'Bốn nhân tố: khai thác sức lao động, năng suất lao động xã hội, sử dụng hiệu quả máy móc, đại lượng tư bản ứng trước.' },
        { t: 'order', q: 'Sắp xếp chuỗi nhân quả:', items: ['Tích lũy tư bản, đổi mới kỹ thuật', 'Cấu tạo hữu cơ c/v tăng', 'Cầu về sức lao động giảm tương đối', 'Nhân khẩu thừa tương đối, bần cùng hóa'] },
      ],
    },

    /* ---------- BÀI 7 ---------- */
    {
      id: 'k3l7', icon: '💹', title: 'Hình thức biểu hiện của m',
      cards: [
        { t: 'formula', h: 'Chi phí sản xuất tư bản chủ nghĩa', eq: 'k = c + v   →   G = k + m', note: 'k là phần giá trị bù lại giá cả tư liệu sản xuất và sức lao động đã tiêu dùng. Ví dụ: c = 800, v = 200 thì k = 1.000.' },
        { t: 'text', icon: '💡', h: 'Lợi nhuận (p)', body: 'Lợi nhuận là số tiền chênh lệch giữa giá trị (giá cả) hàng hóa và chi phí sản xuất. Thực chất <mark>lợi nhuận là hình thái chuyển hóa của giá trị thặng dư</mark>, được quan niệm là con đẻ của toàn bộ tư bản ứng trước, nên <b>che giấu quan hệ bóc lột</b>. Khi đó G = k + p.' },
        { t: 'formula', h: 'Tỷ suất lợi nhuận', eq: "p' = m / (c + v) × 100%", note: "Ví dụ: c = 800, v = 200, m = 200 thì p' = 200/1.000 = 20% (trong khi m' = 100%). p' luôn nhỏ hơn m'. Nhân tố ảnh hưởng: tỷ suất GTTD, cấu tạo hữu cơ, tốc độ chu chuyển, tiết kiệm tư bản bất biến." },
        { t: 'flow', h: 'Hình thành lợi nhuận bình quân', steps: ['Tỷ suất lợi nhuận giữa các ngành khác nhau', 'Cạnh tranh giữa các ngành: tư bản di chuyển sang ngành có p\' cao', 'Cung – cầu, giá cả thay đổi', 'Hình thành tỷ suất lợi nhuận bình quân', 'Giá trị chuyển thành giá cả sản xuất = k + p bình quân'], note: "p' bình quân = tổng m / tổng (c + v) × 100%. Ví dụ: tổng m = 300, tổng tư bản = 1.500 thì p' bình quân = 20%; tư bản 500 thu lợi nhuận bình quân 100." },
        { t: 'text', icon: '🏪', h: 'Lợi nhuận thương nghiệp và lợi tức', body: '<b>Lợi nhuận thương nghiệp</b>: phần GTTD tạo ra trong sản xuất mà tư bản công nghiệp nhượng lại cho tư bản thương nghiệp.<br><b>Lợi tức (z)</b>: một phần lợi nhuận bình quân mà người đi vay trả cho người cho vay. Tỷ suất lợi tức z\' = z / tư bản cho vay × 100%.' },
        { t: 'table', h: 'Địa tô tư bản chủ nghĩa', head: ['Loại', 'Thu được trên', 'Nguyên nhân'],
          rows: [
            ['Địa tô chênh lệch I', 'Ruộng đất màu mỡ tự nhiên, vị trí gần thị trường', 'Điều kiện tự nhiên thuận lợi'],
            ['Địa tô chênh lệch II', 'Ruộng đất được thâm canh', 'Đầu tư thêm vốn, kỹ thuật, tăng độ màu mỡ'],
            ['Địa tô tuyệt đối', 'Mọi loại ruộng đất, kể cả xấu nhất', 'Cấu tạo hữu cơ nông nghiệp thấp hơn công nghiệp'],
          ] },
        { t: 'tip', body: 'Địa tô TBCN = phần GTTD <b>dôi ra ngoài lợi nhuận bình quân</b> mà nhà tư bản kinh doanh nông nghiệp trả cho địa chủ. Giá cả ruộng đất = <b>địa tô / tỷ suất lợi tức ngân hàng</b>. Ví dụ: địa tô 1.000, lãi suất 5% → giá đất 20.000.' },
      ],
      quiz: [
        { t: 'mc', q: "Biết c = 800, v = 200, m = 200. Tỷ suất lợi nhuận p' là:", o: ['20%', '100%', '25%', '10%'], a: 0, why: "p' = 200/(800 + 200) = 20%." },
        { t: 'tf', q: 'Lợi nhuận là hình thái chuyển hóa của giá trị thặng dư.', a: true, why: 'Khi m được quan niệm là con đẻ của toàn bộ tư bản ứng trước thì m mang hình thái lợi nhuận.' },
        { t: 'fill', q: 'Lợi tức là một phần của ___ mà người đi vay phải trả cho người cho vay.', o: ['lợi nhuận bình quân', 'tư bản bất biến', 'tiền công', 'địa tô'], a: 0 },
        { t: 'match', q: 'Ghép loại địa tô với nguồn gốc:', pairs: [['Địa tô chênh lệch I', 'Đất màu mỡ tự nhiên, gần thị trường'], ['Địa tô chênh lệch II', 'Thâm canh'], ['Địa tô tuyệt đối', 'Thu trên mọi ruộng đất, kể cả xấu nhất']] },
        { t: 'mc', q: 'Địa tô 1.000 USD/năm, tỷ suất lợi tức ngân hàng 5%. Giá cả ruộng đất là:', o: ['20.000 USD', '5.000 USD', '50.000 USD', '1.050 USD'], a: 0, why: 'Giá cả ruộng đất = 1.000 / 5% = 20.000 USD.' },
        { t: 'mc', q: 'Khi hình thành lợi nhuận bình quân, giá trị hàng hóa chuyển hóa thành:', o: ['Giá cả sản xuất (k + p bình quân)', 'Giá cả độc quyền', 'Chi phí sản xuất (c + v)', 'Giá cả thị trường tùy ý'], a: 0, why: 'Giá cả sản xuất = chi phí sản xuất + lợi nhuận bình quân.' },
      ],
    },
  ],
});

(window.BANK ||= {}).k3 = [
  { q: 'Hàng hóa đặc biệt giúp giải quyết mâu thuẫn của công thức chung của tư bản là:', o: ['Hàng hóa sức lao động', 'Tiền tệ', 'Máy móc hiện đại', 'Đất đai'], a: 0, why: 'Giá trị sử dụng của sức lao động tạo ra giá trị lớn hơn giá trị bản thân nó.' },
  { q: 'Trong công thức T – H – T\', ΔT được C.Mác gọi là:', o: ['Giá trị thặng dư', 'Lợi tức', 'Chi phí sản xuất', 'Tư bản khả biến'], a: 0, why: "T' = T + ΔT, ΔT là giá trị thặng dư." },
  { q: 'Bộ phận tư bản tồn tại dưới hình thái tư liệu sản xuất, giá trị không thay đổi về lượng trong sản xuất là:', o: ['Tư bản bất biến', 'Tư bản khả biến', 'Tư bản lưu động', 'Tư bản hàng hóa'], a: 0, why: 'Giá trị TLSX được chuyển nguyên vẹn sang sản phẩm.' },
  { q: 'Giá trị mới do công nhân tạo ra trong quá trình sản xuất là:', o: ['v + m', 'c + v', 'c + m', 'c + v + m'], a: 0, why: 'c chỉ được chuyển sang; giá trị mới gồm v + m.' },
  { q: "Một xí nghiệp có tư bản khả biến 500, thu giá trị thặng dư 1.000. Tỷ suất m' là:", o: ['200%', '50%', '150%', '100%'], a: 0, why: "m' = 1.000/500 × 100% = 200%." },
  { q: "Biết c = 600, v = 400, m' = 100%. Tỷ suất lợi nhuận p' là:", o: ['40%', '100%', '66,7%', '25%'], a: 0, why: "m = 100% × 400 = 400; p' = 400/1.000 = 40%." },
  { q: 'Phương pháp sản xuất giá trị thặng dư tuyệt đối được thực hiện bằng cách:', o: ['Kéo dài ngày lao động khi thời gian lao động tất yếu không đổi', 'Tăng năng suất lao động xã hội', 'Rút ngắn thời gian lao động tất yếu', 'Hạ giá trị sức lao động'], a: 0, why: 'Ba phương án còn lại gắn với GTTD tương đối.' },
  { q: 'Ngày lao động 8 giờ, m\' = 100%. Nếu thời gian lao động tất yếu giảm còn 2 giờ (ngày lao động không đổi) thì m\' bằng:', o: ['300%', '200%', '100%', '400%'], a: 0, why: "Ban đầu 4h/4h. Sau: tất yếu 2h, thặng dư 6h → m' = 300%." },
  { q: 'Giá trị thặng dư siêu ngạch thu được nhờ:', o: ['Tăng năng suất lao động cá biệt', 'Tăng năng suất lao động xã hội', 'Kéo dài ngày lao động', 'Giảm tiền công dưới giá trị sức lao động'], a: 0, why: 'Giá trị cá biệt thấp hơn giá trị xã hội nên thu thêm phần chênh lệch.' },
  { q: 'Tư bản cố định là bộ phận tư bản:', o: ['Chuyển dần giá trị vào sản phẩm qua nhiều chu kỳ', 'Chuyển toàn bộ giá trị trong một chu kỳ', 'Tạo ra giá trị thặng dư', 'Tồn tại dưới hình thái sức lao động'], a: 0, why: 'Máy móc, nhà xưởng hao mòn và chuyển giá trị dần dần.' },
  { q: 'Nguồn gốc duy nhất của tích lũy tư bản là:', o: ['Giá trị thặng dư', 'Tiền vay ngân hàng', 'Tư bản bất biến', 'Tiết kiệm của công nhân'], a: 0, why: 'Tích lũy là tư bản hóa giá trị thặng dư.' },
  { q: 'Tích tụ tư bản khác tập trung tư bản ở chỗ tích tụ:', o: ['Làm tăng quy mô tư bản xã hội', 'Chỉ hợp nhất các tư bản có sẵn', 'Diễn ra bằng sáp nhập, thôn tính', 'Không cần giá trị thặng dư'], a: 0, why: 'Tích tụ dựa trên tư bản hóa m nên tư bản xã hội tăng.' },
  { q: 'Tỷ suất lợi nhuận bình quân hình thành do:', o: ['Cạnh tranh giữa các ngành', 'Cạnh tranh trong nội bộ ngành', 'Nhà nước quy định', 'Thỏa thuận giữa các nhà tư bản'], a: 0, why: 'Tư bản di chuyển giữa các ngành làm tỷ suất lợi nhuận bình quân hóa.' },
  { q: 'Địa tô tuyệt đối tồn tại vì:', o: ['Cấu tạo hữu cơ trong nông nghiệp thấp hơn công nghiệp', 'Ruộng đất có độ màu mỡ cao', 'Ruộng đất gần thị trường', 'Nhà tư bản thâm canh ruộng đất'], a: 0, why: 'Giá trị nông sản cao hơn giá cả sản xuất chung; phần chênh lệch nộp cho địa chủ.' },
  { q: 'Lợi nhuận che giấu quan hệ bóc lột vì:', o: ['Được quan niệm là con đẻ của toàn bộ tư bản ứng trước', 'Lợi nhuận luôn lớn hơn giá trị thặng dư', 'Lợi nhuận do nhà nước phân phối', 'Lợi nhuận chỉ sinh ra trong lưu thông'], a: 0, why: 'Khi so m với cả c + v, vai trò riêng của v (nguồn gốc m) bị che lấp.' },
];

/* ======================= CHƯƠNG 4 ======================= */
COURSE.units.push({
  id: 'k4', subject: 'ktct', title: 'Chương 4', name: 'Cạnh tranh và độc quyền trong nền kinh tế thị trường', icon: '🏭', color: 'purple',
  lessons: [
    /* ---------- BÀI 1 ---------- */
    {
      id: 'k4l1', icon: '🤝', title: 'Cạnh tranh và độc quyền',
      cards: [
        { t: 'text', icon: '💡', h: 'Độc quyền là gì?', body: 'Độc quyền là <b>sự liên minh giữa các doanh nghiệp lớn</b>, nắm trong tay phần lớn việc sản xuất và tiêu thụ một số loại hàng hóa, có khả năng định ra <b>giá cả độc quyền</b> nhằm thu <b>lợi nhuận độc quyền cao</b>.' },
        { t: 'text', icon: '⚔️', h: 'Quan hệ giữa cạnh tranh và độc quyền', body: 'Theo V.I.Lênin, <mark>độc quyền sinh ra từ cạnh tranh tự do</mark>, đối lập với cạnh tranh tự do, nhưng <mark>không thủ tiêu cạnh tranh</mark>; trái lại làm cạnh tranh trở nên đa dạng, gay gắt hơn.' },
        { t: 'grid', h: 'Các loại cạnh tranh trong điều kiện độc quyền', items: [
          ['🏭', 'Độc quyền với ngoài độc quyền', 'Tổ chức độc quyền chèn ép doanh nghiệp ngoài độc quyền (nguyên liệu, giá, tín dụng...).'],
          ['🥊', 'Giữa các tổ chức độc quyền', 'Trong cùng ngành hoặc khác ngành; kết thúc bằng thỏa hiệp hoặc một bên phá sản.'],
          ['👥', 'Trong nội bộ tổ chức độc quyền', 'Tranh giành thị phần, cổ phần khống chế, quyền lãnh đạo.'],
        ] },
        { t: 'flow', h: 'Nguyên nhân hình thành độc quyền (cuối thế kỷ XIX)', steps: ['Lực lượng sản xuất phát triển nhờ tiến bộ khoa học – kỹ thuật, đòi hỏi doanh nghiệp quy mô lớn', 'Cạnh tranh gay gắt: doanh nghiệp vừa và nhỏ phá sản, doanh nghiệp lớn liên kết với nhau', 'Khủng hoảng kinh tế (1873) và sự phát triển của tín dụng thúc đẩy tích tụ, tập trung tư bản', 'Hình thành các tổ chức độc quyền'], note: 'Tích tụ và tập trung sản xuất đến mức độ cao thì dẫn đến độc quyền.' },
        { t: 'tip', body: 'Câu kinh điển: "Độc quyền <b>sinh ra từ</b> cạnh tranh, <b>đối lập</b> với cạnh tranh nhưng <b>không thủ tiêu</b> cạnh tranh". Đề hay cho đáp án sai: "độc quyền xóa bỏ cạnh tranh".' },
      ],
      quiz: [
        { t: 'tf', q: 'Độc quyền ra đời đã thủ tiêu hoàn toàn cạnh tranh.', a: false, why: 'Độc quyền không thủ tiêu cạnh tranh mà làm cạnh tranh gay gắt, đa dạng hơn.' },
        { t: 'mc', q: 'Theo V.I.Lênin, độc quyền sinh ra từ:', o: ['Cạnh tranh tự do', 'Nhà nước tư sản', 'Xuất khẩu tư bản', 'Chiến tranh thế giới'], a: 0, why: 'Cạnh tranh tự do dẫn tới tích tụ, tập trung sản xuất và hình thành độc quyền.' },
        { t: 'fill', q: 'Độc quyền là sự liên minh giữa các ___ lớn, có khả năng định ra giá cả độc quyền.', o: ['doanh nghiệp', 'quốc gia', 'công đoàn', 'hộ gia đình'], a: 0 },
        { t: 'mc', q: 'Loại cạnh tranh nào xuất hiện trong điều kiện độc quyền?', o: ['Giữa các tổ chức độc quyền với nhau', 'Chỉ giữa các doanh nghiệp nhỏ', 'Chỉ giữa nhà nước với doanh nghiệp', 'Không còn cạnh tranh'], a: 0, why: 'Có 3 loại: độc quyền với ngoài độc quyền, giữa các độc quyền, trong nội bộ độc quyền.' },
        { t: 'mc', q: 'Yếu tố nào KHÔNG phải nguyên nhân hình thành độc quyền?', o: ['Nhà nước ban hành luật chống độc quyền', 'Tiến bộ khoa học – kỹ thuật', 'Cạnh tranh gay gắt', 'Khủng hoảng kinh tế và sự phát triển tín dụng'], a: 0, why: 'Luật chống độc quyền là phản ứng sau này, không phải nguyên nhân ra đời độc quyền.' },
        { t: 'order', q: 'Sắp xếp quá trình dẫn tới độc quyền:', items: ['Cạnh tranh tự do', 'Tích tụ và tập trung sản xuất', 'Các doanh nghiệp lớn liên minh', 'Hình thành tổ chức độc quyền'] },
      ],
    },

    /* ---------- BÀI 2 ---------- */
    {
      id: 'k4l2', icon: '🏷️', title: 'Giá cả và lợi nhuận độc quyền',
      cards: [
        { t: 'text', icon: '💡', h: 'Giá cả độc quyền', body: 'Là giá do các tổ chức độc quyền áp đặt trong mua và bán: <mark>bán với giá cao, mua với giá thấp</mark>. Tuy vậy, giá cả độc quyền <b>không thủ tiêu quy luật giá trị</b>: xét toàn xã hội, tổng giá cả vẫn bằng tổng giá trị.' },
        { t: 'text', icon: '💰', h: 'Lợi nhuận độc quyền', body: 'Là <b>lợi nhuận cao hơn lợi nhuận bình quân</b>, có được nhờ sự thống trị của tổ chức độc quyền. Nguồn gốc vẫn là lao động không công của công nhân.' },
        { t: 'grid', h: 'Nguồn gốc lợi nhuận độc quyền', items: [
          ['👷', 'Công nhân', 'Lao động không công của công nhân ở xí nghiệp độc quyền và ngoài độc quyền.'],
          ['🏪', 'Tư bản vừa và nhỏ', 'Một phần giá trị thặng dư của các nhà tư bản vừa và nhỏ bị mất do cạnh tranh.'],
          ['🌾', 'Người sản xuất nhỏ', 'Một phần lao động thặng dư của nông dân, thợ thủ công.'],
          ['🌍', 'Nước khác', 'Giá trị thặng dư từ các nước thuộc địa, phụ thuộc, kém phát triển.'],
        ] },
        { t: 'table', h: 'Tác động của độc quyền', head: ['Tích cực', 'Tiêu cực'],
          rows: [
            ['Có tiềm lực nghiên cứu, triển khai khoa học – kỹ thuật', 'Cạnh tranh không hoàn hảo gây thiệt hại cho người tiêu dùng và xã hội'],
            ['Nâng cao năng suất lao động, năng lực cạnh tranh', 'Có thể kìm hãm tiến bộ kỹ thuật để giữ lợi nhuận độc quyền'],
            ['Thúc đẩy nền kinh tế phát triển theo hướng sản xuất lớn hiện đại', 'Chi phối quan hệ kinh tế, xã hội; làm tăng phân hóa giàu nghèo'],
          ] },
        { t: 'tip', body: 'Nhớ: Trong CNTB tự do, quy luật giá trị biểu hiện thành <b>quy luật giá cả sản xuất</b>; trong giai đoạn độc quyền biểu hiện thành <b>quy luật giá cả độc quyền</b>. Quy luật giá trị thặng dư biểu hiện thành <b>quy luật lợi nhuận độc quyền cao</b>.' },
      ],
      quiz: [
        { t: 'mc', q: 'Giá cả độc quyền là giá cả do tổ chức độc quyền áp đặt:', o: ['Bán cao, mua thấp', 'Bán thấp, mua cao', 'Luôn bằng giá trị', 'Do nhà nước ấn định'], a: 0, why: 'Tổ chức độc quyền bán hàng giá cao và mua nguyên liệu, hàng hóa giá thấp.' },
        { t: 'tf', q: 'Giá cả độc quyền đã thủ tiêu tác dụng của quy luật giá trị.', a: false, why: 'Xét toàn xã hội tổng giá cả vẫn bằng tổng giá trị; quy luật giá trị chỉ biểu hiện dưới hình thức mới.' },
        { t: 'fill', q: 'Lợi nhuận độc quyền là lợi nhuận cao hơn lợi nhuận ___.', o: ['bình quân', 'thương nghiệp', 'siêu ngạch', 'cá biệt'], a: 0 },
        { t: 'mc', q: 'Trong giai đoạn độc quyền, quy luật giá trị thặng dư biểu hiện thành:', o: ['Quy luật lợi nhuận độc quyền cao', 'Quy luật giá cả sản xuất', 'Quy luật lợi nhuận bình quân', 'Quy luật cung cầu'], a: 0, why: 'Độc quyền thu lợi nhuận cao hơn lợi nhuận bình quân.' },
        { t: 'mc', q: 'Đâu là tác động tiêu cực của độc quyền?', o: ['Có thể kìm hãm tiến bộ kỹ thuật', 'Tạo khả năng nghiên cứu khoa học', 'Tăng năng suất lao động', 'Thúc đẩy sản xuất lớn hiện đại'], a: 0, why: 'Khi việc đổi mới đe dọa lợi nhuận độc quyền, tổ chức độc quyền có thể kìm hãm nó.' },
        { t: 'match', q: 'Ghép quy luật với hình thức biểu hiện ở giai đoạn độc quyền:', pairs: [['Quy luật giá trị', 'Quy luật giá cả độc quyền'], ['Quy luật giá trị thặng dư', 'Quy luật lợi nhuận độc quyền cao'], ['Cạnh tranh', 'Không bị thủ tiêu, gay gắt hơn']] },
      ],
    },

    /* ---------- BÀI 3 ---------- */
    {
      id: 'k4l3', icon: '🌐', title: '5 đặc điểm kinh tế của độc quyền',
      cards: [
        { t: 'flow', h: '5 đặc điểm kinh tế cơ bản (V.I.Lênin)', steps: ['1. Tập trung sản xuất và các tổ chức độc quyền', '2. Tư bản tài chính và hệ thống tài phiệt chi phối', '3. Xuất khẩu tư bản', '4. Sự phân chia thế giới về kinh tế giữa các tổ chức độc quyền', '5. Sự phân chia thế giới về lãnh thổ giữa các cường quốc đế quốc'] },
        { t: 'table', h: 'Các hình thức tổ chức độc quyền (từ thấp đến cao)', head: ['Hình thức', 'Nội dung liên kết', 'Mức độc lập'],
          rows: [
            ['Cartel (Các-ten)', 'Thỏa thuận về giá cả, sản lượng, thị trường', 'Độc lập cả sản xuất và lưu thông → kém bền'],
            ['Syndicate (Xanh-đi-ca)', 'Thống nhất lưu thông qua ban quản trị chung', 'Độc lập sản xuất, mất độc lập lưu thông'],
            ['Trust (Tơ-rớt)', 'Thống nhất cả sản xuất và lưu thông', 'Mất độc lập; các chủ thành cổ đông'],
            ['Consortium (Công-xoóc-xi-om)', 'Liên kết dọc nhiều ngành có liên quan, có cả ngân hàng', 'Hình thức cao, quy mô lớn'],
          ] },
        { t: 'text', icon: '🏦', h: 'Tư bản tài chính và đầu sỏ tài chính', body: 'Tư bản tài chính là <mark>sự hợp nhất giữa tư bản độc quyền ngân hàng với tư bản độc quyền công nghiệp</mark>. Từ đó hình thành nhóm nhỏ <b>đầu sỏ tài chính (tài phiệt)</b> chi phối kinh tế, chính trị, chủ yếu qua <b>"chế độ tham dự"</b>: mua cổ phiếu khống chế công ty mẹ, từ đó chi phối công ty con, công ty cháu.' },
        { t: 'table', h: 'Xuất khẩu tư bản khác xuất khẩu hàng hóa', head: ['Xuất khẩu hàng hóa', 'Xuất khẩu tư bản'],
          rows: [
            ['Mang hàng ra nước ngoài để thực hiện giá trị', 'Mang giá trị ra nước ngoài để thu giá trị thặng dư tại nước nhập khẩu'],
            ['Đặc trưng của CNTB tự do cạnh tranh', 'Đặc trưng của CNTB độc quyền, do "tư bản thừa" tương đối'],
          ] },
        { t: 'grid', h: 'Hình thức xuất khẩu tư bản', items: [
          ['🏗️', 'Trực tiếp (FDI)', 'Xây dựng xí nghiệp mới hoặc mua lại xí nghiệp để trực tiếp kinh doanh.'],
          ['💸', 'Gián tiếp', 'Cho vay thu lợi tức, mua cổ phiếu, trái phiếu... không trực tiếp quản lý.'],
        ] },
        { t: 'tip', body: 'Mẹo nhớ 4 hình thức độc quyền theo mức độ liên kết tăng dần: <b>C – S – T – C</b> (Cartel, Syndicate, Trust, Consortium): "Cùng Sản xuất Thì Chặt". Phân chia <b>kinh tế</b> do các liên minh độc quyền quốc tế; phân chia <b>lãnh thổ</b> do các cường quốc đế quốc.' },
      ],
      quiz: [
        { t: 'order', q: 'Sắp xếp các hình thức tổ chức độc quyền từ mức liên kết thấp đến cao:', items: ['Cartel', 'Syndicate', 'Trust', 'Consortium'] },
        { t: 'mc', q: 'Tư bản tài chính là sự hợp nhất giữa:', o: ['Tư bản độc quyền ngân hàng và tư bản độc quyền công nghiệp', 'Tư bản thương nghiệp và tư bản công nghiệp', 'Tư bản nhà nước và tư bản tư nhân', 'Tư bản cho vay và tư bản thương nghiệp'], a: 0, why: 'Đây là định nghĩa của V.I.Lênin về tư bản tài chính.' },
        { t: 'mc', q: 'Hình thức độc quyền mà các thành viên độc lập về sản xuất nhưng mất độc lập về lưu thông là:', o: ['Syndicate', 'Cartel', 'Trust', 'Consortium'], a: 0, why: 'Syndicate thống nhất khâu mua bán qua ban quản trị chung.' },
        { t: 'tf', q: 'Xuất khẩu tư bản là mang hàng hóa ra nước ngoài để thực hiện giá trị.', a: false, why: 'Đó là xuất khẩu hàng hóa; xuất khẩu tư bản là mang giá trị ra nước ngoài để thu giá trị thặng dư.' },
        { t: 'fill', q: 'Đầu sỏ tài chính chi phối nền kinh tế chủ yếu thông qua chế độ ___.', o: ['tham dự', 'ủy nhiệm', 'bao cấp', 'khoán'], a: 0 },
        { t: 'match', q: 'Ghép hình thức xuất khẩu tư bản:', pairs: [['Xây dựng xí nghiệp mới ở nước ngoài', 'Xuất khẩu tư bản trực tiếp'], ['Cho vay thu lợi tức', 'Xuất khẩu tư bản gián tiếp'], ['Bán hàng ra nước ngoài', 'Xuất khẩu hàng hóa']] },
      ],
    },

    /* ---------- BÀI 4 ---------- */
    {
      id: 'k4l4', icon: '🏛️', title: 'Độc quyền nhà nước trong CNTB',
      cards: [
        { t: 'text', icon: '💡', h: 'Khái niệm', body: 'Độc quyền nhà nước là kiểu độc quyền trong đó nhà nước nắm giữ vị thế độc quyền. Trong CNTB, đó là <mark>sự kết hợp sức mạnh của các tổ chức độc quyền tư nhân với sức mạnh của nhà nước tư sản</mark> thành một thiết chế thống nhất, nhằm phục vụ lợi ích của các tổ chức độc quyền và cứu nguy cho chủ nghĩa tư bản.' },
        { t: 'grid', h: 'Nguyên nhân hình thành', items: [
          ['🏗️', 'Tích tụ, tập trung cao', 'Quy mô kinh tế lớn đòi hỏi sự điều tiết xã hội từ một trung tâm.'],
          ['🚀', 'Ngành mới cần vốn lớn', 'Ngành vốn lớn, thu hồi chậm, ít lợi nhuận (năng lượng nguyên tử, vũ trụ...) tư nhân không muốn làm.'],
          ['⚖️', 'Mâu thuẫn xã hội gay gắt', 'Cần chính sách xoa dịu như trợ cấp thất nghiệp, phúc lợi xã hội.'],
          ['🌍', 'Quốc tế hóa kinh tế', 'Cần nhà nước điều tiết quan hệ kinh tế đối ngoại, mở rộng thị trường.'],
        ] },
        { t: 'text', icon: '🔍', h: 'Bản chất', body: 'Độc quyền nhà nước trong CNTB <b>không phải một chế độ kinh tế mới</b>, mà là <mark>nấc thang phát triển mới của chủ nghĩa tư bản độc quyền</mark>. Nhà nước tư sản ngày càng phụ thuộc vào các tổ chức độc quyền, phục vụ lợi ích của chúng.' },
        { t: 'flow', h: 'Ba biểu hiện chủ yếu', steps: ['Kết hợp về nhân sự giữa tổ chức độc quyền và nhà nước (qua đảng phái, hội chủ xí nghiệp; trao đổi người giữa hai bên)', 'Hình thành, phát triển sở hữu nhà nước (xây DN nhà nước bằng ngân sách, quốc hữu hóa có bồi thường, nhà nước mua cổ phần)', 'Độc quyền nhà nước trở thành công cụ để nhà nước điều tiết nền kinh tế (ngân sách, thuế, tiền tệ – tín dụng, DN nhà nước, kế hoạch hóa, luật pháp)'] },
        { t: 'tip', body: 'Bẫy: Sở hữu nhà nước trong CNTB thực chất là <b>sở hữu tập thể của giai cấp tư sản độc quyền</b>, không phải sở hữu toàn dân. Mẹo 3 biểu hiện: <b>Người – Của – Công cụ</b> (nhân sự, sở hữu, điều tiết).' },
      ],
      quiz: [
        { t: 'mc', q: 'Bản chất của độc quyền nhà nước trong CNTB là:', o: ['Nấc thang phát triển mới của CNTB độc quyền', 'Một chế độ kinh tế mới thay thế CNTB', 'Bước quá độ lên CNXH', 'Sự xóa bỏ sở hữu tư nhân'], a: 0, why: 'Độc quyền nhà nước không phải chế độ kinh tế mới.' },
        { t: 'tf', q: 'Sở hữu nhà nước trong CNTB độc quyền nhà nước là sở hữu toàn dân.', a: false, why: 'Thực chất là sở hữu tập thể của giai cấp tư sản độc quyền, phục vụ lợi ích độc quyền.' },
        { t: 'mc', q: 'Biểu hiện nào thuộc độc quyền nhà nước trong CNTB?', o: ['Sự kết hợp về nhân sự giữa tổ chức độc quyền và nhà nước', 'Hình thành các cartel đầu tiên', 'Xuất hiện lưu thông hàng hóa giản đơn', 'Xóa bỏ thị trường'], a: 0, why: 'Ba biểu hiện: kết hợp nhân sự, sở hữu nhà nước, công cụ điều tiết kinh tế.' },
        { t: 'fill', q: 'Độc quyền nhà nước là sự kết hợp sức mạnh của các tổ chức độc quyền tư nhân với sức mạnh của ___.', o: ['nhà nước tư sản', 'công đoàn', 'các nước thuộc địa', 'nông dân'], a: 0 },
        { t: 'mc', q: 'Vì sao nhà nước tư sản phải đầu tư vào ngành năng lượng nguyên tử, vũ trụ?', o: ['Vốn lớn, thu hồi chậm, ít lợi nhuận nên tư nhân không muốn đầu tư', 'Vì các ngành này có lợi nhuận độc quyền cao nhất', 'Vì luật cấm tư nhân kinh doanh', 'Vì đây là yêu cầu của người lao động'], a: 0, why: 'Đây là một nguyên nhân hình thành độc quyền nhà nước.' },
        { t: 'match', q: 'Ghép biểu hiện với ví dụ:', pairs: [['Kết hợp nhân sự', 'Lãnh đạo tập đoàn giữ chức vụ trong chính phủ'], ['Sở hữu nhà nước', 'Quốc hữu hóa doanh nghiệp tư nhân'], ['Công cụ điều tiết', 'Dùng thuế, ngân sách, lãi suất can thiệp kinh tế']] },
      ],
    },

    /* ---------- BÀI 5 ---------- */
    {
      id: 'k4l5', icon: '🧭', title: 'Biểu hiện mới & vai trò CNTB',
      cards: [
        { t: 'grid', h: 'Biểu hiện mới của độc quyền', items: [
          ['🏢', 'Tổ chức độc quyền mới', 'Concern, conglomerate đa ngành; bên cạnh đó doanh nghiệp vừa và nhỏ vẫn phát triển.'],
          ['🏦', 'Tư bản tài chính', 'Hình thành các tập đoàn tài chính khổng lồ, hoạt động toàn cầu.'],
          ['✈️', 'Xuất khẩu tư bản', 'Chủ yếu giữa các nước phát triển; chủ thể đa dạng (TNCs); hình thức đa dạng (BOT, BT...).'],
          ['🤝', 'Phân chia kinh tế', 'Qua công ty xuyên quốc gia và các liên kết kinh tế khu vực (EU, ASEAN...).'],
          ['🗺️', 'Phân chia lãnh thổ', 'Chủ nghĩa thực dân mới, chi phối qua viện trợ, đầu tư; xung đột, chiến tranh cục bộ.'],
        ] },
        { t: 'text', icon: '🏛️', h: 'Biểu hiện mới của độc quyền nhà nước', body: 'Kết hợp nhân sự tinh vi hơn; sở hữu nhà nước gắn với sở hữu tư nhân đan xen; nhà nước điều tiết bằng nhiều công cụ hiện đại (tài chính, tiền tệ, luật pháp) và ngày càng mang tính <b>quốc tế</b> (liên minh, khối kinh tế).' },
        { t: 'grid', h: 'Vai trò tích cực của CNTB', items: [
          ['⚙️', 'Phát triển lực lượng sản xuất', 'Từ lao động thủ công sang cơ khí, tự động hóa, tin học hóa.'],
          ['🏭', 'Sản xuất lớn hiện đại', 'Chuyển nền sản xuất nhỏ thành nền sản xuất lớn hiện đại.'],
          ['🔗', 'Xã hội hóa sản xuất', 'Phân công lao động, chuyên môn hóa, hợp tác sâu rộng.'],
        ] },
        { t: 'grid', h: 'Giới hạn phát triển của CNTB', items: [
          ['💼', 'Mục đích', 'Sản xuất chủ yếu vì lợi ích của thiểu số giai cấp tư sản.'],
          ['💣', 'Chiến tranh, xung đột', 'CNTB đã và đang gây ra chiến tranh, xung đột vì lợi ích độc quyền.'],
          ['⚖️', 'Phân hóa giàu nghèo', 'Phân hóa ngày càng sâu sắc ngay trong lòng các nước tư bản.'],
          ['🌍', 'Bóc lột nước nghèo', 'Quan hệ bất bình đẳng với các nước đang phát triển.'],
        ] },
        { t: 'text', icon: '🔮', h: 'Mâu thuẫn cơ bản', body: 'Mâu thuẫn giữa <mark>tính chất xã hội hóa ngày càng cao của lực lượng sản xuất</mark> với <mark>chế độ chiếm hữu tư nhân tư bản chủ nghĩa về tư liệu sản xuất</mark>. Mâu thuẫn này tạo tiền đề cho sự ra đời của một phương thức sản xuất mới cao hơn.' },
        { t: 'tip', body: 'Mẹo nhớ vai trò tích cực: <b>"Lực – Lớn – Xã"</b> (lực lượng sản xuất, sản xuất lớn, xã hội hóa). Xuất khẩu tư bản ngày nay chảy chủ yếu <b>giữa các nước phát triển với nhau</b>, không còn chủ yếu sang thuộc địa.' },
      ],
      quiz: [
        { t: 'mc', q: 'Mâu thuẫn cơ bản của chủ nghĩa tư bản là mâu thuẫn giữa:', o: ['Tính chất xã hội hóa của lực lượng sản xuất và chế độ chiếm hữu tư nhân TBCN về tư liệu sản xuất', 'Cung và cầu hàng hóa', 'Các tổ chức độc quyền với nhau', 'Nhà nước và thị trường'], a: 0, why: 'Đây là mâu thuẫn cơ bản quyết định giới hạn lịch sử của CNTB.' },
        { t: 'tf', q: 'Ngày nay, xuất khẩu tư bản chủ yếu diễn ra giữa các nước phát triển với nhau.', a: true, why: 'Đây là một biểu hiện mới của xuất khẩu tư bản.' },
        { t: 'mc', q: 'Đâu là vai trò tích cực của CNTB?', o: ['Thực hiện xã hội hóa sản xuất', 'Xóa bỏ phân hóa giàu nghèo', 'Chấm dứt chiến tranh', 'Sản xuất vì lợi ích toàn dân'], a: 0, why: 'Các phương án còn lại trái với giới hạn của CNTB.' },
        { t: 'fill', q: 'Mục đích của nền sản xuất TBCN chủ yếu vì lợi ích của thiểu số giai cấp ___.', o: ['tư sản', 'công nhân', 'nông dân', 'trí thức'], a: 0 },
        { t: 'mc', q: 'Biểu hiện mới của phân chia thế giới về kinh tế là:', o: ['Vai trò của công ty xuyên quốc gia và các liên kết kinh tế khu vực', 'Chiếm thuộc địa trực tiếp bằng quân sự', 'Thành lập các cartel trong nước', 'Xóa bỏ thương mại quốc tế'], a: 0, why: 'TNCs và các khối như EU, ASEAN là biểu hiện mới.' },
        { t: 'match', q: 'Ghép nội dung với nhóm:', pairs: [['Phát triển lực lượng sản xuất', 'Vai trò tích cực'], ['Phân hóa giàu nghèo sâu sắc', 'Giới hạn'], ['Concern, conglomerate', 'Biểu hiện mới của độc quyền']] },
      ],
    },
  ],
});

(window.BANK ||= {}).k4 = [
  { q: 'Quan hệ giữa độc quyền và cạnh tranh theo V.I.Lênin là:', o: ['Độc quyền sinh ra từ cạnh tranh nhưng không thủ tiêu cạnh tranh', 'Độc quyền thủ tiêu hoàn toàn cạnh tranh', 'Độc quyền và cạnh tranh không liên quan', 'Cạnh tranh sinh ra từ độc quyền'], a: 0, why: 'Độc quyền làm cạnh tranh gay gắt, đa dạng hơn.' },
  { q: 'Hình thức tổ chức độc quyền thống nhất cả sản xuất và lưu thông, các chủ doanh nghiệp trở thành cổ đông là:', o: ['Trust', 'Cartel', 'Syndicate', 'Hiệp hội ngành nghề'], a: 0, why: 'Trust có ban quản trị chung điều hành cả sản xuất và lưu thông.' },
  { q: 'Hình thức tổ chức độc quyền kém bền vững nhất vì các thành viên vẫn độc lập cả sản xuất và lưu thông là:', o: ['Cartel', 'Trust', 'Consortium', 'Syndicate'], a: 0, why: 'Cartel chỉ dựa trên thỏa thuận về giá cả, sản lượng, thị trường.' },
  { q: 'Mục đích của xuất khẩu tư bản là:', o: ['Thu giá trị thặng dư và các nguồn lợi khác ở nước nhập khẩu tư bản', 'Thực hiện giá trị hàng hóa', 'Viện trợ không hoàn lại', 'Giải quyết thất nghiệp ở nước nhập khẩu'], a: 0, why: 'Xuất khẩu tư bản là mang giá trị ra nước ngoài để thu giá trị thặng dư.' },
  { q: 'Nguyên nhân chủ yếu của xuất khẩu tư bản là:', o: ['Xuất hiện "tư bản thừa" tương đối ở các nước phát triển', 'Các nước phát triển thiếu vốn', 'Hàng hóa trong nước bị cấm bán', 'Các nước nghèo yêu cầu'], a: 0, why: 'Tư bản ở trong nước không tìm được nơi đầu tư có lợi nhuận cao.' },
  { q: 'Chế độ tham dự là phương thức thống trị của:', o: ['Đầu sỏ tài chính', 'Công đoàn', 'Nhà nước phong kiến', 'Doanh nghiệp vừa và nhỏ'], a: 0, why: 'Đầu sỏ tài chính khống chế công ty mẹ để chi phối công ty con, cháu.' },
  { q: 'Đặc điểm thứ năm trong 5 đặc điểm kinh tế của độc quyền là:', o: ['Phân chia thế giới về lãnh thổ giữa các cường quốc đế quốc', 'Xuất khẩu tư bản', 'Tư bản tài chính', 'Tập trung sản xuất'], a: 0, why: 'Thứ tự: tập trung sản xuất – tư bản tài chính – xuất khẩu tư bản – phân chia kinh tế – phân chia lãnh thổ.' },
  { q: 'Lợi nhuận độc quyền là:', o: ['Lợi nhuận cao hơn lợi nhuận bình quân', 'Lợi nhuận bằng lợi nhuận bình quân', 'Lợi nhuận thấp hơn lợi tức', 'Phần địa tô nộp cho địa chủ'], a: 0, why: 'Nhờ vị thế thống trị, tổ chức độc quyền thu lợi nhuận vượt mức bình quân.' },
  { q: 'Giá cả độc quyền không thủ tiêu quy luật giá trị vì:', o: ['Xét toàn xã hội, tổng giá cả vẫn bằng tổng giá trị', 'Giá cả độc quyền luôn bằng giá trị', 'Nhà nước kiểm soát giá', 'Độc quyền không bán hàng giá cao'], a: 0, why: 'Phần độc quyền thu thêm chính là phần người khác bị mất.' },
  { q: 'Biểu hiện nào KHÔNG thuộc độc quyền nhà nước trong CNTB?', o: ['Hình thành các cartel tư nhân đầu tiên', 'Kết hợp nhân sự giữa độc quyền và nhà nước', 'Sở hữu nhà nước phát triển', 'Nhà nước dùng độc quyền làm công cụ điều tiết'], a: 0, why: 'Cartel tư nhân thuộc đặc điểm tập trung sản xuất, không phải độc quyền nhà nước.' },
  { q: 'Độc quyền nhà nước trong CNTB nhằm mục đích chủ yếu:', o: ['Phục vụ lợi ích của các tổ chức độc quyền và cứu nguy cho CNTB', 'Xóa bỏ chế độ tư hữu', 'Phục vụ lợi ích người lao động', 'Thay thế hoàn toàn cơ chế thị trường'], a: 0, why: 'Nhà nước tư sản phục vụ lợi ích độc quyền tư nhân.' },
  { q: 'Một tác động tích cực của độc quyền là:', o: ['Tạo khả năng to lớn để nghiên cứu và triển khai khoa học – kỹ thuật', 'Bảo vệ lợi ích người tiêu dùng', 'Giảm phân hóa giàu nghèo', 'Xóa bỏ cạnh tranh không lành mạnh'], a: 0, why: 'Độc quyền có tiềm lực vốn lớn để đầu tư nghiên cứu.' },
  { q: 'Concern và conglomerate là:', o: ['Hình thức tổ chức độc quyền mới, đa ngành', 'Hình thức xuất khẩu tư bản gián tiếp', 'Công cụ điều tiết của nhà nước', 'Loại địa tô mới'], a: 0, why: 'Đây là biểu hiện mới của tập trung sản xuất và tổ chức độc quyền.' },
  { q: 'Nguyên nhân sâu xa dẫn đến sự hình thành độc quyền là:', o: ['Tích tụ và tập trung sản xuất phát triển đến mức độ cao', 'Ý chí của nhà nước tư sản', 'Sự yếu kém của ngân hàng', 'Các cuộc chiến tranh thế giới'], a: 0, why: 'Cạnh tranh và tiến bộ kỹ thuật thúc đẩy tích tụ, tập trung dẫn tới độc quyền.' },
  { q: 'Vai trò tích cực nào sau đây thuộc về CNTB?', o: ['Chuyển nền sản xuất nhỏ thành sản xuất lớn hiện đại', 'Phân phối công bằng của cải', 'Chấm dứt khủng hoảng kinh tế', 'Xóa bỏ bóc lột'], a: 0, why: 'CNTB phát triển lực lượng sản xuất, sản xuất lớn và xã hội hóa sản xuất.' },
];
