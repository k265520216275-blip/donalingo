/* Giải tích 1: 5 chương theo mục lục giáo trình "Giải tích 1"
   (Hàm số một biến số thực · Giới hạn và sự liên tục · Đạo hàm và vi phân · Tích phân · Chuỗi).
   Bài cũ giữ nguyên mã (g1l*, g2l*, g3l*) để không mất tiến độ; bài mới mã g1n*, g2n*, g4n*, g5n*.
   Ký hiệu toán viết bằng Unicode, hiển thị bằng font toán (class subj-gt1). */
window.COURSE = window.COURSE || { units: [] };
COURSE.units.push({
 "id": "g1",
 "title": "Chương 1",
 "name": "Hàm số một biến số thực",
 "icon": "📈",
 "color": "blue",
 "lessons": [
  {
   "id": "g1n1",
   "icon": "📊",
   "title": "Cách biểu thị hàm số",
   "cards": [
    {
     "t": "grid",
     "h": "Bốn cách biểu thị một hàm số",
     "items": [
      [
       "🗣️",
       "Bằng lời",
       "Mô tả quy tắc bằng câu chữ: \"diện tích hình tròn phụ thuộc vào bán kính\""
      ],
      [
       "📋",
       "Bằng bảng",
       "Liệt kê cặp giá trị (x, f(x)): dân số theo từng năm, nhiệt độ theo giờ"
      ],
      [
       "📈",
       "Bằng đồ thị",
       "Tập điểm (x, f(x)) trên mặt phẳng: băng ghi địa chấn, biểu đồ giá"
      ],
      [
       "🧮",
       "Bằng công thức",
       "Biểu thức đại số: A(r) = πr², f(x) = √(2 − x)"
      ]
     ]
    },
    {
     "t": "text",
     "icon": "🎯",
     "h": "Miền xác định và tập giá trị",
     "body": "Hàm số f: D → ℝ gán cho mỗi x ∈ D <mark>đúng một</mark> giá trị f(x).<br><b>Miền xác định</b> D: tập các x làm công thức có nghĩa (nếu đề không nói gì khác).<br><b>Tập giá trị</b>: tập mọi giá trị f(x) khi x chạy khắp D.<br>Ví dụ f(x) = √(2 − x): D = (−∞, 2], tập giá trị [0, +∞). g(x) = 1/(x² − x): D = ℝ \\ {0, 1}."
    },
    {
     "t": "text",
     "icon": "🧩",
     "h": "Hàm định nghĩa theo từng khoảng",
     "body": "Mỗi khoảng của x dùng một công thức riêng. Ví dụ:<br>f(x) = 1 − x nếu x ≤ −1; f(x) = x² nếu x &gt; −1.<br>Tính giá trị: <b>xem x thuộc khoảng nào trước</b>, rồi mới thay vào công thức tương ứng: f(−2) = 3, f(−1) = 2, f(0) = 0.<br>Hàm giá trị tuyệt đối cũng là hàm theo từng khoảng: |x| = x nếu x ≥ 0, |x| = −x nếu x &lt; 0."
    },
    {
     "t": "table",
     "h": "Một số hàm theo từng khoảng hay gặp",
     "head": [
      "Hàm",
      "Định nghĩa",
      "Ví dụ"
     ],
     "rows": [
      [
       "Trị tuyệt đối |x|",
       "x nếu x ≥ 0; −x nếu x < 0",
       "|−3| = 3"
      ],
      [
       "Phần nguyên ⌊x⌋",
       "Số nguyên lớn nhất ≤ x",
       "⌊2,7⌋ = 2; ⌊−2,3⌋ = −3"
      ],
      [
       "Bậc thang Heaviside H(t)",
       "0 nếu t < 0; 1 nếu t ≥ 0",
       "Bật công tắc tại t = 0"
      ],
      [
       "Hàm dấu sgn x",
       "−1 nếu x < 0; 0 nếu x = 0; 1 nếu x > 0",
       "sgn(−5) = −1"
      ]
     ]
    },
    {
     "t": "formula",
     "h": "Phép thử đường thẳng đứng",
     "eq": "Đường cong là đồ thị của hàm y = f(x) ⇔ mọi đường thẳng đứng x = a cắt nó tại nhiều nhất một điểm",
     "note": "Đường tròn x² + y² = 1 không phải đồ thị hàm theo x: đường x = 0 cắt nó tại (0, 1) và (0, −1). Nhưng nửa trên y = √(1 − x²) và nửa dưới y = −√(1 − x²) đều là đồ thị hàm số."
    },
    {
     "t": "tip",
     "body": "Tìm miền xác định: <b>mẫu ≠ 0</b>, biểu thức dưới căn bậc chẵn <b>≥ 0</b>, biểu thức trong logarit <b>&gt; 0</b>, rồi lấy giao các điều kiện.<br>Bẫy phần nguyên với số âm: ⌊−2,3⌋ = <mark>−3</mark>, không phải −2.<br>Hàm theo từng khoảng: chú ý điểm mút thuộc khoảng nào (dấu ≤ hay &lt;)."
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Miền xác định của f(x) = √(2 − x)/(x − 1) là",
     "o": [
      "(−∞, 1) ∪ (1, 2]",
      "(−∞, 2]",
      "(1, 2]",
      "[2, +∞)"
     ],
     "a": 0,
     "why": "Cần 2 − x ≥ 0 ⇒ x ≤ 2 và x − 1 ≠ 0 ⇒ x ≠ 1."
    },
    {
     "t": "mc",
     "q": "Cho f(x) = 1 − x nếu x ≤ −1 và f(x) = x² nếu x > −1. Giá trị f(−1) + f(2) là",
     "o": [
      "6",
      "5",
      "3",
      "2"
     ],
     "a": 0,
     "why": "x = −1 thuộc khoảng x ≤ −1 nên f(−1) = 1 − (−1) = 2; f(2) = 2² = 4. Tổng 6."
    },
    {
     "t": "fill",
     "q": "Giá trị của hàm phần nguyên ⌊−2,5⌋ = ___.",
     "o": [
      "−3",
      "−2",
      "−2,5",
      "2"
     ],
     "a": 0
    },
    {
     "t": "tf",
     "q": "Đường tròn x² + y² = 4 là đồ thị của một hàm số y = f(x).",
     "a": false,
     "why": "Phép thử đường thẳng đứng: x = 0 cắt đường tròn tại (0, 2) và (0, −2), tức một x ứng với hai giá trị y."
    },
    {
     "t": "match",
     "q": "Ghép cách biểu thị với ví dụ:",
     "pairs": [
      [
       "Bằng lời",
       "Cước taxi tăng theo quãng đường đi"
      ],
      [
       "Bằng bảng",
       "Nhiệt độ đo mỗi giờ ghi thành cột số"
      ],
      [
       "Bằng đồ thị",
       "Băng ghi địa chấn của trận động đất"
      ],
      [
       "Bằng công thức",
       "A(r) = πr²"
      ]
     ]
    },
    {
     "t": "mc",
     "q": "Tập giá trị của f(x) = x² + 1 (x ∈ ℝ) là",
     "o": [
      "[1, +∞)",
      "ℝ",
      "[0, +∞)",
      "(1, +∞)"
     ],
     "a": 0,
     "why": "x² ≥ 0 nên x² + 1 ≥ 1, dấu bằng tại x = 0; mọi số ≥ 1 đều đạt được."
    },
    {
     "t": "mc",
     "q": "Phí gửi thư: 10 nghìn đồng nếu 0 < w ≤ 20 g, 15 nghìn nếu 20 < w ≤ 50 g, 20 nghìn nếu 50 < w ≤ 100 g. Thư nặng đúng 20 g phải trả",
     "o": [
      "10 nghìn đồng",
      "15 nghìn đồng",
      "20 nghìn đồng",
      "12,5 nghìn đồng"
     ],
     "a": 0,
     "why": "w = 20 thỏa 0 < w ≤ 20 nên thuộc mức đầu. Đây là một hàm bậc thang."
    }
   ]
  },
  {
   "id": "g1l2",
   "icon": "🌀",
   "title": "Các hàm số cơ bản",
   "cards": [
    {
     "t": "grid",
     "h": "Hàm sơ cấp cơ bản",
     "items": [
      [
       "🔺",
       "Lũy thừa",
       "y = xᵅ"
      ],
      [
       "🚀",
       "Mũ",
       "y = aˣ (0 < a ≠ 1)"
      ],
      [
       "📉",
       "Logarit",
       "y = logₐx (0 < a ≠ 1, x > 0)"
      ],
      [
       "〰️",
       "Lượng giác",
       "sin x, cos x, tan x, cot x"
      ],
      [
       "↩️",
       "Lượng giác ngược",
       "arcsin x, arccos x, arctan x, arccot x"
      ]
     ]
    },
    {
     "t": "text",
     "icon": "🧩",
     "h": "Hàm sơ cấp",
     "body": "<b>Hàm sơ cấp</b> là hàm tạo từ các hàm sơ cấp cơ bản và hằng số bằng <mark>hữu hạn</mark> phép cộng, trừ, nhân, chia và phép lấy hàm hợp.<br>Ví dụ: y = ln(1 + x²) + e<sup>sin x</sup> là hàm sơ cấp. Hàm sơ cấp liên tục trên mọi khoảng nằm trong tập xác định."
    },
    {
     "t": "table",
     "h": "Hàm lượng giác ngược",
     "head": [
      "Hàm",
      "Tập xác định",
      "Tập giá trị"
     ],
     "rows": [
      [
       "arcsin x",
       "[−1, 1]",
       "[−π/2, π/2]"
      ],
      [
       "arccos x",
       "[−1, 1]",
       "[0, π]"
      ],
      [
       "arctan x",
       "ℝ",
       "(−π/2, π/2)"
      ],
      [
       "arccot x",
       "ℝ",
       "(0, π)"
      ]
     ]
    },
    {
     "t": "formula",
     "h": "Hệ thức đáng nhớ",
     "eq": "arcsin x + arccos x = π/2 ;  arctan x + arccot x = π/2",
     "note": "arcsin, arctan là hàm lẻ: arcsin(−x) = −arcsin x. Còn arccos(−x) = π − arccos x, arccot(−x) = π − arccot x."
    },
    {
     "t": "formula",
     "h": "Hàm hyperbolic",
     "eq": "sinh x = (eˣ − e⁻ˣ)/2 ;  cosh x = (eˣ + e⁻ˣ)/2 ;  tanh x = sinh x / cosh x",
     "note": "sinh lẻ, cosh chẵn, cosh x ≥ 1, tanh x ∈ (−1, 1). Hệ thức: cosh²x − sinh²x = 1; sinh 2x = 2 sinh x cosh x; cosh 2x = cosh²x + sinh²x. Hàm ngược: arsinh x = ln(x + √(x² + 1))."
    },
    {
     "t": "tip",
     "body": "Bẫy: arcsin(sin x) = x <b>chỉ khi</b> x ∈ [−π/2, π/2]. Ví dụ arcsin(sin 5π/6) = arcsin(1/2) = <mark>π/6</mark>, không phải 5π/6.<br>Luôn kiểm tra kết quả có nằm trong tập giá trị của hàm ngược không: arccos ∈ [0, π], arctan ∈ (−π/2, π/2)."
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "arccos(−1/2) bằng",
     "o": [
      "2π/3",
      "π/3",
      "−π/3",
      "5π/6"
     ],
     "a": 0,
     "why": "arccos nhận giá trị trong [0, π] và cos(2π/3) = −1/2."
    },
    {
     "t": "mc",
     "q": "arcsin(sin(5π/6)) bằng",
     "o": [
      "π/6",
      "5π/6",
      "−π/6",
      "π/3"
     ],
     "a": 0,
     "why": "sin(5π/6) = 1/2, mà arcsin(1/2) = π/6 ∈ [−π/2, π/2]."
    },
    {
     "t": "tf",
     "q": "cosh²x + sinh²x = 1 với mọi x.",
     "a": false,
     "why": "Hệ thức đúng là cosh²x − sinh²x = 1. Còn cosh²x + sinh²x = cosh 2x."
    },
    {
     "t": "mc",
     "q": "arctan(−1) bằng",
     "o": [
      "−π/4",
      "3π/4",
      "π/4",
      "−3π/4"
     ],
     "a": 0,
     "why": "arctan nhận giá trị trong (−π/2, π/2) và tan(−π/4) = −1."
    },
    {
     "t": "match",
     "q": "Ghép hàm với tập giá trị:",
     "pairs": [
      [
       "arcsin x",
       "[−π/2, π/2]"
      ],
      [
       "arccos x",
       "[0, π]"
      ],
      [
       "arctan x",
       "(−π/2, π/2)"
      ],
      [
       "arccot x",
       "(0, π)"
      ]
     ]
    },
    {
     "t": "fill",
     "q": "Tập giá trị của hàm cosh x là ___.",
     "o": [
      "[1, +∞)",
      "ℝ",
      "(−1, 1)",
      "[0, +∞)"
     ],
     "a": 0
    }
   ]
  },
  {
   "id": "g1n2",
   "icon": "🔀",
   "title": "Biến đổi và kết hợp hàm",
   "cards": [
    {
     "t": "table",
     "h": "Tịnh tiến đồ thị y = f(x) (c > 0)",
     "head": [
      "Hàm mới",
      "Đồ thị thay đổi thế nào"
     ],
     "rows": [
      [
       "y = f(x) + c",
       "Dịch lên trên c đơn vị"
      ],
      [
       "y = f(x) − c",
       "Dịch xuống dưới c đơn vị"
      ],
      [
       "y = f(x − c)",
       "Dịch sang phải c đơn vị"
      ],
      [
       "y = f(x + c)",
       "Dịch sang trái c đơn vị"
      ]
     ]
    },
    {
     "t": "table",
     "h": "Co giãn và phản xạ (c > 1)",
     "head": [
      "Hàm mới",
      "Đồ thị thay đổi thế nào"
     ],
     "rows": [
      [
       "y = c·f(x)",
       "Giãn theo phương đứng c lần"
      ],
      [
       "y = (1/c)·f(x)",
       "Co theo phương đứng c lần"
      ],
      [
       "y = f(cx)",
       "Co theo phương ngang c lần"
      ],
      [
       "y = f(x/c)",
       "Giãn theo phương ngang c lần"
      ],
      [
       "y = −f(x)",
       "Đối xứng qua trục Ox"
      ],
      [
       "y = f(−x)",
       "Đối xứng qua trục Oy"
      ]
     ]
    },
    {
     "t": "formula",
     "h": "Ví dụ: hoàn thành bình phương",
     "eq": "y = x² + 6x + 10 = (x + 3)² + 1",
     "note": "Lấy parabol y = x², dịch sang trái 3 rồi lên trên 1: đỉnh mới là (−3, 1). Tương tự y = √(x − 2) + 1 là y = √x dịch phải 2, lên 1."
    },
    {
     "t": "text",
     "icon": "➕",
     "h": "Tổng, hiệu, tích, thương",
     "body": "Với f có miền xác định A, g có miền xác định B:<br>(f ± g)(x) = f(x) ± g(x), (fg)(x) = f(x)·g(x): miền xác định <b>A ∩ B</b>.<br>(f/g)(x) = f(x)/g(x): miền xác định <b>{x ∈ A ∩ B : g(x) ≠ 0}</b>.<br>Ví dụ f(x) = √x, g(x) = √(2 − x): f + g xác định trên [0, +∞) ∩ (−∞, 2] = <mark>[0, 2]</mark>."
    },
    {
     "t": "text",
     "icon": "🔗",
     "h": "Hàm hợp và miền xác định",
     "body": "(f∘g)(x) = f(g(x)): <b>làm g trước, f sau</b>.<br>Miền xác định của f∘g: <mark>{x ∈ D<sub>g</sub> : g(x) ∈ D<sub>f</sub>}</mark>.<br>Ví dụ f(x) = √x, g(x) = √(2 − x):<br>• f∘g = ⁴√(2 − x), xác định trên (−∞, 2].<br>• g∘f = √(2 − √x): cần x ≥ 0 và √x ≤ 2 ⇒ [0, 4].<br>Phân tích ngược: F(x) = cos²(x + 9) = f∘g∘h với h(x) = x + 9, g(x) = cos x, f(x) = x²."
    },
    {
     "t": "tip",
     "body": "Bẫy dấu: f(x <b>−</b> c) dịch sang <b>phải</b>, f(x + c) dịch sang trái — ngược với cảm giác.<br>f(2x) làm đồ thị <b>co lại</b> theo phương ngang (không phải giãn).<br>Miền xác định của hàm hợp tính từ định nghĩa, <mark>không</mark> từ công thức đã rút gọn: f(x) = x², g(x) = √x thì f∘g = x nhưng chỉ xác định khi x ≥ 0."
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Đồ thị y = (x − 3)² + 2 nhận được từ y = x² bằng cách",
     "o": [
      "Dịch phải 3, lên trên 2",
      "Dịch trái 3, lên trên 2",
      "Dịch phải 3, xuống dưới 2",
      "Dịch trái 3, xuống dưới 2"
     ],
     "a": 0,
     "why": "f(x − 3) dịch phải 3; cộng thêm 2 dịch lên 2."
    },
    {
     "t": "mc",
     "q": "Đồ thị y = f(−x) là ảnh của đồ thị y = f(x) qua",
     "o": [
      "Phép đối xứng qua trục Oy",
      "Phép đối xứng qua trục Ox",
      "Phép đối xứng qua gốc O",
      "Phép đối xứng qua đường y = x"
     ],
     "a": 0,
     "why": "Điểm (a, b) trên y = f(x) chuyển thành (−a, b): lật trái–phải."
    },
    {
     "t": "fill",
     "q": "Đồ thị y = f(2x) là đồ thị y = f(x) ___ theo phương ngang 2 lần.",
     "o": [
      "co lại",
      "giãn ra",
      "dịch sang trái",
      "dịch sang phải"
     ],
     "a": 0
    },
    {
     "t": "mc",
     "q": "Cho f(x) = √x, g(x) = √(2 − x). Miền xác định của g∘f là",
     "o": [
      "[0, 4]",
      "[0, 2]",
      "(−∞, 2]",
      "[0, +∞)"
     ],
     "a": 0,
     "why": "(g∘f)(x) = √(2 − √x): cần x ≥ 0 và 2 − √x ≥ 0 ⇔ x ≤ 4."
    },
    {
     "t": "tf",
     "q": "Với mọi hàm f, g ta có f∘g = g∘f.",
     "a": false,
     "why": "f(x) = x², g(x) = x + 1: f∘g = (x + 1)² còn g∘f = x² + 1."
    },
    {
     "t": "order",
     "q": "Sắp xếp các bước vẽ y = 2√(x − 1) − 3 từ đồ thị y = √x:",
     "items": [
      "Vẽ y = √x",
      "Dịch sang phải 1: y = √(x − 1)",
      "Giãn theo phương đứng 2 lần: y = 2√(x − 1)",
      "Dịch xuống dưới 3: y = 2√(x − 1) − 3"
     ]
    },
    {
     "t": "mc",
     "q": "Cho f(x) = x + 1, g(x) = 2x. Giá trị (f∘g)(3) là",
     "o": [
      "7",
      "8",
      "24",
      "9"
     ],
     "a": 0,
     "why": "g(3) = 6, f(6) = 7. Còn (g∘f)(3) = g(4) = 8 và (fg)(3) = 4·6 = 24."
    }
   ]
  },
  {
   "id": "g1n3",
   "icon": "🦋",
   "title": "Hàm chẵn, lẻ, tuần hoàn",
   "cards": [
    {
     "t": "text",
     "icon": "🪞",
     "h": "Hàm chẵn và hàm lẻ",
     "body": "Điều kiện chung: miền xác định D <b>đối xứng</b> (x ∈ D ⇒ −x ∈ D).<br><b>Chẵn:</b> f(−x) = f(x) — đồ thị đối xứng qua <mark>trục Oy</mark>. Ví dụ x², x⁴ − 3x², cos x, |x|.<br><b>Lẻ:</b> f(−x) = −f(x) — đồ thị đối xứng qua <mark>gốc O</mark>. Ví dụ x³, x⁵ + x, sin x, tan x, 1/x.<br>Hàm lẻ xác định tại 0 thì f(0) = 0."
    },
    {
     "t": "flow",
     "h": "Xét tính chẵn lẻ của f",
     "steps": [
      "Kiểm tra miền xác định có đối xứng không (không đối xứng ⇒ không chẵn, không lẻ)",
      "Tính f(−x) và rút gọn",
      "Nếu f(−x) = f(x) ⇒ chẵn; nếu f(−x) = −f(x) ⇒ lẻ",
      "Nếu không: chỉ ra một x₀ cụ thể với f(−x₀) ≠ f(x₀) và f(−x₀) ≠ −f(x₀)"
     ],
     "note": "f(x) = x⁵ + x lẻ; g(x) = 1 − x⁴ chẵn; h(x) = 2x − x² không chẵn không lẻ vì h(1) = 1, h(−1) = −3."
    },
    {
     "t": "table",
     "h": "Hàm tuần hoàn và chu kỳ cơ sở",
     "head": [
      "Hàm",
      "Chu kỳ cơ sở"
     ],
     "rows": [
      [
       "sin x, cos x",
       "2π"
      ],
      [
       "tan x, cot x",
       "π"
      ],
      [
       "sin(ax + b), cos(ax + b)",
       "2π/|a|"
      ],
      [
       "tan(ax + b), cot(ax + b)",
       "π/|a|"
      ],
      [
       "|sin x|, sin²x, cos²x",
       "π"
      ],
      [
       "sin 2x + cos 3x",
       "2π (bội chung nhỏ nhất của π và 2π/3)"
      ]
     ]
    },
    {
     "t": "text",
     "icon": "📈",
     "h": "Hàm đơn điệu",
     "body": "f <b>tăng</b> (đồng biến) trên khoảng I nếu x₁ &lt; x₂ ⇒ f(x₁) &lt; f(x₂); <b>giảm</b> (nghịch biến) nếu x₁ &lt; x₂ ⇒ f(x₁) &gt; f(x₂).<br>Ví dụ y = x² giảm trên (−∞, 0], tăng trên [0, +∞); y = x³ và y = eˣ tăng trên ℝ.<br>Chú ý: y = 1/x giảm trên (−∞, 0) và trên (0, +∞) nhưng <mark>không</mark> giảm trên cả hợp hai khoảng: −1 &lt; 1 mà f(−1) = −1 &lt; f(1) = 1."
    },
    {
     "t": "tip",
     "body": "Chẵn + chẵn = chẵn; lẻ + lẻ = lẻ; còn chẵn + lẻ (đều khác 0) thì không chẵn không lẻ. Hàm duy nhất vừa chẵn vừa lẻ là <b>f ≡ 0</b>.<br>Vẽ đồ thị hàm chẵn/lẻ: chỉ cần vẽ phần x ≥ 0 rồi lấy đối xứng.<br>Hàm hằng tuần hoàn với mọi T &gt; 0 nên <mark>không có</mark> chu kỳ cơ sở.<br>Đơn điệu ngặt trên I ⇒ một-một trên I ⇒ có hàm ngược."
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Hàm nào sau đây là hàm lẻ?",
     "o": [
      "x³ − x",
      "x³ + 1",
      "x·sin x",
      "|x|"
     ],
     "a": 0,
     "why": "(−x)³ − (−x) = −(x³ − x). x·sin x và |x| là hàm chẵn; x³ + 1 không chẵn không lẻ."
    },
    {
     "t": "tf",
     "q": "Đồ thị của một hàm chẵn đối xứng qua gốc tọa độ O.",
     "a": false,
     "why": "Hàm chẵn đối xứng qua trục Oy; đối xứng qua gốc O là đặc trưng của hàm lẻ."
    },
    {
     "t": "mc",
     "q": "Chu kỳ cơ sở của y = sin(3x − 1) là",
     "o": [
      "2π/3",
      "2π",
      "6π",
      "π/3"
     ],
     "a": 0,
     "why": "T = 2π/|a| = 2π/3; hằng số −1 chỉ làm dịch đồ thị, không đổi chu kỳ."
    },
    {
     "t": "fill",
     "q": "Chu kỳ cơ sở của y = tan 2x là ___.",
     "o": [
      "π/2",
      "π",
      "2π",
      "π/4"
     ],
     "a": 0
    },
    {
     "t": "match",
     "q": "Ghép hàm với tính chất đúng của nó:",
     "pairs": [
      [
       "cos x",
       "Chẵn, tuần hoàn"
      ],
      [
       "x³",
       "Lẻ, tăng trên ℝ"
      ],
      [
       "2x − x²",
       "Không chẵn, không lẻ"
      ],
      [
       "tan x",
       "Lẻ, chu kỳ cơ sở π"
      ]
     ]
    },
    {
     "t": "mc",
     "q": "Hàm y = x² đồng biến trên khoảng nào?",
     "o": [
      "[0, +∞)",
      "ℝ",
      "(−∞, 0]",
      "(−1, 1)"
     ],
     "a": 0,
     "why": "Với 0 ≤ x₁ < x₂ thì x₁² < x₂². Trên (−∞, 0] hàm nghịch biến."
    },
    {
     "t": "tf",
     "q": "Hàm f(x) = 1/x giảm trên tập (−∞, 0) ∪ (0, +∞).",
     "a": false,
     "why": "−1 < 1 nhưng f(−1) = −1 < f(1) = 1. Hàm chỉ giảm trên từng khoảng riêng."
    }
   ]
  },
  {
   "id": "g1n4",
   "icon": "🔄",
   "title": "Hàm ngược",
   "cards": [
    {
     "t": "text",
     "icon": "☝️",
     "h": "Hàm một-một",
     "body": "f là <b>một-một</b> nếu x₁ ≠ x₂ ⇒ f(x₁) ≠ f(x₂): hai đầu vào khác nhau cho hai đầu ra khác nhau.<br><b>Phép thử đường nằm ngang:</b> f một-một ⇔ mọi đường thẳng y = b cắt đồ thị tại <mark>nhiều nhất một điểm</mark>.<br>y = x³ là một-một; y = x² thì không (f(−1) = f(1) = 1), nhưng thu hẹp trên [0, +∞) thì là một-một."
    },
    {
     "t": "formula",
     "h": "Định nghĩa hàm ngược",
     "eq": "f⁻¹(y) = x ⇔ f(x) = y",
     "note": "Chỉ hàm một-một mới có hàm ngược. Miền xác định của f⁻¹ = tập giá trị của f và ngược lại. Luật triệt tiêu: f⁻¹(f(x)) = x với mọi x ∈ D_f; f(f⁻¹(y)) = y với mọi y thuộc tập giá trị của f."
    },
    {
     "t": "flow",
     "h": "Cách tìm hàm ngược",
     "steps": [
      "Kiểm tra f một-một",
      "Viết y = f(x)",
      "Giải phương trình để biểu diễn x theo y",
      "Đổi tên biến x ↔ y để được y = f⁻¹(x)",
      "Ghi miền xác định của f⁻¹ (bằng tập giá trị của f)"
     ],
     "note": "Ví dụ f(x) = x³ + 2: y = x³ + 2 ⇒ x = ∛(y − 2) ⇒ f⁻¹(x) = ∛(x − 2), xác định trên ℝ. Kiểm tra: f(f⁻¹(x)) = (x − 2) + 2 = x."
    },
    {
     "t": "text",
     "icon": "🪞",
     "h": "Đồ thị hàm ngược",
     "body": "Nếu (a, b) thuộc đồ thị f thì (b, a) thuộc đồ thị f⁻¹, nên hai đồ thị <mark>đối xứng qua đường y = x</mark>.<br>Ví dụ y = eˣ đi qua (0, 1), y = ln x đi qua (1, 0). Tiệm cận ngang y = 0 của eˣ (khi x → −∞) trở thành tiệm cận đứng x = 0 của ln x."
    },
    {
     "t": "table",
     "h": "Các cặp hàm ngược cơ bản",
     "head": [
      "Hàm f",
      "Hàm ngược f⁻¹",
      "Luật triệt tiêu"
     ],
     "rows": [
      [
       "aˣ: ℝ → (0, +∞)",
       "logₐx",
       "logₐ(aˣ) = x; a^(logₐx) = x (x > 0)"
      ],
      [
       "eˣ: ℝ → (0, +∞)",
       "ln x",
       "ln(eˣ) = x; e^(ln x) = x (x > 0)"
      ],
      [
       "sin x trên [−π/2, π/2]",
       "arcsin x: [−1, 1] → [−π/2, π/2]",
       "sin(arcsin x) = x"
      ],
      [
       "cos x trên [0, π]",
       "arccos x: [−1, 1] → [0, π]",
       "cos(arccos x) = x"
      ],
      [
       "tan x trên (−π/2, π/2)",
       "arctan x: ℝ → (−π/2, π/2)",
       "tan(arctan x) = x"
      ]
     ]
    },
    {
     "t": "tip",
     "body": "f⁻¹(x) <b>không phải</b> 1/f(x): ký hiệu ⁻¹ chỉ phép lấy ngược. Tương tự sin⁻¹x = arcsin x ≠ 1/sin x.<br>Hàm lượng giác không một-một trên ℝ nên phải <mark>thu hẹp miền</mark> trước khi lấy ngược; vì vậy arcsin(sin x) = x chỉ đúng khi x ∈ [−π/2, π/2].<br>f tăng ngặt thì f⁻¹ cũng tăng ngặt."
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Hàm nào sau đây là một-một trên ℝ?",
     "o": [
      "y = x³",
      "y = x²",
      "y = cos x",
      "y = |x|"
     ],
     "a": 0,
     "why": "x³ tăng ngặt nên qua được phép thử đường nằm ngang; ba hàm còn lại có f(−1) = f(1) hoặc tuần hoàn."
    },
    {
     "t": "mc",
     "q": "Hàm ngược của f(x) = (2x + 1)/(x − 3) là",
     "o": [
      "(3x + 1)/(x − 2)",
      "(x − 3)/(2x + 1)",
      "(2x − 1)/(x + 3)",
      "(3x − 1)/(x − 2)"
     ],
     "a": 0,
     "why": "y(x − 3) = 2x + 1 ⇒ x(y − 2) = 3y + 1 ⇒ x = (3y + 1)/(y − 2). Đổi tên biến được f⁻¹(x) = (3x + 1)/(x − 2)."
    },
    {
     "t": "tf",
     "q": "Với mọi hàm f có hàm ngược, f⁻¹(x) = 1/f(x).",
     "a": false,
     "why": "Ví dụ f(x) = 2x có f⁻¹(x) = x/2, còn 1/f(x) = 1/(2x)."
    },
    {
     "t": "fill",
     "q": "Nếu f là hàm một-một và f(1) = 5 thì f⁻¹(5) = ___.",
     "o": [
      "1",
      "5",
      "1/5",
      "−1"
     ],
     "a": 0
    },
    {
     "t": "mc",
     "q": "Giá trị của ln(e³) + e^(ln 2) là",
     "o": [
      "5",
      "6",
      "e³ + 2",
      "3"
     ],
     "a": 0,
     "why": "ln và eˣ là hai hàm ngược nhau: ln(e³) = 3, e^(ln 2) = 2."
    },
    {
     "t": "match",
     "q": "Ghép hàm với hàm ngược của nó:",
     "pairs": [
      [
       "eˣ",
       "ln x"
      ],
      [
       "10ˣ",
       "log₁₀x"
      ],
      [
       "x³",
       "∛x"
      ],
      [
       "tan x trên (−π/2, π/2)",
       "arctan x"
      ]
     ]
    },
    {
     "t": "order",
     "q": "Sắp xếp các bước tìm hàm ngược của y = f(x):",
     "items": [
      "Kiểm tra f là một-một",
      "Viết y = f(x)",
      "Giải x theo y",
      "Đổi tên biến x ↔ y"
     ]
    }
   ]
  }
 ],
 "subject": "gt1"
});
(window.BANK ||= {}).g1 = [
 {
  "q": "Miền xác định của f(x) = ln(x − 1) + √(3 − x) là",
  "o": [
   "(1, 3]",
   "[1, 3]",
   "(1, 3)",
   "(−∞, 3]"
  ],
  "a": 0,
  "why": "Cần x − 1 > 0 và 3 − x ≥ 0 ⇒ 1 < x ≤ 3."
 },
 {
  "q": "Giá trị ⌊3,9⌋ + ⌊−0,5⌋ bằng",
  "o": [
   "2",
   "3",
   "4",
   "1"
  ],
  "a": 0,
  "why": "⌊3,9⌋ = 3; ⌊−0,5⌋ = −1 (số nguyên lớn nhất ≤ −0,5). Tổng 2."
 },
 {
  "q": "Cho f(x) = x + 1 nếu x < 0 và f(x) = 2x nếu x ≥ 0. Giá trị f(−3) + f(3) là",
  "o": [
   "4",
   "8",
   "2",
   "10"
  ],
  "a": 0,
  "why": "f(−3) = −3 + 1 = −2; f(3) = 6. Tổng 4."
 },
 {
  "q": "Phép thử đường thẳng đứng dùng để kiểm tra",
  "o": [
   "Một đường cong có phải đồ thị của hàm y = f(x) không",
   "Một hàm có phải một-một không",
   "Một hàm có tuần hoàn không",
   "Một hàm có phải hàm chẵn không"
  ],
  "a": 0,
  "why": "Mỗi x chỉ ứng với một y ⇔ mỗi đường thẳng đứng cắt đồ thị tối đa một điểm. Kiểm tra một-một dùng đường nằm ngang."
 },
 {
  "q": "Đồ thị y = f(x + 2) − 1 nhận được từ đồ thị y = f(x) bằng cách",
  "o": [
   "Dịch trái 2, xuống dưới 1",
   "Dịch phải 2, xuống dưới 1",
   "Dịch trái 2, lên trên 1",
   "Dịch phải 2, lên trên 1"
  ],
  "a": 0,
  "why": "f(x + 2) dịch sang trái 2; trừ 1 dịch xuống 1."
 },
 {
  "q": "Đồ thị y = −f(x) đối xứng với đồ thị y = f(x) qua",
  "o": [
   "Trục Ox",
   "Trục Oy",
   "Gốc O",
   "Đường y = x"
  ],
  "a": 0,
  "why": "Điểm (a, b) chuyển thành (a, −b)."
 },
 {
  "q": "Cho f(x) = √x, g(x) = x² − 1. Miền xác định của f∘g là",
  "o": [
   "(−∞, −1] ∪ [1, +∞)",
   "[0, +∞)",
   "[−1, 1]",
   "ℝ"
  ],
  "a": 0,
  "why": "(f∘g)(x) = √(x² − 1) cần x² − 1 ≥ 0 ⇔ |x| ≥ 1."
 },
 {
  "q": "Hàm nào sau đây là hàm chẵn?",
  "o": [
   "x·sin x",
   "x + sin x",
   "x²·sin x",
   "eˣ"
  ],
  "a": 0,
  "why": "(−x)·sin(−x) = (−x)(−sin x) = x·sin x. Lẻ × lẻ = chẵn."
 },
 {
  "q": "Chu kỳ cơ sở của y = cos(x/2) là",
  "o": [
   "4π",
   "π",
   "2π",
   "π/2"
  ],
  "a": 0,
  "why": "T = 2π/|a| với a = 1/2 ⇒ T = 4π."
 },
 {
  "q": "Chu kỳ cơ sở của y = sin²x là",
  "o": [
   "π",
   "2π",
   "π/2",
   "4π"
  ],
  "a": 0,
  "why": "sin²x = (1 − cos 2x)/2 có chu kỳ 2π/2 = π."
 },
 {
  "q": "Hàm nào sau đây tăng (đồng biến) trên toàn ℝ?",
  "o": [
   "x³ + x",
   "e⁻ˣ",
   "x²",
   "cos x"
  ],
  "a": 0,
  "why": "x³ và x đều tăng nên tổng tăng (đạo hàm 3x² + 1 > 0). e⁻ˣ giảm; x² và cos x không đơn điệu trên ℝ."
 },
 {
  "q": "Hàm ngược của f(x) = eˣ + 1 là",
  "o": [
   "ln(x − 1), x > 1",
   "ln x + 1, x > 0",
   "ln(x + 1), x > −1",
   "e⁻ˣ − 1"
  ],
  "a": 0,
  "why": "y = eˣ + 1 ⇒ x = ln(y − 1); tập giá trị của f là (1, +∞) nên f⁻¹ xác định khi x > 1."
 },
 {
  "q": "Miền xác định của hàm ngược f⁻¹ bằng",
  "o": [
   "Tập giá trị của f",
   "Miền xác định của f",
   "Toàn bộ ℝ",
   "Tập các x với f(x) ≠ 0"
  ],
  "a": 0,
  "why": "f⁻¹(y) = x ⇔ f(x) = y nên f⁻¹ nhận đầu vào là các giá trị của f."
 },
 {
  "q": "Hàm nào sau đây KHÔNG phải là hàm một-một?",
  "o": [
   "f(x) = x² trên [−1, 1]",
   "f(x) = x³ trên ℝ",
   "f(x) = eˣ trên ℝ",
   "f(x) = ln x trên (0, +∞)"
  ],
  "a": 0,
  "why": "f(−1) = f(1) = 1: đường y = 1 cắt đồ thị tại hai điểm."
 },
 {
  "q": "arccos(−1/2) bằng",
  "o": [
   "2π/3",
   "−π/3",
   "π/3",
   "−2π/3"
  ],
  "a": 0,
  "why": "arccos nhận giá trị trong [0, π]; cos(2π/3) = −1/2. Hoặc arccos(−x) = π − arccos x = π − π/3."
 }
];
COURSE.units.push({
 "id": "g2",
 "title": "Chương 2",
 "name": "Giới hạn và sự liên tục của hàm số",
 "icon": "🎯",
 "color": "green",
 "lessons": [
  {
   "id": "g1l3",
   "icon": "🔁",
   "title": "Dãy số và giới hạn dãy",
   "cards": [
    {
     "t": "formula",
     "h": "Định nghĩa giới hạn dãy",
     "eq": "lim xₙ = a ⇔ ∀ε > 0, ∃N: ∀n > N ⇒ |xₙ − a| < ε",
     "note": "Dãy có giới hạn hữu hạn gọi là hội tụ, ngược lại là phân kỳ. Giới hạn nếu có là duy nhất. Dãy hội tụ thì bị chặn; chiều ngược lại sai: (−1)ⁿ bị chặn nhưng phân kỳ."
    },
    {
     "t": "grid",
     "h": "Công cụ chứng minh hội tụ",
     "items": [
      [
       "📈",
       "Đơn điệu bị chặn (Weierstrass)",
       "Tăng và bị chặn trên ⇒ hội tụ (về sup); giảm và bị chặn dưới ⇒ hội tụ"
      ],
      [
       "🥪",
       "Nguyên lý kẹp",
       "yₙ ≤ xₙ ≤ zₙ và yₙ, zₙ → a ⇒ xₙ → a"
      ],
      [
       "🧩",
       "Dãy con",
       "xₙ → a ⇒ mọi dãy con → a; hai dãy con có giới hạn khác nhau ⇒ phân kỳ"
      ],
      [
       "🎯",
       "Bolzano–Weierstrass",
       "Dãy bị chặn luôn có một dãy con hội tụ"
      ],
      [
       "🔗",
       "Tiêu chuẩn Cauchy",
       "Hội tụ ⇔ |xₙ − xₘ| → 0 khi m, n → ∞"
      ]
     ]
    },
    {
     "t": "formula",
     "h": "Số e",
     "eq": "e = lim(n→∞) (1 + 1/n)ⁿ ≈ 2,71828",
     "note": "Dãy (1 + 1/n)ⁿ tăng và bị chặn trên (bởi 3) nên hội tụ. Mở rộng: lim (1 + a/n)ⁿ = eᵃ, ví dụ lim (1 − 1/n)ⁿ = 1/e, lim (1 + 2/n)ⁿ = e²."
    },
    {
     "t": "table",
     "h": "Giới hạn dãy hay gặp",
     "head": [
      "Dãy",
      "Giới hạn"
     ],
     "rows": [
      [
       "qⁿ với |q| < 1",
       "0"
      ],
      [
       "ⁿ√a với a > 0",
       "1"
      ],
      [
       "ⁿ√n",
       "1"
      ],
      [
       "nᵏ/aⁿ với a > 1",
       "0"
      ],
      [
       "aⁿ/n!",
       "0"
      ],
      [
       "(ln n)/nᵅ với α > 0",
       "0"
      ]
     ]
    },
    {
     "t": "flow",
     "h": "Dãy truy hồi xₙ₊₁ = f(xₙ)",
     "steps": [
      "Chứng minh dãy đơn điệu (thường bằng quy nạp)",
      "Chứng minh dãy bị chặn (quy nạp)",
      "Kết luận dãy hội tụ về L nào đó",
      "Qua giới hạn hai vế: L = f(L), giải và chọn nghiệm phù hợp"
     ],
     "note": "Ví dụ x₁ = √2, xₙ₊₁ = √(2 + xₙ): dãy tăng, bị chặn trên bởi 2; L = √(2 + L) ⇒ L² − L − 2 = 0 ⇒ L = 2 (loại L = −1)."
    },
    {
     "t": "tip",
     "body": "Thang tốc độ tăng: <b>ln n ≪ nᵅ ≪ aⁿ (a > 1) ≪ n! ≪ nⁿ</b>.<br>Phân thức đa thức theo n: chia cho lũy thừa cao nhất — cùng bậc thì giới hạn = tỉ số hệ số cao nhất.<br>Dạng √(…) − n: <mark>nhân liên hợp</mark>."
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "lim (2n² + 1)/(3n² − n) bằng",
     "o": [
      "2/3",
      "0",
      "∞",
      "1/3"
     ],
     "a": 0,
     "why": "Cùng bậc 2, chia tử và mẫu cho n²: giới hạn = 2/3."
    },
    {
     "t": "mc",
     "q": "lim (√(n² + n) − n) bằng",
     "o": [
      "1/2",
      "0",
      "1",
      "∞"
     ],
     "a": 0,
     "why": "Nhân liên hợp: n/(√(n² + n) + n) = 1/(√(1 + 1/n) + 1) → 1/2."
    },
    {
     "t": "mc",
     "q": "lim (1 + 2/n)ⁿ bằng",
     "o": [
      "e²",
      "e",
      "1",
      "2e"
     ],
     "a": 0,
     "why": "lim (1 + a/n)ⁿ = eᵃ với a = 2."
    },
    {
     "t": "tf",
     "q": "Dãy số bị chặn thì hội tụ.",
     "a": false,
     "why": "Phản ví dụ (−1)ⁿ: bị chặn nhưng có hai dãy con hội tụ về 1 và −1 nên phân kỳ."
    },
    {
     "t": "mc",
     "q": "lim (sin n)/n bằng",
     "o": [
      "0",
      "1",
      "Không tồn tại",
      "∞"
     ],
     "a": 0,
     "why": "Kẹp: −1/n ≤ (sin n)/n ≤ 1/n, hai biên → 0."
    },
    {
     "t": "mc",
     "q": "Dãy x₁ = √2, xₙ₊₁ = √(2 + xₙ) có giới hạn bằng",
     "o": [
      "2",
      "√2",
      "1",
      "−1"
     ],
     "a": 0,
     "why": "Dãy tăng, bị chặn bởi 2; L = √(2 + L), L ≥ 0 ⇒ L = 2."
    }
   ]
  },
  {
   "id": "g1l4",
   "icon": "🎯",
   "title": "Giới hạn hàm số",
   "cards": [
    {
     "t": "text",
     "icon": "💡",
     "h": "Định nghĩa",
     "body": "<b>Ngôn ngữ ε–δ:</b> lim<sub>x→a</sub> f(x) = L ⇔ ∀ε > 0 ∃δ > 0: 0 &lt; |x − a| &lt; δ ⇒ |f(x) − L| &lt; ε.<br><b>Ngôn ngữ dãy (Heine):</b> với mọi dãy xₙ → a (xₙ ≠ a) đều có f(xₙ) → L.<br><mark>Chứng minh KHÔNG có giới hạn:</mark> chỉ ra hai dãy cùng → a mà f dần tới hai số khác nhau. Ví dụ sin(1/x) khi x → 0."
    },
    {
     "t": "text",
     "icon": "↔️",
     "h": "Giới hạn một phía",
     "body": "lim<sub>x→a</sub> f(x) tồn tại ⇔ f(a⁻) và f(a⁺) tồn tại và <b>bằng nhau</b>.<br>Ví dụ: e<sup>1/x</sup> có giới hạn trái tại 0 bằng 0, giới hạn phải bằng +∞ ⇒ không có giới hạn. |x|/x có giới hạn trái −1, phải 1."
    },
    {
     "t": "table",
     "h": "Các giới hạn cơ bản",
     "head": [
      "Giới hạn",
      "Giá trị"
     ],
     "rows": [
      [
       "lim(x→0) sin x / x",
       "1"
      ],
      [
       "lim(x→±∞) (1 + 1/x)^x",
       "e"
      ],
      [
       "lim(x→0) (1 + x)^(1/x)",
       "e"
      ],
      [
       "lim(x→0) ln(1 + x)/x",
       "1"
      ],
      [
       "lim(x→0) (eˣ − 1)/x",
       "1"
      ],
      [
       "lim(x→0) (aˣ − 1)/x",
       "ln a"
      ],
      [
       "lim(x→0) ((1 + x)ᵅ − 1)/x",
       "α"
      ],
      [
       "lim(x→0) (1 − cos x)/x²",
       "1/2"
      ]
     ]
    },
    {
     "t": "formula",
     "h": "Dạng vô định 1^∞",
     "eq": "Nếu u → 1, v → ∞ thì lim u^v = e^(lim v·(u − 1))",
     "note": "Ví dụ lim(x→∞) ((x + 1)/(x − 1))^x: u − 1 = 2/(x − 1), v(u − 1) = 2x/(x − 1) → 2 nên giới hạn = e²."
    },
    {
     "t": "flow",
     "h": "Tính giới hạn dạng vô định",
     "steps": [
      "Thay trực tiếp để xác định dạng (0/0, ∞/∞, 1^∞, …)",
      "Biến đổi: phân tích nhân tử, nhân liên hợp, chia lũy thừa cao nhất",
      "Đưa về giới hạn cơ bản hoặc thay VCB tương đương",
      "Nếu vẫn khó: dùng L’Hospital hoặc khai triển Taylor (Chương 2)"
     ]
    },
    {
     "t": "tip",
     "body": "Bẫy: lim<sub>x→∞</sub> sin x / x = <b>0</b> (kẹp), không phải 1 — công thức sin x / x → 1 chỉ đúng khi <mark>x → 0</mark>.<br>Tương tự: (1 + 1/x)<sup>x</sup> → e khi x → ∞, còn (1 + x)<sup>1/x</sup> → e khi x → 0."
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "lim(x→0) sin 3x / x bằng",
     "o": [
      "3",
      "1",
      "1/3",
      "0"
     ],
     "a": 0,
     "why": "sin 3x / x = 3·(sin 3x)/(3x) → 3·1 = 3."
    },
    {
     "t": "mc",
     "q": "lim(x→∞) (1 + 3/x)^x bằng",
     "o": [
      "e³",
      "e",
      "3e",
      "1"
     ],
     "a": 0,
     "why": "Dạng 1^∞: v(u − 1) = x·3/x = 3 ⇒ e³."
    },
    {
     "t": "mc",
     "q": "lim(x→0) (1 + 2x)^(1/x) bằng",
     "o": [
      "e²",
      "e",
      "√e",
      "1"
     ],
     "a": 0,
     "why": "v(u − 1) = (1/x)·2x = 2 ⇒ e²."
    },
    {
     "t": "mc",
     "q": "lim(x→∞) sin x / x bằng",
     "o": [
      "0",
      "1",
      "∞",
      "Không tồn tại"
     ],
     "a": 0,
     "why": "|sin x / x| ≤ 1/|x| → 0. Công thức bằng 1 chỉ dùng khi x → 0."
    },
    {
     "t": "tf",
     "q": "lim(x→0) e^(1/x) không tồn tại.",
     "a": true,
     "why": "Giới hạn trái bằng 0, giới hạn phải bằng +∞, không bằng nhau."
    },
    {
     "t": "mc",
     "q": "lim(x→0) (e^(2x) − 1)/sin x bằng",
     "o": [
      "2",
      "1",
      "1/2",
      "0"
     ],
     "a": 0,
     "why": "e^(2x) − 1 ∼ 2x, sin x ∼ x ⇒ giới hạn = 2."
    }
   ]
  },
  {
   "id": "g2n1",
   "icon": "🧷",
   "title": "Quy tắc giới hạn, định nghĩa ε–δ",
   "cards": [
    {
     "t": "table",
     "h": "Quy tắc tính giới hạn (lim f = L, lim g = M hữu hạn, x → a)",
     "head": [
      "Quy tắc",
      "Công thức"
     ],
     "rows": [
      [
       "Tổng, hiệu",
       "lim (f ± g) = L ± M"
      ],
      [
       "Nhân hằng số",
       "lim c·f = c·L"
      ],
      [
       "Tích",
       "lim f·g = L·M"
      ],
      [
       "Thương",
       "lim f/g = L/M (nếu M ≠ 0)"
      ],
      [
       "Lũy thừa",
       "lim fⁿ = Lⁿ (n nguyên dương)"
      ],
      [
       "Căn",
       "lim ⁿ√f = ⁿ√L (nếu n chẵn cần L > 0)"
      ]
     ]
    },
    {
     "t": "text",
     "icon": "⚡",
     "h": "Thế trực tiếp",
     "body": "Nếu f là đa thức hoặc phân thức hữu tỉ và a thuộc miền xác định thì <mark>lim<sub>x→a</sub> f(x) = f(a)</mark>.<br>Ví dụ lim<sub>x→2</sub> (x³ + 2x² − 1)/(5 − 3x) = (8 + 8 − 1)/(5 − 6) = −15.<br>Nếu f(x) = g(x) với mọi x ≠ a (gần a) thì hai hàm có cùng giới hạn tại a — đây là lý do được phép giản ước thừa số (x − a)."
    },
    {
     "t": "flow",
     "h": "Khử dạng 0/0",
     "steps": [
      "Thế trực tiếp, thấy ra dạng 0/0",
      "Có đa thức: phân tích nhân tử, giản ước thừa số (x − a)",
      "Có căn: nhân cả tử và mẫu với biểu thức liên hợp",
      "Thế trực tiếp vào biểu thức mới"
     ],
     "note": "lim(x→1) (x² − 1)/(x − 1) = lim(x→1) (x + 1) = 2.  lim(t→0) (√(t² + 9) − 3)/t² = lim(t→0) 1/(√(t² + 9) + 3) = 1/6."
    },
    {
     "t": "formula",
     "h": "Nguyên lý kẹp cho hàm số",
     "eq": "f(x) ≤ g(x) ≤ h(x) gần a và lim f = lim h = L (x → a) ⇒ lim g = L",
     "note": "Ví dụ lim(x→0) x²·sin(1/x) = 0 vì −x² ≤ x²·sin(1/x) ≤ x² và ±x² → 0, dù sin(1/x) không có giới hạn tại 0."
    },
    {
     "t": "text",
     "icon": "🔍",
     "h": "Định nghĩa chính xác ε–δ và cách tìm δ",
     "body": "lim<sub>x→a</sub> f(x) = L ⇔ ∀ε &gt; 0 ∃δ &gt; 0: 0 &lt; |x − a| &lt; δ ⇒ |f(x) − L| &lt; ε.<br>Ý nghĩa: muốn f(x) cách L <b>dưới ε</b> (nhỏ tùy ý) thì chỉ cần x đủ gần a, <b>trong δ</b>.<br>Ví dụ chứng minh lim<sub>x→3</sub> (4x − 5) = 7: |f(x) − 7| = |4x − 12| = 4|x − 3| &lt; ε ⇔ |x − 3| &lt; ε/4. Chọn <mark>δ = ε/4</mark>."
    },
    {
     "t": "tip",
     "body": "Hàm bậc nhất f(x) = mx + b (m ≠ 0): luôn chọn được <b>δ = ε/|m|</b>.<br>Quy tắc thương <mark>không dùng được</mark> khi lim g = 0: phải biến đổi trước (nhân tử, liên hợp).<br>Giới hạn tại a chỉ phụ thuộc giá trị f gần a, không phụ thuộc f(a) — f thậm chí không cần xác định tại a."
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "lim(x→2) (x² − 4)/(x − 2) bằng",
     "o": [
      "4",
      "0",
      "2",
      "Không tồn tại"
     ],
     "a": 0,
     "why": "(x² − 4)/(x − 2) = x + 2 với x ≠ 2, thế x = 2 được 4."
    },
    {
     "t": "mc",
     "q": "lim(x→0) (√(x + 4) − 2)/x bằng",
     "o": [
      "1/4",
      "1/2",
      "0",
      "4"
     ],
     "a": 0,
     "why": "Nhân liên hợp: x/[x(√(x + 4) + 2)] = 1/(√(x + 4) + 2) → 1/4."
    },
    {
     "t": "fill",
     "q": "Chứng minh lim(x→1) (3x + 2) = 5 bằng ε–δ, ta chọn δ = ___.",
     "o": [
      "ε/3",
      "3ε",
      "ε/5",
      "ε + 3"
     ],
     "a": 0
    },
    {
     "t": "tf",
     "q": "Nếu lim f(x) = 0 và lim g(x) = 0 khi x → a thì lim f(x)/g(x) không tồn tại.",
     "a": false,
     "why": "Dạng 0/0 là vô định, có thể ra bất kỳ giá trị nào: lim(x→0) 2x/x = 2."
    },
    {
     "t": "mc",
     "q": "Biết lim f(x) = 4 và lim g(x) = −2 khi x → a. Khi đó lim [f(x)² + 3g(x)]/[f(x) − g(x)] bằng",
     "o": [
      "5/3",
      "11/3",
      "5",
      "1"
     ],
     "a": 0,
     "why": "Dùng quy tắc: (16 + 3·(−2))/(4 − (−2)) = 10/6 = 5/3."
    },
    {
     "t": "order",
     "q": "Sắp xếp các bước chứng minh lim(x→a) (mx + b) = ma + b (m ≠ 0) bằng ε–δ:",
     "items": [
      "Cho ε > 0 tùy ý",
      "Biến đổi |f(x) − L| = |m|·|x − a|",
      "Chọn δ = ε/|m|",
      "Kiểm tra: 0 < |x − a| < δ ⇒ |f(x) − L| < |m|·δ = ε"
     ]
    },
    {
     "t": "mc",
     "q": "lim(x→0) x⁴·cos(2/x) bằng",
     "o": [
      "0",
      "1",
      "∞",
      "Không tồn tại"
     ],
     "a": 0,
     "why": "Kẹp: −x⁴ ≤ x⁴cos(2/x) ≤ x⁴ và ±x⁴ → 0."
    }
   ]
  },
  {
   "id": "g1l6",
   "icon": "🔗",
   "title": "Hàm liên tục, điểm gián đoạn",
   "cards": [
    {
     "t": "formula",
     "h": "Liên tục tại một điểm",
     "eq": "f liên tục tại a ⇔ lim(x→a) f(x) = f(a) ⇔ f(a⁻) = f(a⁺) = f(a)",
     "note": "Tổng, tích, thương (mẫu khác 0), hàm hợp của các hàm liên tục là liên tục. Hàm sơ cấp liên tục trên mọi khoảng thuộc tập xác định."
    },
    {
     "t": "table",
     "h": "Phân loại điểm gián đoạn",
     "head": [
      "Loại",
      "Đặc điểm",
      "Ví dụ tại x = 0"
     ],
     "rows": [
      [
       "Loại 1 – khử được",
       "f(a⁻) = f(a⁺) hữu hạn nhưng khác f(a) hoặc f(a) không xác định",
       "sin x / x"
      ],
      [
       "Loại 1 – điểm nhảy",
       "f(a⁻), f(a⁺) hữu hạn và khác nhau",
       "|x|/x ; arctan(1/x)"
      ],
      [
       "Loại 2",
       "Ít nhất một giới hạn một phía vô hạn hoặc không tồn tại",
       "1/x ; sin(1/x) ; e^(1/x)"
      ]
     ]
    },
    {
     "t": "flow",
     "h": "Phân loại điểm gián đoạn x = a",
     "steps": [
      "Tính f(a⁻) và f(a⁺)",
      "Có một giới hạn vô hạn hoặc không tồn tại ⇒ loại 2",
      "Cả hai hữu hạn và khác nhau ⇒ loại 1, điểm nhảy, bước nhảy |f(a⁺) − f(a⁻)|",
      "Bằng nhau nhưng khác f(a) hoặc f(a) không xác định ⇒ khử được"
     ]
    },
    {
     "t": "grid",
     "h": "Hàm liên tục trên đoạn [a, b]",
     "items": [
      [
       "🧱",
       "Weierstrass 1",
       "f bị chặn trên [a, b]"
      ],
      [
       "🏔️",
       "Weierstrass 2",
       "f đạt giá trị lớn nhất và nhỏ nhất trên [a, b]"
      ],
      [
       "🌉",
       "Giá trị trung gian",
       "f nhận mọi giá trị nằm giữa f(a) và f(b)"
      ],
      [
       "0️⃣",
       "Bolzano–Cauchy",
       "f(a)·f(b) < 0 ⇒ có c ∈ (a, b) với f(c) = 0"
      ]
     ]
    },
    {
     "t": "text",
     "icon": "📐",
     "h": "Liên tục đều",
     "body": "f <b>liên tục đều</b> trên X nếu ∀ε > 0 ∃δ > 0 (chỉ phụ thuộc ε, không phụ thuộc điểm) sao cho ∀x, x′ ∈ X: |x − x′| &lt; δ ⇒ |f(x) − f(x′)| &lt; ε.<br><b>Định lý Cantor:</b> f liên tục trên <mark>đoạn</mark> [a, b] ⇒ liên tục đều trên [a, b].<br>Phản ví dụ: 1/x trên (0, 1), x² trên ℝ liên tục nhưng không liên tục đều. Hàm có |f′| bị chặn trên một khoảng thì liên tục đều trên khoảng đó."
    },
    {
     "t": "tip",
     "body": "Bẫy: arctan(1/x) tại 0 là <b>điểm nhảy</b> (giới hạn trái −π/2, phải π/2, bước nhảy π), còn e<sup>1/x</sup> là <b>loại 2</b> vì phía phải ra +∞.<br>Tìm tham số để f liên tục tại a: giải <mark>f(a⁻) = f(a⁺) = f(a)</mark>."
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Với f(x) = sin x / x, điểm x = 0 là",
     "o": [
      "Điểm gián đoạn loại 1 khử được",
      "Điểm nhảy",
      "Điểm gián đoạn loại 2",
      "Điểm liên tục"
     ],
     "a": 0,
     "why": "f không xác định tại 0 nhưng lim f = 1 hữu hạn; đặt f(0) = 1 thì f liên tục."
    },
    {
     "t": "mc",
     "q": "f(x) = 1/(1 + e^(1/x)) tại x = 0 có",
     "o": [
      "Điểm nhảy, bước nhảy 1",
      "Gián đoạn khử được",
      "Gián đoạn loại 2",
      "Liên tục"
     ],
     "a": 0,
     "why": "x → 0⁺: e^(1/x) → +∞ nên f → 0; x → 0⁻: e^(1/x) → 0 nên f → 1. Hai giới hạn hữu hạn khác nhau."
    },
    {
     "t": "mc",
     "q": "f(x) = sin(ax)/x khi x ≠ 0, f(0) = 2. f liên tục tại 0 khi a =",
     "o": [
      "2",
      "1",
      "1/2",
      "0"
     ],
     "a": 0,
     "why": "lim sin(ax)/x = a, cần a = f(0) = 2."
    },
    {
     "t": "tf",
     "q": "Hàm f(x) = 1/x liên tục đều trên (0, 1).",
     "a": false,
     "why": "Gần 0 hàm tăng quá nhanh: với xₙ = 1/n, x′ₙ = 1/(n + 1), |xₙ − x′ₙ| → 0 nhưng |f(xₙ) − f(x′ₙ)| = 1. Cantor chỉ áp dụng cho đoạn đóng."
    },
    {
     "t": "mc",
     "q": "Phương trình x³ + x − 1 = 0 chắc chắn có nghiệm trong khoảng",
     "o": [
      "(0, 1)",
      "(1, 2)",
      "(−2, −1)",
      "(2, 3)"
     ],
     "a": 0,
     "why": "f(0) = −1 < 0, f(1) = 1 > 0, f liên tục ⇒ theo Bolzano–Cauchy có nghiệm trong (0, 1)."
    },
    {
     "t": "match",
     "q": "Ghép hàm (tại x = 0) với loại điểm:",
     "pairs": [
      [
       "sin x / x",
       "Gián đoạn khử được"
      ],
      [
       "|x|/x",
       "Điểm nhảy"
      ],
      [
       "1/x²",
       "Gián đoạn loại 2"
      ],
      [
       "x²",
       "Liên tục"
      ]
     ]
    }
   ]
  },
  {
   "id": "g2n2",
   "icon": "🌅",
   "title": "Giới hạn tại ∞, tiệm cận ngang",
   "cards": [
    {
     "t": "text",
     "icon": "♾️",
     "h": "Giới hạn tại vô cực",
     "body": "lim<sub>x→+∞</sub> f(x) = L: f(x) gần L tùy ý khi x <b>đủ lớn</b> (tương tự cho x → −∞).<br>Kết quả nền tảng: lim<sub>x→±∞</sub> 1/xʳ = <mark>0</mark> với r &gt; 0 (khi x → −∞ cần xʳ xác định).<br>Đường y = L là <b>tiệm cận ngang</b> của đồ thị nếu lim<sub>x→+∞</sub> f(x) = L hoặc lim<sub>x→−∞</sub> f(x) = L."
    },
    {
     "t": "flow",
     "h": "Phân thức: chia cho lũy thừa cao nhất của mẫu",
     "steps": [
      "Xác định lũy thừa cao nhất xⁿ của mẫu",
      "Chia cả tử và mẫu cho xⁿ",
      "Dùng 1/xᵏ → 0 cho từng số hạng",
      "Kết luận giới hạn và tiệm cận ngang"
     ],
     "note": "lim(x→∞) (3x² − x − 2)/(5x² + 4x + 1) = lim (3 − 1/x − 2/x²)/(5 + 4/x + 1/x²) = 3/5 ⇒ tiệm cận ngang y = 3/5."
    },
    {
     "t": "table",
     "h": "So sánh bậc tử P (bậc m) và mẫu Q (bậc n), x → ±∞",
     "head": [
      "Trường hợp",
      "Giới hạn P/Q",
      "Tiệm cận ngang"
     ],
     "rows": [
      [
       "m < n",
       "0",
       "y = 0"
      ],
      [
       "m = n",
       "aₘ/bₙ (tỉ số hệ số cao nhất)",
       "y = aₘ/bₙ"
      ],
      [
       "m > n",
       "+∞ hoặc −∞",
       "Không có"
      ]
     ]
    },
    {
     "t": "text",
     "icon": "🧷",
     "h": "Căn thức và x → −∞",
     "body": "Nhớ <b>√(x²) = |x|</b>: khi x &lt; 0 thì √(x²) = −x.<br>Ví dụ f(x) = √(2x² + 1)/(3x − 5):<br>• x → +∞: f(x) → √2/3.<br>• x → −∞: f(x) → <mark>−√2/3</mark>.<br>Đồ thị có hai tiệm cận ngang y = ±√2/3.<br>Dạng ∞ − ∞ có căn: nhân liên hợp, ví dụ √(x² + 1) − x = 1/(√(x² + 1) + x) → 0 khi x → +∞."
    },
    {
     "t": "grid",
     "h": "Hàm siêu việt tại vô cực",
     "items": [
      [
       "🚀",
       "eˣ",
       "eˣ → 0 khi x → −∞ (TCN y = 0 bên trái); eˣ → +∞ khi x → +∞"
      ],
      [
       "🎢",
       "arctan x",
       "→ π/2 khi x → +∞, → −π/2 khi x → −∞: hai TCN y = ±π/2"
      ],
      [
       "🐢",
       "ln x",
       "→ +∞ khi x → +∞ (rất chậm), không có TCN"
      ],
      [
       "〰️",
       "sin x",
       "Dao động, không có giới hạn khi x → ∞; nhưng sin x / x → 0"
      ]
     ]
    },
    {
     "t": "tip",
     "body": "<b>Giới hạn vô cùng tại vô cực:</b> lim<sub>x→+∞</sub> x³ = +∞, lim<sub>x→−∞</sub> x³ = −∞.<br>Bẫy ∞ − ∞ không bằng 0: lim<sub>x→+∞</sub> (x² − x) = lim x(x − 1) = <mark>+∞</mark>. Bẫy ∞/∞ không bằng 1: phải chia cho lũy thừa cao nhất.<br>Với căn khi x → −∞: đưa x ra ngoài căn phải đổi dấu."
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "lim(x→∞) (2x³ + x)/(4x³ − 7) bằng",
     "o": [
      "1/2",
      "2",
      "0",
      "∞"
     ],
     "a": 0,
     "why": "Cùng bậc 3: giới hạn bằng tỉ số hệ số cao nhất 2/4 = 1/2."
    },
    {
     "t": "mc",
     "q": "Tiệm cận ngang của đồ thị y = (5x + 1)/(x² + 3) là",
     "o": [
      "y = 0",
      "y = 5",
      "y = 1/3",
      "Không có"
     ],
     "a": 0,
     "why": "Bậc tử 1 < bậc mẫu 2 nên giới hạn tại ±∞ bằng 0."
    },
    {
     "t": "tf",
     "q": "Đồ thị y = arctan x có hai tiệm cận ngang y = π/2 và y = −π/2.",
     "a": true,
     "why": "arctan x → π/2 khi x → +∞ và → −π/2 khi x → −∞."
    },
    {
     "t": "fill",
     "q": "lim(x→−∞) eˣ = ___.",
     "o": [
      "0",
      "−∞",
      "1",
      "+∞"
     ],
     "a": 0
    },
    {
     "t": "mc",
     "q": "lim(x→+∞) (√(x² + 4x) − x) bằng",
     "o": [
      "2",
      "0",
      "4",
      "+∞"
     ],
     "a": 0,
     "why": "Nhân liên hợp: 4x/(√(x² + 4x) + x) = 4/(√(1 + 4/x) + 1) → 4/2 = 2."
    },
    {
     "t": "match",
     "q": "Ghép hàm với giới hạn khi x → +∞:",
     "pairs": [
      [
       "(x² + 1)/(x + 1)",
       "+∞"
      ],
      [
       "(3x + 1)/(x − 2)",
       "3"
      ],
      [
       "sin x / x",
       "0"
      ],
      [
       "arctan x",
       "π/2"
      ]
     ]
    },
    {
     "t": "mc",
     "q": "lim(x→−∞) √(x² + 1)/(2x) bằng",
     "o": [
      "−1/2",
      "1/2",
      "0",
      "−∞"
     ],
     "a": 0,
     "why": "Khi x < 0: √(x² + 1) = |x|√(1 + 1/x²) = −x√(1 + 1/x²), chia cho 2x được −√(1 + 1/x²)/2 → −1/2."
    }
   ]
  },
  {
   "id": "g1l5",
   "icon": "🔬",
   "title": "Vô cùng bé, vô cùng lớn",
   "cards": [
    {
     "t": "text",
     "icon": "💡",
     "h": "Vô cùng bé (VCB)",
     "body": "α(x) là VCB khi x → a nếu lim α(x) = 0. So sánh hai VCB qua k = lim α/β:<br>• k = 0: α là VCB <b>bậc cao hơn</b> β, viết α = o(β).<br>• k hữu hạn, k ≠ 0: cùng bậc.<br>• k = 1: <mark>tương đương</mark>, α ∼ β.<br>α có bậc k so với x nếu α ∼ c·xᵏ (c ≠ 0)."
    },
    {
     "t": "table",
     "h": "VCB tương đương khi x → 0",
     "head": [
      "VCB",
      "Tương đương với"
     ],
     "rows": [
      [
       "sin x, tan x, arcsin x, arctan x",
       "x"
      ],
      [
       "1 − cos x",
       "x²/2"
      ],
      [
       "ln(1 + x)",
       "x"
      ],
      [
       "eˣ − 1",
       "x"
      ],
      [
       "aˣ − 1",
       "x·ln a"
      ],
      [
       "(1 + x)ᵅ − 1",
       "αx"
      ],
      [
       "ⁿ√(1 + x) − 1",
       "x/n"
      ],
      [
       "sinh x ; cosh x − 1",
       "x ; x²/2"
      ]
     ]
    },
    {
     "t": "formula",
     "h": "Quy tắc thay tương đương",
     "eq": "α ∼ α₁, β ∼ β₁ ⇒ lim α/β = lim α₁/β₁",
     "note": "Ví dụ lim(x→0) ln(1 + 2x)·sin 3x / (x·tan x) = lim (2x·3x)/(x·x) = 6."
    },
    {
     "t": "text",
     "icon": "✂️",
     "h": "Ngắt bỏ VCB bậc cao, VCL",
     "body": "<b>Tổng các VCB khác bậc ∼ VCB bậc thấp nhất:</b> x + 3x² + sin³x ∼ x (x → 0).<br><b>Vô cùng lớn (VCL):</b> A(x) → ∞. Tổng các VCL khác bậc ∼ VCL <mark>bậc cao nhất</mark>: lim<sub>x→∞</sub> (x³ + 2x)/(2x³ − 1) = 1/2."
    },
    {
     "t": "tip",
     "body": "<b>Chỉ thay tương đương trong tích, thương</b>, không thay từng số hạng trong tổng/hiệu khi chúng triệt tiêu nhau.<br>Ví dụ (tan x − sin x)/x³: thay tan x ∼ x, sin x ∼ x được 0 — <mark>SAI</mark>. Đúng: tan x − sin x = tan x·(1 − cos x) ∼ x·x²/2 nên giới hạn = 1/2."
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "lim(x→0) (e^(x²) − 1)/(1 − cos x) bằng",
     "o": [
      "2",
      "1",
      "1/2",
      "0"
     ],
     "a": 0,
     "why": "e^(x²) − 1 ∼ x², 1 − cos x ∼ x²/2 ⇒ x²/(x²/2) = 2."
    },
    {
     "t": "mc",
     "q": "lim(x→0) (√(1 + x) − 1)/x bằng",
     "o": [
      "1/2",
      "1",
      "2",
      "0"
     ],
     "a": 0,
     "why": "(1 + x)^(1/2) − 1 ∼ x/2."
    },
    {
     "t": "mc",
     "q": "Khi x → 0, 1 − cos 2x tương đương với",
     "o": [
      "2x²",
      "x²/2",
      "4x²",
      "2x"
     ],
     "a": 0,
     "why": "1 − cos u ∼ u²/2 với u = 2x: (2x)²/2 = 2x²."
    },
    {
     "t": "mc",
     "q": "lim(x→0) (tan x − sin x)/x³ bằng",
     "o": [
      "1/2",
      "0",
      "1",
      "1/6"
     ],
     "a": 0,
     "why": "tan x − sin x = tan x(1 − cos x) ∼ x·x²/2 = x³/2. Thay riêng từng số hạng (ra 0) là sai."
    },
    {
     "t": "tf",
     "q": "Khi x → 0 thì x + x² + x³ ∼ x³.",
     "a": false,
     "why": "Tổng các VCB khác bậc tương đương với VCB bậc thấp nhất, tức là x."
    },
    {
     "t": "mc",
     "q": "Khi x → 0, bậc của VCB tan x − sin x so với x là",
     "o": [
      "3",
      "1",
      "2",
      "0"
     ],
     "a": 0,
     "why": "tan x − sin x ∼ x³/2 nên có bậc 3."
    }
   ]
  }
 ],
 "subject": "gt1"
});
(window.BANK ||= {}).g2 = [
 {
  "q": "Với A = (0, 1], khẳng định nào đúng?",
  "o": [
   "inf A = 0 nhưng A không có phần tử nhỏ nhất",
   "min A = 0",
   "sup A không tồn tại",
   "inf A = 1"
  ],
  "a": 0,
  "why": "0 là cận dưới lớn nhất nhưng 0 ∉ A; sup A = max A = 1."
 },
 {
  "q": "Hàm số nào là hàm lẻ?",
  "o": [
   "x³ − sin x",
   "x² + cos x",
   "eˣ + e⁻ˣ",
   "x³ + 1"
  ],
  "a": 0,
  "why": "x³ và sin x đều lẻ nên hiệu của chúng lẻ. x³ + 1 không chẵn không lẻ."
 },
 {
  "q": "Chu kỳ cơ sở của y = |sin x| là",
  "o": [
   "π",
   "2π",
   "π/2",
   "4π"
  ],
  "a": 0,
  "why": "|sin(x + π)| = |−sin x| = |sin x|, và không có chu kỳ dương nhỏ hơn π."
 },
 {
  "q": "arcsin x + arccos x bằng (với x ∈ [−1, 1])",
  "o": [
   "π/2",
   "π",
   "0",
   "1"
  ],
  "a": 0,
  "why": "Hệ thức cơ bản của hàm lượng giác ngược."
 },
 {
  "q": "sinh x bằng",
  "o": [
   "(eˣ − e⁻ˣ)/2",
   "(eˣ + e⁻ˣ)/2",
   "(eˣ − e⁻ˣ)/(eˣ + e⁻ˣ)",
   "eˣ − e⁻ˣ"
  ],
  "a": 0,
  "why": "Định nghĩa sin hyperbolic; (eˣ + e⁻ˣ)/2 là cosh x, phân thức là tanh x."
 },
 {
  "q": "lim (1 − 1/n)ⁿ bằng",
  "o": [
   "1/e",
   "e",
   "1",
   "0"
  ],
  "a": 0,
  "why": "lim (1 + a/n)ⁿ = eᵃ với a = −1."
 },
 {
  "q": "lim ⁿ√n bằng",
  "o": [
   "1",
   "0",
   "e",
   "∞"
  ],
  "a": 0,
  "why": "Giới hạn cơ bản: ⁿ√n = e^((ln n)/n) → e⁰ = 1."
 },
 {
  "q": "lim(x→0) ln(1 + 3x)/x bằng",
  "o": [
   "3",
   "1",
   "1/3",
   "0"
  ],
  "a": 0,
  "why": "ln(1 + 3x) ∼ 3x."
 },
 {
  "q": "lim(x→∞) ((x + 1)/(x − 1))^x bằng",
  "o": [
   "e²",
   "e",
   "1",
   "e⁻²"
  ],
  "a": 0,
  "why": "Dạng 1^∞: v(u − 1) = x·2/(x − 1) → 2."
 },
 {
  "q": "Khi x → 0, ∛(1 + 3x) − 1 tương đương với",
  "o": [
   "x",
   "3x",
   "x/3",
   "√x"
  ],
  "a": 0,
  "why": "(1 + u)^(1/3) − 1 ∼ u/3 với u = 3x, được x."
 },
 {
  "q": "lim(x→0) arcsin 2x / ln(1 + x) bằng",
  "o": [
   "2",
   "1",
   "1/2",
   "0"
  ],
  "a": 0,
  "why": "arcsin 2x ∼ 2x, ln(1 + x) ∼ x."
 },
 {
  "q": "Với f(x) = arctan(1/x), điểm x = 0 là",
  "o": [
   "Điểm nhảy, bước nhảy π",
   "Gián đoạn khử được",
   "Gián đoạn loại 2",
   "Điểm nhảy, bước nhảy π/2"
  ],
  "a": 0,
  "why": "f(0⁻) = −π/2, f(0⁺) = π/2, hữu hạn và khác nhau; bước nhảy π/2 − (−π/2) = π."
 },
 {
  "q": "Định lý Cantor khẳng định",
  "o": [
   "Hàm liên tục trên đoạn [a, b] thì liên tục đều trên đoạn đó",
   "Hàm liên tục trên khoảng mở thì liên tục đều",
   "Hàm liên tục đều thì khả vi",
   "Hàm bị chặn thì liên tục đều"
  ],
  "a": 0,
  "why": "Giả thiết đoạn đóng là cốt yếu: 1/x trên (0, 1) là phản ví dụ."
 },
 {
  "q": "Dãy nào phân kỳ?",
  "o": [
   "(−1)ⁿ",
   "1/n",
   "(1 + 1/n)ⁿ",
   "(sin n)/n"
  ],
  "a": 0,
  "why": "(−1)ⁿ có dãy con chẵn → 1, dãy con lẻ → −1."
 },
 {
  "q": "Với f(x) = (x² − 1)/(x − 1), điểm x = 1 là",
  "o": [
   "Gián đoạn khử được",
   "Điểm nhảy",
   "Gián đoạn loại 2",
   "Điểm liên tục"
  ],
  "a": 0,
  "why": "f không xác định tại 1 nhưng f(x) = x + 1 → 2 khi x → 1."
 }
];
COURSE.units.push({
 "id": "g3",
 "title": "Chương 3",
 "name": "Đạo hàm và vi phân",
 "icon": "📐",
 "color": "orange",
 "lessons": [
  {
   "id": "g2l1",
   "icon": "📏",
   "title": "Đạo hàm và ý nghĩa",
   "cards": [
    {
     "t": "formula",
     "h": "Định nghĩa đạo hàm",
     "eq": "f′(x₀) = lim(Δx→0) [f(x₀ + Δx) − f(x₀)] / Δx",
     "note": "Ví dụ f(x) = x²: [(x₀ + Δx)² − x₀²]/Δx = 2x₀ + Δx → 2x₀, vậy f′(x₀) = 2x₀."
    },
    {
     "t": "text",
     "icon": "📈",
     "h": "Ý nghĩa",
     "body": "<b>Hình học:</b> f′(x₀) là <mark>hệ số góc tiếp tuyến</mark> của đồ thị tại M(x₀, f(x₀)). Tiếp tuyến: y = f(x₀) + f′(x₀)(x − x₀).<br><b>Cơ học:</b> vận tốc tức thời v(t) = s′(t).<br>Nếu đạo hàm bằng ±∞, tiếp tuyến thẳng đứng (ví dụ y = ∛x tại 0)."
    },
    {
     "t": "text",
     "icon": "↔️",
     "h": "Đạo hàm một phía",
     "body": "f′₋(x₀), f′₊(x₀): lấy giới hạn khi Δx → 0⁻, Δx → 0⁺.<br>f′(x₀) tồn tại ⇔ <b>f′₋(x₀) = f′₊(x₀)</b>.<br>Ví dụ f(x) = |x| tại 0: f′₋(0) = −1, f′₊(0) = 1 ⇒ không khả vi (điểm góc)."
    },
    {
     "t": "grid",
     "h": "Khả vi và liên tục",
     "items": [
      [
       "✅",
       "Khả vi ⇒ liên tục",
       "f′(x₀) hữu hạn thì f liên tục tại x₀"
      ],
      [
       "❌",
       "Liên tục ⇏ khả vi",
       "|x|, ∛x, x·sin(1/x) liên tục nhưng không khả vi tại 0"
      ],
      [
       "⚠️",
       "f′ có thể gián đoạn",
       "x²·sin(1/x), f(0) = 0: f′(0) = 0 nhưng f′ không liên tục tại 0"
      ]
     ]
    },
    {
     "t": "flow",
     "h": "Tìm a, b để hàm ghép khả vi tại x₀",
     "steps": [
      "Điều kiện liên tục: f(x₀⁻) = f(x₀⁺) = f(x₀)",
      "Tính f′₋(x₀) và f′₊(x₀)",
      "Cho f′₋(x₀) = f′₊(x₀)",
      "Giải hệ tìm a, b"
     ],
     "note": "Ví dụ f = x² khi x ≤ 1, f = ax + b khi x > 1: liên tục ⇒ a + b = 1; đạo hàm ⇒ a = 2; vậy b = −1."
    },
    {
     "t": "tip",
     "body": "Tại điểm nối của hàm cho bởi nhiều công thức (hoặc điểm f(x₀) cho riêng), <b>phải dùng định nghĩa</b> hoặc đạo hàm một phía.<br>Kiểm tra liên tục trước: <mark>không liên tục thì chắc chắn không khả vi</mark>."
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Tiếp tuyến của y = x² tại điểm có hoành độ x₀ = 1 là",
     "o": [
      "y = 2x − 1",
      "y = 2x + 1",
      "y = x",
      "y = 2x"
     ],
     "a": 0,
     "why": "f(1) = 1, f′(1) = 2: y = 1 + 2(x − 1) = 2x − 1."
    },
    {
     "t": "tf",
     "q": "Hàm liên tục tại x₀ thì khả vi tại x₀.",
     "a": false,
     "why": "Phản ví dụ |x| tại 0: liên tục nhưng f′₋(0) = −1 ≠ f′₊(0) = 1."
    },
    {
     "t": "mc",
     "q": "Với f(x) = |x|, f′₊(0) bằng",
     "o": [
      "1",
      "−1",
      "0",
      "Không tồn tại"
     ],
     "a": 0,
     "why": "Khi Δx > 0: |Δx|/Δx = 1."
    },
    {
     "t": "mc",
     "q": "f(x) = x²·sin(1/x) khi x ≠ 0, f(0) = 0. f′(0) bằng",
     "o": [
      "0",
      "1",
      "Không tồn tại",
      "∞"
     ],
     "a": 0,
     "why": "[f(Δx) − f(0)]/Δx = Δx·sin(1/Δx), bị kẹp bởi ±|Δx| → 0."
    },
    {
     "t": "mc",
     "q": "f(x) = x² khi x ≤ 1, f(x) = ax + b khi x > 1. f khả vi tại 1 khi",
     "o": [
      "a = 2, b = −1",
      "a = 1, b = 0",
      "a = 2, b = 1",
      "a = −1, b = 2"
     ],
     "a": 0,
     "why": "Liên tục: a + b = 1; f′₋(1) = 2 = f′₊(1) = a ⇒ a = 2, b = −1."
    },
    {
     "t": "fill",
     "q": "Đồ thị y = ∛x có tiếp tuyến ___ tại gốc tọa độ.",
     "o": [
      "thẳng đứng (x = 0)",
      "nằm ngang (y = 0)",
      "y = x",
      "không xác định"
     ],
     "a": 0
    }
   ]
  },
  {
   "id": "g2l2",
   "icon": "🧮",
   "title": "Quy tắc tính đạo hàm, vi phân",
   "cards": [
    {
     "t": "table",
     "h": "Bảng đạo hàm",
     "head": [
      "f(x)",
      "f′(x)"
     ],
     "rows": [
      [
       "xᵅ",
       "α·x^(α − 1)"
      ],
      [
       "aˣ ; eˣ",
       "aˣ·ln a ; eˣ"
      ],
      [
       "logₐx ; ln|x|",
       "1/(x·ln a) ; 1/x"
      ],
      [
       "sin x ; cos x",
       "cos x ; −sin x"
      ],
      [
       "tan x",
       "1/cos²x = 1 + tan²x"
      ],
      [
       "cot x",
       "−1/sin²x"
      ],
      [
       "arcsin x ; arccos x",
       "1/√(1 − x²) ; −1/√(1 − x²)"
      ],
      [
       "arctan x ; arccot x",
       "1/(1 + x²) ; −1/(1 + x²)"
      ],
      [
       "sinh x ; cosh x",
       "cosh x ; sinh x"
      ]
     ]
    },
    {
     "t": "formula",
     "h": "Quy tắc tính",
     "eq": "(uv)′ = u′v + uv′ ;  (u/v)′ = (u′v − uv′)/v² ;  [f(u(x))]′ = f′(u)·u′(x)",
     "note": "Ví dụ (e^(x²))′ = 2x·e^(x²); (ln cos x)′ = −sin x / cos x = −tan x."
    },
    {
     "t": "text",
     "icon": "🔀",
     "h": "Hàm ngược, tham số, đạo hàm logarit",
     "body": "<b>Hàm ngược:</b> (f<sup>−1</sup>)′(y₀) = 1/f′(x₀) với y₀ = f(x₀), f′(x₀) ≠ 0.<br><b>Hàm tham số</b> x = x(t), y = y(t): <mark>y′ₓ = y′(t)/x′(t)</mark>.<br><b>Đạo hàm logarit</b> (cho dạng u<sup>v</sup>): y = x<sup>x</sup> ⇒ ln y = x ln x ⇒ y′/y = ln x + 1 ⇒ y′ = x<sup>x</sup>(ln x + 1)."
    },
    {
     "t": "formula",
     "h": "Đạo hàm cấp hai của hàm tham số",
     "eq": "y″ₓₓ = (y′ₓ)′ₜ / x′(t)",
     "note": "Ví dụ x = t², y = t³: y′ₓ = 3t²/(2t) = 3t/2; y″ₓₓ = (3/2)/(2t) = 3/(4t). Lỗi hay gặp: quên chia cho x′(t)."
    },
    {
     "t": "formula",
     "h": "Vi phân và tính gần đúng",
     "eq": "dy = f′(x)·dx ;  f(x₀ + Δx) ≈ f(x₀) + f′(x₀)·Δx",
     "note": "Ví dụ √4,02 ≈ √4 + 0,02/(2√4) = 2 + 0,005 = 2,005. Vi phân cấp một có tính bất biến dạng: dy = f′(u)du dù u là biến độc lập hay là hàm."
    },
    {
     "t": "tip",
     "body": "Hàm hợp: đạo hàm <b>từ ngoài vào trong</b> rồi nhân lại.<br>(sin²x)′ = 2 sin x·cos x = sin 2x; (arctan 2x)′ = <mark>2</mark>/(1 + 4x²) — đừng quên nhân đạo hàm của 2x."
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "[ln(x + √(x² + 1))]′ bằng",
     "o": [
      "1/√(x² + 1)",
      "1/(x + √(x² + 1))",
      "x/√(x² + 1)",
      "√(x² + 1)"
     ],
     "a": 0,
     "why": "[1 + x/√(x² + 1)]/(x + √(x² + 1)) = [(√(x² + 1) + x)/√(x² + 1)]/(x + √(x² + 1)) = 1/√(x² + 1)."
    },
    {
     "t": "mc",
     "q": "(xˣ)′ với x > 0 bằng",
     "o": [
      "xˣ(ln x + 1)",
      "x·x^(x − 1)",
      "xˣ·ln x",
      "xˣ"
     ],
     "a": 0,
     "why": "ln y = x ln x ⇒ y′/y = ln x + 1."
    },
    {
     "t": "mc",
     "q": "x = cos t, y = sin t. Khi đó y′ₓ bằng",
     "o": [
      "−cot t",
      "cot t",
      "−tan t",
      "tan t"
     ],
     "a": 0,
     "why": "y′ₓ = y′(t)/x′(t) = cos t/(−sin t) = −cot t."
    },
    {
     "t": "mc",
     "q": "(arctan 2x)′ bằng",
     "o": [
      "2/(1 + 4x²)",
      "1/(1 + 4x²)",
      "2/(1 + 2x²)",
      "1/(1 + 2x²)"
     ],
     "a": 0,
     "why": "1/(1 + (2x)²)·(2x)′ = 2/(1 + 4x²)."
    },
    {
     "t": "mc",
     "q": "Dùng vi phân, ∛8,12 xấp xỉ bằng",
     "o": [
      "2,01",
      "2,04",
      "2,12",
      "2,001"
     ],
     "a": 0,
     "why": "f(x) = ∛x, f′(8) = 1/(3·8^(2/3)) = 1/12; ∛8,12 ≈ 2 + 0,12/12 = 2,01."
    },
    {
     "t": "match",
     "q": "Ghép hàm với đạo hàm:",
     "pairs": [
      [
       "sin x",
       "cos x"
      ],
      [
       "cos x",
       "−sin x"
      ],
      [
       "tan x",
       "1/cos²x"
      ],
      [
       "arcsin x",
       "1/√(1 − x²)"
      ]
     ]
    }
   ]
  },
  {
   "id": "g2l3",
   "icon": "🪜",
   "title": "Đạo hàm cấp cao, Leibniz",
   "cards": [
    {
     "t": "text",
     "icon": "💡",
     "h": "Đạo hàm và vi phân cấp cao",
     "body": "f⁽ⁿ⁾ = (f⁽ⁿ⁻¹⁾)′. Vi phân cấp n: dⁿy = f⁽ⁿ⁾(x)·dxⁿ khi x là <b>biến độc lập</b>.<br>Chú ý: từ cấp 2 trở đi vi phân <mark>không còn bất biến dạng</mark> (nếu x = x(t) thì d²y = f″(x)dx² + f′(x)d²x)."
    },
    {
     "t": "table",
     "h": "Đạo hàm cấp n thường gặp",
     "head": [
      "f(x)",
      "f⁽ⁿ⁾(x)"
     ],
     "rows": [
      [
       "e^(ax)",
       "aⁿ·e^(ax)"
      ],
      [
       "aˣ",
       "aˣ·(ln a)ⁿ"
      ],
      [
       "sin x",
       "sin(x + nπ/2)"
      ],
      [
       "cos x",
       "cos(x + nπ/2)"
      ],
      [
       "1/(x + a)",
       "(−1)ⁿ·n!/(x + a)ⁿ⁺¹"
      ],
      [
       "ln x",
       "(−1)ⁿ⁻¹·(n − 1)!/xⁿ"
      ],
      [
       "xᵅ",
       "α(α − 1)…(α − n + 1)·x^(α − n)"
      ]
     ]
    },
    {
     "t": "formula",
     "h": "Công thức Leibniz",
     "eq": "(uv)⁽ⁿ⁾ = Σ (k = 0..n) Cₙᵏ · u⁽ᵏ⁾ · v⁽ⁿ⁻ᵏ⁾",
     "note": "Giống nhị thức Newton. Chọn u là đa thức để chỉ còn vài số hạng. Ví dụ (x²eˣ)⁽¹⁰⁾ = eˣ(x² + 10·2x + 45·2) = eˣ(x² + 20x + 90)."
    },
    {
     "t": "flow",
     "h": "Tính f⁽ⁿ⁾ của phân thức hữu tỉ",
     "steps": [
      "Tách thành tổng các phân thức đơn giản dạng 1/(x − a)",
      "Áp dụng (1/(x − a))⁽ⁿ⁾ = (−1)ⁿ·n!/(x − a)ⁿ⁺¹",
      "Cộng các kết quả"
     ],
     "note": "1/(x² − 1) = ½[1/(x − 1) − 1/(x + 1)] ⇒ y⁽ⁿ⁾ = (−1)ⁿ·n!/2 · [1/(x − 1)ⁿ⁺¹ − 1/(x + 1)ⁿ⁺¹]."
    },
    {
     "t": "tip",
     "body": "Đạo hàm của sin, cos lặp lại sau <b>4</b> bước: lấy n chia 4 lấy dư.<br>(sin x)⁽¹⁰⁰⁾ = sin x vì 100 chia hết cho 4; (cos x)⁽⁹⁹⁾ = (cos x)‴ = sin x.<br>Với sin²x, cos²x: <mark>hạ bậc trước</mark>, ví dụ sin²x = (1 − cos 2x)/2."
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "(cos x)⁽⁹⁹⁾ bằng",
     "o": [
      "sin x",
      "−sin x",
      "cos x",
      "−cos x"
     ],
     "a": 0,
     "why": "99 = 4·24 + 3 nên bằng (cos x)‴ = sin x. Hoặc cos(x + 99π/2) = cos(x + 3π/2) = sin x."
    },
    {
     "t": "mc",
     "q": "(e^(2x))⁽ⁿ⁾ bằng",
     "o": [
      "2ⁿ·e^(2x)",
      "e^(2x)",
      "2n·e^(2x)",
      "n·2ⁿ⁻¹·e^(2x)"
     ],
     "a": 0,
     "why": "Mỗi lần đạo hàm nhân thêm 2."
    },
    {
     "t": "mc",
     "q": "Với f(x) = ln(1 + x), f⁽⁵⁾(0) bằng",
     "o": [
      "24",
      "−24",
      "120",
      "1/5"
     ],
     "a": 0,
     "why": "f⁽ⁿ⁾(x) = (−1)ⁿ⁻¹(n − 1)!/(1 + x)ⁿ ⇒ f⁽⁵⁾(0) = (−1)⁴·4! = 24."
    },
    {
     "t": "mc",
     "q": "(x²eˣ)⁽¹⁰⁾ bằng",
     "o": [
      "eˣ(x² + 20x + 90)",
      "eˣ(x² + 10x + 45)",
      "eˣ(x² + 20x + 45)",
      "x²eˣ"
     ],
     "a": 0,
     "why": "Leibniz với u = x²: C₁₀⁰x² + C₁₀¹·2x + C₁₀²·2 = x² + 20x + 90."
    },
    {
     "t": "tf",
     "q": "Vi phân cấp hai có tính bất biến dạng như vi phân cấp một.",
     "a": false,
     "why": "Nếu x phụ thuộc biến khác thì d²y = f″(x)dx² + f′(x)d²x, có thêm số hạng f′(x)d²x."
    },
    {
     "t": "mc",
     "q": "Với n ≥ 1, (sin²x)⁽ⁿ⁾ bằng",
     "o": [
      "−2ⁿ⁻¹·cos(2x + nπ/2)",
      "2ⁿ⁻¹·cos(2x + nπ/2)",
      "2ⁿ·sin(2x + nπ/2)",
      "2 sin x·cos(x + nπ/2)"
     ],
     "a": 0,
     "why": "sin²x = 1/2 − (cos 2x)/2 ⇒ đạo hàm cấp n = −½·2ⁿcos(2x + nπ/2). Kiểm tra n = 1: −cos(2x + π/2) = sin 2x."
    }
   ]
  },
  {
   "id": "g2l4",
   "icon": "⚖️",
   "title": "Định lý giá trị trung bình",
   "cards": [
    {
     "t": "grid",
     "h": "Bốn định lý",
     "items": [
      [
       "📍",
       "Fermat",
       "f đạt cực trị tại c ∈ (a, b) và khả vi tại c ⇒ f′(c) = 0"
      ],
      [
       "🎢",
       "Rolle",
       "f liên tục trên [a, b], khả vi trong (a, b), f(a) = f(b) ⇒ ∃c ∈ (a, b): f′(c) = 0"
      ],
      [
       "📐",
       "Lagrange",
       "f liên tục trên [a, b], khả vi trong (a, b) ⇒ ∃c: f(b) − f(a) = f′(c)(b − a)"
      ],
      [
       "➗",
       "Cauchy",
       "Thêm g, g′ ≠ 0 ⇒ ∃c: [f(b) − f(a)]/[g(b) − g(a)] = f′(c)/g′(c)"
      ]
     ]
    },
    {
     "t": "formula",
     "h": "Định lý Lagrange (số gia hữu hạn)",
     "eq": "f(b) − f(a) = f′(c)·(b − a), c ∈ (a, b)",
     "note": "Hình học: có một điểm trên cung mà tiếp tuyến song song với dây cung nối hai đầu. Ví dụ f = x³ trên [0, 3]: 3c² = 27/3 = 9 ⇒ c = √3."
    },
    {
     "t": "text",
     "icon": "🧷",
     "h": "Hệ quả quan trọng",
     "body": "• f′ ≡ 0 trên một khoảng ⇒ f là hằng số (dùng để chứng minh arctan x + arccot x = π/2).<br>• f′ = g′ trên khoảng ⇒ f − g = hằng số.<br>• |sin a − sin b| ≤ |a − b|.<br>• <mark>x/(1 + x) &lt; ln(1 + x) &lt; x</mark> với x > 0 (Lagrange cho ln t trên [1, 1 + x])."
    },
    {
     "t": "flow",
     "h": "Chứng minh f′(x) = 0 có nghiệm",
     "steps": [
      "Tìm hai điểm a < b với f(a) = f(b)",
      "Kiểm tra f liên tục trên [a, b], khả vi trong (a, b)",
      "Áp dụng Rolle: có c ∈ (a, b) với f′(c) = 0"
     ],
     "note": "Ví dụ f = (x − 1)(x − 2)(x − 3): f(1) = f(2) = f(3) = 0 ⇒ f′ có nghiệm trong (1, 2) và trong (2, 3)."
    },
    {
     "t": "tip",
     "body": "Kiểm tra <b>đủ giả thiết</b>! f(x) = |x| trên [−1, 1] có f(−1) = f(1) nhưng không có c với f′(c) = 0 — vì f không khả vi tại 0 nên Rolle không áp dụng được.<br>Rolle là trường hợp riêng của Lagrange; Lagrange là trường hợp riêng của Cauchy (lấy <mark>g(x) = x</mark>)."
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Số c trong định lý Lagrange cho f(x) = x² trên [0, 2] là",
     "o": [
      "1",
      "√2",
      "2",
      "1/2"
     ],
     "a": 0,
     "why": "2c = (4 − 0)/(2 − 0) = 2 ⇒ c = 1."
    },
    {
     "t": "mc",
     "q": "Số c trong định lý Lagrange cho f(x) = ln x trên [1, e] là",
     "o": [
      "e − 1",
      "1/(e − 1)",
      "(1 + e)/2",
      "√e"
     ],
     "a": 0,
     "why": "1/c = (ln e − ln 1)/(e − 1) = 1/(e − 1) ⇒ c = e − 1."
    },
    {
     "t": "tf",
     "q": "Định lý Rolle áp dụng được cho f(x) = |x| trên [−1, 1].",
     "a": false,
     "why": "f không khả vi tại 0 ∈ (−1, 1), thiếu giả thiết; thực tế không có c nào để f′(c) = 0."
    },
    {
     "t": "mc",
     "q": "Với f(x) = (x − 1)(x − 2)(x − 3), phương trình f′(x) = 0 có",
     "o": [
      "Đúng 2 nghiệm thực",
      "Đúng 3 nghiệm thực",
      "Đúng 1 nghiệm thực",
      "Vô nghiệm"
     ],
     "a": 0,
     "why": "Rolle cho một nghiệm trong (1, 2) và một trong (2, 3); f′ là đa thức bậc 2 nên có tối đa 2 nghiệm."
    },
    {
     "t": "match",
     "q": "Ghép định lý với nội dung:",
     "pairs": [
      [
       "Fermat",
       "Cực trị trong khoảng ⇒ f′(c) = 0"
      ],
      [
       "Rolle",
       "f(a) = f(b) ⇒ có f′(c) = 0"
      ],
      [
       "Lagrange",
       "f(b) − f(a) = f′(c)(b − a)"
      ],
      [
       "Cauchy",
       "Tỉ số số gia của hai hàm = f′(c)/g′(c)"
      ]
     ]
    },
    {
     "t": "order",
     "q": "Sắp xếp các bước chứng minh |sin a − sin b| ≤ |a − b|:",
     "items": [
      "Xét f(x) = sin x trên đoạn có hai đầu mút a, b",
      "Áp dụng Lagrange: sin a − sin b = cos c·(a − b)",
      "Dùng |cos c| ≤ 1",
      "Kết luận |sin a − sin b| ≤ |a − b|"
     ]
    }
   ]
  },
  {
   "id": "g2l6",
   "icon": "🧬",
   "title": "Công thức Taylor – Maclaurin",
   "cards": [
    {
     "t": "formula",
     "h": "Công thức Taylor",
     "eq": "f(x) = Σ (k = 0..n) f⁽ᵏ⁾(x₀)/k! · (x − x₀)ᵏ + Rₙ(x)",
     "note": "Khi x₀ = 0 gọi là công thức Maclaurin. Hệ số của xᵏ trong khai triển Maclaurin bằng f⁽ᵏ⁾(0)/k!, suy ra f⁽ᵏ⁾(0) = k!·(hệ số)."
    },
    {
     "t": "grid",
     "h": "Hai dạng phần dư",
     "items": [
      [
       "🔍",
       "Peano",
       "Rₙ(x) = o((x − x₀)ⁿ) khi x → x₀ — dùng để tính giới hạn"
      ],
      [
       "📏",
       "Lagrange",
       "Rₙ(x) = f⁽ⁿ⁺¹⁾(c)/(n + 1)! · (x − x₀)ⁿ⁺¹, c nằm giữa x₀ và x — dùng đánh giá sai số"
      ]
     ]
    },
    {
     "t": "table",
     "h": "Khai triển Maclaurin cơ bản",
     "head": [
      "Hàm",
      "Khai triển"
     ],
     "rows": [
      [
       "eˣ",
       "1 + x + x²/2! + x³/3! + … + xⁿ/n! + o(xⁿ)"
      ],
      [
       "sin x",
       "x − x³/3! + x⁵/5! − … + (−1)ⁿx²ⁿ⁺¹/(2n + 1)! + o(x²ⁿ⁺²)"
      ],
      [
       "cos x",
       "1 − x²/2! + x⁴/4! − … + (−1)ⁿx²ⁿ/(2n)! + o(x²ⁿ⁺¹)"
      ],
      [
       "ln(1 + x)",
       "x − x²/2 + x³/3 − … + (−1)ⁿ⁻¹xⁿ/n + o(xⁿ)"
      ],
      [
       "(1 + x)ᵅ",
       "1 + αx + α(α − 1)x²/2! + … + α(α − 1)…(α − n + 1)xⁿ/n! + o(xⁿ)"
      ],
      [
       "1/(1 − x)",
       "1 + x + x² + … + xⁿ + o(xⁿ)"
      ],
      [
       "arctan x",
       "x − x³/3 + x⁵/5 − … + (−1)ⁿx²ⁿ⁺¹/(2n + 1) + o(x²ⁿ⁺²)"
      ]
     ]
    },
    {
     "t": "flow",
     "h": "Tính giới hạn bằng khai triển Taylor",
     "steps": [
      "Xác định bậc của mẫu (ví dụ x⁴)",
      "Khai triển từng hàm ở tử đến đúng bậc đó, kèm o(xⁿ)",
      "Rút gọn, giữ số hạng khác 0 có bậc thấp nhất",
      "Chia cho mẫu và qua giới hạn"
     ],
     "note": "lim(x→0) (cos x − e^(−x²/2))/x⁴: cos x = 1 − x²/2 + x⁴/24 + o(x⁴), e^(−x²/2) = 1 − x²/2 + x⁴/8 + o(x⁴) ⇒ tử = −x⁴/12 + o(x⁴), giới hạn = −1/12."
    },
    {
     "t": "formula",
     "h": "Tính gần đúng và sai số",
     "eq": "e ≈ 1 + 1 + 1/2! + 1/3! + 1/4! ≈ 2,708",
     "note": "Phần dư Lagrange: R₄ = e^c/5! với 0 < c < 1, nên sai số < 3/120 = 0,025. Muốn chính xác hơn thì lấy n lớn hơn."
    },
    {
     "t": "tip",
     "body": "Khai triển hàm hợp bằng cách <b>thay biến</b>: e<sup>2x</sup> = 1 + 2x + 2x² + (4/3)x³ + o(x³); e<sup>−x²/2</sup>: thay x bởi −x²/2.<br>sin x (hàm lẻ) chỉ có <mark>lũy thừa lẻ</mark>, cos x (hàm chẵn) chỉ có <mark>lũy thừa chẵn</mark>. Hệ quả: sin x − x ∼ −x³/6, ln(1 + x) − x ∼ −x²/2."
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Khai triển Maclaurin của e^(2x) đến x³ là",
     "o": [
      "1 + 2x + 2x² + (4/3)x³ + o(x³)",
      "1 + 2x + 4x² + 8x³ + o(x³)",
      "1 + 2x + x² + x³/3 + o(x³)",
      "1 + 2x + 2x² + 8x³ + o(x³)"
     ],
     "a": 0,
     "why": "Thay x bởi 2x: (2x)²/2 = 2x², (2x)³/6 = 4x³/3."
    },
    {
     "t": "mc",
     "q": "lim(x→0) (cos x − e^(−x²/2))/x⁴ bằng",
     "o": [
      "−1/12",
      "1/12",
      "0",
      "−1/8"
     ],
     "a": 0,
     "why": "Hệ số x⁴: 1/24 − 1/8 = −2/24 = −1/12."
    },
    {
     "t": "mc",
     "q": "Với f(x) = x²eˣ, f⁽⁵⁾(0) bằng",
     "o": [
      "20",
      "1/6",
      "120",
      "10"
     ],
     "a": 0,
     "why": "x²eˣ = x² + x³ + x⁴/2! + x⁵/3! + …; hệ số x⁵ là 1/6 nên f⁽⁵⁾(0) = 5!/6 = 20."
    },
    {
     "t": "mc",
     "q": "Với f(x) = sin x, f⁽⁷⁾(0) bằng",
     "o": [
      "−1",
      "1",
      "0",
      "1/7!"
     ],
     "a": 0,
     "why": "Hệ số của x⁷ trong khai triển sin x là −1/7! nên f⁽⁷⁾(0) = −1."
    },
    {
     "t": "mc",
     "q": "Khai triển √(1 + x) đến x² là",
     "o": [
      "1 + x/2 − x²/8 + o(x²)",
      "1 + x/2 + x²/8 + o(x²)",
      "1 + x/2 − x²/4 + o(x²)",
      "1 + x − x²/2 + o(x²)"
     ],
     "a": 0,
     "why": "α = 1/2: α(α − 1)/2! = (1/2)(−1/2)/2 = −1/8."
    },
    {
     "t": "tf",
     "q": "Khai triển Maclaurin của cos x chỉ chứa các lũy thừa chẵn của x.",
     "a": true,
     "why": "cos x là hàm chẵn: 1 − x²/2! + x⁴/4! − …"
    }
   ]
  },
  {
   "id": "g2l5",
   "icon": "♾️",
   "title": "Khử dạng vô định (L’Hôpital)",
   "cards": [
    {
     "t": "formula",
     "h": "Quy tắc L’Hospital",
     "eq": "Dạng 0/0 hoặc ∞/∞:  lim f(x)/g(x) = lim f′(x)/g′(x)  (nếu vế phải tồn tại, hữu hạn hoặc vô hạn)",
     "note": "Điều kiện: f, g khả vi gần a, g′(x) ≠ 0. Có thể áp dụng nhiều lần. Ví dụ lim(x→0) (x − sin x)/x³ = lim (1 − cos x)/(3x²) = lim (x²/2)/(3x²) = 1/6."
    },
    {
     "t": "table",
     "h": "Đưa các dạng vô định về 0/0, ∞/∞",
     "head": [
      "Dạng",
      "Cách biến đổi"
     ],
     "rows": [
      [
       "0·∞",
       "f·g = f/(1/g) hoặc g/(1/f)"
      ],
      [
       "∞ − ∞",
       "Quy đồng mẫu hoặc nhân liên hợp"
      ],
      [
       "1^∞, 0⁰, ∞⁰",
       "y = u^v ⇒ ln y = v·ln u (dạng 0·∞), rồi lim y = e^(lim ln y)"
      ]
     ]
    },
    {
     "t": "table",
     "h": "Kết quả đáng nhớ",
     "head": [
      "Giới hạn",
      "Giá trị"
     ],
     "rows": [
      [
       "lim(x→0⁺) x·ln x",
       "0"
      ],
      [
       "lim(x→0⁺) xˣ",
       "1"
      ],
      [
       "lim(x→+∞) (ln x)/x",
       "0"
      ],
      [
       "lim(x→+∞) xⁿ/eˣ",
       "0"
      ],
      [
       "lim(x→+∞) x^(1/x)",
       "1"
      ],
      [
       "lim(x→0) (1/sin²x − 1/x²)",
       "1/3"
      ]
     ]
    },
    {
     "t": "flow",
     "h": "Giải dạng mũ 1^∞, 0⁰, ∞⁰",
     "steps": [
      "Đặt y = u(x)^v(x)",
      "Lấy logarit: ln y = v·ln u",
      "Tính L = lim v·ln u (L’Hospital hoặc VCB tương đương)",
      "Kết luận lim y = e^L"
     ],
     "note": "Ví dụ lim(x→0) (cos x)^(1/x²): ln y = ln(cos x)/x² ∼ (cos x − 1)/x² → −1/2 nên giới hạn = e^(−1/2) = 1/√e."
    },
    {
     "t": "tip",
     "body": "L’Hospital <b>không</b> phải đạo hàm của thương: lấy f′ và g′ <mark>riêng từng hàm</mark>.<br>Chỉ dùng cho dạng 0/0, ∞/∞. Nếu lim f′/g′ không tồn tại thì chưa kết luận được: lim<sub>x→∞</sub> (x + sin x)/x = 1 dù (1 + cos x)/1 không có giới hạn.<br>Nên thay VCB tương đương trước để đỡ tính."
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "lim(x→0⁺) x·ln x bằng",
     "o": [
      "0",
      "−∞",
      "1",
      "−1"
     ],
     "a": 0,
     "why": "x ln x = ln x/(1/x), dạng ∞/∞: (1/x)/(−1/x²) = −x → 0."
    },
    {
     "t": "mc",
     "q": "lim(x→0) (1/x − 1/sin x) bằng",
     "o": [
      "0",
      "∞",
      "1/6",
      "1"
     ],
     "a": 0,
     "why": "Quy đồng: (sin x − x)/(x sin x) ∼ (−x³/6)/x² = −x/6 → 0."
    },
    {
     "t": "mc",
     "q": "lim(x→0) (cos x)^(1/x²) bằng",
     "o": [
      "e^(−1/2)",
      "1",
      "e^(1/2)",
      "0"
     ],
     "a": 0,
     "why": "ln y = ln(cos x)/x² ∼ (cos x − 1)/x² → −1/2."
    },
    {
     "t": "mc",
     "q": "lim(x→0) (eˣ − 1 − x)/x² bằng",
     "o": [
      "1/2",
      "1",
      "0",
      "∞"
     ],
     "a": 0,
     "why": "L’Hospital: (eˣ − 1)/(2x) → 1/2."
    },
    {
     "t": "tf",
     "q": "Quy tắc L’Hospital nói rằng lim f/g = lim (f/g)′.",
     "a": false,
     "why": "Phải lấy đạo hàm riêng tử và mẫu: lim f′/g′, không phải đạo hàm của thương."
    },
    {
     "t": "fill",
     "q": "Với dạng vô định 0⁰, ta đặt y = u^v rồi lấy ___ hai vế.",
     "o": [
      "logarit",
      "đạo hàm",
      "tích phân",
      "căn bậc hai"
     ],
     "a": 0
    }
   ]
  },
  {
   "id": "g2l7",
   "icon": "📊",
   "title": "Khảo sát hàm số và đường cong",
   "cards": [
    {
     "t": "grid",
     "h": "Đơn điệu và cực trị",
     "items": [
      [
       "⬆️",
       "Đơn điệu",
       "f′ ≥ 0 trên khoảng (= 0 tại hữu hạn điểm) ⇒ f tăng; f′ ≤ 0 ⇒ f giảm"
      ],
      [
       "📍",
       "Điểm tới hạn",
       "f′(c) = 0 hoặc f′(c) không tồn tại — ứng viên cực trị"
      ],
      [
       "🔀",
       "Điều kiện đủ 1",
       "f′ đổi dấu + → − qua c: cực đại; − → +: cực tiểu"
      ],
      [
       "2️⃣",
       "Điều kiện đủ 2",
       "f′(c) = 0 và f″(c) < 0: cực đại; f″(c) > 0: cực tiểu"
      ]
     ]
    },
    {
     "t": "text",
     "icon": "〽️",
     "h": "Lồi, lõm và điểm uốn",
     "body": "Theo giáo trình Giải tích I: f″ > 0 trên khoảng ⇒ đồ thị <b>lồi</b> (cong dạng ∪, nằm trên tiếp tuyến); f″ &lt; 0 ⇒ đồ thị <b>lõm</b> (dạng ∩). <i>Một số sách gọi ngược lại — hãy nhớ theo hình dạng và dấu f″.</i><br><b>Điểm uốn:</b> điểm mà khi đi qua đó f″ <mark>đổi dấu</mark> (đồ thị đổi chiều cong).<br>Ví dụ y = x³ − 3x²: y″ = 6x − 6 đổi dấu tại x = 1 ⇒ điểm uốn (1, −2)."
    },
    {
     "t": "formula",
     "h": "Tiệm cận",
     "eq": "Đứng x = a: f(x) → ∞ khi x → a ;  Ngang y = b: f(x) → b khi x → ±∞ ;  Xiên y = kx + m: k = lim f(x)/x, m = lim [f(x) − kx]",
     "note": "Ví dụ y = (x² + 1)/(x − 1) = x + 1 + 2/(x − 1): tiệm cận đứng x = 1, tiệm cận xiên y = x + 1."
    },
    {
     "t": "flow",
     "h": "Các bước khảo sát hàm số y = f(x)",
     "steps": [
      "Tìm tập xác định; xét tính chẵn lẻ, tuần hoàn",
      "Tính f′, xét chiều biến thiên và cực trị",
      "Tính f″, xét lồi lõm và điểm uốn",
      "Tìm các tiệm cận",
      "Lập bảng biến thiên",
      "Vẽ đồ thị (thêm vài điểm đặc biệt)"
     ]
    },
    {
     "t": "text",
     "icon": "🌀",
     "h": "Đường cong tham số và tọa độ cực (sơ lược)",
     "body": "<b>Tham số</b> x = x(t), y = y(t): khảo sát đồng thời x(t), y(t) theo t; hệ số góc tiếp tuyến y′ₓ = y′(t)/x′(t).<br><b>Tọa độ cực</b> r = r(φ): x = r cos φ, y = r sin φ.<br>Đường quen thuộc: r = a (đường tròn tâm O), r = aφ (xoắn ốc Archimedes), r = a(1 + cos φ) (đường hình tim – cardioid), <mark>r = 2a cos φ</mark> (đường tròn tâm (a, 0), bán kính a)."
    },
    {
     "t": "tip",
     "body": "GTLN, GTNN trên đoạn [a, b]: so sánh giá trị tại <b>các điểm tới hạn trong (a, b)</b> và <b>hai đầu mút</b>.<br>Bẫy: f′(c) = 0 chưa chắc là cực trị — y = x³ có y′(0) = 0 nhưng không có cực trị. Tổng quát: nếu đạo hàm khác 0 đầu tiên tại c có <mark>cấp chẵn</mark> thì c là cực trị (dương: cực tiểu), cấp lẻ thì không (y = x⁴ đạt cực tiểu tại 0)."
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Hàm y = x³ − 3x² đạt cực tiểu tại",
     "o": [
      "x = 2",
      "x = 0",
      "x = 1",
      "x = 3"
     ],
     "a": 0,
     "why": "y′ = 3x² − 6x = 0 ⇒ x = 0, x = 2; y″ = 6x − 6: y″(2) = 6 > 0 ⇒ cực tiểu, y″(0) = −6 < 0 ⇒ cực đại."
    },
    {
     "t": "mc",
     "q": "Điểm uốn của đồ thị y = x³ − 3x² là",
     "o": [
      "(1, −2)",
      "(0, 0)",
      "(2, −4)",
      "(1, 2)"
     ],
     "a": 0,
     "why": "y″ = 6x − 6 đổi dấu tại x = 1, y(1) = 1 − 3 = −2."
    },
    {
     "t": "mc",
     "q": "Tiệm cận xiên của y = (x² + 1)/(x − 1) là",
     "o": [
      "y = x + 1",
      "y = x",
      "y = x − 1",
      "y = 2x + 1"
     ],
     "a": 0,
     "why": "k = lim f/x = 1; m = lim (f − x) = lim (x + 1)/(x − 1) = 1."
    },
    {
     "t": "mc",
     "q": "Giá trị lớn nhất của f(x) = x³ − 3x trên [0, 2] là",
     "o": [
      "2",
      "−2",
      "0",
      "1"
     ],
     "a": 0,
     "why": "f′ = 3x² − 3 = 0 ⇒ x = 1 ∈ (0, 2): f(1) = −2; f(0) = 0; f(2) = 2. GTLN = 2, GTNN = −2."
    },
    {
     "t": "tf",
     "q": "Nếu f′(c) = 0 thì f đạt cực trị tại c.",
     "a": false,
     "why": "y = x³ có y′(0) = 0 nhưng y′ không đổi dấu qua 0 nên không có cực trị."
    },
    {
     "t": "order",
     "q": "Sắp xếp các bước khảo sát hàm số:",
     "items": [
      "Tìm tập xác định",
      "Xét chiều biến thiên và cực trị (dùng f′)",
      "Xét lồi lõm, điểm uốn (dùng f″) và tìm tiệm cận",
      "Lập bảng biến thiên và vẽ đồ thị"
     ]
    }
   ]
  }
 ],
 "subject": "gt1"
});
(window.BANK ||= {}).g3 = [
 {
  "q": "Hàm số khả vi tại x₀ thì chắc chắn",
  "o": [
   "liên tục tại x₀",
   "có đạo hàm cấp hai tại x₀",
   "đạt cực trị tại x₀",
   "đơn điệu quanh x₀"
  ],
  "a": 0,
  "why": "Khả vi ⇒ liên tục; các khẳng định còn lại đều có phản ví dụ."
 },
 {
  "q": "(arccos x)′ bằng",
  "o": [
   "−1/√(1 − x²)",
   "1/√(1 − x²)",
   "−1/(1 + x²)",
   "1/(1 − x²)"
  ],
  "a": 0,
  "why": "arccos x = π/2 − arcsin x nên đạo hàm là −1/√(1 − x²)."
 },
 {
  "q": "(log₂x)′ bằng",
  "o": [
   "1/(x·ln 2)",
   "ln 2 / x",
   "1/x",
   "x·ln 2"
  ],
  "a": 0,
  "why": "(logₐx)′ = 1/(x ln a)."
 },
 {
  "q": "Tiếp tuyến của y = eˣ tại x = 0 là",
  "o": [
   "y = x + 1",
   "y = x",
   "y = e·x",
   "y = 1"
  ],
  "a": 0,
  "why": "f(0) = 1, f′(0) = 1 ⇒ y = 1 + x."
 },
 {
  "q": "(1/(x + 1))⁽ⁿ⁾ bằng",
  "o": [
   "(−1)ⁿ·n!/(x + 1)ⁿ⁺¹",
   "n!/(x + 1)ⁿ⁺¹",
   "(−1)ⁿ/(x + 1)ⁿ⁺¹",
   "(−1)ⁿ·(n + 1)!/(x + 1)ⁿ"
  ],
  "a": 0,
  "why": "Mỗi lần đạo hàm nhân thêm −k và tăng số mũ mẫu lên 1."
 },
 {
  "q": "(sin x)⁽¹⁰⁰⁾ bằng",
  "o": [
   "sin x",
   "cos x",
   "−sin x",
   "−cos x"
  ],
  "a": 0,
  "why": "100 chia hết cho 4: sin(x + 50π) = sin x."
 },
 {
  "q": "Số c trong định lý Lagrange cho f(x) = x³ trên [0, 3] là",
  "o": [
   "√3",
   "3/2",
   "1",
   "√2"
  ],
  "a": 0,
  "why": "3c² = (27 − 0)/3 = 9 ⇒ c = √3 ∈ (0, 3)."
 },
 {
  "q": "lim(x→+∞) x²/eˣ bằng",
  "o": [
   "0",
   "∞",
   "1",
   "2"
  ],
  "a": 0,
  "why": "L’Hospital hai lần: 2x/eˣ → 2/eˣ → 0. Hàm mũ tăng nhanh hơn mọi đa thức."
 },
 {
  "q": "lim(x→0) (1/sin²x − 1/x²) bằng",
  "o": [
   "1/3",
   "0",
   "∞",
   "1/6"
  ],
  "a": 0,
  "why": "(x² − sin²x)/(x²sin²x); sin²x = x² − x⁴/3 + o(x⁴) ⇒ tử ∼ x⁴/3, mẫu ∼ x⁴."
 },
 {
  "q": "lim(x→0⁺) (sin x)^x bằng",
  "o": [
   "1",
   "0",
   "e",
   "∞"
  ],
  "a": 0,
  "why": "Dạng 0⁰: ln y = x·ln sin x ∼ x·ln x → 0 ⇒ y → e⁰ = 1."
 },
 {
  "q": "Hệ số của x³ trong khai triển Maclaurin của sin x là",
  "o": [
   "−1/6",
   "1/6",
   "1/3",
   "0"
  ],
  "a": 0,
  "why": "sin x = x − x³/3! + … = x − x³/6 + …"
 },
 {
  "q": "Khi x → 0, ln(1 + x) − x tương đương với",
  "o": [
   "−x²/2",
   "x²/2",
   "−x",
   "x³/3"
  ],
  "a": 0,
  "why": "ln(1 + x) = x − x²/2 + o(x²)."
 },
 {
  "q": "Hàm y = x⁴ tại x = 0",
  "o": [
   "Đạt cực tiểu",
   "Đạt cực đại",
   "Có điểm uốn",
   "Không có cực trị"
  ],
  "a": 0,
  "why": "y′ đổi dấu − → + qua 0; đạo hàm khác 0 đầu tiên là y⁽⁴⁾(0) = 24 > 0, cấp chẵn ⇒ cực tiểu. y″ = 12x² không đổi dấu nên không phải điểm uốn."
 },
 {
  "q": "Đường cong r = 2a·cos φ (a > 0) trong tọa độ cực là",
  "o": [
   "Đường tròn tâm (a, 0), bán kính a",
   "Đường cardioid",
   "Xoắn ốc Archimedes",
   "Đường tròn tâm O, bán kính 2a"
  ],
  "a": 0,
  "why": "r² = 2a·r cos φ ⇒ x² + y² = 2ax ⇒ (x − a)² + y² = a²."
 },
 {
  "q": "Cho x = t², y = t³. y″ₓₓ bằng",
  "o": [
   "3/(4t)",
   "3/2",
   "6t",
   "3t/2"
  ],
  "a": 0,
  "why": "y′ₓ = 3t/2; y″ₓₓ = (3t/2)′ₜ / x′(t) = (3/2)/(2t) = 3/(4t)."
 }
];
COURSE.units.push({
 "id": "g4",
 "title": "Chương 4",
 "name": "Tích phân",
 "icon": "∫",
 "color": "purple",
 "lessons": [
  {
   "id": "g3l4",
   "icon": "📏",
   "title": "Tích phân xác định",
   "cards": [
    {
     "t": "text",
     "icon": "💡",
     "h": "Tổng Riemann",
     "body": "Chia [a, b] bởi a = x₀ < x₁ < … < xₙ = b, chọn ξᵢ ∈ [xᵢ₋₁, xᵢ], lập tổng <b>σ = Σ f(ξᵢ)Δxᵢ</b>.<br>Nếu σ có giới hạn hữu hạn I khi max Δxᵢ → 0, không phụ thuộc cách chia và cách chọn ξᵢ, thì <mark>∫ₐᵇ f(x) dx = I</mark> và f khả tích trên [a, b].<br>Hàm liên tục, hoặc bị chặn với hữu hạn điểm gián đoạn, đều khả tích."
    },
    {
     "t": "grid",
     "h": "Tính chất",
     "items": [
      [
       "➕",
       "Tuyến tính",
       "∫(αf+βg) = α∫f + β∫g"
      ],
      [
       "✂️",
       "Cộng đoạn",
       "∫ₐᵇ = ∫ₐᶜ + ∫ᶜᵇ; ∫ₐᵃ = 0; ∫ᵇₐ = −∫ₐᵇ"
      ],
      [
       "⚖️",
       "Bảo toàn thứ tự",
       "f ≤ g trên [a,b] ⇒ ∫f ≤ ∫g; |∫f| ≤ ∫|f|"
      ],
      [
       "🪞",
       "Hàm lẻ / chẵn",
       "f lẻ: ∫₋ₐᵃ f = 0; f chẵn: ∫₋ₐᵃ f = 2∫₀ᵃ f"
      ]
     ]
    },
    {
     "t": "formula",
     "h": "Định lý giá trị trung bình",
     "eq": "∫ₐᵇ f(x) dx = f(c)·(b − a), c ∈ [a, b]",
     "note": "Áp dụng khi f liên tục trên [a, b]. Giá trị trung bình của f là (1/(b−a))∫ₐᵇ f dx. Ví dụ: trung bình của x² trên [0, 3] là (1/3)·9 = 3."
    },
    {
     "t": "formula",
     "h": "Hàm cận trên",
     "eq": "Φ(x) = ∫ₐˣ f(t) dt  ⇒  Φ′(x) = f(x)",
     "note": "f liên tục. Tổng quát: đạo hàm của ∫ từ u(x) đến v(x) của f(t) dt là f(v(x))·v′(x) − f(u(x))·u′(x). Ví dụ: (∫₀^(x²) sin t dt)′ = 2x·sin(x²)."
    },
    {
     "t": "formula",
     "h": "Công thức Newton – Leibniz",
     "eq": "∫ₐᵇ f(x) dx = F(b) − F(a)",
     "note": "F là một nguyên hàm của f liên tục trên [a, b]. Đổi biến trong tích phân xác định thì đổi cận luôn, không cần trả về biến cũ. Từng phần: ∫ₐᵇ u dv = [uv]ₐᵇ − ∫ₐᵇ v du."
    },
    {
     "t": "tip",
     "body": "Bẫy: với cận dưới là hàm, đạo hàm mang <b>dấu trừ</b>: (∫ₓ¹ e<sup>t²</sup> dt)′ = <mark>−e<sup>x²</sup></mark>. Còn khi gặp giới hạn dạng 0/0 chứa ∫₀ˣ, hãy dùng L’Hospital kết hợp công thức hàm cận trên."
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "∫₀^π sin x dx = ?",
     "o": [
      "2",
      "0",
      "1",
      "−2"
     ],
     "a": 0,
     "why": "[−cos x]₀^π = 1 − (−1) = 2."
    },
    {
     "t": "mc",
     "q": "d/dx ∫₀^(x²) sin t dt = ?",
     "o": [
      "2x·sin(x²)",
      "sin(x²)",
      "cos(x²)·2x",
      "−2x·sin(x²)"
     ],
     "a": 0,
     "why": "f(v(x))·v′(x) với v = x²."
    },
    {
     "t": "mc",
     "q": "∫₀¹ x eˣ dx = ?",
     "o": [
      "1",
      "e",
      "e − 1",
      "2e − 1"
     ],
     "a": 0,
     "why": "[(x − 1)eˣ]₀¹ = 0 − (−1) = 1."
    },
    {
     "t": "tf",
     "q": "∫₋₁¹ x³cos x dx = 0.",
     "a": true,
     "why": "x³cos x là hàm lẻ, cận đối xứng."
    },
    {
     "t": "mc",
     "q": "Giá trị trung bình của f(x) = x² trên [0, 3] là:",
     "o": [
      "3",
      "9",
      "1",
      "√3"
     ],
     "a": 0,
     "why": "(1/3)∫₀³ x² dx = (1/3)·9 = 3."
    },
    {
     "t": "mc",
     "q": "d/dx ∫ₓ¹ e^(t²) dt = ?",
     "o": [
      "−e^(x²)",
      "e^(x²)",
      "e − e^(x²)",
      "2x·e^(x²)"
     ],
     "a": 0,
     "why": "Biến x ở cận dưới nên có dấu trừ."
    }
   ]
  },
  {
   "id": "g3l1",
   "icon": "🧮",
   "title": "Nguyên hàm & bảng cơ bản",
   "cards": [
    {
     "t": "text",
     "icon": "💡",
     "h": "Nguyên hàm là gì?",
     "body": "F(x) là <b>nguyên hàm</b> của f(x) trên khoảng I nếu F′(x) = f(x) với mọi x ∈ I.<br>Mọi nguyên hàm của f đều có dạng <mark>F(x) + C</mark>. Tập hợp đó gọi là <b>tích phân bất định</b>, kí hiệu ∫ f(x) dx = F(x) + C.<br>Hàm liên tục trên I thì luôn có nguyên hàm trên I."
    },
    {
     "t": "grid",
     "h": "Tính chất cơ bản",
     "items": [
      [
       "➕",
       "Tuyến tính",
       "∫ (αf + βg) dx = α∫ f dx + β∫ g dx"
      ],
      [
       "🔁",
       "Đạo hàm của tích phân",
       "(∫ f dx)′ = f(x)"
      ],
      [
       "↩️",
       "Tích phân của vi phân",
       "∫ dF(x) = F(x) + C"
      ],
      [
       "⚠️",
       "Không có quy tắc tích",
       "∫ f·g dx ≠ ∫ f dx · ∫ g dx"
      ]
     ]
    },
    {
     "t": "table",
     "h": "Bảng nguyên hàm cơ bản (bỏ qua + C)",
     "head": [
      "f(x)",
      "∫ f(x) dx"
     ],
     "rows": [
      [
       "xᵅ (α ≠ −1)",
       "xᵅ⁺¹/(α+1)"
      ],
      [
       "1/x",
       "ln|x|"
      ],
      [
       "aˣ (0 < a ≠ 1)",
       "aˣ/ln a"
      ],
      [
       "eˣ",
       "eˣ"
      ],
      [
       "sin x",
       "−cos x"
      ],
      [
       "cos x",
       "sin x"
      ],
      [
       "1/cos²x",
       "tan x"
      ],
      [
       "1/sin²x",
       "−cot x"
      ],
      [
       "1/(1+x²)",
       "arctan x"
      ],
      [
       "1/√(1−x²)",
       "arcsin x"
      ],
      [
       "1/(a²+x²)",
       "(1/a)·arctan(x/a)"
      ],
      [
       "1/(x²−a²)",
       "(1/2a)·ln|(x−a)/(x+a)|"
      ],
      [
       "1/√(x²+k)",
       "ln|x + √(x²+k)|"
      ]
     ]
    },
    {
     "t": "formula",
     "h": "Mẹo đưa vào vi phân",
     "eq": "∫ f(ax+b) dx = (1/a)·F(ax+b) + C",
     "note": "Ví dụ: ∫ e³ˣ dx = e³ˣ/3 + C; ∫ cos(2x) dx = sin(2x)/2 + C."
    },
    {
     "t": "tip",
     "body": "Bẫy hay gặp: ∫ dx/x = ln<b>|x|</b> + C (có trị tuyệt đối), và ∫ tan x dx = <mark>−ln|cos x|</mark> + C (có dấu trừ). Luôn kiểm tra lại bằng cách lấy đạo hàm kết quả."
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "∫ (3x² + 2x) dx = ?",
     "o": [
      "x³ + x² + C",
      "6x + 2 + C",
      "x³ + 2x² + C",
      "3x³ + x² + C"
     ],
     "a": 0,
     "why": "∫ 3x² dx = x³, ∫ 2x dx = x²."
    },
    {
     "t": "mc",
     "q": "∫ dx/(4 + x²) = ?",
     "o": [
      "½·arctan(x/2) + C",
      "arctan(x/2) + C",
      "¼·arctan(x/4) + C",
      "½·ln(4+x²) + C"
     ],
     "a": 0,
     "why": "Công thức ∫ dx/(a²+x²) = (1/a)arctan(x/a) với a = 2."
    },
    {
     "t": "tf",
     "q": "∫ tan x dx = ln|cos x| + C.",
     "a": false,
     "why": "Đúng phải là −ln|cos x| + C, vì (ln|cos x|)′ = −tan x."
    },
    {
     "t": "fill",
     "q": "∫ 2ˣ dx = ___ + C.",
     "o": [
      "2ˣ/ln 2",
      "2ˣ·ln 2",
      "x·2ˣ⁻¹",
      "2ˣ⁺¹/(x+1)"
     ],
     "a": 0
    },
    {
     "t": "match",
     "q": "Ghép hàm với nguyên hàm:",
     "pairs": [
      [
       "1/cos²x",
       "tan x"
      ],
      [
       "1/√(1−x²)",
       "arcsin x"
      ],
      [
       "sin x",
       "−cos x"
      ],
      [
       "1/(1+x²)",
       "arctan x"
      ]
     ]
    },
    {
     "t": "mc",
     "q": "∫ e^(3x) dx = ?",
     "o": [
      "e^(3x)/3 + C",
      "3e^(3x) + C",
      "e^(3x) + C",
      "e^(3x+1)/(3x+1) + C"
     ],
     "a": 0,
     "why": "Dùng ∫ f(ax+b)dx = F(ax+b)/a."
    }
   ]
  },
  {
   "id": "g3l2",
   "icon": "🔄",
   "title": "Đổi biến & từng phần",
   "cards": [
    {
     "t": "formula",
     "h": "Đổi biến dạng 1 (đặt u = φ(x))",
     "eq": "∫ f(φ(x))·φ′(x) dx = ∫ f(u) du",
     "note": "Ví dụ: ∫ 2x/(x²+1) dx, đặt u = x²+1, du = 2x dx → ∫ du/u = ln(x²+1) + C."
    },
    {
     "t": "formula",
     "h": "Đổi biến dạng 2 (đặt x = φ(t))",
     "eq": "∫ f(x) dx = ∫ f(φ(t))·φ′(t) dt",
     "note": "φ đơn điệu, khả vi. Sau khi tính xong phải đổi lại về biến x qua t = φ⁻¹(x). Hay dùng cho căn: x = a·sin t, x = a·tan t."
    },
    {
     "t": "formula",
     "h": "Tích phân từng phần",
     "eq": "∫ u dv = u·v − ∫ v du",
     "note": "Ví dụ: ∫ x eˣ dx, đặt u = x, dv = eˣ dx → x eˣ − ∫ eˣ dx = (x − 1)eˣ + C."
    },
    {
     "t": "table",
     "h": "Chọn u và dv thế nào?",
     "head": [
      "Dạng",
      "Đặt u",
      "dv"
     ],
     "rows": [
      [
       "P(x)·eᵃˣ, P(x)·sin ax, P(x)·cos ax",
       "P(x)",
       "phần còn lại"
      ],
      [
       "P(x)·ln x",
       "ln x",
       "P(x) dx"
      ],
      [
       "P(x)·arctan x, P(x)·arcsin x",
       "arctan x / arcsin x",
       "P(x) dx"
      ],
      [
       "eᵃˣ·sin bx, eᵃˣ·cos bx",
       "tuỳ ý",
       "từng phần 2 lần, giải phương trình"
      ]
     ]
    },
    {
     "t": "tip",
     "body": "Thứ tự ưu tiên chọn <b>u</b>: <mark>Lô – Đa – Lượng – Mũ</mark> (logarit, đa thức, lượng giác, mũ). Hàm đứng trước được đặt là u. Ví dụ ∫ ln x dx: u = ln x, dv = dx → x ln x − x + C."
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "∫ x eˣ dx = ?",
     "o": [
      "(x − 1)eˣ + C",
      "(x + 1)eˣ + C",
      "x²eˣ/2 + C",
      "x eˣ + C"
     ],
     "a": 0,
     "why": "u = x, dv = eˣdx: x eˣ − eˣ + C."
    },
    {
     "t": "mc",
     "q": "∫ ln x dx = ?",
     "o": [
      "x ln x − x + C",
      "1/x + C",
      "x ln x + C",
      "(ln x)²/2 + C"
     ],
     "a": 0,
     "why": "u = ln x, dv = dx: x ln x − ∫ x·(1/x) dx."
    },
    {
     "t": "mc",
     "q": "∫ x cos x dx = ?",
     "o": [
      "x sin x + cos x + C",
      "x sin x − cos x + C",
      "−x sin x + cos x + C",
      "x²sin x/2 + C"
     ],
     "a": 0,
     "why": "u = x, dv = cos x dx: x sin x − ∫ sin x dx = x sin x + cos x."
    },
    {
     "t": "fill",
     "q": "Với ∫ x² ln x dx ta nên đặt u = ___.",
     "o": [
      "ln x",
      "x²",
      "x² ln x",
      "x"
     ],
     "a": 0
    },
    {
     "t": "mc",
     "q": "∫ x/(x²+1) dx = ?",
     "o": [
      "½·ln(x²+1) + C",
      "ln(x²+1) + C",
      "arctan x + C",
      "2·ln(x²+1) + C"
     ],
     "a": 0,
     "why": "u = x²+1, du = 2x dx → ½∫du/u."
    },
    {
     "t": "tf",
     "q": "Khi dùng đổi biến dạng x = φ(t) cho tích phân bất định, kết quả cuối phải đổi lại về biến x.",
     "a": true,
     "why": "Tích phân bất định là hàm của x nên phải thay t = φ⁻¹(x)."
    }
   ]
  },
  {
   "id": "g3l6",
   "icon": "📐",
   "title": "Ứng dụng tích phân",
   "cards": [
    {
     "t": "table",
     "h": "Diện tích hình phẳng",
     "head": [
      "Cách cho",
      "Công thức"
     ],
     "rows": [
      [
       "Giữa y = f(x), y = g(x), x ∈ [a, b]",
       "S = ∫ₐᵇ |f(x) − g(x)| dx"
      ],
      [
       "Tham số x = x(t), y = y(t), t ∈ [α, β]",
       "S = ∫ |y(t)·x′(t)| dt"
      ],
      [
       "Tọa độ cực r = r(φ), φ ∈ [α, β]",
       "S = ½∫ r²(φ) dφ"
      ]
     ]
    },
    {
     "t": "table",
     "h": "Độ dài cung",
     "head": [
      "Cách cho",
      "Công thức"
     ],
     "rows": [
      [
       "y = f(x), x ∈ [a, b]",
       "L = ∫ₐᵇ √(1 + f′²) dx"
      ],
      [
       "x = x(t), y = y(t)",
       "L = ∫ √(x′² + y′²) dt"
      ],
      [
       "r = r(φ)",
       "L = ∫ √(r² + r′²) dφ"
      ]
     ]
    },
    {
     "t": "table",
     "h": "Vật thể tròn xoay (f ≥ 0)",
     "head": [
      "Đại lượng",
      "Công thức"
     ],
     "rows": [
      [
       "Thể tích quay quanh Ox",
       "V = π∫ₐᵇ f²(x) dx"
      ],
      [
       "Thể tích quay quanh Oy (0 ≤ a < b)",
       "V = 2π∫ₐᵇ x·f(x) dx"
      ],
      [
       "Thể tích biết diện tích thiết diện S(x)",
       "V = ∫ₐᵇ S(x) dx"
      ],
      [
       "Diện tích mặt tròn xoay quanh Ox",
       "S = 2π∫ₐᵇ |f(x)|·√(1 + f′²) dx"
      ]
     ]
    },
    {
     "t": "formula",
     "h": "Ví dụ kiểm tra công thức",
     "eq": "V(cầu) = π∫₋ᴿᴿ (R² − x²) dx = 4πR³/3",
     "note": "Tương tự S(mặt cầu) = 2π∫₋ᴿᴿ √(R²−x²)·R/√(R²−x²) dx = 4πR². Đường tròn x = R cos t, y = R sin t có độ dài ∫₀^2π R dt = 2πR."
    },
    {
     "t": "grid",
     "h": "Kết quả hay dùng",
     "items": [
      [
       "🔵",
       "Hình tròn r = a",
       "S = ½∫₀^2π a² dφ = πa²"
      ],
      [
       "🥚",
       "Elip x²/a² + y²/b² ≤ 1",
       "S = πab"
      ],
      [
       "❤️",
       "Cardioid r = a(1 + cos φ)",
       "S = 3πa²/2"
      ],
      [
       "🟧",
       "Giữa y = x và y = x²",
       "S = 1/6"
      ]
     ]
    },
    {
     "t": "tip",
     "body": "Bẫy: thể tích quanh Ox là π∫ <b>f²</b> (bình phương!), còn diện tích mặt tròn xoay là 2π∫ f·<mark>√(1+f′²)</mark> chứ không phải 2π∫ f dx. Trong tọa độ cực đừng quên hệ số <b>½</b>."
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Diện tích giữa y = x và y = x² là:",
     "o": [
      "1/6",
      "1/2",
      "1/3",
      "5/6"
     ],
     "a": 0,
     "why": "∫₀¹ (x − x²) dx = 1/2 − 1/3."
    },
    {
     "t": "mc",
     "q": "Quay miền 0 ≤ y ≤ √x, 0 ≤ x ≤ 1 quanh Ox, thể tích là:",
     "o": [
      "π/2",
      "2π/3",
      "π",
      "π/3"
     ],
     "a": 0,
     "why": "π∫₀¹ x dx = π/2."
    },
    {
     "t": "mc",
     "q": "Diện tích miền giới hạn bởi đường cực r = a(1 + cos φ):",
     "o": [
      "3πa²/2",
      "πa²",
      "3πa²",
      "2πa²"
     ],
     "a": 0,
     "why": "½∫₀^2π a²(1 + cos φ)² dφ = ½a²(2π + π) = 3πa²/2."
    },
    {
     "t": "match",
     "q": "Ghép đại lượng với công thức:",
     "pairs": [
      [
       "Độ dài cung y = f(x)",
       "∫ √(1 + f′²) dx"
      ],
      [
       "Diện tích trong tọa độ cực",
       "½∫ r² dφ"
      ],
      [
       "Thể tích quanh Ox",
       "π∫ f² dx"
      ],
      [
       "Độ dài cung trong tọa độ cực",
       "∫ √(r² + r′²) dφ"
      ]
     ]
    },
    {
     "t": "tf",
     "q": "Diện tích mặt tròn xoay khi quay y = f(x) ≥ 0 quanh Ox là 2π∫ₐᵇ f(x) dx.",
     "a": false,
     "why": "Thiếu thừa số √(1 + f′²): S = 2π∫ f√(1 + f′²) dx."
    },
    {
     "t": "fill",
     "q": "Độ dài đường x = R cos t, y = R sin t, t ∈ [0, 2π] bằng ___.",
     "o": [
      "2πR",
      "πR²",
      "4πR",
      "πR"
     ],
     "a": 0
    }
   ]
  },
  {
   "id": "g4n1",
   "icon": "🏋️",
   "title": "Tính công",
   "cards": [
    {
     "t": "text",
     "icon": "💪",
     "h": "Từ lực không đổi đến lực biến thiên",
     "body": "Lực không đổi F tác dụng dọc quãng đường d: <b>W = F·d</b>. Đơn vị: <mark>1 J = 1 N·m</mark>.<br>Lực thay đổi F(x) khi vật đi từ x = a đến x = b: chia [a, b] thành n đoạn nhỏ dài Δx; trên mỗi đoạn lực gần như không đổi nên Wᵢ ≈ F(xᵢ*)·Δx.<br>Tổng Riemann ΣF(xᵢ*)Δx tiến tới tích phân khi n → ∞."
    },
    {
     "t": "formula",
     "h": "Công của lực biến thiên",
     "eq": "W = ∫ₐᵇ F(x) dx",
     "note": "Ví dụ F(x) = x² + 2x (N), vật đi từ x = 1 m đến x = 3 m: W = [x³/3 + x²]₁³ = 18 − 4/3 = 50/3 ≈ 16,67 J."
    },
    {
     "t": "text",
     "icon": "🌀",
     "h": "Định luật Hooke",
     "body": "Lực cần để giữ lò xo bị kéo giãn (hoặc nén) một đoạn x so với <b>chiều dài tự nhiên</b>: <mark>F(x) = kx</mark>, k (N/m) là độ cứng.<br>Công kéo lò xo từ độ giãn a đến độ giãn b:<br>W = ∫ₐᵇ kx dx = k(b² − a²)/2.<br>Từ trạng thái tự nhiên (a = 0) giãn thêm b: W = kb²/2."
    },
    {
     "t": "flow",
     "h": "Bài toán lò xo",
     "steps": [
      "Đổi mọi độ dài sang mét",
      "Tìm k từ dữ kiện: k = F/x",
      "Xác định cận theo độ giãn (chiều dài − chiều dài tự nhiên)",
      "Tính W = ∫ kx dx"
     ],
     "note": "Lò xo dài tự nhiên 10 cm; cần lực 40 N để giữ nó ở 15 cm (giãn 0,05 m) ⇒ k = 40/0,05 = 800 N/m. Công kéo từ 15 cm đến 18 cm: W = ∫ từ 0,05 đến 0,08 của 800x dx = 400(0,08² − 0,05²) = 400·0,0039 = 1,56 J."
    },
    {
     "t": "flow",
     "h": "Bơm chất lỏng ra khỏi bể: chia lát",
     "steps": [
      "Đặt trục x thẳng đứng, x là độ sâu tính từ miệng bể",
      "Cắt bể thành lát mỏng dày Δx ở độ sâu x, diện tích mặt cắt A(x)",
      "Trọng lượng lát: ρ·g·A(x)·Δx (ρ nước = 1000 kg/m³, g ≈ 9,8 m/s²)",
      "Lát phải nâng lên quãng đường x (tới miệng bể)",
      "Cộng lại: W = ∫ ρg·A(x)·x dx"
     ],
     "note": "Bể trụ bán kính 1 m, cao 2 m, đầy nước, bơm ra miệng bể: A(x) = π, W = ∫₀² 9800π·x dx = 9800π·2 = 19600π ≈ 61 575 J."
    },
    {
     "t": "tip",
     "body": "Bẫy đơn vị: k tính theo N/m nên độ giãn phải đổi ra <b>mét</b> (15 cm − 10 cm = 0,05 m).<br>Cận tích phân của bài lò xo là <mark>độ giãn</mark>, không phải chiều dài lò xo.<br>Bơm chất lỏng: mỗi lát đi một quãng đường khác nhau nên phải tích phân. Nếu bơm lên cao hơn miệng bể h mét thì quãng đường là <b>x + h</b>; nếu bể chỉ đầy một phần thì cận dưới là độ sâu của mặt nước."
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Lực F(x) = 3x² (N) đẩy vật từ x = 0 đến x = 2 m. Công thực hiện là",
     "o": [
      "8 J",
      "12 J",
      "4 J",
      "24 J"
     ],
     "a": 0,
     "why": "W = ∫₀² 3x² dx = [x³]₀² = 8 J."
    },
    {
     "t": "mc",
     "q": "Lò xo có k = 200 N/m. Công kéo giãn nó thêm 0,1 m từ chiều dài tự nhiên là",
     "o": [
      "1 J",
      "2 J",
      "20 J",
      "10 J"
     ],
     "a": 0,
     "why": "W = ∫₀^0,1 200x dx = 100·0,1² = 1 J."
    },
    {
     "t": "fill",
     "q": "Theo định luật Hooke, lực cần để giữ lò xo giãn một đoạn x là F = ___.",
     "o": [
      "kx",
      "kx²/2",
      "k/x",
      "x/k"
     ],
     "a": 0
    },
    {
     "t": "tf",
     "q": "Cần lực 30 N để giữ một lò xo giãn 0,1 m so với chiều dài tự nhiên thì độ cứng k = 300 N/m.",
     "a": true,
     "why": "k = F/x = 30/0,1 = 300 N/m."
    },
    {
     "t": "mc",
     "q": "Lò xo dài tự nhiên 20 cm; cần lực 25 N để giữ nó ở độ dài 30 cm. Công kéo nó từ 20 cm đến 25 cm là",
     "o": [
      "0,3125 J",
      "31,25 J",
      "0,625 J",
      "1,25 J"
     ],
     "a": 0,
     "why": "Giãn 0,1 m ứng với 25 N ⇒ k = 250 N/m. W = ∫₀^0,05 250x dx = 125·0,05² = 0,3125 J."
    },
    {
     "t": "order",
     "q": "Sắp xếp các bước tính công bơm nước ra khỏi bể:",
     "items": [
      "Đặt trục x thẳng đứng và cắt bể thành lát mỏng dày Δx",
      "Tính trọng lượng một lát: ρg·A(x)·Δx",
      "Nhân với quãng đường nâng lát đó lên miệng bể",
      "Cộng lại và lấy giới hạn thành W = ∫ ρg·A(x)·d(x) dx"
     ]
    },
    {
     "t": "mc",
     "q": "Bể trụ bán kính 1 m, cao 3 m, đầy nước (ρg = 9800 N/m³). Công bơm hết nước ra miệng bể là",
     "o": [
      "44100π J",
      "29400π J",
      "88200π J",
      "14700π J"
     ],
     "a": 0,
     "why": "W = ∫₀³ 9800π·x dx = 9800π·9/2 = 44100π J (≈ 138 544 J)."
    }
   ]
  },
  {
   "id": "g3l3",
   "icon": "🧩",
   "title": "Hữu tỉ, lượng giác, vô tỉ",
   "cards": [
    {
     "t": "flow",
     "h": "Tích phân hàm hữu tỉ P(x)/Q(x)",
     "steps": [
      "Nếu bậc P ≥ bậc Q: chia đa thức, tách phần nguyên",
      "Phân tích Q(x) thành tích (x − a)ᵏ và (x² + px + q)ᵐ với p² − 4q < 0",
      "Viết thành tổng phân thức đơn giản A/(x − a)ⁱ và (Mx + N)/(x² + px + q)ʲ",
      "Tìm hệ số bằng đồng nhất hoặc thay giá trị đặc biệt của x",
      "Tích phân từng phân thức đơn giản"
     ],
     "note": "Ví dụ: (x+3)/((x−1)(x+1)) = 2/(x−1) − 1/(x+1)."
    },
    {
     "t": "formula",
     "h": "Phép thế vạn năng t = tan(x/2)",
     "eq": "sin x = 2t/(1+t²),  cos x = (1−t²)/(1+t²),  dx = 2dt/(1+t²)",
     "note": "Luôn đưa ∫ R(sin x, cos x) dx về tích phân hữu tỉ theo t, nhưng thường cho bậc cao, chỉ dùng khi không có cách nhanh hơn."
    },
    {
     "t": "table",
     "h": "Các trường hợp đặc biệt R(sin x, cos x)",
     "head": [
      "Điều kiện",
      "Phép đặt"
     ],
     "rows": [
      [
       "R(−sin x, cos x) = −R(sin x, cos x)",
       "t = cos x"
      ],
      [
       "R(sin x, −cos x) = −R(sin x, cos x)",
       "t = sin x"
      ],
      [
       "R(−sin x, −cos x) = R(sin x, cos x)",
       "t = tan x"
      ],
      [
       "sinᵐx·cosⁿx, m, n chẵn ≥ 0",
       "hạ bậc: sin²x = (1 − cos 2x)/2"
      ]
     ]
    },
    {
     "t": "table",
     "h": "Hàm vô tỉ thường gặp",
     "head": [
      "Biểu thức",
      "Phép đặt"
     ],
     "rows": [
      [
       "√(a² − x²)",
       "x = a·sin t"
      ],
      [
       "√(a² + x²)",
       "x = a·tan t"
      ],
      [
       "√(x² − a²)",
       "x = a/cos t"
      ],
      [
       "ⁿ√((ax+b)/(cx+d))",
       "t = ⁿ√((ax+b)/(cx+d))"
      ],
      [
       "1/√(ax² + bx + c)",
       "đưa về chính tắc, dùng arcsin hoặc ln|x + √(x²+k)|"
      ]
     ]
    },
    {
     "t": "tip",
     "body": "Mẹo tìm hệ số nhanh (che phủ): với A/(x − a), che thừa số (x − a) ở mẫu rồi thay x = a. Ví dụ (x+3)/((x−1)(x+1)): A = (1+3)/(1+1) = <mark>2</mark>, B = (−1+3)/(−1−1) = <mark>−1</mark>."
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "∫ dx/(x(x+1)) = ?",
     "o": [
      "ln|x/(x+1)| + C",
      "ln|x(x+1)| + C",
      "ln|(x+1)/x| + C",
      "1/(x+1) + C"
     ],
     "a": 0,
     "why": "1/(x(x+1)) = 1/x − 1/(x+1)."
    },
    {
     "t": "mc",
     "q": "∫ dx/(x² − 1) = ?",
     "o": [
      "½·ln|(x−1)/(x+1)| + C",
      "½·ln|(x+1)/(x−1)| + C",
      "ln|x² − 1| + C",
      "arctan x + C"
     ],
     "a": 0,
     "why": "Công thức với a = 1: (1/2a)ln|(x−a)/(x+a)|."
    },
    {
     "t": "mc",
     "q": "Với t = tan(x/2), cos x bằng:",
     "o": [
      "(1 − t²)/(1 + t²)",
      "2t/(1 + t²)",
      "(1 + t²)/(1 − t²)",
      "2/(1 + t²)"
     ],
     "a": 0,
     "why": "Công thức thế vạn năng."
    },
    {
     "t": "mc",
     "q": "Tích phân ∫ sin³x·cos²x dx nên đặt:",
     "o": [
      "t = cos x",
      "t = sin x",
      "t = tan x",
      "t = tan(x/2)"
     ],
     "a": 0,
     "why": "Đổi sin x → −sin x làm hàm đổi dấu (sin mũ lẻ) → t = cos x."
    },
    {
     "t": "fill",
     "q": "Với √(4 − x²) ta đặt x = ___.",
     "o": [
      "2 sin t",
      "2 tan t",
      "2/cos t",
      "4 sin t"
     ],
     "a": 0
    },
    {
     "t": "tf",
     "q": "Với P/Q có bậc P ≥ bậc Q, phải chia đa thức trước khi phân tích phân thức đơn giản.",
     "a": true,
     "why": "Phân tích chỉ áp dụng cho phân thức thực sự (bậc tử < bậc mẫu)."
    }
   ]
  },
  {
   "id": "g3l5",
   "icon": "♾️",
   "title": "Tích phân suy rộng",
   "cards": [
    {
     "t": "text",
     "icon": "💡",
     "h": "Hai loại tích phân suy rộng",
     "body": "<b>Loại 1</b> (cận vô hạn): ∫ₐ<sup>+∞</sup> f dx = lim<sub>b→+∞</sub> ∫ₐᵇ f dx.<br><b>Loại 2</b> (f không bị chặn gần b): ∫ₐᵇ f dx = lim<sub>ε→0⁺</sub> ∫ₐ<sup>b−ε</sup> f dx.<br>Giới hạn tồn tại hữu hạn → <mark>hội tụ</mark>; ngược lại → <mark>phân kỳ</mark>. ∫₋∞^+∞ phải tách thành hai tích phân, cả hai cùng hội tụ."
    },
    {
     "t": "table",
     "h": "Tích phân mẫu",
     "head": [
      "Tích phân",
      "Hội tụ khi",
      "Phân kỳ khi"
     ],
     "rows": [
      [
       "∫₁^∞ dx/xᵅ",
       "α > 1 (giá trị 1/(α−1))",
       "α ≤ 1"
      ],
      [
       "∫₀¹ dx/xᵅ",
       "α < 1 (giá trị 1/(1−α))",
       "α ≥ 1"
      ],
      [
       "∫₀^∞ e^(−ax) dx, a > 0",
       "luôn hội tụ, bằng 1/a",
       "—"
      ]
     ]
    },
    {
     "t": "flow",
     "h": "Tiêu chuẩn so sánh (f, g ≥ 0)",
     "steps": [
      "So sánh: 0 ≤ f ≤ g. ∫g hội tụ ⇒ ∫f hội tụ; ∫f phân kỳ ⇒ ∫g phân kỳ",
      "So sánh giới hạn: lim f/g = k, 0 < k < ∞ ⇒ ∫f và ∫g cùng hội tụ hoặc cùng phân kỳ",
      "Thường chọn g = 1/xᵅ (loại 1 khi x → ∞) hoặc 1/(x − a)ᵅ (loại 2 gần điểm bất thường)",
      "Dùng tương đương: sin x ~ x, ln(1+x) ~ x, eˣ − 1 ~ x khi x → 0"
     ]
    },
    {
     "t": "text",
     "icon": "🎯",
     "h": "Hội tụ tuyệt đối",
     "body": "Nếu ∫|f| dx hội tụ thì ∫ f dx hội tụ, ta nói hội tụ <b>tuyệt đối</b>.<br>Ví dụ: |sin x/x²| ≤ 1/x² nên ∫₁^∞ sin x/x² dx hội tụ tuyệt đối.<br>Nếu ∫f hội tụ mà ∫|f| phân kỳ thì gọi là <b>bán hội tụ</b> (ví dụ ∫₁^∞ sin x/x dx)."
    },
    {
     "t": "tip",
     "body": "Nhớ “<mark>mũ lớn ở vô cùng, mũ nhỏ ở số 0</mark>”: ∫₁^∞ cần α > 1, ∫₀¹ cần α < 1. Riêng α = 1 thì <b>cả hai đều phân kỳ</b> (đều ra ln)."
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "∫₁^∞ dx/x² = ?",
     "o": [
      "1",
      "∞ (phân kỳ)",
      "½",
      "2"
     ],
     "a": 0,
     "why": "[−1/x]₁^∞ = 0 − (−1) = 1."
    },
    {
     "t": "mc",
     "q": "∫₀¹ dx/√x = ?",
     "o": [
      "2",
      "½",
      "phân kỳ",
      "1"
     ],
     "a": 0,
     "why": "[2√x]₀¹ = 2; α = ½ < 1 nên hội tụ."
    },
    {
     "t": "mc",
     "q": "∫₁^∞ dx/√(x + 1):",
     "o": [
      "Phân kỳ",
      "Hội tụ về 2",
      "Hội tụ về 1",
      "Hội tụ tuyệt đối"
     ],
     "a": 0,
     "why": "Tương đương 1/x^(1/2), α = ½ ≤ 1 nên phân kỳ."
    },
    {
     "t": "tf",
     "q": "∫₀¹ dx/sin x hội tụ.",
     "a": false,
     "why": "sin x ~ x khi x → 0⁺, so sánh với ∫₀¹ dx/x (α = 1) phân kỳ."
    },
    {
     "t": "match",
     "q": "Ghép tích phân với tính chất:",
     "pairs": [
      [
       "∫₁^∞ dx/x³",
       "Bằng ½"
      ],
      [
       "∫₁^∞ dx/x",
       "Phân kỳ"
      ],
      [
       "∫₀^∞ e^(−x) dx",
       "Bằng 1"
      ],
      [
       "∫₀¹ dx/x^(1/3)",
       "Bằng 3/2"
      ]
     ]
    },
    {
     "t": "mc",
     "q": "∫₁^∞ dx/(x² + x + 1):",
     "o": [
      "Hội tụ, so sánh với 1/x²",
      "Phân kỳ, so sánh với 1/x",
      "Phân kỳ vì mẫu không có nghiệm",
      "Không xét được"
     ],
     "a": 0,
     "why": "lim [1/(x²+x+1)]/(1/x²) = 1, α = 2 > 1."
    }
   ]
  }
 ],
 "subject": "gt1"
});
(window.BANK ||= {}).g4 = [
 {
  "q": "∫ cos(2x) dx = ?",
  "o": [
   "sin(2x)/2 + C",
   "2 sin(2x) + C",
   "−sin(2x)/2 + C",
   "sin(2x) + C"
  ],
  "a": 0,
  "why": "F(ax+b)/a với a = 2."
 },
 {
  "q": "∫ dx/√(1 − x²) = ?",
  "o": [
   "arcsin x + C",
   "arctan x + C",
   "ln|x + √(1 − x²)| + C",
   "−arccos x² + C"
  ],
  "a": 0,
  "why": "Bảng nguyên hàm cơ bản."
 },
 {
  "q": "∫ 2x/(x² + 1) dx = ?",
  "o": [
   "ln(x² + 1) + C",
   "arctan x + C",
   "½ln(x² + 1) + C",
   "2arctan x + C"
  ],
  "a": 0,
  "why": "Tử là đạo hàm của mẫu."
 },
 {
  "q": "∫₁ᵉ ln x dx = ?",
  "o": [
   "1",
   "e",
   "e − 1",
   "0"
  ],
  "a": 0,
  "why": "[x ln x − x]₁ᵉ = 0 − (−1) = 1."
 },
 {
  "q": "Phân tích (x + 3)/((x − 1)(x + 1)) = A/(x − 1) + B/(x + 1). Khi đó (A, B) =",
  "o": [
   "(2, −1)",
   "(1, 2)",
   "(−1, 2)",
   "(2, 1)"
  ],
  "a": 0,
  "why": "Che phủ: A = 4/2 = 2, B = 2/(−2) = −1."
 },
 {
  "q": "Tích phân ∫ dx/(sin²x + 2cos²x) nên đặt:",
  "o": [
   "t = tan x",
   "t = sin x",
   "t = cos x",
   "t = x/2"
  ],
  "a": 0,
  "why": "Hàm không đổi khi đổi dấu đồng thời sin x và cos x (và không đổi dấu khi đổi riêng từng cái) → t = tan x."
 },
 {
  "q": "∫ sin²x dx = ?",
  "o": [
   "x/2 − sin(2x)/4 + C",
   "sin³x/3 + C",
   "x/2 + sin(2x)/4 + C",
   "−cos²x + C"
  ],
  "a": 0,
  "why": "Hạ bậc sin²x = (1 − cos 2x)/2."
 },
 {
  "q": "∫₀¹ x² dx = ?",
  "o": [
   "1/3",
   "1/2",
   "1",
   "2/3"
  ],
  "a": 0,
  "why": "[x³/3]₀¹."
 },
 {
  "q": "Hàm Φ(x) = ∫₀ˣ f(t) dt với f liên tục có Φ′(x) bằng:",
  "o": [
   "f(x)",
   "f(x) − f(0)",
   "F(x)",
   "0"
  ],
  "a": 0,
  "why": "Định lý đạo hàm hàm cận trên."
 },
 {
  "q": "∫₀^∞ e^(−2x) dx = ?",
  "o": [
   "½",
   "2",
   "1",
   "Phân kỳ"
  ],
  "a": 0,
  "why": "∫₀^∞ e^(−ax) dx = 1/a."
 },
 {
  "q": "∫₀¹ dx/x² là:",
  "o": [
   "Phân kỳ",
   "Hội tụ về 1",
   "Hội tụ về −1",
   "Hội tụ về ½"
  ],
  "a": 0,
  "why": "Loại 2 với α = 2 ≥ 1."
 },
 {
  "q": "∫₀¹ dx/√(sin x):",
  "o": [
   "Hội tụ",
   "Phân kỳ",
   "Không xác định",
   "Bằng 0"
  ],
  "a": 0,
  "why": "√(sin x) ~ x^(1/2), α = ½ < 1."
 },
 {
  "q": "∫₁^∞ (sin x)/x² dx:",
  "o": [
   "Hội tụ tuyệt đối",
   "Phân kỳ",
   "Bán hội tụ",
   "Bằng 0"
  ],
  "a": 0,
  "why": "|sin x/x²| ≤ 1/x², ∫₁^∞ dx/x² hội tụ."
 },
 {
  "q": "Diện tích elip x²/a² + y²/b² ≤ 1 là:",
  "o": [
   "πab",
   "π(a + b)",
   "2πab",
   "πa²b"
  ],
  "a": 0,
  "why": "Tham số x = a cos t, y = b sin t: S = ab∫₀^2π sin²t dt = πab."
 },
 {
  "q": "Thể tích quay miền 0 ≤ y ≤ f(x), 0 ≤ a ≤ x ≤ b quanh Oy là:",
  "o": [
   "2π∫ₐᵇ x f(x) dx",
   "π∫ₐᵇ f²(x) dx",
   "π∫ₐᵇ x² dx",
   "2π∫ₐᵇ f(x) dx"
  ],
  "a": 0,
  "why": "Phương pháp vỏ trụ."
 }
];
COURSE.units.push({
 "id": "g5",
 "title": "Chương 5",
 "name": "Chuỗi",
 "icon": "Σ",
 "color": "teal",
 "lessons": [
  {
   "id": "g5n1",
   "icon": "➕",
   "title": "Đại cương về chuỗi số",
   "cards": [
    {
     "t": "text",
     "icon": "💡",
     "h": "Chuỗi số và tổng riêng",
     "body": "Cho dãy (uₙ). Biểu thức u₁ + u₂ + … + uₙ + … = Σuₙ gọi là <b>chuỗi số</b>, uₙ là <b>số hạng tổng quát</b>.<br><b>Tổng riêng</b> thứ n: Sₙ = u₁ + u₂ + … + uₙ.<br>Nếu lim Sₙ = S hữu hạn thì chuỗi <mark>hội tụ</mark>, có tổng S. Nếu Sₙ không có giới hạn hữu hạn thì chuỗi <mark>phân kỳ</mark>."
    },
    {
     "t": "formula",
     "h": "Chuỗi hình học",
     "eq": "Σ(n=0→∞) qⁿ = 1 + q + q² + … = 1/(1 − q)  khi |q| < 1",
     "note": "Sₙ = (1 − qⁿ⁺¹)/(1 − q). Khi |q| ≥ 1 chuỗi phân kỳ (qⁿ không dần tới 0). Tổng quát: tổng = số hạng đầu / (1 − công bội)."
    },
    {
     "t": "text",
     "icon": "🚦",
     "h": "Điều kiện cần để chuỗi hội tụ",
     "body": "Nếu Σuₙ hội tụ thì <b>uₙ → 0</b>.<br>Dùng theo chiều ngược: nếu uₙ <mark>không dần tới 0</mark> thì chuỗi <b>phân kỳ</b>. Ví dụ Σ n/(2n + 1) phân kỳ vì uₙ → 1/2.<br>Chiều thuận sai: <b>chuỗi điều hoà</b> Σ1/n có 1/n → 0 nhưng vẫn phân kỳ (S₂ₖ ≥ 1 + k/2 → ∞)."
    },
    {
     "t": "grid",
     "h": "Tính chất đơn giản",
     "items": [
      [
       "✂️",
       "Bỏ hữu hạn số hạng",
       "Thêm/bớt hữu hạn số hạng không làm thay đổi tính hội tụ (chỉ đổi tổng)"
      ],
      [
       "✖️",
       "Nhân hằng số",
       "Σc·uₙ = c·Σuₙ (c ≠ 0): cùng hội tụ hoặc cùng phân kỳ"
      ],
      [
       "➕",
       "Cộng hai chuỗi hội tụ",
       "Σ(uₙ + vₙ) = Σuₙ + Σvₙ"
      ],
      [
       "⚠️",
       "Hội tụ + phân kỳ",
       "Tổng của một chuỗi hội tụ và một chuỗi phân kỳ là chuỗi phân kỳ"
      ]
     ]
    },
    {
     "t": "formula",
     "h": "Chuỗi lồng (telescoping)",
     "eq": "Σ(n=1→∞) 1/(n(n + 1)) = Σ [1/n − 1/(n + 1)] = 1",
     "note": "Sₙ = 1 − 1/(n + 1) → 1. Cách làm: tách phân thức đơn giản để các số hạng triệt tiêu xen kẽ, tính Sₙ rồi qua giới hạn."
    },
    {
     "t": "tip",
     "body": "Bẫy kinh điển: <b>uₙ → 0 chưa đủ</b> để chuỗi hội tụ (nhớ chuỗi điều hoà Σ1/n).<br>Bẫy chỉ số: Σ(n=0→∞) qⁿ = 1/(1 − q) nhưng Σ(n=1→∞) qⁿ = <mark>q/(1 − q)</mark>. Mẹo: luôn lấy \"số hạng đầu tiên chia (1 − q)\"."
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Tổng Σ(n=0→∞) (1/3)ⁿ bằng",
     "o": [
      "3/2",
      "1/2",
      "3",
      "2/3"
     ],
     "a": 0,
     "why": "Chuỗi hình học với q = 1/3: tổng = 1/(1 − 1/3) = 3/2."
    },
    {
     "t": "mc",
     "q": "Tổng Σ(n=1→∞) (2/3)ⁿ bằng",
     "o": [
      "2",
      "3",
      "2/3",
      "1/3"
     ],
     "a": 0,
     "why": "Số hạng đầu là 2/3: tổng = (2/3)/(1 − 2/3) = 2."
    },
    {
     "t": "tf",
     "q": "Nếu uₙ → 0 thì chuỗi Σuₙ hội tụ.",
     "a": false,
     "why": "Đó chỉ là điều kiện cần. Chuỗi điều hoà Σ1/n có 1/n → 0 nhưng phân kỳ."
    },
    {
     "t": "mc",
     "q": "Chuỗi Σ n/(2n + 1)",
     "o": [
      "Phân kỳ vì uₙ → 1/2 ≠ 0",
      "Hội tụ về 1/2",
      "Hội tụ vì uₙ bị chặn",
      "Phân kỳ vì giống chuỗi điều hoà"
     ],
     "a": 0,
     "why": "uₙ = n/(2n + 1) → 1/2 ≠ 0 nên vi phạm điều kiện cần, chuỗi phân kỳ."
    },
    {
     "t": "fill",
     "q": "Chuỗi hình học Σqⁿ hội tụ khi và chỉ khi ___.",
     "o": [
      "|q| < 1",
      "|q| ≤ 1",
      "q < 1",
      "q > 0"
     ],
     "a": 0
    },
    {
     "t": "mc",
     "q": "Tổng Σ(n=1→∞) 1/((n + 1)(n + 2)) bằng",
     "o": [
      "1/2",
      "1",
      "1/3",
      "2"
     ],
     "a": 0,
     "why": "1/((n + 1)(n + 2)) = 1/(n + 1) − 1/(n + 2) ⇒ Sₙ = 1/2 − 1/(n + 2) → 1/2."
    },
    {
     "t": "match",
     "q": "Ghép chuỗi với kết luận:",
     "pairs": [
      [
       "Σ1/n",
       "Phân kỳ dù uₙ → 0"
      ],
      [
       "Σ(n=0→∞) (1/2)ⁿ",
       "Hội tụ, tổng = 2"
      ],
      [
       "Σ(−1)ⁿ",
       "Phân kỳ vì uₙ ↛ 0"
      ],
      [
       "Σ1/(n(n + 1))",
       "Hội tụ, tổng = 1"
      ]
     ]
    }
   ]
  },
  {
   "id": "g5n2",
   "icon": "⚖️",
   "title": "Chuỗi số dương",
   "cards": [
    {
     "t": "text",
     "icon": "📈",
     "h": "Chuỗi số dương và so sánh trực tiếp",
     "body": "Σuₙ với uₙ ≥ 0: dãy tổng riêng Sₙ <b>tăng</b>, nên chuỗi hội tụ ⇔ Sₙ <mark>bị chặn trên</mark>.<br><b>So sánh trực tiếp:</b> nếu 0 ≤ uₙ ≤ vₙ (từ một n nào đó) thì<br>• Σvₙ hội tụ ⇒ Σuₙ hội tụ;<br>• Σuₙ phân kỳ ⇒ Σvₙ phân kỳ.<br>\"Lớn hội tụ thì bé hội tụ, bé phân kỳ thì lớn phân kỳ\"."
    },
    {
     "t": "formula",
     "h": "So sánh giới hạn",
     "eq": "uₙ, vₙ > 0 và lim uₙ/vₙ = k, 0 < k < ∞ ⇒ Σuₙ, Σvₙ cùng hội tụ hoặc cùng phân kỳ",
     "note": "k = 0 và Σvₙ hội tụ ⇒ Σuₙ hội tụ; k = ∞ và Σvₙ phân kỳ ⇒ Σuₙ phân kỳ. Hay dùng: uₙ ∼ vₙ (VCB tương đương) thì hai chuỗi cùng tính chất, ví dụ sin(1/n²) ∼ 1/n² ⇒ hội tụ."
    },
    {
     "t": "table",
     "h": "Quy tắc D’Alembert và Cauchy",
     "head": [
      "Quy tắc",
      "Tính",
      "Kết luận"
     ],
     "rows": [
      [
       "D’Alembert",
       "D = lim uₙ₊₁/uₙ",
       "D < 1: hội tụ; D > 1: phân kỳ"
      ],
      [
       "Cauchy",
       "C = lim ⁿ√uₙ",
       "C < 1: hội tụ; C > 1: phân kỳ"
      ],
      [
       "Trường hợp = 1",
       "D = 1 hoặc C = 1",
       "Chưa kết luận, dùng cách khác"
      ]
     ]
    },
    {
     "t": "formula",
     "h": "Quy tắc tích phân và chuỗi Riemann",
     "eq": "Σ(n=1→∞) 1/nᵖ hội tụ ⇔ p > 1",
     "note": "Quy tắc tích phân: f(x) ≥ 0, liên tục, giảm trên [1, +∞) thì Σf(n) và ∫₁^∞ f(x)dx cùng hội tụ hoặc cùng phân kỳ. Với f = 1/xᵖ: ∫₁^∞ dx/xᵖ hội tụ ⇔ p > 1."
    },
    {
     "t": "flow",
     "h": "Chọn tiêu chuẩn phù hợp",
     "steps": [
      "Kiểm tra uₙ → 0; nếu không ⇒ phân kỳ ngay",
      "Có n!, aⁿ, nⁿ dạng tích ⇒ D’Alembert",
      "uₙ có dạng (…)ⁿ ⇒ Cauchy",
      "Phân thức của n, căn thức ⇒ so sánh với Σ1/nᵖ",
      "Có ln n kiểu 1/(n·lnᵖn) ⇒ quy tắc tích phân"
     ],
     "note": "Ví dụ uₙ = (n + 1)/(n³ + 2) ∼ 1/n² ⇒ hội tụ (bậc mẫu − bậc tử = 2 > 1)."
    },
    {
     "t": "tip",
     "body": "Mẹo nhanh với phân thức: <b>bậc mẫu − bậc tử = p</b>, chuỗi hội tụ ⇔ <mark>p > 1</mark>.<br>Bẫy: D’Alembert/Cauchy áp vào Σ1/nᵖ luôn cho <b>1</b> nên vô dụng với chuỗi kiểu phân thức.<br>Bẫy: Σ1/(n ln n) (n ≥ 2) <b>phân kỳ</b> (∫dx/(x ln x) = ln(ln x) → ∞), còn Σ1/(n ln²n) hội tụ."
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Chuỗi Σ1/n^(3/2)",
     "o": [
      "Hội tụ (chuỗi Riemann p = 3/2 > 1)",
      "Phân kỳ (giống chuỗi điều hoà)",
      "Phân kỳ vì uₙ ↛ 0",
      "Không xác định được"
     ],
     "a": 0,
     "why": "Chuỗi Riemann Σ1/nᵖ hội tụ ⇔ p > 1; ở đây p = 3/2."
    },
    {
     "t": "mc",
     "q": "Chuỗi Σ (n + 1)/(n³ + 2)",
     "o": [
      "Hội tụ, vì uₙ ∼ 1/n²",
      "Phân kỳ, vì uₙ ∼ 1/n",
      "Hội tụ, vì D’Alembert cho D = 0",
      "Phân kỳ, vì uₙ ↛ 0"
     ],
     "a": 0,
     "why": "uₙ/(1/n²) = n²(n + 1)/(n³ + 2) → 1, mà Σ1/n² hội tụ nên chuỗi hội tụ."
    },
    {
     "t": "mc",
     "q": "Với chuỗi Σ 2ⁿ/n!, giới hạn D’Alembert D = lim uₙ₊₁/uₙ bằng",
     "o": [
      "0 (chuỗi hội tụ)",
      "2 (chuỗi phân kỳ)",
      "1 (chưa kết luận)",
      "∞ (chuỗi phân kỳ)"
     ],
     "a": 0,
     "why": "uₙ₊₁/uₙ = 2ⁿ⁺¹/(n + 1)! · n!/2ⁿ = 2/(n + 1) → 0 < 1."
    },
    {
     "t": "mc",
     "q": "Với chuỗi Σ (n/(2n + 1))ⁿ, giới hạn Cauchy C = lim ⁿ√uₙ bằng",
     "o": [
      "1/2 (chuỗi hội tụ)",
      "1 (chưa kết luận)",
      "2 (chuỗi phân kỳ)",
      "0 (chuỗi hội tụ)"
     ],
     "a": 0,
     "why": "ⁿ√uₙ = n/(2n + 1) → 1/2 < 1 nên chuỗi hội tụ."
    },
    {
     "t": "tf",
     "q": "Chuỗi Σ1/√n hội tụ vì 1/√n → 0.",
     "a": false,
     "why": "Σ1/√n là chuỗi Riemann với p = 1/2 ≤ 1 nên phân kỳ. uₙ → 0 chỉ là điều kiện cần."
    },
    {
     "t": "fill",
     "q": "Chuỗi Σ(n=2→∞) 1/(n·ln n) ___.",
     "o": [
      "phân kỳ theo quy tắc tích phân",
      "hội tụ theo quy tắc tích phân",
      "hội tụ theo D’Alembert",
      "phân kỳ vì uₙ ↛ 0"
     ],
     "a": 0
    },
    {
     "t": "match",
     "q": "Ghép chuỗi với công cụ xét hội tụ thích hợp:",
     "pairs": [
      [
       "Σ n!/nⁿ",
       "D’Alembert (D = 1/e)"
      ],
      [
       "Σ ((n + 1)/(3n))ⁿ",
       "Cauchy (C = 1/3)"
      ],
      [
       "Σ 1/(n² + 1)",
       "So sánh với Σ1/n²"
      ],
      [
       "Σ 1/(n·ln²n)",
       "Quy tắc tích phân"
      ]
     ]
    }
   ]
  },
  {
   "id": "g5n3",
   "icon": "🔀",
   "title": "Chuỗi đan dấu, hội tụ tuyệt đối",
   "cards": [
    {
     "t": "text",
     "icon": "🛡️",
     "h": "Hội tụ tuyệt đối và bán hội tụ",
     "body": "Với chuỗi có dấu bất kỳ Σuₙ, xét chuỗi dương Σ|uₙ|.<br>• Σ|uₙ| hội tụ ⇒ Σuₙ <b>hội tụ tuyệt đối</b> (và do đó hội tụ).<br>• Σuₙ hội tụ nhưng Σ|uₙ| phân kỳ ⇒ Σuₙ <mark>bán hội tụ</mark>.<br>Ví dụ Σ sin n/n² hội tụ tuyệt đối vì |sin n/n²| ≤ 1/n²."
    },
    {
     "t": "formula",
     "h": "Định lý Leibniz (chuỗi đan dấu)",
     "eq": "Σ(−1)ⁿ⁻¹aₙ với aₙ ≥ 0, (aₙ) giảm, aₙ → 0 ⇒ chuỗi hội tụ, |S − Sₙ| ≤ aₙ₊₁",
     "note": "Ví dụ: 1 − 1/2 + 1/3 − 1/4 + … = ln 2 hội tụ, nhưng Σ1/n phân kỳ ⇒ bán hội tụ. Sai số khi cắt ở Sₙ không vượt quá số hạng bị bỏ đầu tiên."
    },
    {
     "t": "table",
     "h": "Chuỗi Σ(−1)ⁿ/nᵖ",
     "head": [
      "Điều kiện",
      "Kết luận",
      "Lý do"
     ],
     "rows": [
      [
       "p > 1",
       "Hội tụ tuyệt đối",
       "Σ1/nᵖ hội tụ"
      ],
      [
       "0 < p ≤ 1",
       "Bán hội tụ",
       "Leibniz hội tụ, Σ1/nᵖ phân kỳ"
      ],
      [
       "p ≤ 0",
       "Phân kỳ",
       "uₙ ↛ 0"
      ]
     ]
    },
    {
     "t": "grid",
     "h": "Tính chất",
     "items": [
      [
       "🔄",
       "Đổi thứ tự",
       "Chuỗi hội tụ tuyệt đối: đổi thứ tự số hạng, tổng không đổi"
      ],
      [
       "🎲",
       "Định lý Riemann",
       "Chuỗi bán hội tụ: sắp xếp lại có thể được tổng bất kỳ hoặc phân kỳ"
      ],
      [
       "✖️",
       "Nhân chuỗi",
       "Tích Cauchy của hai chuỗi hội tụ tuyệt đối hội tụ tuyệt đối, tổng = tích hai tổng"
      ],
      [
       "🚫",
       "D’Alembert/Cauchy > 1",
       "Nếu lim|uₙ₊₁/uₙ| > 1 hoặc lim ⁿ√|uₙ| > 1 thì |uₙ| ↛ 0 ⇒ Σuₙ phân kỳ"
      ]
     ]
    },
    {
     "t": "tip",
     "body": "Bẫy: Σ|uₙ| phân kỳ <b>chưa</b> suy ra Σuₙ phân kỳ (xem 1 − 1/2 + 1/3 − …). Ngoại lệ: nếu Σ|uₙ| phân kỳ do D’Alembert/Cauchy cho giới hạn > 1 thì Σuₙ cũng phân kỳ.<br>Bẫy: Leibniz chỉ là điều kiện <mark>đủ</mark>; nhớ kiểm tra đủ 3 ý: đan dấu, aₙ giảm, aₙ → 0."
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Chuỗi Σ(−1)ⁿ/n²",
     "o": [
      "Hội tụ tuyệt đối",
      "Bán hội tụ",
      "Phân kỳ",
      "Hội tụ nhưng không tuyệt đối"
     ],
     "a": 0,
     "why": "Σ|uₙ| = Σ1/n² hội tụ (p = 2 > 1)."
    },
    {
     "t": "mc",
     "q": "Chuỗi Σ(−1)ⁿ/√n",
     "o": [
      "Bán hội tụ",
      "Hội tụ tuyệt đối",
      "Phân kỳ",
      "Phân kỳ vì uₙ ↛ 0"
     ],
     "a": 0,
     "why": "1/√n giảm về 0 nên hội tụ theo Leibniz; nhưng Σ1/√n phân kỳ (p = 1/2)."
    },
    {
     "t": "mc",
     "q": "Chuỗi Σ(−1)ⁿ·n/(n + 1)",
     "o": [
      "Phân kỳ",
      "Bán hội tụ",
      "Hội tụ tuyệt đối",
      "Hội tụ theo Leibniz"
     ],
     "a": 0,
     "why": "|uₙ| = n/(n + 1) → 1 nên uₙ ↛ 0, vi phạm điều kiện cần."
    },
    {
     "t": "tf",
     "q": "Mọi chuỗi hội tụ đều hội tụ tuyệt đối.",
     "a": false,
     "why": "Chiều đúng là: hội tụ tuyệt đối ⇒ hội tụ. Phản ví dụ Σ(−1)ⁿ⁻¹/n hội tụ nhưng Σ1/n phân kỳ."
    },
    {
     "t": "mc",
     "q": "Xấp xỉ tổng S của Σ(−1)ⁿ⁻¹/n² bằng S₄ = 1 − 1/4 + 1/9 − 1/16. Theo Leibniz, sai số |S − S₄| không vượt quá",
     "o": [
      "1/25",
      "1/16",
      "1/36",
      "1/5"
     ],
     "a": 0,
     "why": "Sai số ≤ số hạng bị bỏ đầu tiên a₅ = 1/5² = 1/25."
    },
    {
     "t": "fill",
     "q": "Chuỗi Σ sin n / n² ___ vì |sin n / n²| ≤ 1/n².",
     "o": [
      "hội tụ tuyệt đối",
      "bán hội tụ",
      "phân kỳ",
      "hội tụ theo Leibniz"
     ],
     "a": 0
    },
    {
     "t": "order",
     "q": "Sắp xếp các bước xét chuỗi có dấu bất kỳ Σuₙ:",
     "items": [
      "Kiểm tra uₙ → 0; nếu không thì chuỗi phân kỳ",
      "Xét chuỗi dương Σ|uₙ| bằng các tiêu chuẩn so sánh, D’Alembert, Cauchy",
      "Nếu Σ|uₙ| hội tụ ⇒ kết luận hội tụ tuyệt đối",
      "Nếu Σ|uₙ| phân kỳ, thử Leibniz; hội tụ thì kết luận bán hội tụ"
     ]
    }
   ]
  },
  {
   "id": "g5n4",
   "icon": "🧵",
   "title": "Dãy hàm và chuỗi hàm",
   "cards": [
    {
     "t": "text",
     "icon": "📍",
     "h": "Hội tụ điểm và hội tụ đều",
     "body": "Dãy hàm (fₙ) <b>hội tụ điểm</b> tới f trên X nếu với mỗi x ∈ X: fₙ(x) → f(x) (N phụ thuộc cả ε và x).<br><b>Hội tụ đều</b> trên X nếu ∀ε > 0, ∃N: ∀n > N, <mark>∀x ∈ X</mark>: |fₙ(x) − f(x)| &lt; ε (N chỉ phụ thuộc ε).<br>Hội tụ đều ⇒ hội tụ điểm; chiều ngược lại sai."
    },
    {
     "t": "formula",
     "h": "Cách kiểm tra hội tụ đều",
     "eq": "fₙ ⇉ f trên X ⇔ Mₙ = sup(x∈X) |fₙ(x) − f(x)| → 0",
     "note": "Tiêu chuẩn Cauchy: fₙ hội tụ đều trên X ⇔ ∀ε > 0, ∃N: ∀m, n > N, ∀x ∈ X: |fₙ(x) − fₘ(x)| < ε. Tìm sup thường bằng cách khảo sát đạo hàm theo x."
    },
    {
     "t": "text",
     "icon": "🧪",
     "h": "Ví dụ fₙ(x) = xⁿ",
     "body": "Trên [0, 1]: fₙ(x) → f(x) = 0 với 0 ≤ x &lt; 1 và f(1) = 1. Các fₙ liên tục nhưng f <b>gián đoạn</b> tại x = 1 ⇒ hội tụ <mark>không đều</mark> trên [0, 1].<br>Trên [0, a] với 0 &lt; a &lt; 1: sup|xⁿ − 0| = aⁿ → 0 ⇒ hội tụ đều."
    },
    {
     "t": "grid",
     "h": "Tính chất của hội tụ đều",
     "items": [
      [
       "🔗",
       "Liên tục",
       "fₙ liên tục, fₙ ⇉ f ⇒ f liên tục"
      ],
      [
       "∫",
       "Tích phân",
       "fₙ liên tục, fₙ ⇉ f trên [a, b] ⇒ ∫ₐᵇ fₙ dx → ∫ₐᵇ f dx"
      ],
      [
       "📐",
       "Đạo hàm",
       "fₙ′ liên tục, fₙ′ ⇉ g và (fₙ(x₀)) hội tụ ⇒ f′ = g"
      ],
      [
       "🧮",
       "Chuỗi hàm",
       "Áp dụng cho dãy tổng riêng Sₙ(x): tổng liên tục, lấy tích phân/đạo hàm từng số hạng"
      ]
     ]
    },
    {
     "t": "formula",
     "h": "Chuỗi hàm và tiêu chuẩn Weierstrass",
     "eq": "|uₙ(x)| ≤ aₙ ∀x ∈ X và Σaₙ hội tụ ⇒ Σuₙ(x) hội tụ tuyệt đối và đều trên X",
     "note": "Miền hội tụ của Σuₙ(x) là tập các x để chuỗi số Σuₙ(x) hội tụ. Ví dụ Σ sin(nx)/n² hội tụ đều trên ℝ vì |sin(nx)/n²| ≤ 1/n². Đạo hàm từng số hạng cần Σuₙ′(x) hội tụ đều."
    },
    {
     "t": "tip",
     "body": "Bẫy: \"giới hạn của dãy hàm liên tục là hàm liên tục\" chỉ đúng khi hội tụ <b>đều</b>. Mẹo ngược: nếu giới hạn điểm gián đoạn mà các fₙ liên tục ⇒ chắc chắn <mark>không đều</mark>.<br>Weierstrass chỉ là điều kiện đủ; khi không tìm được aₙ thì quay về tính sup|Sₙ − S|."
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Giới hạn điểm của fₙ(x) = xⁿ trên [0, 1] là",
     "o": [
      "f(x) = 0 khi 0 ≤ x < 1, f(1) = 1",
      "f(x) = 0 trên [0, 1]",
      "f(x) = 1 trên [0, 1]",
      "f(x) = x trên [0, 1]"
     ],
     "a": 0,
     "why": "Với 0 ≤ x < 1 thì xⁿ → 0; tại x = 1 thì 1ⁿ = 1."
    },
    {
     "t": "tf",
     "q": "Dãy fₙ(x) = xⁿ hội tụ đều trên [0, 1].",
     "a": false,
     "why": "Các fₙ liên tục nhưng hàm giới hạn gián đoạn tại x = 1, nên hội tụ không đều. (sup trên [0, 1) của xⁿ bằng 1 với mọi n.)"
    },
    {
     "t": "mc",
     "q": "Cho fₙ(x) = nx·e^(−nx) trên [0, +∞). Giá trị Mₙ = sup|fₙ(x)| bằng",
     "o": [
      "1/e (nên hội tụ không đều về 0)",
      "1/n (nên hội tụ đều về 0)",
      "0 (nên hội tụ đều về 0)",
      "n (nên phân kỳ)"
     ],
     "a": 0,
     "why": "fₙ′ = n·e^(−nx)(1 − nx) = 0 tại x = 1/n, fₙ(1/n) = 1/e. fₙ → 0 điểm nhưng Mₙ = 1/e ↛ 0."
    },
    {
     "t": "mc",
     "q": "Miền hội tụ của chuỗi hàm Σ(n=1→∞) 1/nˣ là",
     "o": [
      "(1, +∞)",
      "[1, +∞)",
      "(0, +∞)",
      "ℝ"
     ],
     "a": 0,
     "why": "Với mỗi x cố định đây là chuỗi Riemann, hội tụ ⇔ x > 1."
    },
    {
     "t": "fill",
     "q": "Chuỗi Σ sin(nx)/n² hội tụ đều trên ℝ theo tiêu chuẩn ___ với aₙ = 1/n².",
     "o": [
      "Weierstrass",
      "D’Alembert",
      "Leibniz",
      "tích phân"
     ],
     "a": 0
    },
    {
     "t": "match",
     "q": "Ghép dãy hàm với kiểu hội tụ về giới hạn của nó:",
     "pairs": [
      [
       "xⁿ trên [0, 1/2]",
       "Đều, sup = (1/2)ⁿ → 0"
      ],
      [
       "xⁿ trên [0, 1]",
       "Không đều, giới hạn gián đoạn tại 1"
      ],
      [
       "sin(nx)/n trên ℝ",
       "Đều, sup = 1/n → 0"
      ],
      [
       "nx/(1 + n²x²) trên [0, 1]",
       "Không đều, sup = 1/2"
      ]
     ]
    },
    {
     "t": "tf",
     "q": "Nếu dãy hàm liên tục fₙ hội tụ đều tới f trên [a, b] thì f liên tục trên [a, b].",
     "a": true,
     "why": "Đây là tính chất cơ bản của hội tụ đều: giới hạn đều của dãy hàm liên tục là hàm liên tục."
    }
   ]
  },
  {
   "id": "g5n5",
   "icon": "🎯",
   "title": "Chuỗi luỹ thừa",
   "cards": [
    {
     "t": "formula",
     "h": "Chuỗi luỹ thừa và bán kính hội tụ",
     "eq": "Σ(n=0→∞) aₙxⁿ hội tụ tuyệt đối khi |x| < R, phân kỳ khi |x| > R",
     "note": "Định lý Abel: nếu chuỗi hội tụ tại x₀ ≠ 0 thì hội tụ tuyệt đối với mọi |x| < |x₀|. Từ đó tồn tại R ∈ [0, +∞] gọi là bán kính hội tụ; (−R, R) là khoảng hội tụ."
    },
    {
     "t": "formula",
     "h": "Quy tắc tìm R",
     "eq": "ρ = lim |aₙ₊₁/aₙ|  hoặc  ρ = lim ⁿ√|aₙ|  ⇒  R = 1/ρ",
     "note": "ρ = 0 ⇒ R = +∞; ρ = +∞ ⇒ R = 0. Với chuỗi Σaₙ(x − x₀)ⁿ, khoảng hội tụ là (x₀ − R, x₀ + R). Chuỗi chỉ chứa x²ⁿ: đặt t = x² hoặc dùng D’Alembert trực tiếp cho |uₙ(x)|."
    },
    {
     "t": "flow",
     "h": "Tìm miền hội tụ",
     "steps": [
      "Tính ρ theo D’Alembert hoặc Cauchy, suy ra R",
      "Viết khoảng hội tụ (x₀ − R, x₀ + R)",
      "Thay x = x₀ ± R, xét riêng hai chuỗi số ở đầu mút",
      "Kết luận miền hội tụ (có thể là khoảng mở, đóng hoặc nửa mở)"
     ],
     "note": "Ví dụ Σxⁿ/n: R = 1; x = 1 cho Σ1/n phân kỳ; x = −1 cho Σ(−1)ⁿ/n hội tụ ⇒ miền hội tụ [−1, 1)."
    },
    {
     "t": "grid",
     "h": "Tính chất của tổng chuỗi luỹ thừa",
     "items": [
      [
       "🧷",
       "Hội tụ đều",
       "Hội tụ đều trên mọi đoạn [−r, r] ⊂ (−R, R)"
      ],
      [
       "🔗",
       "Liên tục",
       "Tổng S(x) liên tục trên miền hội tụ"
      ],
      [
       "📐",
       "Đạo hàm từng số hạng",
       "S′(x) = Σ n·aₙxⁿ⁻¹ trong (−R, R), bán kính vẫn là R"
      ],
      [
       "∫",
       "Tích phân từng số hạng",
       "∫₀ˣ S(t)dt = Σ aₙxⁿ⁺¹/(n + 1), bán kính vẫn là R"
      ]
     ]
    },
    {
     "t": "table",
     "h": "Khai triển Maclaurin cơ bản",
     "head": [
      "Hàm",
      "Chuỗi",
      "Miền"
     ],
     "rows": [
      [
       "eˣ",
       "Σ xⁿ/n! = 1 + x + x²/2! + …",
       "ℝ"
      ],
      [
       "sin x",
       "Σ (−1)ⁿx²ⁿ⁺¹/(2n + 1)! = x − x³/3! + …",
       "ℝ"
      ],
      [
       "cos x",
       "Σ (−1)ⁿx²ⁿ/(2n)! = 1 − x²/2! + …",
       "ℝ"
      ],
      [
       "ln(1 + x)",
       "Σ(n≥1) (−1)ⁿ⁻¹xⁿ/n = x − x²/2 + …",
       "(−1, 1]"
      ],
      [
       "(1 + x)^α",
       "1 + αx + α(α − 1)x²/2! + …",
       "|x| < 1 (α ∉ ℕ)"
      ],
      [
       "1/(1 − x)",
       "Σ xⁿ = 1 + x + x² + …",
       "(−1, 1)"
      ]
     ]
    },
    {
     "t": "tip",
     "body": "Bẫy: đạo hàm/tích phân từng số hạng giữ nguyên <b>R</b> nhưng tính hội tụ tại <mark>đầu mút có thể thay đổi</mark>, phải xét lại.<br>Ứng dụng tính gần đúng: ∫₀¹ e^(−x²)dx = Σ(−1)ⁿ/(n!(2n + 1)) = 1 − 1/3 + 1/10 − 1/42 + … ≈ 0,743, sai số &lt; 1/216 (Leibniz). Mẹo: tích phân từng số hạng chuỗi của 1/(1 + x) ra ln(1 + x), của 1/(1 + x²) ra arctan x."
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Bán kính hội tụ của Σ xⁿ/(n·3ⁿ) là",
     "o": [
      "3",
      "1/3",
      "1",
      "+∞"
     ],
     "a": 0,
     "why": "|aₙ₊₁/aₙ| = n·3ⁿ/((n + 1)·3ⁿ⁺¹) → 1/3 = ρ ⇒ R = 3."
    },
    {
     "t": "mc",
     "q": "Bán kính hội tụ của Σ n!·xⁿ là",
     "o": [
      "0",
      "1",
      "+∞",
      "1/e"
     ],
     "a": 0,
     "why": "|aₙ₊₁/aₙ| = n + 1 → +∞ ⇒ R = 0, chuỗi chỉ hội tụ tại x = 0."
    },
    {
     "t": "mc",
     "q": "Miền hội tụ của Σ(n=1→∞) xⁿ/n là",
     "o": [
      "[−1, 1)",
      "(−1, 1)",
      "[−1, 1]",
      "(−1, 1]"
     ],
     "a": 0,
     "why": "R = 1. x = 1: Σ1/n phân kỳ; x = −1: Σ(−1)ⁿ/n hội tụ theo Leibniz."
    },
    {
     "t": "mc",
     "q": "Miền hội tụ của Σ(n=1→∞) (x − 2)ⁿ/n² là",
     "o": [
      "[1, 3]",
      "(1, 3)",
      "[1, 3)",
      "[−1, 1]"
     ],
     "a": 0,
     "why": "R = 1, tâm x₀ = 2. Tại x = 3: Σ1/n² hội tụ; tại x = 1: Σ(−1)ⁿ/n² hội tụ tuyệt đối."
    },
    {
     "t": "fill",
     "q": "Trong khai triển Maclaurin của cos x, hệ số của x⁴ là ___.",
     "o": [
      "1/24",
      "−1/24",
      "1/12",
      "−1/2"
     ],
     "a": 0
    },
    {
     "t": "tf",
     "q": "Nếu Σaₙxⁿ có bán kính hội tụ R = 2 thì chuỗi đạo hàm Σ n·aₙxⁿ⁻¹ cũng có bán kính hội tụ R = 2.",
     "a": true,
     "why": "Đạo hàm hoặc tích phân từng số hạng không làm thay đổi bán kính hội tụ (chỉ có thể đổi tính hội tụ tại đầu mút)."
    },
    {
     "t": "match",
     "q": "Ghép hàm với khai triển Maclaurin:",
     "pairs": [
      [
       "eˣ",
       "1 + x + x²/2! + x³/3! + …"
      ],
      [
       "ln(1 + x)",
       "x − x²/2 + x³/3 − …"
      ],
      [
       "1/(1 − x)",
       "1 + x + x² + x³ + …"
      ],
      [
       "sin x",
       "x − x³/3! + x⁵/5! − …"
      ]
     ]
    }
   ]
  },
  {
   "id": "g5n6",
   "icon": "🌊",
   "title": "Chuỗi Fourier",
   "cards": [
    {
     "t": "text",
     "icon": "🎼",
     "h": "Hệ lượng giác trực giao",
     "body": "Hệ {1, cos x, sin x, cos 2x, sin 2x, …} <b>trực giao</b> trên [−π, π]: tích phân trên [−π, π] của tích hai hàm khác nhau trong hệ bằng 0.<br>Ngoài ra ∫ cos²nx dx = ∫ sin²nx dx = <mark>π</mark> (n ≥ 1) và ∫ 1 dx = 2π (tích phân trên [−π, π]).<br>Nhờ đó tính được các hệ số của khai triển."
    },
    {
     "t": "formula",
     "h": "Chuỗi Fourier của hàm chu kỳ 2π",
     "eq": "f(x) ~ a₀/2 + Σ(n=1→∞) (aₙ cos nx + bₙ sin nx)",
     "note": "a₀ = (1/π)∫₋π^π f(x)dx;  aₙ = (1/π)∫₋π^π f(x)cos nx dx;  bₙ = (1/π)∫₋π^π f(x)sin nx dx. Có thể lấy tích phân trên mọi đoạn độ dài 2π."
    },
    {
     "t": "text",
     "icon": "⚖️",
     "h": "Định lý Dirichlet",
     "body": "Nếu f tuần hoàn chu kỳ 2π, <b>đơn điệu từng khúc và bị chặn</b> trên [−π, π] (chỉ có hữu hạn điểm gián đoạn loại 1) thì chuỗi Fourier của f hội tụ tại mọi x và<br>tổng S(x) = <mark>[f(x⁺) + f(x⁻)]/2</mark>.<br>Tại điểm f liên tục: S(x) = f(x). Tại điểm gián đoạn: trung bình cộng hai giới hạn một phía."
    },
    {
     "t": "table",
     "h": "Hàm chẵn, hàm lẻ",
     "head": [
      "Loại hàm",
      "Hệ số",
      "Dạng chuỗi"
     ],
     "rows": [
      [
       "f chẵn",
       "bₙ = 0; aₙ = (2/π)∫₀^π f(x)cos nx dx",
       "Chuỗi cosin"
      ],
      [
       "f lẻ",
       "a₀ = aₙ = 0; bₙ = (2/π)∫₀^π f(x)sin nx dx",
       "Chuỗi sin"
      ]
     ]
    },
    {
     "t": "formula",
     "h": "Chu kỳ 2l và khai triển trên một đoạn",
     "eq": "f(x) ~ a₀/2 + Σ [aₙ cos(nπx/l) + bₙ sin(nπx/l)],  aₙ = (1/l)∫₋ₗˡ f(x)cos(nπx/l)dx,  bₙ = (1/l)∫₋ₗˡ f(x)sin(nπx/l)dx",
     "note": "Hàm f cho trên [0, l]: thác triển chẵn sang [−l, 0] ⇒ chuỗi cosin; thác triển lẻ ⇒ chuỗi sin. Hàm cho trên đoạn [a, b] bất kỳ: thác triển tuần hoàn với chu kỳ b − a."
    },
    {
     "t": "tip",
     "body": "Ví dụ mẫu: f(x) = x trên (−π, π) là hàm lẻ, bₙ = 2(−1)ⁿ⁺¹/n ⇒ x = 2(sin x − sin 2x/2 + sin 3x/3 − …).<br>Thay x = π/2: <b>1 − 1/3 + 1/5 − … = π/4</b>. Tại x = π chuỗi có tổng <mark>0</mark> = [π + (−π)]/2, không phải π.<br>Bẫy: quên chia 2 ở số hạng a₀/2; quên rằng tại điểm gián đoạn phải lấy trung bình cộng."
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Khai triển f(x) = x trên (−π, π) thành chuỗi Fourier. Hệ số b₂ bằng",
     "o": [
      "−1",
      "1",
      "2",
      "−1/2"
     ],
     "a": 0,
     "why": "bₙ = (2/π)∫₀^π x sin nx dx = 2(−1)ⁿ⁺¹/n ⇒ b₂ = 2·(−1)/2 = −1."
    },
    {
     "t": "mc",
     "q": "Khai triển f(x) = x² trên [−π, π]. Hệ số aₙ (n ≥ 1) bằng",
     "o": [
      "4(−1)ⁿ/n²",
      "2(−1)ⁿ/n²",
      "4/n²",
      "(−1)ⁿ⁺¹·4/n"
     ],
     "a": 0,
     "why": "aₙ = (2/π)∫₀^π x² cos nx dx = 4(−1)ⁿ/n² (tích phân từng phần hai lần); còn a₀ = 2π²/3."
    },
    {
     "t": "mc",
     "q": "f(x) = −1 trên (−π, 0), f(x) = 1 trên (0, π), chu kỳ 2π. Hệ số b₁ bằng",
     "o": [
      "4/π",
      "2/π",
      "1",
      "0"
     ],
     "a": 0,
     "why": "f lẻ: bₙ = (2/π)∫₀^π sin nx dx = 2(1 − (−1)ⁿ)/(nπ) ⇒ b₁ = 4/π."
    },
    {
     "t": "tf",
     "q": "Chuỗi Fourier của một hàm lẻ chu kỳ 2π chỉ chứa các số hạng sin.",
     "a": true,
     "why": "f lẻ ⇒ f(x)cos nx lẻ ⇒ a₀ = aₙ = 0, chỉ còn bₙ sin nx."
    },
    {
     "t": "mc",
     "q": "Chuỗi Fourier của f(x) = x trên (−π, π) (thác triển tuần hoàn 2π) tại x = π có tổng bằng",
     "o": [
      "0",
      "π",
      "−π",
      "π/2"
     ],
     "a": 0,
     "why": "Định lý Dirichlet: S(π) = [f(π⁻) + f(π⁺)]/2 = [π + (−π)]/2 = 0."
    },
    {
     "t": "fill",
     "q": "Để khai triển hàm f cho trên [0, π] thành chuỗi chỉ chứa cosin, ta thác triển f thành hàm ___ trên [−π, π].",
     "o": [
      "chẵn",
      "lẻ",
      "tuần hoàn chu kỳ π",
      "hằng"
     ],
     "a": 0
    },
    {
     "t": "match",
     "q": "Ghép hàm trên [−π, π] với đặc điểm chuỗi Fourier:",
     "pairs": [
      [
       "f(x) = x",
       "Chuỗi sin, bₙ = 2(−1)ⁿ⁺¹/n"
      ],
      [
       "f(x) = x²",
       "Chuỗi cosin, a₀ = 2π²/3"
      ],
      [
       "f(x) = |x|",
       "Chuỗi cosin, a₀ = π"
      ],
      [
       "f(x) = sin 3x",
       "Chỉ có b₃ = 1"
      ]
     ]
    }
   ]
  }
 ],
 "subject": "gt1"
});
(window.BANK ||= {}).g5 = [
 {
  "q": "Tổng Σ(n=0→∞) (−1/2)ⁿ bằng",
  "o": [
   "2/3",
   "2",
   "1/2",
   "−2"
  ],
  "a": 0,
  "why": "Chuỗi hình học q = −1/2: tổng = 1/(1 + 1/2) = 2/3."
 },
 {
  "q": "Tổng Σ(n=1→∞) 3/4ⁿ bằng",
  "o": [
   "1",
   "3/4",
   "4",
   "3"
  ],
  "a": 0,
  "why": "Số hạng đầu 3/4, công bội 1/4: tổng = (3/4)/(3/4) = 1."
 },
 {
  "q": "Chuỗi nào sau đây hội tụ?",
  "o": [
   "Σ1/n²",
   "Σ1/n",
   "Σ1/√n",
   "Σ1/ln n (n ≥ 2)"
  ],
  "a": 0,
  "why": "Chuỗi Riemann p = 2 > 1. Σ1/ln n phân kỳ vì 1/ln n > 1/n."
 },
 {
  "q": "Chuỗi Σ nⁿ/n!",
  "o": [
   "Phân kỳ vì D = e > 1",
   "Hội tụ vì D = 1/e < 1",
   "Hội tụ vì D = 0",
   "Chưa kết luận được vì D = 1"
  ],
  "a": 0,
  "why": "uₙ₊₁/uₙ = (n + 1)ⁿ/nⁿ = (1 + 1/n)ⁿ → e > 1."
 },
 {
  "q": "Chuỗi Σ(n=2→∞) (−1)ⁿ/ln n",
  "o": [
   "Bán hội tụ",
   "Hội tụ tuyệt đối",
   "Phân kỳ",
   "Phân kỳ vì uₙ ↛ 0"
  ],
  "a": 0,
  "why": "1/ln n giảm về 0 ⇒ hội tụ (Leibniz); 1/ln n > 1/n nên Σ1/ln n phân kỳ."
 },
 {
  "q": "Bán kính hội tụ của Σ 2ⁿxⁿ/n² là",
  "o": [
   "1/2",
   "2",
   "1",
   "1/4"
  ],
  "a": 0,
  "why": "ρ = lim ⁿ√(2ⁿ/n²) = 2 ⇒ R = 1/2."
 },
 {
  "q": "Bán kính hội tụ của Σ xⁿ/nⁿ là",
  "o": [
   "+∞",
   "1",
   "e",
   "0"
  ],
  "a": 0,
  "why": "ⁿ√(1/nⁿ) = 1/n → 0 ⇒ R = +∞."
 },
 {
  "q": "Khai triển Maclaurin của 1/(1 + x²) là",
  "o": [
   "Σ(−1)ⁿx²ⁿ, |x| < 1",
   "Σx²ⁿ, |x| < 1",
   "Σ(−1)ⁿx²ⁿ/n!, x ∈ ℝ",
   "Σ(−1)ⁿxⁿ, |x| < 1"
  ],
  "a": 0,
  "why": "Thay x bởi −x² trong 1/(1 − x) = Σxⁿ."
 },
 {
  "q": "Tích phân từng số hạng của 1/(1 + t²) trên [0, x] cho khai triển",
  "o": [
   "arctan x = Σ(−1)ⁿx²ⁿ⁺¹/(2n + 1)",
   "ln(1 + x²) = Σ(−1)ⁿx²ⁿ⁺¹/(2n + 1)",
   "arcsin x = Σx²ⁿ⁺¹/(2n + 1)",
   "arctan x = Σx²ⁿ⁺¹/(2n + 1)!"
  ],
  "a": 0,
  "why": "∫₀ˣ Σ(−1)ⁿt²ⁿ dt = Σ(−1)ⁿx²ⁿ⁺¹/(2n + 1), |x| < 1 (đúng cả tại x = ±1)."
 },
 {
  "q": "Khai triển f(x) = x trên (−1, 1), chu kỳ 2 (l = 1). Hệ số b₁ bằng",
  "o": [
   "2/π",
   "1/π",
   "2",
   "4/π"
  ],
  "a": 0,
  "why": "bₙ = 2∫₀¹ x sin(nπx)dx = 2(−1)ⁿ⁺¹/(nπ) ⇒ b₁ = 2/π."
 },
 {
  "q": "f(x) = 0 trên (−π, 0), f(x) = 1 trên [0, π), chu kỳ 2π. Tổng chuỗi Fourier tại x = 0 bằng",
  "o": [
   "1/2",
   "1",
   "0",
   "1/π"
  ],
  "a": 0,
  "why": "Dirichlet: S(0) = [f(0⁻) + f(0⁺)]/2 = (0 + 1)/2 = 1/2."
 },
 {
  "q": "Hệ số a₀ trong chuỗi Fourier của f(x) = |x| trên [−π, π] bằng",
  "o": [
   "π",
   "π/2",
   "2π",
   "0"
  ],
  "a": 0,
  "why": "a₀ = (2/π)∫₀^π x dx = (2/π)·π²/2 = π, nên số hạng tự do a₀/2 = π/2."
 },
 {
  "q": "Từ x = 2Σ(−1)ⁿ⁺¹ sin nx/n trên (−π, π), thay x = π/2 ta được 1 − 1/3 + 1/5 − 1/7 + … bằng",
  "o": [
   "π/4",
   "π/2",
   "ln 2",
   "π²/8"
  ],
  "a": 0,
  "why": "sin(nπ/2) = 1, 0, −1, 0, … ⇒ π/2 = 2(1 − 1/3 + 1/5 − …)."
 },
 {
  "q": "Chuỗi hàm Σ cos(nx)/(n² + 1) trên ℝ",
  "o": [
   "Hội tụ đều (Weierstrass với aₙ = 1/n²)",
   "Chỉ hội tụ điểm, không đều",
   "Phân kỳ tại x = 0",
   "Chỉ hội tụ khi |x| < 1"
  ],
  "a": 0,
  "why": "|cos(nx)/(n² + 1)| ≤ 1/n² và Σ1/n² hội tụ."
 },
 {
  "q": "Từ x² = π²/3 + 4Σ(−1)ⁿcos nx/n² trên [−π, π], thay x = π ta được Σ1/n² bằng",
  "o": [
   "π²/6",
   "π²/12",
   "π²/8",
   "π/4"
  ],
  "a": 0,
  "why": "cos nπ = (−1)ⁿ ⇒ π² = π²/3 + 4Σ1/n² ⇒ Σ1/n² = π²/6."
 }
];
