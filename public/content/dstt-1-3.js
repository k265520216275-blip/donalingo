/* Đại số tuyến tính: Chương 1–3 theo mục lục "Bài giảng đại số tuyến tính".
   Lý thuyết và 131 câu hỏi chuyển từ bộ ôn tập OnTap_DSTT (soạn cùng Claude), công thức viết bằng LaTeX, hiển thị bằng KaTeX.
   Tệp này sinh tự động bằng dstt-convert.js: sửa nội dung thì sửa trực tiếp tại đây. */
window.COURSE = window.COURSE || { units: [] };
COURSE.units.push({
 "id": "d1",
 "subject": "dstt",
 "title": "Chương 1",
 "name": "Hệ phương trình tuyến tính – Ma trận – Định thức",
 "icon": "🔢",
 "color": "blue",
 "lessons": [
  {
   "id": "d1l1",
   "icon": "🧩",
   "title": "Giải hệ phương trình tuyến tính",
   "cards": [
    {
     "t": "html",
     "h": "Giải hệ phương trình tuyến tính",
     "html": "<p><b>Cramer</b> (hệ vuông, $\\det A\\ne0$): $x_i=\\dfrac{\\det A_i}{\\det A}$, $A_i$ = $A$ thay cột $i$ bởi cột vế phải.</p>\n<p><b>Gauss:</b> ma trận bổ sung $[A|B]$ → bậc thang → thế ngược. <b>Gauss–Jordan:</b> đưa tiếp về dạng rút gọn.</p>\n<p><b>Định lý Kronecker–Capelli</b> (hệ $n$ ẩn):</p>\n<ul><li>$\\operatorname{rank}A&lt;\\operatorname{rank}\\bar A$: vô nghiệm.</li>\n<li>$\\operatorname{rank}A=\\operatorname{rank}\\bar A=n$: nghiệm duy nhất.</li>\n<li>$\\operatorname{rank}A=\\operatorname{rank}\\bar A=r&lt;n$: vô số nghiệm, $n-r$ ẩn tự do.</li></ul>"
    },
    {
     "t": "html",
     "html": "<p>Hệ thuần nhất $AX=0$ luôn có nghiệm $X=0$; có nghiệm không tầm thường $\\iff\\operatorname{rank}A&lt;n$ (hệ vuông: $\\iff\\det A=0$).</p>"
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Giải hệ $\\begin{cases}3x+2y+z=5\\\\2x+3y+z=1\\\\2x+y+3z=11\\end{cases}$ (Cramer).",
     "o": [
      "$(2;-2;3)$",
      "$(1;0;2)$",
      "$(-2;2;3)$",
      "$(2;2;-3)$"
     ],
     "a": 0,
     "why": "$\\det A=12$. $\\det A_1=24$, $\\det A_2=-24$, $\\det A_3=36$ ⇒ $x=2,\\ y=-2,\\ z=3$. Thử lại PT 1: $6-4+3=5$ ✓."
    },
    {
     "t": "mc",
     "q": "Hệ $\\begin{cases}x+y-z=a\\\\x+2y-2z=b\\\\2x-y+2z=c\\end{cases}$ có nghiệm $x$ bằng:",
     "o": [
      "$2a-b$",
      "$a-b+c$",
      "$-6a+4b+c$",
      "$b-a$"
     ],
     "a": 0,
     "why": "$\\det A=1$. $x=\\det A_1=\\begin{vmatrix}a&1&-1\\\\b&2&-2\\\\c&-1&2\\end{vmatrix}=a(4-2)-1(2b+2c)-1(-b-2c)=2a-b$. Đầy đủ: $y=-6a+4b+c$, $z=-5a+3b+c$."
    },
    {
     "t": "mc",
     "q": "Nghiệm của hệ $\\begin{cases}x+2y+3z+4t=5\\\\2x+y+2z+3t=1\\\\3x+2y+z+2t=1\\\\4x+3y+2z+t=-5\\end{cases}$ là:",
     "o": [
      "$(-2;2;-3;3)$",
      "$(2;-2;3;-3)$",
      "$(1;1;1;-1)$",
      "Vô số nghiệm"
     ],
     "a": 0,
     "why": "Gauss trên ma trận bổ sung → nghiệm duy nhất $(-2,2,-3,3)$. Thử PT 1: $-2+4-9+12=5$ ✓."
    },
    {
     "t": "mc",
     "q": "Hệ $\\begin{cases}2x+3y-z=5\\\\x-y+z=2\\\\x+2y+z=8\\\\4x+y+z=9\\end{cases}$ (4 PT, 3 ẩn):",
     "o": [
      "Có nghiệm duy nhất $(1;2;3)$",
      "Vô nghiệm vì số PT > số ẩn",
      "Vô số nghiệm",
      "Có nghiệm duy nhất $(2;1;3)$"
     ],
     "a": 0,
     "why": "Số phương trình nhiều hơn số ẩn không có nghĩa là vô nghiệm. Khử Gauss: $\\operatorname{rank}A=\\operatorname{rank}\\bar A=3=n$ → nghiệm duy nhất $(1,2,3)$. Thử PT 4: $4+2+3=9$ ✓."
    },
    {
     "t": "mc",
     "q": "Hệ $\\begin{cases}x_1-2x_2+x_3-x_4=1\\\\x_1-x_3+2x_4=2\\end{cases}$ có:",
     "o": [
      "Vô số nghiệm, phụ thuộc 2 tham số",
      "Vô số nghiệm, phụ thuộc 1 tham số",
      "Nghiệm duy nhất",
      "Vô nghiệm"
     ],
     "a": 0,
     "why": "$\\operatorname{rank}A=\\operatorname{rank}\\bar A=2<4$ ẩn → vô số nghiệm, $4-2=2$ ẩn tự do. Đặt $x_3=s,x_4=t$: $x_1=2+s-2t$, $x_2=\\frac12+s-\\frac32t$."
    },
    {
     "t": "mc",
     "q": "Hệ thuần nhất $AX=0$ với $A$ vuông cấp $n$ có nghiệm không tầm thường khi và chỉ khi:",
     "o": [
      "$\\det A=0$",
      "$\\det A\\ne0$",
      "$\\operatorname{rank}A=n$",
      "Luôn luôn"
     ],
     "a": 0,
     "why": "Hệ thuần nhất luôn có nghiệm $X=0$; có thêm nghiệm khác 0 $\\iff\\operatorname{rank}A<n\\iff\\det A=0$."
    }
   ]
  },
  {
   "id": "d1l2",
   "icon": "✖️",
   "title": "Các phép toán ma trận",
   "cards": [
    {
     "t": "html",
     "h": "Các phép toán ma trận",
     "html": "<p><b>Ý tưởng.</b> Ma trận là bảng số; phép nhân $AB$ là “dòng của $A$ nhân cột của $B$”.</p>\n<p><b>Điều kiện nhân:</b> $A_{m\\times p}\\cdot B_{p\\times n}=C_{m\\times n}$ (số cột của $A$ = số dòng của $B$).</p>\n$$c_{ij}=\\sum_{k=1}^{p}a_{ik}b_{kj}$$\n<ul>\n<li>Không giao hoán: nói chung $AB\\neq BA$.</li>\n<li>Chuyển vị: $(A+B)^T=A^T+B^T$, $(kA)^T=kA^T$, $(AB)^T=B^TA^T$ (đảo thứ tự!).</li>\n<li>Đa thức ma trận: $f(A)=a_0I+a_1A+\\dots+a_mA^m$ – hằng số $a_0$ phải nhân với $I$.</li>\n<li>Lũy thừa: đoán quy luật từ $A^2,A^3$ rồi chứng minh quy nạp. Hai kết quả kinh điển:\n$$\\begin{pmatrix}1&amp;1\\\\0&amp;1\\end{pmatrix}^n=\\begin{pmatrix}1&amp;n\\\\0&amp;1\\end{pmatrix},\\quad \\begin{pmatrix}\\cos\\varphi&amp;-\\sin\\varphi\\\\ \\sin\\varphi&amp;\\cos\\varphi\\end{pmatrix}^n=\\begin{pmatrix}\\cos n\\varphi&amp;-\\sin n\\varphi\\\\ \\sin n\\varphi&amp;\\cos n\\varphi\\end{pmatrix}$$</li>\n</ul>\n<p class=\"warn\">Lỗi hay gặp: viết $(AB)^T=A^TB^T$; quên $I$ trong $f(A)$; nhân sai kích thước.</p>"
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Cho $A$ cỡ $3\\times3$ và $B$ cỡ $4\\times3$. Tích nào sau đây xác định?",
     "o": [
      "$AB$",
      "$AB^T$",
      "$BA^T$ và $AB^T$ đều không xác định",
      "$A^TB$"
     ],
     "a": 1,
     "why": "$B^T$ cỡ $3\\times4$. $A_{3\\times3}B^T_{3\\times4}$: số cột của $A$ (3) = số dòng của $B^T$ (3) → xác định, kết quả cỡ $3\\times4$. $AB$: 3 ≠ 4 → không xác định."
    },
    {
     "t": "mc",
     "q": "Cho $A=\\begin{pmatrix}2&5&6\\\\1&2&5\\\\1&3&2\\end{pmatrix}$, $B=\\begin{pmatrix}3&0&4\\\\1&-2&6\\\\4&1&-3\\\\-2&5&1\\end{pmatrix}$. Phần tử ở dòng 1, cột 1 của $AB^T$ là:",
     "o": [
      "$30$",
      "$28$",
      "$6$",
      "$27$"
     ],
     "a": 0,
     "why": "Phần tử $(1,1)$ của $AB^T$ = dòng 1 của $A$ · dòng 1 của $B$: $2\\cdot3+5\\cdot0+6\\cdot4=6+0+24=30$. Toàn bộ: $AB^T=\\begin{pmatrix}30&28&-5&27\\\\23&27&-9&13\\\\11&7&1&15\\end{pmatrix}$."
    },
    {
     "t": "mc",
     "q": "Cho $A=\\begin{pmatrix}2&-1\\\\3&1\\end{pmatrix}$, $B=\\begin{pmatrix}-1&2\\\\1&4\\end{pmatrix}$. Tính $(AB)^T$.",
     "o": [
      "$\\begin{pmatrix}-3&-2\\\\0&10\\end{pmatrix}$",
      "$\\begin{pmatrix}-3&0\\\\-2&10\\end{pmatrix}$",
      "$\\begin{pmatrix}4&4\\\\-2&10\\end{pmatrix}$",
      "$\\begin{pmatrix}-3&-2\\\\10&0\\end{pmatrix}$"
     ],
     "a": 0,
     "why": "$AB=\\begin{pmatrix}2(-1)+(-1)1 & 2\\cdot2+(-1)4\\\\ 3(-1)+1\\cdot1 & 3\\cdot2+1\\cdot4\\end{pmatrix}=\\begin{pmatrix}-3&0\\\\-2&10\\end{pmatrix}$. Chuyển vị (đổi dòng thành cột): $(AB)^T=\\begin{pmatrix}-3&-2\\\\0&10\\end{pmatrix}$. Cách khác: $(AB)^T=B^TA^T$."
    },
    {
     "t": "mc",
     "q": "Đẳng thức nào luôn đúng với mọi ma trận vuông $A,B$ cùng cấp?",
     "o": [
      "$(AB)^T=A^TB^T$",
      "$(AB)^T=B^TA^T$",
      "$AB=BA$",
      "$(A+B)^2=A^2+2AB+B^2$"
     ],
     "a": 1,
     "why": "Chuyển vị của tích đảo thứ tự: $(AB)^T=B^TA^T$. Phép nhân ma trận không giao hoán nên $AB\\ne BA$ nói chung, và $(A+B)^2=A^2+AB+BA+B^2$."
    },
    {
     "t": "mc",
     "q": "Với $A=\\begin{pmatrix}2&5&6\\\\1&2&5\\\\1&3&2\\end{pmatrix}$, phần tử $(1,1)$ của $A^2+4A+2I$ là:",
     "o": [
      "$25$",
      "$23$",
      "$17$",
      "$27$"
     ],
     "a": 0,
     "why": "$(A^2)_{11}=2\\cdot2+5\\cdot1+6\\cdot1=15$; $(4A)_{11}=8$; $(2I)_{11}=2$. Tổng $15+8+2=25$. Lưu ý: hằng số 2 phải nhân với $I$ chứ không cộng vào mọi phần tử."
    },
    {
     "t": "mc",
     "q": "$\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}^{n}$ bằng:",
     "o": [
      "$\\begin{pmatrix}1&n\\\\0&1\\end{pmatrix}$",
      "$\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$",
      "$\\begin{pmatrix}n&n\\\\0&n\\end{pmatrix}$",
      "$\\begin{pmatrix}1&2^{n}\\\\0&1\\end{pmatrix}$"
     ],
     "a": 0,
     "why": "Tính $A^2=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}$, $A^3=\\begin{pmatrix}1&3\\\\0&1\\end{pmatrix}$ → đoán $A^n=\\begin{pmatrix}1&n\\\\0&1\\end{pmatrix}$. Quy nạp: $\\begin{pmatrix}1&n\\\\0&1\\end{pmatrix}\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}=\\begin{pmatrix}1&n+1\\\\0&1\\end{pmatrix}$."
    },
    {
     "t": "mc",
     "q": "$\\begin{pmatrix}\\cos\\varphi&-\\sin\\varphi\\\\ \\sin\\varphi&\\cos\\varphi\\end{pmatrix}^{n}$ bằng:",
     "o": [
      "$\\begin{pmatrix}\\cos^n\\varphi&-\\sin^n\\varphi\\\\ \\sin^n\\varphi&\\cos^n\\varphi\\end{pmatrix}$",
      "$\\begin{pmatrix}\\cos n\\varphi&-\\sin n\\varphi\\\\ \\sin n\\varphi&\\cos n\\varphi\\end{pmatrix}$",
      "$\\begin{pmatrix}n\\cos\\varphi&-n\\sin\\varphi\\\\ n\\sin\\varphi&n\\cos\\varphi\\end{pmatrix}$",
      "$I$"
     ],
     "a": 1,
     "why": "Đây là ma trận quay góc $\\varphi$; quay $n$ lần = quay góc $n\\varphi$. Chứng minh quy nạp bằng công thức cộng $\\cos(a+b)$, $\\sin(a+b)$."
    }
   ]
  },
  {
   "id": "d1l3",
   "icon": "🔲",
   "title": "Định thức",
   "cards": [
    {
     "t": "html",
     "h": "Định thức",
     "html": "<p><b>Cấp 2:</b> $\\begin{vmatrix}a&amp;b\\\\c&amp;d\\end{vmatrix}=ad-bc$. <b>Cấp 3:</b> quy tắc Sarrus.</p>\n<p><b>Khai triển Laplace theo dòng $i$:</b> $$\\det A=\\sum_{j=1}^n a_{ij}A_{ij},\\qquad A_{ij}=(-1)^{i+j}M_{ij}$$\n($M_{ij}$: định thức con bỏ dòng $i$ cột $j$; dấu theo bàn cờ $+\\,-\\,+$).</p>\n<p><b>Tính chất dùng để biến đổi:</b></p>\n<ol>\n<li>Đổi chỗ 2 dòng → định thức <b>đổi dấu</b>.</li>\n<li>Nhân 1 dòng với $k$ → định thức <b>nhân $k$</b>; vì vậy $\\det(kA)=k^n\\det A$.</li>\n<li>Cộng vào 1 dòng bội của dòng khác → <b>không đổi</b>.</li>\n<li>Có 2 dòng tỉ lệ / bằng nhau / 1 dòng toàn 0 → $\\det=0$.</li>\n<li>Ma trận tam giác: $\\det=$ tích đường chéo. $\\det A^T=\\det A$, $\\det(AB)=\\det A\\det B$.</li>\n</ol>"
    },
    {
     "t": "html",
     "html": "<p><b>Vandermonde:</b> $\\begin{vmatrix}1&amp;a&amp;a^2\\\\1&amp;b&amp;b^2\\\\1&amp;c&amp;c^2\\end{vmatrix}=(b-a)(c-a)(c-b)$.</p>\n<p><b>Chiến lược:</b> chọn dòng/cột nhiều số 0 → tạo thêm số 0 bằng tính chất 3 → khai triển.</p>"
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Tính $\\det\\begin{pmatrix}2&-1&2\\\\1&0&2\\\\2&-2&4\\end{pmatrix}$.",
     "o": [
      "$4$",
      "$-4$",
      "$0$",
      "$8$"
     ],
     "a": 0,
     "why": "Khai triển theo dòng 2 (có số 0): $\\det=-1\\cdot\\begin{vmatrix}-1&2\\\\-2&4\\end{vmatrix}+0-2\\begin{vmatrix}2&-1\\\\2&-2\\end{vmatrix}=-1\\cdot0-2\\cdot(-4+2)=4$."
    },
    {
     "t": "mc",
     "q": "Tính $\\det\\begin{pmatrix}1&3&0&5\\\\0&-1&0&2\\\\1&2&2&3\\\\0&0&0&4\\end{pmatrix}$.",
     "o": [
      "$-8$",
      "$8$",
      "$-4$",
      "$0$"
     ],
     "a": 0,
     "why": "Khai triển theo dòng 4 (chỉ có $a_{44}=4$): $\\det=4\\begin{vmatrix}1&3&0\\\\0&-1&0\\\\1&2&2\\end{vmatrix}$. Khai triển tiếp theo cột 3: $=4\\cdot2\\begin{vmatrix}1&3\\\\0&-1\\end{vmatrix}=8\\cdot(-1)=-8$."
    },
    {
     "t": "mc",
     "q": "Tính $\\det\\begin{pmatrix}0&1&1&1\\\\1&0&1&1\\\\1&1&0&1\\\\1&1&1&0\\end{pmatrix}$.",
     "o": [
      "$-3$",
      "$3$",
      "$0$",
      "$1$"
     ],
     "a": 0,
     "why": "Cộng mọi cột vào cột 1 → cột 1 toàn số 3; rút 3 ra. Lấy các dòng 2,3,4 trừ dòng 1 → tam giác với đường chéo $1,-1,-1,-1$. $\\det=3\\cdot(-1)^3=-3$. Tổng quát: ma trận $J-I$ cấp $n$ có $\\det=(-1)^{n-1}(n-1)$."
    },
    {
     "t": "mc",
     "q": "$\\det\\begin{pmatrix}1&1&1&1\\\\1&1&-1&-1\\\\1&-1&-1&-1\\\\1&-1&-1&-1\\end{pmatrix}=?$",
     "o": [
      "$0$",
      "$-8$",
      "$8$",
      "$16$"
     ],
     "a": 0,
     "why": "Dòng 3 và dòng 4 giống hệt nhau → định thức bằng 0 (không cần tính)."
    },
    {
     "t": "mc",
     "q": "$\\begin{vmatrix}\\sin^2a&\\cos^2a&1\\\\ \\sin^2b&\\cos^2b&1\\\\ \\sin^2c&\\cos^2c&1\\end{vmatrix}=?$",
     "o": [
      "$0$",
      "$1$",
      "$\\sin^2a\\sin^2b\\sin^2c$",
      "$-1$"
     ],
     "a": 0,
     "why": "Cộng cột 1 vào cột 2: cột 2 thành $\\sin^2+\\cos^2=1$, trùng cột 3 → $\\det=0$."
    },
    {
     "t": "mc",
     "q": "$\\begin{vmatrix}a&3&0&5\\\\0&b&0&2\\\\1&2&c&3\\\\0&0&0&d\\end{vmatrix}=?$",
     "o": [
      "$abcd$",
      "$abcd-3$",
      "$-abcd$",
      "$abcd+5$"
     ],
     "a": 0,
     "why": "Khai triển dòng 4: $d\\begin{vmatrix}a&3&0\\\\0&b&0\\\\1&2&c\\end{vmatrix}$; khai triển cột 3: $d\\cdot c\\begin{vmatrix}a&3\\\\0&b\\end{vmatrix}=abcd$."
    },
    {
     "t": "mc",
     "q": "Tập nghiệm của phương trình $\\begin{vmatrix}1&x&x^2&x^3\\\\1&2&4&8\\\\1&3&9&27\\\\1&4&16&64\\end{vmatrix}=0$ là:",
     "o": [
      "$\\{2;3;4\\}$",
      "$\\{1;2;3;4\\}$",
      "$\\{0\\}$",
      "$\\{-2;-3;-4\\}$"
     ],
     "a": 0,
     "why": "Định thức là đa thức bậc 3 theo $x$. Thay $x=2$ (hoặc 3, 4) → hai dòng trùng nhau → $\\det=0$. Đa thức bậc 3 có đủ 3 nghiệm $2,3,4$ (hệ số $x^3$ là Vandermonde của $2,3,4$, khác 0)."
    },
    {
     "t": "mc",
     "q": "Khai triển $D=\\begin{vmatrix}2&1&1&x\\\\1&2&1&y\\\\1&1&2&z\\\\1&1&1&t\\end{vmatrix}$ theo cột 4, kết quả là:",
     "o": [
      "$4t-x-y-z$",
      "$x+y+z-4t$",
      "$4t+x+y+z$",
      "$t-x-y-z$"
     ],
     "a": 0,
     "why": "$D=xA_{14}+yA_{24}+zA_{34}+tA_{44}$. Tính các phần bù: $A_{14}=-1$, $A_{24}=-1$, $A_{34}=-1$, $A_{44}=\\begin{vmatrix}2&1&1\\\\1&2&1\\\\1&1&2\\end{vmatrix}=4$. Vậy $D=4t-x-y-z$."
    },
    {
     "t": "mc",
     "q": "Cho $A$ vuông cấp 3, $\\det A=2$. Tính $\\det(3A)$.",
     "o": [
      "$54$",
      "$6$",
      "$18$",
      "$8$"
     ],
     "a": 0,
     "why": "$\\det(kA)=k^n\\det A$ với $n=3$: $3^3\\cdot2=54$. Lỗi hay gặp: chỉ nhân 3."
    },
    {
     "t": "mc",
     "q": "Đổi chỗ dòng 1 và dòng 3 của ma trận $A$ ($\\det A=5$), rồi nhân dòng 2 với $-2$. Định thức mới là:",
     "o": [
      "$10$",
      "$-10$",
      "$5$",
      "$-5$"
     ],
     "a": 0,
     "why": "Đổi chỗ 2 dòng: $\\det\\to-5$. Nhân một dòng với $-2$: $-5\\cdot(-2)=10$."
    },
    {
     "t": "mc",
     "q": "$\\begin{vmatrix}1&a&a^2\\\\1&b&b^2\\\\1&c&c^2\\end{vmatrix}$ bằng:",
     "o": [
      "$(b-a)(c-a)(c-b)$",
      "$(a-b)(a-c)(c-b)\\cdot(-1)$",
      "$abc$",
      "$(a+b+c)(ab+bc+ca)$"
     ],
     "a": 0,
     "why": "Định thức Vandermonde. Lấy $d_2-d_1$, $d_3-d_1$ rồi rút $(b-a)$ và $(c-a)$: $$(b-a)(c-a)\\begin{vmatrix}1&b+a\\\\1&c+a\\end{vmatrix}=(b-a)(c-a)(c-b).$$Kiểm tra với $a=0,b=1,c=2$: định thức $=\\begin{vmatrix}1&0&0\\\\1&1&1\\\\1&2&4\\end{vmatrix}=2$. Phương án {A} cho $1\\cdot2\\cdot1=2$ ✓; phương án {B} cho $-(−1)(−2)(1)=-2$ ✗."
    }
   ]
  },
  {
   "id": "d1l4",
   "icon": "🔄",
   "title": "Ma trận nghịch đảo",
   "cards": [
    {
     "t": "html",
     "h": "Ma trận nghịch đảo",
     "html": "<p>$A$ khả nghịch $\\iff \\det A\\neq 0$. Khi đó</p>\n$$A^{-1}=\\frac{1}{\\det A}\\,\\operatorname{adj}A,\\qquad \\operatorname{adj}A=(A_{ij})^T\\ \\text{(ma trận phần bù đại số, rồi chuyển vị)}$$\n<p>Cấp 2: $\\begin{pmatrix}a&amp;b\\\\c&amp;d\\end{pmatrix}^{-1}=\\dfrac1{ad-bc}\\begin{pmatrix}d&amp;-b\\\\-c&amp;a\\end{pmatrix}$.</p>\n<p><b>Gauss–Jordan:</b> $[A\\,|\\,I]\\xrightarrow{\\text{biến đổi dòng}}[I\\,|\\,A^{-1}]$.</p>"
    },
    {
     "t": "html",
     "html": "<ul><li>Ma trận đường chéo: $\\operatorname{diag}(d_i)^{-1}=\\operatorname{diag}(1/d_i)$.</li>\n<li>$(AB)^{-1}=B^{-1}A^{-1}$, $(A^T)^{-1}=(A^{-1})^T$, $\\det A^{-1}=1/\\det A$.</li>\n<li>Cột thứ $j$ của $A^{-1}$ là $\\frac{1}{\\det A}(A_{j1},A_{j2},\\dots,A_{jn})^T$.</li></ul>\n<p class=\"warn\">Lỗi hay gặp: quên chuyển vị khi lập adj; sai dấu $(-1)^{i+j}$.</p>"
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Cho $A=\\begin{pmatrix}1&2&-3\\\\3&2&-4\\\\2&-1&0\\end{pmatrix}$. Ma trận $A^{-1}$ là:",
     "o": [
      "$\\begin{pmatrix}-4&3&-2\\\\-8&6&-5\\\\-7&5&-4\\end{pmatrix}$",
      "$\\begin{pmatrix}-4&-8&-7\\\\3&6&5\\\\-2&-5&-4\\end{pmatrix}$",
      "$\\begin{pmatrix}4&-3&2\\\\8&-6&5\\\\7&-5&4\\end{pmatrix}$",
      "Không tồn tại"
     ],
     "a": 0,
     "why": "$\\det A=1$. Các phần bù đại số: $A_{11}=-4,A_{12}=-8,A_{13}=-7$; $A_{21}=3,A_{22}=6,A_{23}=5$; $A_{31}=-2,A_{32}=-5,A_{33}=-4$. $A^{-1}=\\frac{1}{1}(A_{ij})^T$: dòng 1 của $A^{-1}$ là $(A_{11},A_{21},A_{31})=(-4,3,-2)$. Phương án {B} là lỗi quên chuyển vị."
    },
    {
     "t": "mc",
     "q": "$\\det A$ và $A^{-1}$ của $A=\\begin{pmatrix}1&-1&1\\\\1&0&-1\\\\1&1&-2\\end{pmatrix}$:",
     "o": [
      "$\\det A=1$, $A^{-1}=\\begin{pmatrix}1&-1&1\\\\1&-3&2\\\\1&-2&1\\end{pmatrix}$",
      "$\\det A=-1$, $A^{-1}=\\begin{pmatrix}-1&1&-1\\\\-1&3&-2\\\\-1&2&-1\\end{pmatrix}$",
      "$\\det A=0$, không khả nghịch",
      "$\\det A=1$, $A^{-1}=\\begin{pmatrix}1&1&1\\\\-1&-3&-2\\\\1&2&1\\end{pmatrix}$"
     ],
     "a": 0,
     "why": "$\\det A=1(0+1)+1(-2+1)+1(1-0)=1$. Gauss–Jordan $[A|I]\\to[I|A^{-1}]$ cho $A^{-1}=\\begin{pmatrix}1&-1&1\\\\1&-3&2\\\\1&-2&1\\end{pmatrix}$. Kiểm tra: dòng 1 của $A$ · cột 1 của $A^{-1}$ $=1-1+1=1$ ✓."
    },
    {
     "t": "mc",
     "q": "Ma trận $\\begin{pmatrix}1&1&1&1\\\\1&1&-1&-1\\\\1&-1&-1&-1\\\\1&-1&-1&-1\\end{pmatrix}$:",
     "o": [
      "Không khả nghịch",
      "Khả nghịch, $\\det=8$",
      "Khả nghịch, $\\det=-8$",
      "Khả nghịch, $A^{-1}=A$"
     ],
     "a": 0,
     "why": "Hai dòng cuối bằng nhau → $\\det=0$ → không có ma trận nghịch đảo."
    },
    {
     "t": "mc",
     "q": "Nghịch đảo của $B=\\begin{pmatrix}2&0&0&0\\\\0&0&1&0\\\\0&3&0&0\\\\0&0&0&1\\end{pmatrix}$ là:",
     "o": [
      "$\\begin{pmatrix}\\frac12&0&0&0\\\\0&0&\\frac13&0\\\\0&1&0&0\\\\0&0&0&1\\end{pmatrix}$",
      "$\\begin{pmatrix}\\frac12&0&0&0\\\\0&0&1&0\\\\0&\\frac13&0&0\\\\0&0&0&1\\end{pmatrix}$",
      "$\\begin{pmatrix}2&0&0&0\\\\0&0&3&0\\\\0&1&0&0\\\\0&0&0&1\\end{pmatrix}$",
      "Không tồn tại"
     ],
     "a": 0,
     "why": "$B$ biến $e_1\\to2e_1$, $e_2\\to3e_3$, $e_3\\to e_2$, $e_4\\to e_4$. Nghịch đảo: $e_1\\to\\frac12e_1$, $e_3\\to\\frac13e_2$, $e_2\\to e_3$. Cột 2 của $B^{-1}$ là $e_3$, cột 3 là $\\frac13e_2$. Kiểm tra $BB^{-1}=I$. ($\\det B=-6$.)"
    },
    {
     "t": "mc",
     "q": "Cho $A=\\begin{pmatrix}2&-1&0&3\\\\1&1&2&-1\\\\-1&2&3&1\\\\0&1&2&1\\end{pmatrix}$ ($\\det A=-2$). Cột thứ 3 của $A^{-1}$ là:",
     "o": [
      "$(2;\\,7;\\,-4;\\,1)^T$",
      "$(-\\tfrac32;\\,-1;\\,-4;\\,\\tfrac{15}{2})^T$",
      "$(1;\\,\\tfrac52;\\,-\\tfrac32;\\,\\tfrac12)^T$",
      "$(-4;\\,-\\tfrac{25}{2};\\,\\tfrac{15}{2};\\,-\\tfrac32)^T$"
     ],
     "a": 0,
     "why": "Cột 3 của $A^{-1}$ = $\\frac{1}{\\det A}(A_{31},A_{32},A_{33},A_{34})^T$ (phần bù đại số của dòng 3 của $A$). Tính được $(A_{31},\\dots,A_{34})=(-4,-14,8,-2)$, chia cho $-2$: $(2,7,-4,1)^T$."
    },
    {
     "t": "mc",
     "q": "Cho $A=\\operatorname{diag}(2,-4,5)$. $A^{-1}$ là:",
     "o": [
      "$\\operatorname{diag}(\\tfrac12,-\\tfrac14,\\tfrac15)$",
      "$\\operatorname{diag}(-2,4,-5)$",
      "$\\operatorname{diag}(\\tfrac12,\\tfrac14,\\tfrac15)$",
      "$\\tfrac{1}{-40}\\operatorname{diag}(2,-4,5)$"
     ],
     "a": 0,
     "why": "Ma trận đường chéo: nghịch đảo từng phần tử trên đường chéo, các số 0 giữ nguyên."
    }
   ]
  },
  {
   "id": "d1l5",
   "icon": "🟰",
   "title": "Phương trình ma trận",
   "cards": [
    {
     "t": "html",
     "h": "Phương trình ma trận",
     "html": "<p>Với $A$ khả nghịch:</p>\n$$AX=B\\ \\Rightarrow\\ X=A^{-1}B,\\qquad XA=B\\ \\Rightarrow\\ X=BA^{-1}$$\n<p><b>Thứ tự nhân rất quan trọng</b>: $A^{-1}$ đứng cùng phía với $A$. Kích thước của $X$ suy ra từ phép nhân.</p>\n<p>Kiểm tra: nhân ngược lại $AX$ (hoặc $XA$) xem có ra $B$.</p>"
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Giải $\\begin{pmatrix}2&5\\\\1&3\\end{pmatrix}X=\\begin{pmatrix}4&-6\\\\2&1\\end{pmatrix}$.",
     "o": [
      "$X=\\begin{pmatrix}2&-23\\\\0&8\\end{pmatrix}$",
      "$X=\\begin{pmatrix}2&0\\\\-23&8\\end{pmatrix}$",
      "$X=\\begin{pmatrix}22&-28\\\\-8&12\\end{pmatrix}$",
      "$X=\\begin{pmatrix}8&-23\\\\0&2\\end{pmatrix}$"
     ],
     "a": 0,
     "why": "$X=A^{-1}B$, $A^{-1}=\\begin{pmatrix}3&-5\\\\-1&2\\end{pmatrix}$ ($\\det A=1$). $X=\\begin{pmatrix}3\\cdot4-5\\cdot2&3(-6)-5\\cdot1\\\\-4+4&6+2\\end{pmatrix}=\\begin{pmatrix}2&-23\\\\0&8\\end{pmatrix}$."
    },
    {
     "t": "mc",
     "q": "Phương trình $XA=B$ (với $A$ khả nghịch) có nghiệm:",
     "o": [
      "$X=BA^{-1}$",
      "$X=A^{-1}B$",
      "$X=B/A$",
      "$X=AB^{-1}$"
     ],
     "a": 0,
     "why": "Nhân phải hai vế với $A^{-1}$: $XAA^{-1}=BA^{-1}$ ⇒ $X=BA^{-1}$. $A^{-1}$ phải đứng cùng phía với $A$."
    },
    {
     "t": "mc",
     "q": "Giải $X\\begin{pmatrix}1&-1&1\\\\1&0&-1\\\\1&1&-2\\end{pmatrix}=\\begin{pmatrix}6&2&-7\\\\15&2&-13\\end{pmatrix}$. Ma trận $X$ có cỡ và giá trị:",
     "o": [
      "$2\\times3$, $X=\\begin{pmatrix}1&2&3\\\\4&5&6\\end{pmatrix}$",
      "$3\\times2$, $X=\\begin{pmatrix}1&4\\\\2&5\\\\3&6\\end{pmatrix}$",
      "$2\\times3$, $X=\\begin{pmatrix}3&2&1\\\\6&5&4\\end{pmatrix}$",
      "$2\\times2$"
     ],
     "a": 0,
     "why": "$X_{?\\times3}A_{3\\times3}=B_{2\\times3}$ ⇒ $X$ cỡ $2\\times3$. $X=BA^{-1}$ với $A^{-1}=\\begin{pmatrix}1&-1&1\\\\1&-3&2\\\\1&-2&1\\end{pmatrix}$ (BT18). Kiểm tra dòng 1: $(1,2,3)A=(1+2+3,\\,-1+0+3,\\,1-2-6)=(6,2,-7)$ ✓."
    },
    {
     "t": "mc",
     "q": "Giải $\\begin{pmatrix}1&2&-3\\\\3&2&-4\\\\2&-1&0\\end{pmatrix}X=\\begin{pmatrix}1&-3&0\\\\10&2&7\\\\10&7&8\\end{pmatrix}$. Dòng 1 của $X$ là:",
     "o": [
      "$(6;4;5)$",
      "$(2;1;2)$",
      "$(3;3;3)$",
      "$(6;2;3)$"
     ],
     "a": 0,
     "why": "$X=A^{-1}B$ với $A^{-1}$ ở BT17. $X=\\begin{pmatrix}6&4&5\\\\2&1&2\\\\3&3&3\\end{pmatrix}$. Kiểm tra: dòng 1 của $A$ nhân cột 1 của $X$: $6+4-9=1$ ✓."
    }
   ]
  },
  {
   "id": "d1l6",
   "icon": "📶",
   "title": "Hạng của ma trận",
   "cards": [
    {
     "t": "html",
     "h": "Hạng của ma trận",
     "html": "<p>$\\operatorname{rank}A$ = số dòng khác 0 của dạng bậc thang = cấp cao nhất của định thức con khác 0.</p>\n<ul><li>Biến đổi sơ cấp dòng không làm đổi hạng.</li>\n<li>$\\operatorname{rank}A\\le\\min(m,n)$; với $A$ vuông cấp $n$: $\\operatorname{rank}A=n\\iff\\det A\\ne0$.</li>\n<li>Hạng theo tham số: đưa về bậc thang, xét các giá trị làm phần tử dẫn đầu bằng 0.</li></ul>"
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Hạng của $\\begin{pmatrix}1&1&1\\\\1&2&-1\\\\1&0&3\\\\2&1&4\\end{pmatrix}$ là:",
     "o": [
      "$2$",
      "$3$",
      "$4$",
      "$1$"
     ],
     "a": 0,
     "why": "$d_2-d_1=(0,1,-2)$, $d_3-d_1=(0,-1,2)$, $d_4-2d_1=(0,-1,2)$. Ba dòng này tỉ lệ → sau khử còn 2 dòng khác 0. Hạng $=2$."
    },
    {
     "t": "mc",
     "q": "Hạng của $\\begin{pmatrix}2&1&1&1\\\\1&2&1&1\\\\1&1&2&1\\\\1&1&1&2\\end{pmatrix}$ là:",
     "o": [
      "$4$",
      "$3$",
      "$2$",
      "$1$"
     ],
     "a": 0,
     "why": "$\\det=5\\ne0$ (cộng các cột vào cột 1 được $5$, rồi trừ dòng → tam giác đường chéo $1,1,1$) → hạng đầy đủ $=4$."
    },
    {
     "t": "mc",
     "q": "Cho $A=\\begin{pmatrix}3&k&1&2\\\\1&4&7&2\\\\1&10&17&4\\\\4&1&3&3\\end{pmatrix}$. Khẳng định đúng:",
     "o": [
      "$\\operatorname{rank}A=2$ khi $k=0$, $=3$ khi $k\\ne0$",
      "$\\operatorname{rank}A=4$ với mọi $k$",
      "$\\operatorname{rank}A=3$ với mọi $k$",
      "$\\operatorname{rank}A=2$ với mọi $k$"
     ],
     "a": 0,
     "why": "Ba dòng cuối không chứa $k$ và phụ thuộc: $2d_4=13d_2-5d_3$, nên $\\det A\\equiv0$ và hạng $\\le3$. Dòng 2, 3 độc lập → hạng $\\ge2$. Hạng bằng 3 $\\iff$ dòng 1 không nằm trong span$(d_2,d_3)$; khử Gauss cho điều kiện này là $k\\ne0$. Vậy $k=0$: hạng 2; $k\\ne0$: hạng 3."
    },
    {
     "t": "mc",
     "q": "Cho $A=\\begin{pmatrix}-1&2&1&-1&1\\\\k&-1&1&-1&-1\\\\1&k&0&1&1\\\\1&2&2&-1&1\\end{pmatrix}$. Hạng của $A$ bằng 3 khi:",
     "o": [
      "$k=1$",
      "$k=0$",
      "$k=-1$",
      "Không có giá trị nào"
     ],
     "a": 0,
     "why": "Hạng tối đa là 4 (4 dòng). Khi $k=1$: $d_4=d_1+d_2+d_3$ (kiểm tra: $-1+1+1=1$, $2-1+1=2$, …) nên hạng giảm còn 3. Với $k\\ne1$ có định thức con cấp 4 khác 0 → hạng 4."
    }
   ]
  },
  {
   "id": "d1l7",
   "icon": "🎛️",
   "title": "Biện luận hệ theo tham số",
   "cards": [
    {
     "t": "html",
     "h": "Biện luận hệ theo tham số",
     "html": "<ol><li>Hệ vuông: tính $\\det A$ theo tham số.</li>\n<li>$\\det A\\ne0$ → nghiệm duy nhất.</li>\n<li>Với từng giá trị làm $\\det A=0$: <b>thay số</b>, khử Gauss $[A|B]$, so sánh $\\operatorname{rank}A$ và $\\operatorname{rank}\\bar A$.</li></ol>\n<p class=\"warn\">“Không có nghiệm duy nhất” gồm cả vô nghiệm và vô số nghiệm – phải xét hạng để phân biệt.</p>"
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Tìm $a$ để hệ $\\begin{cases}x+2y+az=1\\\\2x+ay+3z=-1\\\\x+2y-2z=1\\end{cases}$ có nghiệm duy nhất.",
     "o": [
      "$a\\ne4$ và $a\\ne-2$",
      "$a=4$ hoặc $a=-2$",
      "$a\\ne4$",
      "$a\\ne-2$"
     ],
     "a": 0,
     "why": "$\\det A=-(a-4)(a+2)$. Nghiệm duy nhất $\\iff\\det A\\ne0\\iff a\\ne4,\\ a\\ne-2$."
    },
    {
     "t": "mc",
     "q": "Với hệ ở câu trên ($x+2y+az=1$; $2x+ay+3z=-1$; $x+2y-2z=1$), khi $a=-2$ hệ:",
     "o": [
      "Vô số nghiệm",
      "Vô nghiệm",
      "Nghiệm duy nhất",
      "Chỉ có nghiệm tầm thường"
     ],
     "a": 0,
     "why": "$a=-2$: PT 1 và PT 3 trùng nhau ⇒ $\\operatorname{rank}A=\\operatorname{rank}\\bar A=2<3$ → vô số nghiệm. (Với $a=4$: $\\operatorname{rank}A=2<\\operatorname{rank}\\bar A=3$ → vô nghiệm.)"
    },
    {
     "t": "mc",
     "q": "Hệ $\\begin{cases}x+y+z=3\\\\x+(\\lambda-1)y+z=3\\\\x+y+\\lambda z=1\\end{cases}$ vô nghiệm khi:",
     "o": [
      "$\\lambda=1$",
      "$\\lambda=2$",
      "$\\lambda=1$ hoặc $\\lambda=2$",
      "Không có $\\lambda$ nào"
     ],
     "a": 0,
     "why": "$\\det A=(\\lambda-1)(\\lambda-2)$. $\\lambda=1$: PT1 $x+y+z=3$, PT3 $x+y+z=1$ mâu thuẫn → vô nghiệm. $\\lambda=2$: PT2 trùng PT1 → $\\operatorname{rank}A=\\operatorname{rank}\\bar A=2$ → vô số nghiệm."
    },
    {
     "t": "mc",
     "q": "Tìm $\\lambda$ để $\\begin{cases}x+\\lambda y+z=2\\\\x+y+(\\lambda-1)z=1\\\\x+y+z=2\\end{cases}$ vô nghiệm.",
     "o": [
      "$\\lambda=2$",
      "$\\lambda=1$",
      "$\\lambda\\in\\{1;2\\}$",
      "$\\lambda\\ne1,\\lambda\\ne2$"
     ],
     "a": 0,
     "why": "$\\det A=(\\lambda-1)(\\lambda-2)$. $\\lambda=2$: PT2 $x+y+z=1$ mâu thuẫn PT3 $x+y+z=2$ → vô nghiệm. $\\lambda=1$: PT1 trùng PT3 → vô số nghiệm."
    },
    {
     "t": "mc",
     "q": "Tìm $m$ để $\\begin{cases}x+y-2z=1\\\\2x+3y+mz=2\\\\4x+5y-z=m+1\\end{cases}$ có vô số nghiệm.",
     "o": [
      "$m=3$",
      "$m=-3$",
      "$m\\ne3$",
      "$m=1$"
     ],
     "a": 0,
     "why": "$\\det A=3-m=0\\Rightarrow m=3$. Thay $m=3$: $\\operatorname{rank}A=\\operatorname{rank}\\bar A=2<3$ → vô số nghiệm ✓."
    }
   ]
  }
 ]
});
COURSE.units.push({
 "id": "d2",
 "subject": "dstt",
 "title": "Chương 2",
 "name": "Không gian véc tơ và ánh xạ tuyến tính",
 "icon": "➡️",
 "color": "green",
 "lessons": [
  {
   "id": "d2l1",
   "icon": "🌐",
   "title": "Không gian véc tơ",
   "cards": [
    {
     "t": "html",
     "h": "Không gian véc tơ",
     "html": "<p>$V$ với phép cộng và nhân vô hướng là không gian véc tơ nếu hai phép toán <b>đóng</b> và thoả 8 tiên đề:</p>\n<p>(1) $u+v=v+u$; (2) $(u+v)+w=u+(v+w)$; (3) có $\\theta$: $u+\\theta=u$; (4) có $-u$; (5) $k(u+v)=ku+kv$; (6) $(k+l)u=ku+lu$; (7) $(kl)u=k(lu)$; (8) $1\\cdot u=u$.</p>\n<p><b>Cách kiểm tra phép toán “lạ”:</b> thử lần lượt từng tiên đề, chỉ cần <b>một</b> tiên đề sai là kết luận không phải KGVT (đưa phản ví dụ số cụ thể). Hay sai nhất: tiên đề 6 và 8.</p>\n<p>Ví dụ chuẩn: $\\mathbb R^n$, $M_{m\\times n}$, $P_n$ (đa thức bậc $\\le n$).</p>"
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Trên $\\mathbb R^3$ với phép cộng thông thường và $k(x_1,x_2,x_3)=(kx_1,kx_2,x_3)$. Tiên đề nào bị vi phạm?",
     "o": [
      "$(k+l)u=ku+lu$",
      "$u+v=v+u$",
      "$1\\cdot u=u$",
      "$(kl)u=k(lu)$"
     ],
     "a": 0,
     "why": "Thử $u=(0,0,1)$, $k=l=1$: $(1+1)u=(0,0,1)$ nhưng $u+u=(0,0,2)$. Tiên đề phân phối với tổng vô hướng sai → $V$ không là KGVT."
    },
    {
     "t": "mc",
     "q": "Tập $M_2$ các ma trận vuông cấp 2 với phép cộng ma trận và nhân số thông thường là KGVT có số chiều:",
     "o": [
      "$4$",
      "$2$",
      "$8$",
      "Vô hạn"
     ],
     "a": 0,
     "why": "Cơ sở chính tắc $E_{11},E_{12},E_{21},E_{22}$ (mỗi ma trận có đúng một số 1) → $\\dim M_2=4$."
    }
   ]
  },
  {
   "id": "d2l2",
   "icon": "📦",
   "title": "Không gian con",
   "cards": [
    {
     "t": "html",
     "h": "Không gian con",
     "html": "<p>$W\\subset V$, $W\\ne\\emptyset$ là không gian con $\\iff$ $\\forall u,v\\in W,\\ \\forall k$: $u+v\\in W$ và $ku\\in W$.</p>\n<ul><li>Mọi không gian con chứa $\\theta$ → nếu $\\theta\\notin W$ thì $W$ không là không gian con.</li>\n<li>Tập nghiệm của hệ <b>thuần nhất</b> là không gian con; hệ có vế phải $\\ne0$ thì không.</li>\n<li>Điều kiện “phi tuyến” ($x^2$, $|x|$, $xy=0$…) thường làm mất tính đóng.</li>\n<li>Giao hai không gian con là không gian con; hợp nói chung không.</li></ul>"
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Tập $W=\\{(a,b,c)\\in\\mathbb R^3: b=a+c\\}$:",
     "o": [
      "Là không gian con, $\\dim W=2$",
      "Không là không gian con",
      "Là không gian con, $\\dim W=3$",
      "Là không gian con, $\\dim W=1$"
     ],
     "a": 0,
     "why": "$b-a-c=0$ là phương trình thuần nhất → đóng với $+$ và nhân số. $W=\\{(a,a+c,c)\\}=\\operatorname{span}\\{(1,1,0),(0,1,1)\\}$ → $\\dim=2$."
    },
    {
     "t": "mc",
     "q": "Tập các ma trận $\\begin{pmatrix}a&b\\\\c&-a\\end{pmatrix}$ (vết bằng 0):",
     "o": [
      "Là không gian con của $M_2$, $\\dim=3$",
      "Không là không gian con",
      "Là không gian con, $\\dim=4$",
      "Là không gian con, $\\dim=2$"
     ],
     "a": 0,
     "why": "Tổng hai ma trận dạng này vẫn có phần tử $(2,2)$ = −(phần tử $(1,1)$); nhân số cũng vậy → không gian con. Ba tham số tự do $a,b,c$ → $\\dim=3$."
    },
    {
     "t": "mc",
     "q": "Tập nào là không gian con của $\\mathbb R^2$?",
     "o": [
      "$\\{(x,y): 2x-3y=0\\}$",
      "$\\{(x,y): x+y=1\\}$",
      "$\\{(x,y): xy=0\\}$",
      "$\\{(x,y): y=x^2\\}$"
     ],
     "a": 0,
     "why": "Chỉ đường thẳng qua gốc ($2x-3y=0$) đóng với cả hai phép toán. $x+y=1$ không chứa $(0,0)$; $xy=0$: $(1,0)+(0,1)=(1,1)\\notin$; $y=x^2$: $2(1,1)=(2,2)\\notin$."
    }
   ]
  },
  {
   "id": "d2l3",
   "icon": "➕",
   "title": "Tổ hợp tuyến tính – Hệ sinh",
   "cards": [
    {
     "t": "html",
     "h": "Tổ hợp tuyến tính – Hệ sinh",
     "html": "<p>$x$ là tổ hợp tuyến tính của $u_1,\\dots,u_n$ nếu $x=c_1u_1+\\dots+c_nu_n$ → giải hệ với ẩn $c_i$ (các $u_i$ là <b>cột</b> của ma trận hệ số).</p>\n<ul><li>Hệ có nghiệm → biểu diễn được; vô nghiệm → không biểu diễn được.</li>\n<li>Với đa thức: đồng nhất hệ số theo $1,x,x^2,\\dots$</li>\n<li>$n$ véc tơ trong $\\mathbb R^n$ sinh ra $\\mathbb R^n$ $\\iff$ $\\det[u_1\\cdots u_n]\\ne0$.</li></ul>"
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Biểu diễn $x=(4,2,-6)$ qua $u=(1,2,-1)$, $v=(0,2,3)$, $w=(3,4,1)$:",
     "o": [
      "$x=u-2v+w$",
      "$x=2u-v+w$",
      "$x=u+2v-w$",
      "Không biểu diễn được"
     ],
     "a": 0,
     "why": "Giải $c_1u+c_2v+c_3w=x$: $\\begin{cases}c_1+3c_3=4\\\\2c_1+2c_2+4c_3=2\\\\-c_1+3c_2+c_3=-6\\end{cases}$ ⇒ $c=(1,-2,1)$. Kiểm tra: $(1,2,-1)-(0,4,6)+(3,4,1)=(4,2,-6)$ ✓."
    },
    {
     "t": "mc",
     "q": "Véc tơ $x=(-1,2,1,2)$ có biểu diễn được qua $u=(1,1,2,-1)$, $v=(0,1,3,1)$, $w=(-1,0,2,1)$ không?",
     "o": [
      "Không, hệ vô nghiệm",
      "Có: $x=u+v+2w$",
      "Có: $x=-u+3v$",
      "Có vô số cách"
     ],
     "a": 0,
     "why": "Hệ 4 phương trình 3 ẩn $c_1u+c_2v+c_3w=x$: từ 3 PT đầu tìm được $(c_1,c_2,c_3)$ nhưng không thoả PT thứ 4 ⇒ $\\operatorname{rank}A<\\operatorname{rank}\\bar A$ → không biểu diễn được."
    },
    {
     "t": "mc",
     "q": "Biểu diễn $p=2+3x-x^2$ qua $p_1=1+x+x^2$, $p_2=-1+2x$, $p_3=2-x^2$:",
     "o": [
      "$p=\\tfrac12p_1+\\tfrac32p_2+\\tfrac32p_3$",
      "$p=p_1+p_2+p_3$",
      "$p=2p_1+p_2-p_3$",
      "Không biểu diễn được"
     ],
     "a": 0,
     "why": "Đồng nhất hệ số: hệ số tự do $c_1-c_2+2c_3=2$; $x$: $c_1+2c_2=3$; $x^2$: $c_1-c_3=-1$ ⇒ $c=(\\frac12,\\frac32,\\frac32)$. Kiểm tra hệ số $x^2$: $\\frac12-\\frac32=-1$ ✓."
    },
    {
     "t": "mc",
     "q": "Họ $\\{(1,0,-1),(1,2,1),(-2,4,1)\\}$ có sinh ra $\\mathbb R^3$ không?",
     "o": [
      "Có, vì $\\det=-10\\ne0$",
      "Không, vì $\\det=0$",
      "Không, vì cần 4 véc tơ",
      "Chỉ sinh ra mặt phẳng"
     ],
     "a": 0,
     "why": "3 véc tơ trong $\\mathbb R^3$ sinh ra $\\mathbb R^3$ $\\iff$ định thức ma trận ghép khác 0. Ở đây $\\det=-10$."
    }
   ]
  },
  {
   "id": "d2l4",
   "icon": "🔗",
   "title": "Độc lập – phụ thuộc tuyến tính",
   "cards": [
    {
     "t": "html",
     "h": "Độc lập – phụ thuộc tuyến tính",
     "html": "<p>$\\{u_1,\\dots,u_n\\}$ <b>độc lập tuyến tính</b> nếu $c_1u_1+\\dots+c_nu_n=\\theta\\Rightarrow c_1=\\dots=c_n=0$.</p>\n<ul><li>Lập ma trận có các véc tơ là cột (hoặc dòng): ĐLTT $\\iff$ hạng = số véc tơ.</li>\n<li>$n$ véc tơ trong không gian $n$ chiều: ĐLTT $\\iff\\det\\ne0$; phụ thuộc $\\iff\\det=0$.</li>\n<li>Số véc tơ &gt; số chiều → chắc chắn phụ thuộc. Họ chứa $\\theta$ → phụ thuộc.</li>\n<li>Ma trận $2\\times2$, đa thức: đổi sang véc tơ toạ độ trong cơ sở chính tắc rồi xét như $\\mathbb R^n$.</li></ul>"
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Tìm $k$ để $\\{(1,2,1),(2,0,-3),(k,-1,0)\\}$ độc lập tuyến tính.",
     "o": [
      "$k\\ne-\\tfrac56$",
      "$k=-\\tfrac56$",
      "$k\\ne0$",
      "Mọi $k$"
     ],
     "a": 0,
     "why": "$\\det\\begin{pmatrix}1&2&k\\\\2&0&-1\\\\1&-3&0\\end{pmatrix}=-6k-5$. ĐLTT $\\iff\\det\\ne0\\iff k\\ne-\\frac56$."
    },
    {
     "t": "mc",
     "q": "Trong $M_{2\\times2}$, $u_1=\\begin{pmatrix}1&2\\\\0&-1\\end{pmatrix}$, $u_2=\\begin{pmatrix}-1&0\\\\k&1\\end{pmatrix}$, $u_3=\\begin{pmatrix}0&1\\\\1&2\\end{pmatrix}$. Họ ĐLTT khi:",
     "o": [
      "Với mọi $k$",
      "$k\\ne0$",
      "$k=1$",
      "Không có $k$ nào"
     ],
     "a": 0,
     "why": "Đổi sang toạ độ: $(1,2,0,-1)$, $(-1,0,k,1)$, $(0,1,1,2)$. Ma trận $4\\times3$ luôn có định thức con cấp 3 khác 0 (chọn các thành phần 1, 2, 4: $\\begin{vmatrix}1&-1&0\\\\2&0&1\\\\-1&1&2\\end{vmatrix}=4\\ne0$, không chứa $k$) → hạng 3 với mọi $k$."
    },
    {
     "t": "mc",
     "q": "Trong $P_2$: $p_1=x-1$, $p_2=2x^2+1$, $p_3=x^2-kx+1$. Họ phụ thuộc tuyến tính khi:",
     "o": [
      "$k=\\tfrac12$",
      "$k=2$",
      "$k=-\\tfrac12$",
      "$k=0$"
     ],
     "a": 0,
     "why": "Toạ độ theo $(1,x,x^2)$: $(-1,1,0)$, $(1,0,2)$, $(1,-k,1)$. $\\det=1-2k=0\\iff k=\\frac12$."
    },
    {
     "t": "mc",
     "q": "Khẳng định nào đúng?",
     "o": [
      "4 véc tơ bất kỳ trong $\\mathbb R^3$ luôn phụ thuộc tuyến tính",
      "Mọi họ 3 véc tơ trong $\\mathbb R^3$ đều ĐLTT",
      "Họ chứa véc tơ $\\theta$ có thể ĐLTT",
      "Hai véc tơ tỉ lệ thì ĐLTT"
     ],
     "a": 0,
     "why": "Trong không gian $n$ chiều, họ có nhiều hơn $n$ véc tơ luôn phụ thuộc. Họ chứa $\\theta$ luôn phụ thuộc ($1\\cdot\\theta=\\theta$)."
    }
   ]
  },
  {
   "id": "d2l5",
   "icon": "🧱",
   "title": "Cơ sở – Số chiều",
   "cards": [
    {
     "t": "html",
     "h": "Cơ sở – Số chiều",
     "html": "<p><b>Cơ sở</b> = họ ĐLTT + sinh ra $V$. $\\dim V$ = số véc tơ của một cơ sở.</p>\n<ul><li>$\\dim\\mathbb R^n=n$, $\\dim P_n=n+1$, $\\dim M_{m\\times n}=mn$.</li>\n<li>Trong không gian $n$ chiều: $n$ véc tơ ĐLTT là cơ sở.</li>\n<li><b>Không gian nghiệm</b> của $AX=0$ ($n$ ẩn): $\\dim=n-\\operatorname{rank}A$; cơ sở = các véc tơ đi kèm ẩn tự do.</li>\n<li><b>Không gian sinh bởi họ $S$</b>: $\\dim=\\operatorname{rank}$ ma trận các véc tơ (xếp theo dòng); cơ sở = các dòng khác 0 của dạng bậc thang.</li></ul>"
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Tìm $k$ để $\\{(1,2,k),(0,-1,4),(k,2,1)\\}$ là cơ sở của $\\mathbb R^3$.",
     "o": [
      "$k\\ne1$ và $k\\ne-9$",
      "$k=1$ hoặc $k=-9$",
      "$k\\ne1$",
      "$k\\ne-9$"
     ],
     "a": 0,
     "why": "$\\det=(k-1)(k+9)$. Cơ sở $\\iff$ 3 véc tơ ĐLTT $\\iff\\det\\ne0$."
    },
    {
     "t": "mc",
     "q": "Trong $P_2$: $q_1=-x^2+1$, $q_2=kx^2+2x$, $q_3=x^2-x+1$. $S$ không là cơ sở khi:",
     "o": [
      "$k=-4$",
      "$k=4$",
      "$k=0$",
      "$k=2$"
     ],
     "a": 0,
     "why": "Toạ độ: $(1,0,-1)$, $(0,2,k)$, $(1,-1,1)$. $\\det=k+4$. Không là cơ sở $\\iff\\det=0\\iff k=-4$."
    },
    {
     "t": "mc",
     "q": "Số chiều không gian nghiệm của $\\begin{cases}2x_1+3x_2-x_3+x_4=0\\\\2x_1-3x_2+x_3+x_4=0\\end{cases}$:",
     "o": [
      "$2$",
      "$1$",
      "$3$",
      "$4$"
     ],
     "a": 0,
     "why": "$\\operatorname{rank}A=2$, số ẩn 4 ⇒ $\\dim=4-2=2$. Cơ sở: $(0,1,3,0)$ và $(-1,0,0,2)$."
    },
    {
     "t": "mc",
     "q": "$W=\\{(x_1,x_2,x_3,x_4): x_1-x_2+x_3+2x_4=0\\}$ có số chiều:",
     "o": [
      "$3$",
      "$1$",
      "$4$",
      "$2$"
     ],
     "a": 0,
     "why": "Một phương trình (hạng 1), 4 ẩn ⇒ $\\dim W=4-1=3$."
    },
    {
     "t": "mc",
     "q": "Không gian nghiệm của $\\begin{cases}x+2y+z=0\\\\3x+2y-z=0\\\\2x+3y+z=0\\end{cases}$ có số chiều:",
     "o": [
      "$1$",
      "$0$",
      "$2$",
      "$3$"
     ],
     "a": 0,
     "why": "Hạng ma trận hệ số $=2$ ($\\det=0$) ⇒ $\\dim=3-2=1$. Cơ sở: $(1,-1,1)$."
    },
    {
     "t": "mc",
     "q": "Số chiều của không gian sinh bởi $(2,2,3,4),(1,3,4,5),(3,5,7,9),(4,8,11,15)$:",
     "o": [
      "$3$",
      "$4$",
      "$2$",
      "$1$"
     ],
     "a": 0,
     "why": "Xếp 4 véc tơ thành dòng, khử Gauss: $u_3=u_1+u_2$ nhưng $u_4$ không thuộc span của $u_1,u_2$ → hạng $3$."
    },
    {
     "t": "mc",
     "q": "Số chiều của không gian sinh bởi $(2,3,5,7),(4,1,3,2),(8,7,13,16),(6,4,8,9)$:",
     "o": [
      "$2$",
      "$3$",
      "$4$",
      "$1$"
     ],
     "a": 0,
     "why": "$u_3=2u_1+u_2$, $u_4=u_1+u_2$ → hạng $2$; cơ sở $\\{u_1,u_2\\}$."
    }
   ]
  },
  {
   "id": "d2l6",
   "icon": "📍",
   "title": "Toạ độ – Đổi cơ sở",
   "cards": [
    {
     "t": "html",
     "h": "Toạ độ – Đổi cơ sở",
     "html": "<p>Toạ độ $[u]_B=(c_1,\\dots,c_n)$ với $u=\\sum c_iu_i$ → giải hệ.</p>\n<p><b>Ma trận chuyển</b> từ $B$ sang $B'$: $P_{B\\to B'}$ có cột $j$ = toạ độ của véc tơ thứ $j$ của $B'$ theo $B$.</p>\n$$[u]_B=P_{B\\to B'}\\,[u]_{B'},\\qquad P_{B'\\to B}=P_{B\\to B'}^{-1}$$\n<p>Nếu $B$ là cơ sở chính tắc: $P$ = ghép các véc tơ của $B'$ theo cột. Tổng quát (trong $\\mathbb R^n$): $P_{B\\to B'}=[B]^{-1}[B']$.</p>"
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Toạ độ của $v=(1,2,3)$ theo cơ sở $u_1=(1,2,-1),u_2=(0,-1,2),u_3=(-1,0,3)$ là:",
     "o": [
      "$(\\tfrac53;\\tfrac43;\\tfrac23)$",
      "$(1;2;3)$",
      "$(\\tfrac23;\\tfrac43;\\tfrac53)$",
      "$(2;1;1)$"
     ],
     "a": 0,
     "why": "Giải $c_1u_1+c_2u_2+c_3u_3=v$: $c=(\\frac53,\\frac43,\\frac23)$. Kiểm tra thành phần 1: $\\frac53-\\frac23=1$ ✓."
    },
    {
     "t": "mc",
     "q": "Trong $P_1$, cơ sở $p_1=x+1$, $p_2=2x+3$. Toạ độ của $q=4x-1$ là:",
     "o": [
      "$(14;-5)$",
      "$(-5;14)$",
      "$(4;-1)$",
      "$(-11;5)$"
     ],
     "a": 0,
     "why": "$c_1(x+1)+c_2(2x+3)=4x-1$: $\\begin{cases}c_1+2c_2=4\\\\c_1+3c_2=-1\\end{cases}$ ⇒ $c_2=-5$, $c_1=14$. Kiểm tra: $14x+14-10x-15=4x-1$ ✓."
    },
    {
     "t": "mc",
     "q": "Ma trận chuyển từ cơ sở chính tắc sang $S=\\{(1,-1,1),(2,1,-3),(3,2,-5)\\}$ là:",
     "o": [
      "$\\begin{pmatrix}1&2&3\\\\-1&1&2\\\\1&-3&-5\\end{pmatrix}$",
      "$\\begin{pmatrix}1&-1&1\\\\2&1&-3\\\\3&2&-5\\end{pmatrix}$",
      "$\\begin{pmatrix}1&1&1\\\\-3&-8&-5\\\\2&5&3\\end{pmatrix}$",
      "$I_3$"
     ],
     "a": 0,
     "why": "Cột $j$ = toạ độ của $v_j$ theo cơ sở chính tắc = chính $v_j$ → ghép các véc tơ theo cột. (Phương án {C} là ma trận nghịch đảo – ma trận chuyển theo chiều ngược lại.)"
    },
    {
     "t": "mc",
     "q": "Biết $P=\\frac12\\begin{pmatrix}-1&-3&-11\\\\1&3&7\\\\3&7&21\\end{pmatrix}$ là ma trận chuyển từ $B$ sang $B'$, $B=\\{(2,3,6),(1,-1,1),(1,2,3)\\}$ và $[u]_{B'}=(1,1,1)$. Tìm $u$.",
     "o": [
      "$(6;3;7)$",
      "$(1;1;1)$",
      "$(-15;11;31)$",
      "$(3;6;7)$"
     ],
     "a": 0,
     "why": "$[u]_B=P[u]_{B'}=\\frac12(-15,11,31)^T$. Rồi $u=\\sum c_iu_i=[B]\\,[u]_B=(6,3,7)$."
    },
    {
     "t": "mc",
     "q": "Trong $P_1$: $B=\\{3x+2,\\,-x+1\\}$, $B'=\\{x,\\,2x+5\\}$. Ma trận chuyển từ $B'$ sang $B$ (cột $j$ = toạ độ của véc tơ thứ $j$ của $B$ theo $B'$) là:",
     "o": [
      "$\\begin{pmatrix}\\frac{11}{5}&-\\frac75\\\\[2pt]\\frac25&\\frac15\\end{pmatrix}$",
      "$\\begin{pmatrix}3&-1\\\\2&1\\end{pmatrix}$",
      "$\\begin{pmatrix}0&2\\\\1&5\\end{pmatrix}$",
      "$\\begin{pmatrix}\\frac25&\\frac15\\\\[2pt]\\frac{11}5&-\\frac75\\end{pmatrix}$"
     ],
     "a": 0,
     "why": "Toạ độ của $3x+2$ theo $B'$: $a\\cdot x+b(2x+5)=3x+2$ ⇒ hệ số tự do $5b=2\\Rightarrow b=\\frac25$; hệ số $x$: $a+2b=3\\Rightarrow a=\\frac{11}5$. Cột 1 $=(\\frac{11}5,\\frac25)$. Toạ độ của $-x+1$: $5b=1\\Rightarrow b=\\frac15$, $a=-1-\\frac25=-\\frac75$. Cột 2 $=(-\\frac75,\\frac15)$."
    }
   ]
  },
  {
   "id": "d2l7",
   "icon": "➡️",
   "title": "Ánh xạ tuyến tính",
   "cards": [
    {
     "t": "html",
     "h": "Ánh xạ tuyến tính",
     "html": "<p>$T:V\\to W$ tuyến tính $\\iff T(u+v)=T(u)+T(v)$ và $T(ku)=kT(u)$.</p>\n<ul><li>Hệ quả: $T(\\theta)=\\theta$. Nếu $T(\\theta)\\ne\\theta$ (có hằng số tự do) → không tuyến tính.</li>\n<li>Các thành phần chỉ là tổ hợp bậc nhất của biến (không có $x^2$, $\\sin x$, $xy$, $|x|$, hằng số) → tuyến tính.</li>\n<li>Để chứng minh không tuyến tính: chỉ ra một phản ví dụ, vd $T(2u)\\ne2T(u)$.</li></ul>"
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Ánh xạ nào không tuyến tính?",
     "o": [
      "$f(x,y)=(x^2,\\sin y)$",
      "$f(x,y,z)=(3x+2z,\\,y+z,\\,y-x)$",
      "$f(x,y)=(2x-y,\\,0)$",
      "$f(p)=p'$ trên $P_2$"
     ],
     "a": 0,
     "why": "$f(2u)=(4x^2,\\sin2y)\\ne2f(u)$, ví dụ $u=(1,0)$: $f(2,0)=(4,0)\\ne(2,0)$. Các ánh xạ còn lại chỉ gồm tổ hợp bậc nhất."
    },
    {
     "t": "mc",
     "q": "$f:M_2\\to\\mathbb R$, $f\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=a^2+d^2$. Kết luận:",
     "o": [
      "Không tuyến tính vì $f(2A)=4f(A)$",
      "Tuyến tính",
      "Tuyến tính vì $f(0)=0$",
      "Không tuyến tính vì $f(0)\\ne0$"
     ],
     "a": 0,
     "why": "$f(0)=0$ chỉ là điều kiện cần. Với $A=I$: $f(2I)=8\\ne2f(I)=4$ → không tuyến tính."
    },
    {
     "t": "mc",
     "q": "$f(x,y)=ax+by+c$ là ánh xạ tuyến tính $\\mathbb R^2\\to\\mathbb R$ khi:",
     "o": [
      "$c=0$",
      "$a=b=0$",
      "$a=b$",
      "Mọi $a,b,c$"
     ],
     "a": 0,
     "why": "Cần $f(0,0)=c=0$; khi $c=0$ thì $f$ thoả cả hai điều kiện tuyến tính, $a,b$ tuỳ ý."
    }
   ]
  },
  {
   "id": "d2l8",
   "icon": "🎯",
   "title": "Hạt nhân và ảnh",
   "cards": [
    {
     "t": "html",
     "h": "Hạt nhân và ảnh",
     "html": "<p>$\\operatorname{Ker}T=\\{u: T(u)=\\theta\\}$ (giải hệ thuần nhất $A x=0$); $\\operatorname{Im}T$ sinh bởi các cột của ma trận $A$.</p>\n$$\\dim\\operatorname{Ker}T+\\dim\\operatorname{Im}T=\\dim V,\\qquad \\dim\\operatorname{Im}T=\\operatorname{rank}A$$\n<ul><li>$T$ đơn ánh $\\iff\\operatorname{Ker}T=\\{\\theta\\}$.</li>\n<li>Toán tử trên $\\mathbb R^n$: $\\det A\\ne0\\iff\\operatorname{Ker}T=\\{\\theta\\}\\iff\\operatorname{Im}T=\\mathbb R^n$.</li>\n<li>Đạo hàm $D:P_n\\to P_{n-1}$: $\\operatorname{Ker}D$ = các hằng số ($\\dim 1$).</li></ul>"
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "$T:\\mathbb R^2\\to\\mathbb R^2$ nhân với $A=\\begin{pmatrix}1&-2\\\\-2&4\\end{pmatrix}$. $\\dim\\operatorname{Ker}T$ và $\\dim\\operatorname{Im}T$:",
     "o": [
      "$1$ và $1$",
      "$0$ và $2$",
      "$2$ và $0$",
      "$1$ và $2$"
     ],
     "a": 0,
     "why": "$\\operatorname{rank}A=1$ (dòng 2 = −2 dòng 1) ⇒ $\\dim\\operatorname{Im}=1$, cơ sở $(1,-2)$; $\\dim\\operatorname{Ker}=2-1=1$, cơ sở $(2,1)$."
    },
    {
     "t": "mc",
     "q": "$T:\\mathbb R^3\\to\\mathbb R^3$ với $A=\\begin{pmatrix}2&-1&0\\\\0&-2&4\\\\-1&0&1\\end{pmatrix}$. $\\dim\\operatorname{Ker}T=?$",
     "o": [
      "$1$",
      "$0$",
      "$2$",
      "$3$"
     ],
     "a": 0,
     "why": "$\\det A=2(-2)+1(0+4)=0$ và có định thức con cấp 2 khác 0 ⇒ $\\operatorname{rank}A=2$, $\\dim\\operatorname{Ker}=3-2=1$."
    },
    {
     "t": "mc",
     "q": "$T(x_1,x_2,x_3,x_4)=(x_1+2x_2,\\ x_2+x_3,\\ x_1-x_4)$. $\\dim\\operatorname{Ker}T$ là:",
     "o": [
      "$1$",
      "$2$",
      "$0$",
      "$3$"
     ],
     "a": 0,
     "why": "Ma trận $3\\times4$ có hạng 3 ⇒ $\\dim\\operatorname{Ker}=4-3=1$, $\\dim\\operatorname{Im}=3$ ($T$ toàn ánh). Cơ sở Ker: $(2,-1,1,2)$."
    },
    {
     "t": "mc",
     "q": "$T(x,y,z)=(2x-6y+2z,\\ x-3y+z,\\ 3x-9y+3z)$. $\\dim\\operatorname{Im}T=?$",
     "o": [
      "$1$",
      "$2$",
      "$3$",
      "$0$"
     ],
     "a": 0,
     "why": "Cả 3 thành phần đều tỉ lệ với $x-3y+z$ → ma trận hạng 1 ⇒ $\\dim\\operatorname{Im}T=1$, cơ sở $(2,1,3)$."
    },
    {
     "t": "mc",
     "q": "Đạo hàm $D:P_3\\to P_2$, $D(p)=p'$. $\\operatorname{Ker}D$ là:",
     "o": [
      "Tập các đa thức hằng, $\\dim=1$",
      "$\\{0\\}$",
      "$P_2$",
      "Tập đa thức bậc 3"
     ],
     "a": 0,
     "why": "$p'=0\\iff p$ là hằng số. $\\dim\\operatorname{Ker}=1$, nên $\\dim\\operatorname{Im}=4-1=3=\\dim P_2$ (toàn ánh)."
    },
    {
     "t": "mc",
     "q": "$T:\\mathbb R^5\\to\\mathbb R^3$ tuyến tính có $\\dim\\operatorname{Im}T=3$. Khi đó $\\dim\\operatorname{Ker}T$ bằng:",
     "o": [
      "$2$",
      "$3$",
      "$5$",
      "$0$"
     ],
     "a": 0,
     "why": "Định lý số chiều: $\\dim\\operatorname{Ker}+\\dim\\operatorname{Im}=\\dim$ không gian nguồn $=5$ ⇒ $\\dim\\operatorname{Ker}=2$."
    }
   ]
  },
  {
   "id": "d2l9",
   "icon": "🗂️",
   "title": "Ma trận của ánh xạ tuyến tính",
   "cards": [
    {
     "t": "html",
     "h": "Ma trận của ánh xạ tuyến tính",
     "html": "<p><b>Quy tắc vàng:</b> cột $j$ của $A$ = toạ độ của $T(u_j)$ theo cơ sở <b>đích</b> $B'$.</p>\n$$[T(u)]_{B'}=A\\,[u]_B,\\qquad A\\ \\text{cỡ}\\ (\\dim W)\\times(\\dim V)$$\n<ol><li>Tính $T(u_j)$ với từng véc tơ cơ sở nguồn.</li><li>Tìm toạ độ theo $B'$ (giải hệ; nếu $B'$ chính tắc thì toạ độ = thành phần).</li><li>Xếp thành <b>cột</b>.</li></ol>\n<p>Hai cơ sở chính tắc: $A$ = bảng hệ số của công thức $T$. Với đa thức: toạ độ theo $1,x,x^2,\\dots$</p>"
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "$T(x,y)=(x+2y,\\,x-y,\\,2x+y)$, $B=\\{(1,2),(2,-1)\\}$, $B'$ chính tắc. Ma trận của $T$:",
     "o": [
      "$\\begin{pmatrix}5&0\\\\-1&3\\\\4&3\\end{pmatrix}$",
      "$\\begin{pmatrix}5&-1&4\\\\0&3&3\\end{pmatrix}$",
      "$\\begin{pmatrix}1&2\\\\1&-1\\\\2&1\\end{pmatrix}$",
      "$\\begin{pmatrix}-15&0\\\\-10&0\\\\39&3\\end{pmatrix}$"
     ],
     "a": 0,
     "why": "$T(1,2)=(5,-1,4)$, $T(2,-1)=(0,3,3)$. $B'$ chính tắc → toạ độ = thành phần; xếp thành cột. Cỡ $3\\times2$ ✓."
    },
    {
     "t": "mc",
     "q": "Cùng $T$ và $B$ như trên nhưng $B'=\\{(1,2,1),(-2,1,2),(0,1,1)\\}$. Cột 1 của ma trận là:",
     "o": [
      "$(-15;-10;39)^T$",
      "$(5;-1;4)^T$",
      "$(0;0;3)^T$",
      "$(-10;-15;39)^T$"
     ],
     "a": 0,
     "why": "Toạ độ của $T(u_1)=(5,-1,4)$ theo $B'$: giải $av_1+bv_2+cv_3=(5,-1,4)$ ⇒ $(a,b,c)=(-15,-10,39)$. Kiểm tra: $-15(1,2,1)-10(-2,1,2)+39(0,1,1)=(5,-1,4)$ ✓."
    },
    {
     "t": "mc",
     "q": "$T(x,y,z)=(x+y+2z,\\,x-y-z)$, $B$ chính tắc, $B'=\\{(1,2),(2,-1)\\}$. Cột 3 của ma trận là:",
     "o": [
      "$(0;1)^T$",
      "$(2;-1)^T$",
      "$(\\tfrac35;\\tfrac15)^T$",
      "$(1;0)^T$"
     ],
     "a": 0,
     "why": "$T(e_3)=(2,-1)=0\\cdot v_1+1\\cdot v_2$ → cột 3 là $(0,1)^T$. (Đầy đủ: $\\begin{pmatrix}\\frac35&-\\frac15&0\\\\\\frac15&\\frac35&1\\end{pmatrix}$.)"
    },
    {
     "t": "mc",
     "q": "$T:P_1\\to P_2$, $T(a_0+a_1x)=(a_0+a_1)-2a_1x+(-3a_0+2a_1)x^2$. Ma trận theo cơ sở chính tắc:",
     "o": [
      "$\\begin{pmatrix}1&1\\\\0&-2\\\\-3&2\\end{pmatrix}$",
      "$\\begin{pmatrix}1&0&-3\\\\1&-2&2\\end{pmatrix}$",
      "$\\begin{pmatrix}1&1\\\\-2&0\\\\2&-3\\end{pmatrix}$",
      "$\\begin{pmatrix}1&-2\\\\1&2\\end{pmatrix}$"
     ],
     "a": 0,
     "why": "$T(1)=1-3x^2\\to(1,0,-3)$; $T(x)=1-2x+2x^2\\to(1,-2,2)$. Xếp thành cột → ma trận $3\\times2$."
    },
    {
     "t": "mc",
     "q": "Ma trận chính tắc của phép đối xứng qua đường $y=x$ trong $\\mathbb R^2$:",
     "o": [
      "$\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$",
      "$\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}$",
      "$\\begin{pmatrix}0&-1\\\\-1&0\\end{pmatrix}$",
      "$\\begin{pmatrix}-1&0\\\\0&-1\\end{pmatrix}$"
     ],
     "a": 0,
     "why": "$(x,y)\\mapsto(y,x)$: $e_1\\to(0,1)$, $e_2\\to(1,0)$ → hai cột. Các phương án khác: {B} đối xứng qua $Ox$; {C} qua $y=-x$; {D} qua gốc."
    }
   ]
  },
  {
   "id": "d2l10",
   "icon": "🔍",
   "title": "Xác định T từ ảnh cơ sở / từ ma trận",
   "cards": [
    {
     "t": "html",
     "h": "Xác định T từ ảnh cơ sở / từ ma trận",
     "html": "<p><b>Biết $T(u_i)=v_i$:</b> viết $u=\\sum c_iu_i$ rồi $T(u)=\\sum c_iv_i$. Gọn: $[T]_{\\text{chính tắc}}=V\\,U^{-1}$ ($U,V$ ghép cột).</p>\n<p><b>Biết ma trận $A$ theo $B,B'$:</b> $T(u_j)=\\sum_i a_{ij}v_i$; sau đó như trên. Toán tử cùng cơ sở $B$: $[T]_{\\text{ct}}=PAP^{-1}$, $P=[u_1\\cdots u_n]$.</p>"
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "$T:\\mathbb R^2\\to\\mathbb R^3$ thoả $T(1,-1)=(0,5,-3)$, $T(2,1)=(3,1,0)$. Khi đó $T(x,y)=$",
     "o": [
      "$(x+y,\\ 2x-3y,\\ -x+2y)$",
      "$(x-y,\\ 2x+3y,\\ x+2y)$",
      "$(3x,\\ x+5y,\\ -3y)$",
      "$(y,\\ 5x,\\ -3x)$"
     ],
     "a": 0,
     "why": "$[T]=VU^{-1}$ với $U=\\begin{pmatrix}1&2\\\\-1&1\\end{pmatrix}$, $V=\\begin{pmatrix}0&3\\\\5&1\\\\-3&0\\end{pmatrix}$ → $[T]=\\begin{pmatrix}1&1\\\\2&-3\\\\-1&2\\end{pmatrix}$. Kiểm tra $T(1,-1)=(0,5,-3)$ ✓."
    },
    {
     "t": "mc",
     "q": "$A=\\begin{pmatrix}1&2&1\\\\1&-1&2\\\\2&1&-1\\end{pmatrix}$ là ma trận chính tắc của $T$. Khi đó $T(x,y,z)=$",
     "o": [
      "$(x+2y+z,\\ x-y+2z,\\ 2x+y-z)$",
      "$(x+y+2z,\\ 2x-y+z,\\ x+2y-z)$",
      "$(x+2y+z,\\ 2x-y+z,\\ x+2y-z)$",
      "$(x,\\ -y,\\ -z)$"
     ],
     "a": 0,
     "why": "Với cơ sở chính tắc: $T(x)=A\\,x$ – mỗi dòng của $A$ cho một thành phần. (Phương án {B} là đọc nhầm theo cột.)"
    },
    {
     "t": "mc",
     "q": "$A=\\begin{pmatrix}-9&2&-10\\\\-14&6&-9\\\\8&-2&8\\end{pmatrix}$ là ma trận của $f$ theo $B=\\{(2,-1,0),(-1,1,-1),(1,1,-2)\\}$. Tính $f(u_1)$.",
     "o": [
      "$(4;3;-2)$",
      "$(-9;-14;8)$",
      "$(2;-1;0)$",
      "$(-18;9;0)$"
     ],
     "a": 0,
     "why": "Cột 1 của $A$ là toạ độ của $f(u_1)$ theo $B$: $f(u_1)=-9u_1-14u_2+8u_3=(-18+14+8,\\ 9-14+8,\\ 0+14-16)=(4,3,-2)$."
    },
    {
     "t": "mc",
     "q": "Với $f$ ở câu trên, ma trận của $f$ theo cơ sở chính tắc là:",
     "o": [
      "$\\begin{pmatrix}1&-2&1\\\\2&1&-3\\\\-1&0&3\\end{pmatrix}$",
      "$\\begin{pmatrix}-9&2&-10\\\\-14&6&-9\\\\8&-2&8\\end{pmatrix}$",
      "$\\begin{pmatrix}4&3&-2\\\\1&1&0\\\\1&-3&3\\end{pmatrix}$",
      "$I_3$"
     ],
     "a": 0,
     "why": "$[f]_{ct}=PAP^{-1}$ với $P=[u_1\\,u_2\\,u_3]$. Kết quả $\\begin{pmatrix}1&-2&1\\\\2&1&-3\\\\-1&0&3\\end{pmatrix}$; kiểm tra cột: $[f]_{ct}u_1=(2+2,\\,4-1,\\,-2)=(4,3,-2)$ ✓."
    }
   ]
  },
  {
   "id": "d2l11",
   "icon": "🪞",
   "title": "Ma trận đồng dạng",
   "cards": [
    {
     "t": "html",
     "h": "Ma trận đồng dạng",
     "html": "<p>Toán tử $T$ có ma trận $A$ theo $B$, $P$ là ma trận chuyển từ $B$ sang $B'$. Khi đó ma trận theo $B'$:</p>\n$$A'=P^{-1}AP$$\n<p>Ma trận đồng dạng có cùng định thức, vết, đa thức đặc trưng, trị riêng, hạng.</p>"
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "$T$ có ma trận $A$ theo $B$, $P$ là ma trận chuyển từ $B$ sang $B'$. Ma trận của $T$ theo $B'$ là:",
     "o": [
      "$P^{-1}AP$",
      "$PAP^{-1}$",
      "$P^TAP$",
      "$AP$"
     ],
     "a": 0,
     "why": "$[u]_B=P[u]_{B'}$ ⇒ $[T(u)]_{B'}=P^{-1}[T(u)]_B=P^{-1}AP[u]_{B'}$."
    },
    {
     "t": "mc",
     "q": "Hai ma trận đồng dạng $A$ và $P^{-1}AP$ không nhất thiết có chung:",
     "o": [
      "Các véc tơ riêng",
      "Định thức",
      "Trị riêng",
      "Vết (tổng đường chéo)"
     ],
     "a": 0,
     "why": "Đa thức đặc trưng như nhau nên trị riêng, định thức, vết, hạng bằng nhau. Véc tơ riêng thì biến đổi: $v\\mapsto P^{-1}v$."
    }
   ]
  }
 ]
});
COURSE.units.push({
 "id": "d3",
 "subject": "dstt",
 "title": "Chương 3",
 "name": "Giá trị riêng, véc tơ riêng và dạng toàn phương",
 "icon": "🎯",
 "color": "purple",
 "lessons": [
  {
   "id": "d3l1",
   "icon": "📐",
   "title": "Tích vô hướng – Gram–Schmidt",
   "cards": [
    {
     "t": "html",
     "h": "Tích vô hướng – Gram–Schmidt",
     "html": "<p>Euclid: $\\langle u,v\\rangle=\\sum u_iv_i$, $\\|u\\|=\\sqrt{\\langle u,u\\rangle}$. Trực giao: $\\langle u,v\\rangle=0$.</p>\n<p>Có trọng số: $\\langle u,v\\rangle=\\sum w_iu_iv_i$. Trên $P_n$: $\\langle p,q\\rangle=\\int_{-1}^1p(x)q(x)\\,dx$.</p>\n<p><b>Gram–Schmidt:</b> $$v_1=u_1,\\quad v_k=u_k-\\sum_{i&lt;k}\\frac{\\langle u_k,v_i\\rangle}{\\langle v_i,v_i\\rangle}v_i,\\quad e_k=\\frac{v_k}{\\|v_k\\|}$$</p>\n<p class=\"warn\">Dùng đúng tích vô hướng đề cho (Euclid hay có trọng số) cả khi tính chuẩn.</p>"
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Với tích vô hướng Euclid, $u=(1,2,3)$, $v=(-1,0,2)$. Tính $\\langle u,v\\rangle$, $\\|u\\|$, $\\|v\\|$.",
     "o": [
      "$5;\\ \\sqrt{14};\\ \\sqrt5$",
      "$5;\\ 14;\\ 5$",
      "$7;\\ \\sqrt{14};\\ \\sqrt5$",
      "$-1;\\ \\sqrt6;\\ \\sqrt3$"
     ],
     "a": 0,
     "why": "$\\langle u,v\\rangle=-1+0+6=5$; $\\|u\\|=\\sqrt{1+4+9}=\\sqrt{14}$; $\\|v\\|=\\sqrt{1+0+4}=\\sqrt5$."
    },
    {
     "t": "mc",
     "q": "Tìm $k$ để $u=(2,1,10)$ và $v=(-1,0,k)$ trực giao.",
     "o": [
      "$k=\\tfrac15$",
      "$k=-\\tfrac15$",
      "$k=5$",
      "$k=2$"
     ],
     "a": 0,
     "why": "$\\langle u,v\\rangle=-2+10k=0\\Rightarrow k=\\frac15$."
    },
    {
     "t": "mc",
     "q": "Tìm $k$ để $\\{(k,1,1),(1,0,2),(k,-5,1)\\}$ là họ trực giao.",
     "o": [
      "$k=-2$",
      "$k=2$",
      "$k=\\pm2$",
      "Không có"
     ],
     "a": 0,
     "why": "$\\langle u_1,u_2\\rangle=k+2=0$, $\\langle u_1,u_3\\rangle=k^2-5+1=0$, $\\langle u_2,u_3\\rangle=k+2=0$. Cả ba thoả $\\iff k=-2$ ($k=2$ làm hỏng phương trình đầu)."
    },
    {
     "t": "mc",
     "q": "Trong $P_2$ với $\\langle u,v\\rangle=\\int_{-1}^1u(x)v(x)\\,dx$, cho $u=1-x+x^2$, $v=x-3x^2$. Tính $\\langle u,v\\rangle$.",
     "o": [
      "$-\\tfrac{58}{15}$",
      "$\\tfrac{58}{15}$",
      "$-\\tfrac{4}{3}$",
      "$0$"
     ],
     "a": 0,
     "why": "$uv=x-4x^2+4x^3-3x^4$. Trên $[-1,1]$ các lũy thừa lẻ cho tích phân 0: $\\int(-4x^2-3x^4)dx=-\\frac83-\\frac65=-\\frac{58}{15}$."
    },
    {
     "t": "mc",
     "q": "Gram–Schmidt (Euclid) cho $u_1=(1,1,1),u_2=(1,1,0),u_3=(1,0,0)$. Véc tơ $e_2$ là:",
     "o": [
      "$\\tfrac1{\\sqrt6}(1,1,-2)$",
      "$\\tfrac1{\\sqrt2}(1,1,0)$",
      "$\\tfrac1{\\sqrt2}(1,-1,0)$",
      "$\\tfrac13(1,1,-2)$"
     ],
     "a": 0,
     "why": "$v_2=u_2-\\frac{\\langle u_2,v_1\\rangle}{\\|v_1\\|^2}v_1=(1,1,0)-\\frac23(1,1,1)=\\frac13(1,1,-2)$. Chuẩn hoá: $\\|(1,1,-2)\\|=\\sqrt6$ → $e_2=\\frac{1}{\\sqrt6}(1,1,-2)$. ($e_3=\\frac1{\\sqrt2}(1,-1,0)$.)"
    },
    {
     "t": "mc",
     "q": "Với $\\langle u,v\\rangle=x_1y_1+2x_2y_2+3x_3y_3$, chuẩn của $u=(1,1,1)$ là:",
     "o": [
      "$\\sqrt6$",
      "$\\sqrt3$",
      "$6$",
      "$\\sqrt{14}$"
     ],
     "a": 0,
     "why": "$\\|u\\|^2=1+2+3=6$. Phải dùng đúng tích vô hướng có trọng số; dùng Euclid sẽ ra $\\sqrt3$ (sai). Vậy $e_1=\\frac1{\\sqrt6}(1,1,1)$."
    }
   ]
  },
  {
   "id": "d3l2",
   "icon": "⭐",
   "title": "Trị riêng – Véc tơ riêng",
   "cards": [
    {
     "t": "html",
     "h": "Trị riêng – Véc tơ riêng",
     "html": "<p>$\\lambda$ là trị riêng nếu $\\exists v\\ne\\theta$: $Av=\\lambda v$. <b>Phương trình đặc trưng:</b> $\\det(A-\\lambda I)=0$.</p>\n<p>Không gian riêng $E_\\lambda=\\operatorname{Ker}(A-\\lambda I)$, $\\dim E_\\lambda=n-\\operatorname{rank}(A-\\lambda I)$.</p>\n<ul><li>$\\sum\\lambda_i=\\operatorname{tr}A$, $\\prod\\lambda_i=\\det A$ → kiểm tra nhanh.</li>\n<li>Cấp 2: $\\lambda^2-(\\operatorname{tr}A)\\lambda+\\det A=0$.</li>\n<li>Ma trận tam giác: trị riêng = các phần tử đường chéo.</li>\n<li>Toán tử trên $P_n$: lập ma trận theo cơ sở chính tắc rồi tìm như trên.</li></ul>"
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Trị riêng của $\\begin{pmatrix}10&-9\\\\4&-2\\end{pmatrix}$:",
     "o": [
      "$\\lambda=4$ (bội 2)",
      "$\\lambda=1;\\ \\lambda=7$",
      "$\\lambda=10;\\ \\lambda=-2$",
      "$\\lambda=-4$ (bội 2)"
     ],
     "a": 0,
     "why": "$\\lambda^2-(\\operatorname{tr})\\lambda+\\det=\\lambda^2-8\\lambda+16=(\\lambda-4)^2$. (Không lấy đường chéo vì ma trận không tam giác.) $E_4$ có $\\dim1$, cơ sở $(3,2)$."
    },
    {
     "t": "mc",
     "q": "$A=\\begin{pmatrix}2&-1&2\\\\5&-3&3\\\\-1&0&-2\\end{pmatrix}$ có đa thức đặc trưng:",
     "o": [
      "$-(\\lambda+1)^3$",
      "$-(\\lambda-1)^3$",
      "$-(\\lambda-2)(\\lambda+3)(\\lambda+2)$",
      "$-(\\lambda+1)(\\lambda-1)^2$"
     ],
     "a": 0,
     "why": "Tính $\\det(A-\\lambda I)$ ra $-(\\lambda+1)^3$. Kiểm tra: $\\operatorname{tr}A=-3=3\\cdot(-1)$ ✓, $\\det A=-1=(-1)^3$ ✓. $\\dim E_{-1}=1$ (cơ sở $(1,1,-1)$) → không chéo hoá được."
    },
    {
     "t": "mc",
     "q": "$A=\\begin{pmatrix}0&1&0\\\\-4&4&0\\\\-2&1&2\\end{pmatrix}$. Không gian riêng $E_2$ có số chiều:",
     "o": [
      "$2$",
      "$1$",
      "$3$",
      "$0$"
     ],
     "a": 0,
     "why": "Đa thức đặc trưng $(\\lambda-2)^3$. $A-2I=\\begin{pmatrix}-2&1&0\\\\-4&2&0\\\\-2&1&0\\end{pmatrix}$ hạng 1 ⇒ $\\dim E_2=3-1=2$; cơ sở $(1,2,0),(0,0,1)$. Bội đại số 3 > 2 → không chéo hoá được."
    },
    {
     "t": "mc",
     "q": "$T(x,y,z)=(x+2y+2z,\\,2x+y+2z,\\,2x+2y+z)$. Trị riêng của $T$:",
     "o": [
      "$5$ và $-1$ (bội 2)",
      "$1,2,5$",
      "$-5$ và $1$ (bội 2)",
      "$5$ (bội 3)"
     ],
     "a": 0,
     "why": "$A=\\begin{pmatrix}1&2&2\\\\2&1&2\\\\2&2&1\\end{pmatrix}=2J-I$ ($J$: toàn số 1). Véc tơ $(1,1,1)$: $A(1,1,1)=5(1,1,1)$. Vết $=3=5+2\\lambda$ ⇒ $\\lambda=-1$ (bội 2). $E_{-1}$: $x+y+z=0$, $\\dim2$."
    },
    {
     "t": "mc",
     "q": "$T(x,y,z)=(3x-2y,\\,-2x+3y,\\,5z)$. Trị riêng:",
     "o": [
      "$1$ và $5$ (bội 2)",
      "$3,3,5$",
      "$1,3,5$",
      "$-1,5,5$"
     ],
     "a": 0,
     "why": "Ma trận khối $\\begin{pmatrix}3&-2\\\\-2&3\\end{pmatrix}\\oplus(5)$. Khối $2\\times2$: $\\lambda^2-6\\lambda+5=0\\Rightarrow1;5$. Cộng thêm 5 ⇒ $\\{1,5,5\\}$."
    },
    {
     "t": "mc",
     "q": "$T:P_2\\to P_2$, $T(a_0+a_1x+a_2x^2)=(5a_0+6a_1+2a_2)-(a_1+8a_2)x+(a_0-2a_2)x^2$. Trị riêng:",
     "o": [
      "$3$ (bội 2) và $-4$",
      "$5,-1,-2$",
      "$1,2,3$",
      "$-3$ (bội 2) và $4$"
     ],
     "a": 0,
     "why": "Ma trận theo $(1,x,x^2)$ (cột = ảnh của $1,x,x^2$): $\\begin{pmatrix}5&6&2\\\\0&-1&-8\\\\1&0&-2\\end{pmatrix}$. Đa thức đặc trưng $-(\\lambda-3)^2(\\lambda+4)$. Kiểm tra vết: $3+3-4=2=5-1-2$ ✓."
    },
    {
     "t": "mc",
     "q": "$A=\\begin{pmatrix}1&2\\\\3&2\\end{pmatrix}$ là ma trận của $T$ theo $B=\\{(1,2),(1,-1)\\}$. Trị riêng của $T$:",
     "o": [
      "$4$ và $-1$",
      "$1$ và $2$",
      "$3$ và $0$",
      "Phụ thuộc cơ sở $B$"
     ],
     "a": 0,
     "why": "Trị riêng không phụ thuộc cơ sở (ma trận đồng dạng). $\\lambda^2-3\\lambda-4=0\\Rightarrow4;-1$. Nhưng véc tơ riêng phải đổi về: toạ độ $(2,3)$ của $E_4$ ứng với $2u_1+3u_2=(5,1)$."
    },
    {
     "t": "mc",
     "q": "Với $A$ vuông cấp 3 có trị riêng $1,2,3$. Khẳng định sai:",
     "o": [
      "$\\det A=6$",
      "$\\operatorname{tr}A=6$",
      "$A$ chéo hoá được",
      "$\\det A=0$"
     ],
     "a": 3,
     "why": "$\\det A=\\prod\\lambda_i=6$, $\\operatorname{tr}A=\\sum\\lambda_i=6$, và 3 trị riêng phân biệt ⇒ chéo hoá được. Vậy khẳng định $\\det A=0$ là sai."
    }
   ]
  },
  {
   "id": "d3l3",
   "icon": "↘️",
   "title": "Chéo hoá ma trận",
   "cards": [
    {
     "t": "html",
     "h": "Chéo hoá ma trận",
     "html": "<p>$A$ (cấp $n$) chéo hoá được ($A=PDP^{-1}$) $\\iff$ có $n$ véc tơ riêng ĐLTT $\\iff$ mỗi $\\lambda$: <b>bội hình học</b> $\\dim E_\\lambda$ = <b>bội đại số</b>.</p>\n<ul><li>Đủ: $n$ trị riêng phân biệt.</li>\n<li>$P$ = ghép véc tơ riêng theo cột; $D=\\operatorname{diag}(\\lambda_i)$ đúng thứ tự.</li>\n<li>Lũy thừa: $A^k=PD^kP^{-1}$.</li></ul>\n<p class=\"warn\">Trị riêng bội 2 mà $\\dim E_\\lambda=1$ → không chéo hoá được.</p>"
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Chéo hoá $A=\\begin{pmatrix}-14&12\\\\-20&17\\end{pmatrix}$: $D$ và $P$ là:",
     "o": [
      "$D=\\operatorname{diag}(1,2)$, $P=\\begin{pmatrix}4&3\\\\5&4\\end{pmatrix}$",
      "$D=\\operatorname{diag}(-14,17)$",
      "$D=\\operatorname{diag}(1,2)$, $P=\\begin{pmatrix}4&5\\\\3&4\\end{pmatrix}$",
      "Không chéo hoá được"
     ],
     "a": 0,
     "why": "$\\lambda^2-3\\lambda+2=0\\Rightarrow\\lambda=1,2$. $\\lambda=1$: $-15x+12y=0\\Rightarrow(4,5)$; $\\lambda=2$: $-16x+12y=0\\Rightarrow(3,4)$. Ghép theo cột: $P=\\begin{pmatrix}4&3\\\\5&4\\end{pmatrix}$."
    },
    {
     "t": "mc",
     "q": "Ma trận nào không chéo hoá được?",
     "o": [
      "$\\begin{pmatrix}5&0&0\\\\0&5&0\\\\0&1&5\\end{pmatrix}$",
      "$\\begin{pmatrix}0&1&0\\\\-2&3&0\\\\-1&1&1\\end{pmatrix}$",
      "$\\begin{pmatrix}2&0&0\\\\-2&3&-1\\\\3&-2&2\\end{pmatrix}$",
      "$\\begin{pmatrix}4&2&2\\\\2&4&2\\\\2&2&4\\end{pmatrix}$"
     ],
     "a": 0,
     "why": "{A}: $\\lambda=5$ bội 3, $A-5I$ hạng 1 ⇒ $\\dim E_5=2<3$ → không chéo hoá được. {B}: $\\lambda=1$ (bội 2, $\\dim E_1=2$), $2$ → được. {C}: $1,2,4$ phân biệt → được. {D}: đối xứng → được."
    },
    {
     "t": "mc",
     "q": "$A=\\begin{pmatrix}-2&0&0&0\\\\0&-2&5&-5\\\\0&0&3&0\\\\0&0&0&3\\end{pmatrix}$:",
     "o": [
      "Chéo hoá được, $D=\\operatorname{diag}(-2,-2,3,3)$",
      "Không chéo hoá được vì có trị riêng bội",
      "Chéo hoá được, $D=\\operatorname{diag}(-2,3,3,3)$",
      "Không có trị riêng thực"
     ],
     "a": 0,
     "why": "Tam giác trên → trị riêng $-2,-2,3,3$. $\\dim E_{-2}=2$ (cơ sở $e_1,e_2$), $\\dim E_3=2$ (cơ sở $(0,1,1,0),(0,-1,0,1)$). Bội hình học = bội đại số → chéo hoá được."
    },
    {
     "t": "mc",
     "q": "$A=\\begin{pmatrix}1&0\\\\-1&2\\end{pmatrix}$. Tính $A^{20}$.",
     "o": [
      "$\\begin{pmatrix}1&0\\\\1-2^{20}&2^{20}\\end{pmatrix}$",
      "$\\begin{pmatrix}1&0\\\\-20&2^{20}\\end{pmatrix}$",
      "$\\begin{pmatrix}1&0\\\\-1&2^{20}\\end{pmatrix}$",
      "$\\begin{pmatrix}1&0\\\\2^{20}-1&2^{20}\\end{pmatrix}$"
     ],
     "a": 0,
     "why": "Trị riêng $1$ (véc tơ $(1,1)$), $2$ (véc tơ $(0,1)$). $A^{20}=PD^{20}P^{-1}$ với $P=\\begin{pmatrix}1&0\\\\1&1\\end{pmatrix}$ ⇒ phần tử $(2,1)=1-2^{20}=-1048575$."
    },
    {
     "t": "mc",
     "q": "$A=\\begin{pmatrix}3&4\\\\2&1\\end{pmatrix}$ là ma trận của $T$ theo $B=\\{u_1=(1,2),u_2=(1,1)\\}$. Một cơ sở của $\\mathbb R^2$ làm ma trận của $T$ có dạng chéo là:",
     "o": [
      "$\\{(0,-1),\\ (3,5)\\}$",
      "$\\{(-1,1),\\ (2,1)\\}$",
      "$\\{(1,2),\\ (1,1)\\}$",
      "$\\{(1,0),\\ (0,1)\\}$"
     ],
     "a": 0,
     "why": "Trị riêng của $A$: $\\lambda^2-4\\lambda-5=0\\Rightarrow-1;5$. Véc tơ riêng (dạng toạ độ theo $B$): $(-1,1)$ và $(2,1)$. Đổi về véc tơ thật: $-u_1+u_2=(0,-1)$, $2u_1+u_2=(3,5)$. Phương án {B} là bẫy: quên đổi từ toạ độ sang véc tơ."
    }
   ]
  },
  {
   "id": "d3l4",
   "icon": "⟂",
   "title": "Chéo hoá trực giao",
   "cards": [
    {
     "t": "html",
     "h": "Chéo hoá trực giao",
     "html": "<p>Ma trận <b>đối xứng</b> thực luôn chéo hoá trực giao được: $A=QDQ^T$, $Q^TQ=I$ (điều kiện cần và đủ: $A^T=A$).</p>\n<ol><li>Tìm trị riêng, véc tơ riêng.</li><li>Trong mỗi $E_\\lambda$ có $\\dim\\ge2$: Gram–Schmidt.</li><li>Chuẩn hoá, ghép cột → $Q$. Khi đó $Q^{-1}=Q^T$.</li></ol>\n<p>Véc tơ riêng ứng với trị riêng khác nhau của ma trận đối xứng tự động trực giao.</p>"
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Ma trận vuông thực $A$ chéo hoá trực giao được khi và chỉ khi:",
     "o": [
      "$A^T=A$",
      "$\\det A\\ne0$",
      "$A$ có $n$ trị riêng phân biệt",
      "$A^TA=I$"
     ],
     "a": 0,
     "why": "Định lý phổ: chéo hoá trực giao được $\\iff A$ đối xứng."
    },
    {
     "t": "mc",
     "q": "Tìm $\\lambda$ để $A=\\begin{pmatrix}1&\\lambda&2\\\\0&2&-1\\\\2&-1&3\\end{pmatrix}$ chéo hoá trực giao được.",
     "o": [
      "$\\lambda=0$",
      "$\\lambda=2$",
      "$\\lambda=-1$",
      "Mọi $\\lambda$"
     ],
     "a": 0,
     "why": "Cần $A^T=A$: $a_{12}=a_{21}\\Rightarrow\\lambda=0$."
    },
    {
     "t": "mc",
     "q": "Chéo hoá trực giao $A=\\begin{pmatrix}4&2&2\\\\2&4&2\\\\2&2&4\\end{pmatrix}$: $P^{-1}AP=$",
     "o": [
      "$\\operatorname{diag}(2,2,8)$",
      "$\\operatorname{diag}(4,4,4)$",
      "$\\operatorname{diag}(2,8,8)$",
      "$\\operatorname{diag}(0,6,6)$"
     ],
     "a": 0,
     "why": "$A=2I+2J$. $J$ có trị riêng $3,0,0$ ⇒ $A$: $8,2,2$. $E_8=\\operatorname{span}(1,1,1)$; $E_2$: $x+y+z=0$ (cần Gram–Schmidt). Kiểm tra vết $12=2+2+8$ ✓."
    },
    {
     "t": "mc",
     "q": "Với $A=\\begin{pmatrix}4&2&2\\\\2&4&2\\\\2&2&4\\end{pmatrix}$, một bộ cột trực chuẩn hợp lệ của $P$ cho $E_2$ là:",
     "o": [
      "$\\tfrac{1}{\\sqrt2}(-1,1,0)$, $\\tfrac1{\\sqrt6}(-1,-1,2)$",
      "$(-1,1,0)$, $(-1,0,1)$",
      "$\\tfrac1{\\sqrt2}(-1,1,0)$, $\\tfrac1{\\sqrt2}(-1,0,1)$",
      "$\\tfrac1{\\sqrt3}(1,1,1)$, $\\tfrac1{\\sqrt2}(1,-1,0)$"
     ],
     "a": 0,
     "why": "Cơ sở $E_2$: $(-1,1,0),(-1,0,1)$ – không trực giao (tích vô hướng 1). Gram–Schmidt: $v_2=(-1,0,1)-\\frac12(-1,1,0)=\\frac12(-1,-1,2)$. Chuẩn hoá → phương án {A}. Phương án {B} chưa chuẩn hoá, {C} chưa trực giao."
    },
    {
     "t": "mc",
     "q": "Trị riêng của $\\begin{pmatrix}5&3\\sqrt3\\\\3\\sqrt3&-1\\end{pmatrix}$:",
     "o": [
      "$8$ và $-4$",
      "$5$ và $-1$",
      "$4$ và $-8$",
      "$2$ và $2$"
     ],
     "a": 0,
     "why": "$\\lambda^2-4\\lambda+(-5-27)=\\lambda^2-4\\lambda-32=0\\Rightarrow\\lambda=8;-4$."
    },
    {
     "t": "mc",
     "q": "$T(x,y,z)=(3x+y+z,\\,x+5y+z,\\,x+y+3z)$. Trị riêng của $T$:",
     "o": [
      "$2,3,6$",
      "$3,5,3$",
      "$1,4,6$",
      "$2,2,7$"
     ],
     "a": 0,
     "why": "Ma trận đối xứng $\\begin{pmatrix}3&1&1\\\\1&5&1\\\\1&1&3\\end{pmatrix}$, đa thức đặc trưng $-(\\lambda-2)(\\lambda-3)(\\lambda-6)$. Véc tơ riêng $(-1,0,1),(1,-1,1),(1,2,1)$ đôi một trực giao."
    }
   ]
  },
  {
   "id": "d3l5",
   "icon": "🥣",
   "title": "Dạng toàn phương – Ma trận",
   "cards": [
    {
     "t": "html",
     "h": "Dạng toàn phương – Ma trận",
     "html": "<p>$Q(x)=x^TAx$, $A$ đối xứng. Hệ số $x_i^2$ → đường chéo; hệ số $x_ix_j$ <b>chia đôi</b> đặt vào $(i,j)$ và $(j,i)$.</p>\n<p>Ví dụ: $3x^2+2y^2+4xy \\Rightarrow A=\\begin{pmatrix}3&amp;2\\\\2&amp;2\\end{pmatrix}$.</p>"
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Ma trận của dạng toàn phương $Q=3x^2+5y^2+3z^2+2xy+2yz+2xz$:",
     "o": [
      "$\\begin{pmatrix}3&1&1\\\\1&5&1\\\\1&1&3\\end{pmatrix}$",
      "$\\begin{pmatrix}3&2&2\\\\2&5&2\\\\2&2&3\\end{pmatrix}$",
      "$\\begin{pmatrix}3&2&0\\\\0&5&2\\\\2&0&3\\end{pmatrix}$",
      "$\\begin{pmatrix}3&0&0\\\\0&5&0\\\\0&0&3\\end{pmatrix}$"
     ],
     "a": 0,
     "why": "Hệ số $2xy$ chia đôi → $a_{12}=a_{21}=1$, tương tự với $yz,xz$. Phương án {B} là lỗi quên chia đôi."
    }
   ]
  },
  {
   "id": "d3l6",
   "icon": "🧮",
   "title": "Đưa về dạng chính tắc",
   "cards": [
    {
     "t": "html",
     "h": "Đưa về dạng chính tắc",
     "html": "<p><b>Trực giao:</b> $A=QDQ^T$, đặt $x=Qy$ → $Q=\\lambda_1y_1^2+\\dots+\\lambda_ny_n^2$ ($\\lambda_i$ là trị riêng của $A$).</p>\n<p><b>Lagrange:</b> gom các số hạng chứa $x_1$, bổ sung bình phương đủ, lặp lại. Nếu không có bình phương nào: đặt $x_1=y_1+y_2,\\ x_2=y_1-y_2$.</p>\n<p>Hệ số chính tắc theo Lagrange có thể khác trị riêng, nhưng <b>số hệ số dương/âm</b> luôn như nhau (luật quán tính).</p>"
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Dạng chính tắc (trực giao) của $Q=3x^2+5y^2+3z^2+2xy+2yz+2xz$:",
     "o": [
      "$2y_1^2+3y_2^2+6y_3^2$",
      "$3y_1^2+5y_2^2+3y_3^2$",
      "$y_1^2+y_2^2+y_3^2$",
      "$2y_1^2-3y_2^2+6y_3^2$"
     ],
     "a": 0,
     "why": "Hệ số chính tắc = trị riêng của ma trận $\\begin{pmatrix}3&1&1\\\\1&5&1\\\\1&1&3\\end{pmatrix}$: $2,3,6$ (vết $11$ ✓)."
    },
    {
     "t": "mc",
     "q": "$Q=3x^2+2y^2+z^2+4xy+4yz$ đưa về dạng chính tắc trực giao:",
     "o": [
      "$5y_1^2+2y_2^2-y_3^2$",
      "$3y_1^2+2y_2^2+y_3^2$",
      "$5y_1^2+2y_2^2+y_3^2$",
      "$4y_1^2+2y_2^2$"
     ],
     "a": 0,
     "why": "Ma trận $\\begin{pmatrix}3&2&0\\\\2&2&2\\\\0&2&1\\end{pmatrix}$, đa thức đặc trưng $-(\\lambda-5)(\\lambda-2)(\\lambda+1)$. Vết $6=5+2-1$ ✓."
    },
    {
     "t": "mc",
     "q": "$Q=2x^2+3y^2+2z^2+2xy+2yz$ (phép đổi biến trực giao) có dạng:",
     "o": [
      "$y_1^2+2y_2^2+4y_3^2$",
      "$2y_1^2+3y_2^2+2y_3^2$",
      "$y_1^2+3y_2^2+3y_3^2$",
      "$-y_1^2+2y_2^2+6y_3^2$"
     ],
     "a": 0,
     "why": "Ma trận $\\begin{pmatrix}2&1&0\\\\1&3&1\\\\0&1&2\\end{pmatrix}$, trị riêng $1,2,4$ (vết $7$, định thức $8$ ✓)."
    },
    {
     "t": "mc",
     "q": "$Q=2x_1x_2-2x_1x_3+2x_2x_3$ có dạng chính tắc trực giao:",
     "o": [
      "$y_1^2+y_2^2-2y_3^2$",
      "$2y_1^2-y_2^2-y_3^2$",
      "$y_1^2-y_2^2$",
      "$y_1^2+y_2^2+y_3^2$"
     ],
     "a": 0,
     "why": "Ma trận $\\begin{pmatrix}0&1&-1\\\\1&0&1\\\\-1&1&0\\end{pmatrix}$, đa thức đặc trưng $-(\\lambda-1)^2(\\lambda+2)$ ⇒ trị riêng $1,1,-2$ (vết $0$ ✓)."
    },
    {
     "t": "mc",
     "q": "$Q(x)=5x_1^2+6x_2^2+4x_3^2-4x_1x_2-4x_1x_3$ có trị riêng (hệ số chính tắc):",
     "o": [
      "$2,5,8$",
      "$5,6,4$",
      "$1,6,8$",
      "$3,5,7$"
     ],
     "a": 0,
     "why": "Ma trận $\\begin{pmatrix}5&-2&-2\\\\-2&6&0\\\\-2&0&4\\end{pmatrix}$, trị riêng $2,5,8$ (vết $15$ ✓). Dạng chính tắc $2y_1^2+5y_2^2+8y_3^2$."
    },
    {
     "t": "mc",
     "q": "Rút gọn $Q=x^2+5y^2+2z^2+4xy-2yz$ bằng Lagrange:",
     "o": [
      "$(x+2y)^2+(y-z)^2+z^2$",
      "$(x+2y)^2+y^2+2z^2$",
      "$(x+2y)^2-(y+z)^2+3z^2$",
      "$x^2+(y-z)^2+z^2$"
     ],
     "a": 0,
     "why": "Gom $x$: $x^2+4xy=(x+2y)^2-4y^2$ ⇒ $Q=(x+2y)^2+y^2-2yz+2z^2$. Gom $y$: $y^2-2yz=(y-z)^2-z^2$ ⇒ $Q=(x+2y)^2+(y-z)^2+z^2$. Đổi biến $X=x+2y,\\ Y=y-z,\\ Z=z$."
    },
    {
     "t": "mc",
     "q": "Rút gọn $Q=x^2+5y^2+5z^2-4xy-4yz$ bằng Lagrange:",
     "o": [
      "$(x-2y)^2+(y-2z)^2+z^2$",
      "$(x-2y)^2+y^2+5z^2$",
      "$(x+2y)^2+(y+2z)^2+z^2$",
      "$(x-2y)^2+(y-2z)^2-z^2$"
     ],
     "a": 0,
     "why": "$x^2-4xy=(x-2y)^2-4y^2$ ⇒ $Q=(x-2y)^2+y^2-4yz+5z^2=(x-2y)^2+(y-2z)^2+z^2$."
    },
    {
     "t": "mc",
     "q": "Rút gọn $Q=3x^2+y^2+35z^2-6xz+10yz$ bằng Lagrange:",
     "o": [
      "$3(x-z)^2+(y+5z)^2+7z^2$",
      "$3(x-z)^2+(y+5z)^2+32z^2$",
      "$(3x-z)^2+(y+5z)^2+z^2$",
      "$3(x+z)^2+(y-5z)^2+7z^2$"
     ],
     "a": 0,
     "why": "$3x^2-6xz=3(x-z)^2-3z^2$; $y^2+10yz=(y+5z)^2-25z^2$. Phần $z^2$ còn lại: $35-3-25=7$. Kiểm tra: $\\det A=21=3\\cdot1\\cdot7$ ✓."
    }
   ]
  },
  {
   "id": "d3l7",
   "icon": "±",
   "title": "Xác định dấu – Sylvester",
   "cards": [
    {
     "t": "html",
     "h": "Xác định dấu – Sylvester",
     "html": "<p>$D_k$: định thức con chính góc trái trên cấp $k$.</p>\n<ul><li>Xác định dương $\\iff D_1&gt;0,D_2&gt;0,\\dots,D_n&gt;0$ $\\iff$ mọi $\\lambda_i&gt;0$.</li>\n<li>Xác định âm $\\iff$ dấu $D_k$ đan xen $-,+,-,\\dots$ $\\iff$ mọi $\\lambda_i&lt;0$.</li>\n<li>Trị riêng trái dấu → không xác định dấu.</li></ul>"
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "$Q=3x^2+5y^2+3z^2+2xy+2yz+2xz$ là:",
     "o": [
      "Xác định dương",
      "Xác định âm",
      "Không xác định dấu",
      "Nửa xác định dương"
     ],
     "a": 0,
     "why": "Sylvester: $D_1=3$, $D_2=14$, $D_3=36$ đều dương ⇒ xác định dương (khớp trị riêng $2,3,6>0$)."
    },
    {
     "t": "mc",
     "q": "$Q=3x^2+2y^2+z^2+4xy+4yz$ là:",
     "o": [
      "Không xác định dấu",
      "Xác định dương",
      "Xác định âm",
      "Nửa xác định dương"
     ],
     "a": 0,
     "why": "$D_1=3>0$, $D_2=2>0$ nhưng $D_3=-10<0$ ⇒ không xác định dương; trị riêng $5,2,-1$ trái dấu ⇒ không xác định dấu."
    },
    {
     "t": "mc",
     "q": "Dạng toàn phương $Q=x^TAx$ xác định âm khi:",
     "o": [
      "Dấu $D_1,D_2,D_3,\\dots$ đan xen $-,+,-,\\dots$",
      "Mọi $D_k<0$",
      "$\\det A<0$",
      "$D_1<0$"
     ],
     "a": 0,
     "why": "$Q$ xác định âm $\\iff -Q$ xác định dương $\\iff(-1)^kD_k>0$. Điều kiện “mọi $D_k<0$” là sai phổ biến."
    }
   ]
  },
  {
   "id": "d3l8",
   "icon": "🪐",
   "title": "Nhận dạng đường / mặt bậc hai",
   "cards": [
    {
     "t": "html",
     "h": "Nhận dạng đường / mặt bậc hai",
     "html": "<p>Đưa phần bậc hai về $\\lambda_1X^2+\\lambda_2Y^2(+\\lambda_3Z^2)$ bằng phép quay trực giao, rồi so sánh với vế phải.</p>\n<table class=\"tb\"><tr><th>Đường ($=d&gt;0$)</th><th>Mặt ($=d&gt;0$)</th></tr>\n<tr><td>$\\lambda_1,\\lambda_2&gt;0$: elip (tròn nếu bằng nhau)</td><td>3 dương: ellipsoid</td></tr>\n<tr><td>trái dấu: hypebol</td><td>2 dương 1 âm: hyperboloid một tầng</td></tr>\n<tr><td>một $\\lambda=0$ + số hạng bậc nhất: parabol</td><td>1 dương 2 âm: hyperboloid hai tầng</td></tr>\n<tr><td>$=0$ và cùng dấu: một điểm</td><td>một $\\lambda=0$: paraboloid / mặt trụ</td></tr></table>"
    }
   ],
   "quiz": [
    {
     "t": "mc",
     "q": "Đường $2x^2+4xy+5y^2=24$ là:",
     "o": [
      "Elip $\\tfrac{X^2}{24}+\\tfrac{Y^2}{4}=1$",
      "Hypebol",
      "Parabol",
      "Đường tròn"
     ],
     "a": 0,
     "why": "Ma trận $\\begin{pmatrix}2&2\\\\2&5\\end{pmatrix}$, trị riêng $1,6$ ⇒ $X^2+6Y^2=24$ ⇒ elip."
    },
    {
     "t": "mc",
     "q": "Đường $5x^2-4xy+8y^2-36=0$ là:",
     "o": [
      "Elip $\\tfrac{X^2}{9}+\\tfrac{Y^2}{4}=1$",
      "Đường tròn bán kính 6",
      "Hypebol",
      "Hai đường thẳng"
     ],
     "a": 0,
     "why": "Ma trận $\\begin{pmatrix}5&-2\\\\-2&8\\end{pmatrix}$, trị riêng $4,9$ ⇒ $4X^2+9Y^2=36$ ⇒ $\\frac{X^2}{9}+\\frac{Y^2}{4}=1$ (elip)."
    },
    {
     "t": "mc",
     "q": "Tập $\\{(x,y): 5x^2+8y^2-4xy=0\\}$ là:",
     "o": [
      "Một điểm $(0,0)$",
      "Elip",
      "Hai đường thẳng cắt nhau",
      "Tập rỗng"
     ],
     "a": 0,
     "why": "Trị riêng $4,9$ cùng dương ⇒ $4X^2+9Y^2=0\\iff X=Y=0$ → chỉ gốc toạ độ."
    },
    {
     "t": "mc",
     "q": "Đường $x^2+2xy+y^2+8x+y=0$ là:",
     "o": [
      "Parabol",
      "Elip",
      "Hypebol",
      "Hai đường thẳng song song"
     ],
     "a": 0,
     "why": "Phần bậc hai $(x+y)^2$, ma trận $\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix}$ có trị riêng $2,0$. Một trị riêng 0 và còn số hạng bậc nhất theo hướng còn lại ⇒ parabol."
    },
    {
     "t": "mc",
     "q": "Mặt $3x^2+3y^2+z^2+4\\sqrt2xz=1$ là:",
     "o": [
      "Hyperboloid một tầng",
      "Ellipsoid",
      "Hyperboloid hai tầng",
      "Paraboloid elliptic"
     ],
     "a": 0,
     "why": "Ma trận $\\begin{pmatrix}3&0&2\\sqrt2\\\\0&3&0\\\\2\\sqrt2&0&1\\end{pmatrix}$, trị riêng $5,3,-1$ ⇒ $5X^2+3Y^2-Z^2=1$: hai dương một âm, vế phải dương → hyperboloid một tầng."
    },
    {
     "t": "mc",
     "q": "Mặt $3x^2+2y^2+2z^2-8yz=16$ là:",
     "o": [
      "Hyperboloid một tầng",
      "Ellipsoid",
      "Hyperboloid hai tầng",
      "Mặt trụ"
     ],
     "a": 0,
     "why": "Ma trận khối $(3)\\oplus\\begin{pmatrix}2&-4\\\\-4&2\\end{pmatrix}$, trị riêng $3,6,-2$ ⇒ $3X^2+6Y^2-2Z^2=16$ → hyperboloid một tầng."
    }
   ]
  }
 ]
});
