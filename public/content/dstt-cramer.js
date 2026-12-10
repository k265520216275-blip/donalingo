/* Đại số tuyến tính: bài riêng cho mục 1.6 "Hệ Cramer và hệ thuần nhất" (đặt sau bài Hạng của ma trận) */
(function () {
  const lesson = {
    id: 'd1l8', icon: '⚖️', title: 'Hệ Cramer và hệ thuần nhất',
    cards: [
      { t: 'html', h: 'Hệ Cramer và hệ thuần nhất',
        html: '<p><b>Hệ Cramer</b> là hệ $n$ phương trình, $n$ ẩn $AX=B$ có $D=\\det A\\neq 0$. Hệ Cramer luôn có <b>nghiệm duy nhất</b>:</p>\n$$x_j=\\frac{D_j}{D},\\qquad j=1,\\dots,n$$\n<p>trong đó $D_j$ là định thức của ma trận thu được khi <b>thay cột $j$ của $A$ bằng cột hệ số tự do $B$</b>. Tương đương: $X=A^{-1}B$.</p>' },
      { t: 'html',
        html: '<p><b>Ví dụ.</b> $\\begin{cases}2x-y=1\\\\ x+3y=11\\end{cases}$</p>\n$$D=\\begin{vmatrix}2&-1\\\\1&3\\end{vmatrix}=7,\\quad D_x=\\begin{vmatrix}1&-1\\\\11&3\\end{vmatrix}=14,\\quad D_y=\\begin{vmatrix}2&1\\\\1&11\\end{vmatrix}=21$$\n<p>Vậy $x=14/7=2$, $y=21/7=3$.</p>\n<p class="warn">Lỗi hay gặp: dùng công thức Cramer khi $D=0$. Khi $D=0$ hệ không phải hệ Cramer: phải xét hạng (định lý Kronecker–Capelli). Với $n\\ge 3$, $D=D_1=\\dots=D_n=0$ <b>chưa chắc</b> hệ có vô số nghiệm.</p>' },
      { t: 'html', h: 'Hệ thuần nhất $AX=0$',
        html: '<ul>\n<li>Luôn có <b>nghiệm tầm thường</b> $X=0$, nên không bao giờ vô nghiệm.</li>\n<li>Có <b>nghiệm không tầm thường</b> $\\iff r(A)&lt;n$ (số ẩn). Với $A$ vuông: $\\iff \\det A=0$.</li>\n<li>Số phương trình <b>ít hơn</b> số ẩn $\\Rightarrow$ luôn có nghiệm không tầm thường.</li>\n<li>Tập nghiệm là một <b>không gian con</b> của $\\mathbb{R}^n$, số chiều $n-r(A)$. Một cơ sở của nó gọi là <b>hệ nghiệm cơ bản</b>.</li>\n</ul>\n<p class="warn">Mẹo nhớ: thuần nhất "chỉ có nghiệm 0" $\\iff$ $A$ vuông khả nghịch $\\iff$ $\\det A\\neq 0$.</p>' },
    ],
    quiz: [
      { t: 'mc', q: 'Hệ $\\begin{cases}2x-y=1\\\\ x+3y=11\\end{cases}$. Theo quy tắc Cramer, $D_x$ bằng', o: ['$14$', '$-8$', '$21$', '$7$'], a: 0, why: '$D_x=\\begin{vmatrix}1&-1\\\\11&3\\end{vmatrix}=1\\cdot3-(-1)\\cdot11=14$, nên $x=D_x/D=14/7=2$.' },
      { t: 'mc', q: 'Hệ $AX=B$ được gọi là hệ Cramer khi', o: ['$A$ vuông và $\\det A\\neq 0$', '$A$ vuông và $\\det A=0$', '$B=0$', 'Số phương trình nhiều hơn số ẩn'], a: 0, why: 'Hệ Cramer: số phương trình bằng số ẩn và định thức ma trận hệ số khác $0$; khi đó hệ có nghiệm duy nhất $x_j=D_j/D$.' },
      { t: 'mc', q: 'Hệ $\\begin{cases}x+y+z=6\\\\ 2x-y+z=3\\\\ x+2y-z=2\\end{cases}$ có $D=7$. Giá trị của $z$ là', o: ['$3$', '$21$', '$1$', '$2$'], a: 0, why: 'Thay cột 3 bằng cột tự do: $D_z=\\begin{vmatrix}1&1&6\\\\2&-1&3\\\\1&2&2\\end{vmatrix}=21$, nên $z=21/7=3$. Kiểm tra: $(x,y,z)=(1,2,3)$ thoả cả ba phương trình.' },
      { t: 'mc', q: 'Hệ thuần nhất $\\begin{cases}x+my=0\\\\ 2x+4y=0\\end{cases}$ có nghiệm không tầm thường khi', o: ['$m=2$', '$m=-2$', '$m\\neq 2$', 'Với mọi $m$'], a: 0, why: 'Hệ thuần nhất vuông có nghiệm không tầm thường $\\iff \\det A=0$: $\\begin{vmatrix}1&m\\\\2&4\\end{vmatrix}=4-2m=0\\iff m=2$.' },
      { t: 'mc', q: 'Hệ thuần nhất gồm 3 phương trình, 4 ẩn', o: ['Luôn có nghiệm không tầm thường', 'Chỉ có nghiệm tầm thường', 'Có thể vô nghiệm', 'Có nghiệm duy nhất khác $0$'], a: 0, why: '$r(A)\\le 3<4$ = số ẩn, nên hệ luôn có nghiệm không tầm thường. Hệ thuần nhất không bao giờ vô nghiệm vì luôn có nghiệm $X=0$.' },
      { t: 'mc', q: '$A$ là ma trận cỡ $3\\times 5$ có $r(A)=2$. Không gian nghiệm của hệ $AX=0$ có số chiều là', o: ['$3$', '$2$', '$1$', '$5$'], a: 0, why: 'Số chiều không gian nghiệm $= n-r(A)=5-2=3$ (với $n=5$ là số ẩn).' },
      { t: 'mc', q: 'Hệ $\\begin{cases}mx+y=1\\\\ x+my=1\\end{cases}$ là hệ Cramer khi', o: ['$m\\neq\\pm 1$', '$m=\\pm 1$', '$m\\neq 1$', '$m\\neq 0$'], a: 0, why: '$D=\\begin{vmatrix}m&1\\\\1&m\\end{vmatrix}=m^2-1\\neq 0\\iff m\\neq\\pm 1$.' },
    ],
  };
  const u = COURSE.units.find((x) => x.id === 'd1');
  if (!u || u.lessons.some((l) => l.id === lesson.id)) return;
  const at = u.lessons.findIndex((l) => l.id === 'd1l6');
  u.lessons.splice(at >= 0 ? at + 1 : u.lessons.length, 0, lesson);
})();
