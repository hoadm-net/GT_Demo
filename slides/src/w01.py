import sys, os
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from lib import *
D=Deck(os.path.join(HERE, 'build', 'w01'),'Thuật toán đồ thị – Tuần 1: Khái niệm về đồ thị','Thuật toán đồ thị · Tuần 1 · Khái niệm về đồ thị','2026-12-30T08:42:52Z')
EY='CHƯƠNG 1 · KHÁI NIỆM VỀ ĐỒ THỊ'
def fig(g,cap): return f'<div class="fig">{g}<p class="cap">{cap}</p></div>'

# ---------- 1. Bìa
deco=graph({'A':(120,120),'B':(470,70),'C':(300,300),'D':(560,330),'E':(110,440),'F':(400,520)},
           [('A','B'),('A','C'),('B','C'),('C','D'),('C','E'),('E','F'),('D','F'),('B','D')],680,600,label='Một đồ thị gồm 6 đỉnh và 8 cạnh',dark=True,z=1.12)
D.slide('cover',f'''
<div class="row center" style="height:792px">
<div class="col" style="gap:32px">
<p class="eyebrow">THUẬT TOÁN ĐỒ THỊ · TUẦN 1</p>
<h1>Khái niệm<br>về đồ thị</h1>
<p class="lead">Chương 1: định nghĩa, phân loại, thuật ngữ, bậc của đỉnh và một số dạng đồ thị</p>
<p style="margin-top:24px;color:#F8F7F3">Đinh Minh Hòa</p>
</div>
{deco}
</div>''','Buổi 1, 3 tiết. Giới thiệu môn học, cách đánh giá, rồi vào chương 1.',cls='dark',footer=False,section='Mở đầu: đồ thị là gì và phân loại đồ thị.')

# ---------- 2. Nội dung
items=[('1.1','Định nghĩa đồ thị','G = (V, E): đỉnh và cạnh'),('1.2','Phân loại đồ thị','Có hướng, đơn hay đa, có trọng số'),('1.3','Các thuật ngữ','Kề, đường đi, chu trình, liên thông'),('1.4','Bậc của đỉnh','Định lý bắt tay'),('1.5','Một số dạng đồ thị','Đầy đủ, vòng, bánh xe, hai phía, bù, phẳng')]
cards=''.join(f'<div class="card" style="flex:1;min-height:440px;padding:32px 24px"><p class="num">{a}</p><h3>{b}</h3><p class="note">{c}</p></div>' for a,b,c in items)
D.slide('noi-dung',f'<div class="row" style="gap:20px;align-items:stretch">{cards}</div>\n<p class="lead" style="margin-top:44px">Sau buổi học, bạn đọc được một hình vẽ đồ thị bằng đúng thuật ngữ và tính được bậc của mọi đỉnh.</p>',
 'Năm mục theo đúng đề cương. Nói trước: tuần 2 sẽ đưa các khái niệm này vào máy tính.',eyebrow=EY,title='Nội dung buổi học')

# ---------- 3. Quanh ta
D.slide('quanh-ta','''
<p class="lead" style="margin-bottom:36px">Ở đâu có các đối tượng và quan hệ giữa chúng, ở đó có đồ thị.</p>
<table class="roomy">
<tr><th style="width:36%">Bài toán</th><th style="width:22%">Đỉnh</th><th>Cạnh</th></tr>
<tr><td>Quan hệ bạn bè trên mạng xã hội</td><td>Người dùng</td><td>Hai người là bạn</td></tr>
<tr><td>Liên kết giữa các trang web</td><td>Trang web</td><td>Trang u có liên kết đến trang v</td></tr>
<tr><td>Điều kiện học trước</td><td>Học phần</td><td>u phải học trước v</td></tr>
<tr><td>Đường bộ giữa các thành phố</td><td>Thành phố</td><td>Đường nối trực tiếp, kèm số km</td></tr>
</table>''','Hỏi lớp thêm một ví dụ: các chuyến bay, mạng máy tính, sơ đồ tuyến xe buýt. Với mỗi ví dụ, hỏi: đỉnh là gì, cạnh là gì?',eyebrow=EY,title='Đồ thị ở quanh ta')

# ---------- 4. Định nghĩa
N4={'A':(80,80),'B':(480,80),'C':(280,230),'D':(280,400)}; E4=[('A','B'),('A','C'),('B','C'),('C','D')]
D.slide('dinh-nghia',f'''
<div class="row">
<div class="col">
<p class="formula">G = (V, E)</p>
<ul class="list">
<li><b class="ink">V</b> là tập <b class="ink">đỉnh</b>: hữu hạn, khác rỗng, biểu diễn các đối tượng.</li>
<li><b class="ink">E</b> là tập <b class="ink">cạnh</b>: mỗi cạnh nối hai đỉnh, biểu diễn một quan hệ.</li>
<li>Số đỉnh n = |V|, số cạnh m = |E|.</li>
</ul>
<div class="card" style="margin-top:8px">
<p class="ink">V = {{A, B, C, D}}</p>
<p class="ink">E = {{{{A, B}}, {{A, C}}, {{B, C}}, {{C, D}}}}</p>
<p class="note">n = 4, m = 4</p>
</div>
</div>
{graph(N4,E4,560,460,label='Đồ thị 4 đỉnh A, B, C, D với các cạnh A–B, A–C, B–C, C–D',z=1.3)}
</div>''','Cho sinh viên tự viết V và E từ hình trước khi hiện đáp án trong khung.',eyebrow=EY,title='Đồ thị gồm đỉnh và cạnh')

# ---------- 5. Hình vẽ khác nhau
N5={'C':(280,90),'D':(500,90),'A':(100,360),'B':(460,360)}
D.slide('cung-do-thi',f'''
<div class="row center" style="justify-content:center;gap:160px">
{fig(graph(N4,E4,560,460,label='Cách vẽ thứ nhất của đồ thị A, B, C, D',z=1.08),'Cách vẽ 1')}
{fig(graph(N5,E4,580,460,label='Cách vẽ thứ hai của cùng đồ thị A, B, C, D',z=1.08),'Cách vẽ 2')}
</div>
<p class="lead" style="margin-top:20px;text-align:center">Đồ thị chỉ quan tâm <b>đỉnh nào nối với đỉnh nào</b>, không quan tâm cách vẽ.</p>''',
 'Hai hình có cùng V và E nên là cùng một đồ thị. Vị trí của đỉnh, cạnh vẽ thẳng hay cong đều không quan trọng. Ý này dùng lại khi nói về đồ thị phẳng cuối buổi.',eyebrow=EY,title='Hai hình vẽ, một đồ thị')

# ---------- 6. Vô hướng / có hướng
N6={'A':(80,80),'B':(440,80),'C':(260,230),'D':(260,400)}
D.slide('co-huong',f'''
<div class="row" style="gap:48px">
<div class="col" style="align-items:center;gap:14px">
{graph(N6,E4,520,460,label='Đồ thị vô hướng với các cạnh A–B, A–C, B–C, C–D',z=1.02)}
<h3>Đồ thị vô hướng</h3>
<p style="text-align:center">Cạnh không có thứ tự: {{u, v}} = {{v, u}}</p>
</div>
<div class="col" style="align-items:center;gap:14px">
{graph(N6,[('A','B'),('B','A'),('A','C'),('C','B'),('C','D')],520,460,directed=True,label='Đồ thị có hướng với các cung A→B, B→A, A→C, C→B, C→D',z=1.02)}
<h3>Đồ thị có hướng</h3>
<p style="text-align:center">Cung đi từ u đến v: (u, v) ≠ (v, u)</p>
</div>
</div>''','Ví dụ: kết bạn trên Facebook là vô hướng, theo dõi trên Instagram là có hướng. Đường hai chiều và đường một chiều.',eyebrow=EY,title='Cạnh có hướng hay không?')

# ---------- 7. Đơn / đa / giả
T={'A':(70,250),'B':(370,250),'C':(220,80)}
g1=graph(T,[('A','B'),('A','C'),('B','C')],440,310,label='Đơn đồ thị: tam giác A, B, C',z=1.12)
g2=graph(T,[('A','B',{'bend':34,'k':'o'}),('A','B',{'bend':-34,'k':'o'}),('A','C'),('B','C')],440,310,label='Đa đồ thị: hai cạnh song song cùng nối A và B',z=1.12)
g3=graph({'A':(70,280),'B':(370,280),'C':(220,130)},[('A','B',{'bend':34,'k':'o'}),('A','B',{'bend':-34,'k':'o'}),('A','C'),('B','C'),('C','C',{'loop':True,'k':'o'})],440,340,label='Giả đồ thị: có cạnh song song A–B và một khuyên tại C',z=1.12)
def c7(g,t,a,b): return f'<div class="col" style="align-items:center;gap:16px">{g}<h3>{t}</h3><p class="small" style="text-align:center">{a}<br>{b}</p></div>'
D.slide('don-da',f'''
<div class="row" style="gap:32px;align-items:flex-end">
{c7(g1,'Đơn đồ thị','Không có cạnh song song','Không có khuyên')}
{c7(g2,'Đa đồ thị','Cho phép cạnh song song','Không có khuyên')}
{c7(g3,'Giả đồ thị','Cho phép cạnh song song','Cho phép khuyên')}
</div>
<p class="small" style="margin-top:24px">Màu cam: <b class="orange">cạnh song song</b> (cùng nối một cặp đỉnh) và <b class="orange">khuyên</b> (nối một đỉnh với chính nó).</p>''',
 'Với đồ thị có hướng: hai cung (A, B) và (B, A) ngược chiều nên không phải là cung song song. Môn học chủ yếu làm việc với đơn đồ thị.',eyebrow=EY,title='Có cạnh song song hoặc khuyên không?')

# ---------- 8. Trọng số
N8={'A':(80,90),'B':(520,90),'C':(300,250),'D':(80,410),'E':(520,410)}
E8=[('A','B',{'w':4}),('A','C',{'w':2}),('B','C',{'w':5}),('C','D',{'w':3}),('C','E',{'w':7}),('D','E',{'w':6})]
D.slide('trong-so',f'''
<div class="row">
{graph(N8,E8,600,500,label='Đồ thị có trọng số: A–B 4, A–C 2, B–C 5, C–D 3, C–E 7, D–E 6',z=1.2)}
<div class="col">
<p class="lead">Mỗi cạnh e mang một số <b>w(e)</b>: độ dài, chi phí hoặc thời gian.</p>
<ul class="list">
<li>Trọng số có thể âm, ví dụ khi cạnh là một khoản lãi hay lỗ.</li>
<li>Đồ thị không ghi trọng số gọi là đồ thị không có trọng số.</li>
</ul>
<div class="card"><p class="ink"><b>Ba câu hỏi độc lập với nhau</b></p><p class="note">Bản đồ đường một chiều có ghi số km là đồ thị có hướng và có trọng số.</p></div>
</div>
</div>''','Trọng số là nền tảng của chương 5 (đường đi ngắn nhất) và chương 6 (cây khung nhỏ nhất).',eyebrow=EY,title='Cạnh có trọng số không?')

# ---------- 9. Số cạnh tối đa (slide nhấn)
D.slide('toi-da','''
<div class="stack" style="height:792px;justify-content:center;gap:0">
<p class="eyebrow">CÂU HỎI NHANH</p>
<h2 style="margin-bottom:56px">Đơn đồ thị n đỉnh có tối đa bao nhiêu cạnh?</h2>
<div class="row" style="gap:96px">
<div class="col"><p class="big fragment">n(n – 1)/2</p><p class="lead">Vô hướng: mỗi cặp đỉnh có tối đa 1 cạnh.</p></div>
<div class="col"><p class="big fragment">n(n – 1)</p><p class="lead">Có hướng: mỗi cặp đỉnh có tối đa 2 cung ngược chiều.</p></div>
</div>
<p style="margin-top:56px">Với n = 5: tối đa 10 cạnh, hoặc 20 cung.</p>
</div>''','Để lớp đoán trước, rồi bấm để hiện từng công thức. Hỏi thêm: 6 đỉnh có thể có đúng 16 cạnh không? Không, tối đa 15.',cls='accent')

# ---------- 10. Chuyển phần: thuật ngữ
D.slide('phan-thuat-ngu','''
<div class="stack" style="height:792px;justify-content:center;gap:32px">
<p class="eyebrow">MỤC 1.3</p>
<h1>Các thuật ngữ trên đồ thị</h1>
<p class="lead">Kề và liên thuộc · Đường đi và chu trình · Tính liên thông · Đồ thị con</p>
</div>''','Các thuật ngữ này dùng xuyên suốt môn học.',cls='dark',section='Các thuật ngữ: kề, đường đi, chu trình, liên thông, đồ thị con.')

# ---------- 11. Kề, liên thuộc
G1={'1':(80,90),'2':(80,350),'3':(260,220),'4':(480,220),'5':(660,90),'6':(660,350),'7':(840,90),'8':(840,350)}
E1=[('1','2'),('1','3'),('2','3'),('3','4'),('4','5'),('4','6'),('5','6'),('7','8')]
D.slide('ke',f'''
<div class="row">
<div class="col" style="flex:none;width:1012px">
{graph(G1,E1,920,440,label='Đồ thị G1 gồm 8 đỉnh: tam giác 1, 2, 3; cạnh 3–4; tam giác 4, 5, 6; cạnh 7–8',kinds={'3':'o'},z=1.1)}
<p class="cap">Đồ thị G₁. Đỉnh 3 được tô màu cam.</p>
</div>
<div class="col">
<p>Xét cạnh e = {{u, v}}:</p>
<ul class="list">
<li>u và v <b class="ink">kề nhau</b>.</li>
<li>e <b class="ink">liên thuộc</b> với u và v.</li>
<li>u, v là hai <b class="ink">đầu mút</b> của e.</li>
</ul>
<div class="card"><p class="ink">Trong G₁, các đỉnh kề với 3 là 1, 2 và 4.</p></div>
</div>
</div>''','Kề là quan hệ giữa đỉnh với đỉnh. Liên thuộc là quan hệ giữa cạnh với đỉnh. Hỏi: các cạnh liên thuộc với đỉnh 4? Với đồ thị có hướng, cung (u, v): u là đỉnh đầu, v là đỉnh cuối, và v kề với u.',eyebrow=EY,title='Kề và liên thuộc')

# ---------- 12. Đường đi, chu trình
EP=[('1','2',{'k':'o'}),('1','3'),('2','3',{'k':'o'}),('3','4',{'k':'o'}),('4','5'),('4','6',{'k':'o'}),('5','6'),('7','8')]
D.slide('duong-di',f'''
<div class="row">
<div class="col" style="flex:none;width:1012px">
{graph(G1,EP,920,440,label='Đồ thị G1, với đường đi đơn 1, 2, 3, 4, 6 được tô đậm',kinds={k:'o' for k in '12346'},z=1.1)}
<p class="cap">Màu cam: đường đi đơn 1, 2, 3, 4, 6, có độ dài 4.</p>
</div>
<div class="col">
<ul class="list">
<li><b class="ink">Đường đi</b>: dãy đỉnh mà hai đỉnh liên tiếp có cạnh nối. Ví dụ 1, 2, 3, 1, 3, 4.</li>
<li><b class="ink">Đường đi đơn</b>: đường đi không lặp đỉnh.</li>
<li><b class="ink">Độ dài</b>: số cạnh đã đi qua, không phải số đỉnh.</li>
</ul>
</div>
</div>''','Với đồ thị có hướng phải đi đúng chiều của cung. Hỏi: dãy 3, 1, 2, 3, 4 có phải đường đi đơn không? Không, vì lặp đỉnh 3. Lưu ý các sách dùng từ không thống nhất.',eyebrow=EY,title='Đường đi')

EC=[('1','2'),('1','3'),('2','3'),('3','4'),('4','5',{'k':'o'}),('4','6',{'k':'o'}),('5','6',{'k':'o'}),('7','8')]
D.slide('chu-trinh',f'''
<div class="row">
<div class="col" style="flex:none;width:1012px">
{graph(G1,EC,920,440,label='Đồ thị G1, với chu trình đơn 4, 5, 6, 4 được tô đậm',kinds={k:'o' for k in '456'},z=1.1)}
<p class="cap">Màu cam: chu trình đơn 4, 5, 6, 4, có độ dài 3.</p>
</div>
<div class="col">
<ul class="list">
<li><b class="ink">Chu trình</b>: đường đi có đỉnh đầu trùng đỉnh cuối và không lặp cạnh.</li>
<li><b class="ink">Chu trình đơn</b>: không lặp đỉnh, trừ đỉnh đầu và đỉnh cuối.</li>
</ul>
<div class="card"><p class="ink">Dãy 7, 8, 7 không phải là chu trình.</p><p class="note">Nó đi qua cạnh {{7, 8}} hai lần.</p></div>
</div>
</div>''','Hỏi lớp tìm thêm một chu trình đơn khác trong G₁: 1, 2, 3, 1. G₁ chỉ có hai chu trình đơn.',eyebrow=EY,title='Chu trình')

# ---------- 13. Liên thông (vô hướng)
kc={'7':'g','8':'g','3':'o','4':'o'}
E13=[('1','2'),('1','3'),('2','3'),('3','4',{'k':'o'}),('4','5'),('4','6'),('5','6'),('7','8',{'k':'o'})]
D.slide('lien-thong',f'''
<div class="row">
<div class="col" style="flex:none;width:1012px">
{graph(G1,E13,920,440,label='Đồ thị G1 có hai thành phần liên thông; đỉnh khớp 3 và 4, cầu 3–4 và 7–8 được tô màu cam',kinds=kc,z=1.1)}
<p class="cap">Màu cam: đỉnh khớp 3, 4 và cầu {{3, 4}}, {{7, 8}}. Màu xanh lá: thành phần {{7, 8}}.</p>
</div>
<div class="col">
<ul class="list">
<li><b class="ink">Liên thông</b>: giữa mọi cặp đỉnh đều có đường đi.</li>
<li><b class="ink">Thành phần liên thông</b>: nhóm đỉnh đến được nhau, không mở rộng thêm được.</li>
<li><b class="ink">Đỉnh khớp</b>: xóa đỉnh thì số thành phần tăng.</li>
<li><b class="ink">Cầu</b>: xóa cạnh thì số thành phần tăng.</li>
</ul>
<div class="card"><p class="ink">G₁ không liên thông: có 2 thành phần.</p></div>
</div>
</div>''','Hỏi: xóa đỉnh 4 thì còn mấy thành phần? Đáp án: 3, gồm {1, 2, 3}, {5, 6}, {7, 8}.',eyebrow=EY,title='Tính liên thông')

# ---------- 14. Liên thông có hướng
G2={'A':(80,90),'B':(80,350),'C':(280,220),'D':(540,220),'E':(800,220)}
D.slide('lien-thong-manh',f'''
<div class="row">
<div class="col" style="flex:none;width:950px">
{graph(G2,[('A','B'),('B','C'),('C','A'),('C','D'),('D','E'),('E','D')],880,440,directed=True,label='Đồ thị có hướng G2: chu trình A→B→C→A, cung C→D, và hai cung D→E, E→D',kinds={'D':'g','E':'g'},z=1.08)}
<p class="cap">Đồ thị G₂. Hai màu ứng với hai thành phần liên thông mạnh: {{A, B, C}} và {{D, E}}.</p>
</div>
<div class="col">
<ul class="list">
<li><b class="ink">Liên thông mạnh</b>: với mọi cặp u, v, có đường đi từ u đến v và từ v đến u.</li>
<li><b class="ink">Liên thông yếu</b>: bỏ hướng các cung thì được đồ thị liên thông.</li>
</ul>
<div class="card"><p class="ink">G₂ liên thông yếu nhưng không liên thông mạnh.</p><p class="note">Đi được từ A đến D, nhưng không có đường về.</p></div>
</div>
</div>''','Hỏi: cần thêm ít nhất mấy cung để G₂ liên thông mạnh? Một cung, chẳng hạn (E, A).',eyebrow=EY,title='Liên thông trên đồ thị có hướng')

# ---------- 15. Đồ thị con
H={'1':(70,70),'2':(350,70),'3':(350,310),'4':(70,310)}; EH=[('1','2'),('2','3'),('3','4'),('4','1'),('1','3')]
D.slide('do-thi-con',f'''
<div class="row" style="gap:48px">
{fig(graph(H,EH,420,380,label='Đồ thị H: hình vuông 1, 2, 3, 4 và đường chéo 1–3',z=1.15),'Đồ thị H')}
{fig(graph({k:H[k] for k in '123'},[('1','2'),('2','3'),('1','3')],420,380,label='Đồ thị con của H gồm các đỉnh 1, 2, 3 và ba cạnh giữa chúng',z=1.15),'Một đồ thị con của H')}
<div class="col">
<p>G′ = (V′, E′) là <b class="ink">đồ thị con</b> của G = (V, E) nếu:</p>
<p class="formula">V′ ⊆ V và E′ ⊆ E</p>
<p>Mỗi cạnh được giữ lại phải có cả hai đầu mút thuộc V′.</p>
<p class="small">Giữ lại mọi đỉnh (V′ = V) thì gọi là đồ thị con khung. Khái niệm này dùng lại ở chương 6, cây khung.</p>
</div>
</div>''','Bỏ đỉnh 4 thì phải bỏ luôn hai cạnh liên thuộc với nó.',eyebrow=EY,title='Đồ thị con')

# ---------- 16. Chuyển phần: bậc
D.slide('phan-bac','''
<div class="stack" style="height:792px;justify-content:center;gap:32px">
<p class="eyebrow">MỤC 1.4</p>
<h1>Bậc của đỉnh</h1>
<p class="lead">Bậc, bán bậc vào và bán bậc ra · Định lý bắt tay</p>
</div>''','',cls='dark',section='Bậc của đỉnh và định lý bắt tay.')

# ---------- 17. Bậc
N17={'1':(80,90),'2':(80,350),'3':(260,220),'4':(460,220),'5':(660,220),'6':(460,60)}
D.slide('bac',f'''
<div class="row">
<div class="col" style="flex:none;width:800px">
{graph(N17,[('1','2'),('1','3'),('2','3'),('3','4'),('4','5')],740,420,label='Đồ thị 6 đỉnh với các cạnh 1–2, 1–3, 2–3, 3–4, 4–5; đỉnh 6 không có cạnh nào',kinds={'5':'o','6':'g'},z=1.08)}
<table>
<tr><th>v</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr>
<tr><td><b>deg(v)</b></td><td>2</td><td>2</td><td>3</td><td>2</td><td>1</td><td>0</td></tr>
</table>
</div>
<div class="col">
<p class="lead"><b>deg(v)</b> là số cạnh liên thuộc với đỉnh v.</p>
<ul class="list">
<li><b class="orange">Đỉnh treo</b>: bậc 1. Trong hình là đỉnh 5, màu cam.</li>
<li><b class="green">Đỉnh cô lập</b>: bậc 0. Trong hình là đỉnh 6, màu xanh lá.</li>
<li>Mỗi khuyên tại v được tính 2 lần vào deg(v).</li>
</ul>
</div>
</div>''','Cho sinh viên tự điền bảng bậc. Tổng bậc là 10, gấp đôi số cạnh: dẫn sang định lý bắt tay.',eyebrow=EY,title='Bậc của đỉnh')

# ---------- 18. Bán bậc
N18={'A':(250,80),'B':(80,330),'C':(430,330),'D':(700,330),'E':(600,80)}
D.slide('ban-bac',f'''
<div class="row">
<div class="col" style="flex:none;width:780px">
{graph(N18,[('A','B'),('A','C'),('B','C'),('C','A'),('C','D'),('D','C'),('E','A')],780,410,directed=True,label='Đồ thị có hướng với các cung A→B, A→C, B→C, C→A, C→D, D→C, E→A',z=0.95)}
<table>
<tr><th style="width:28%">v</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th></tr>
<tr><td><b>deg⁺(v)</b></td><td>2</td><td>1</td><td>2</td><td>1</td><td>1</td></tr>
<tr><td><b>deg⁻(v)</b></td><td>2</td><td>1</td><td>3</td><td>1</td><td>0</td></tr>
</table>
</div>
<div class="col">
<p>Trong đồ thị có hướng, mỗi đỉnh có hai loại bậc:</p>
<ul class="list">
<li><b class="ink">Bán bậc ra deg⁺(v)</b>: số cung đi ra khỏi v.</li>
<li><b class="ink">Bán bậc vào deg⁻(v)</b>: số cung đi vào v.</li>
</ul>
<div class="card"><p class="ink">Đỉnh C: 2 cung đi ra, 3 cung đi vào.</p><p class="note">Tổng mỗi dòng của bảng đều bằng 7, đúng bằng số cung.</p></div>
</div>
</div>''','Che dòng deg⁻ và cho lớp tự đếm. Nhận xét tổng hai dòng bằng nhau trước khi phát biểu định lý.',eyebrow=EY,title='Bán bậc vào và bán bậc ra')

# ---------- 19. Định lý bắt tay
D.slide('bat-tay','''
<div class="row" style="align-items:stretch;gap:48px">
<div class="card" style="flex:1;gap:20px;padding:40px">
<p class="eyebrow">ĐỒ THỊ VÔ HƯỚNG</p>
<p class="formula">Σ deg(v) = 2m</p>
<p>Tổng bậc của tất cả các đỉnh bằng 2 lần số cạnh.</p>
<p class="note">Vì mỗi cạnh góp 1 vào bậc của mỗi đầu mút, tức góp đúng 2 vào tổng.</p>
</div>
<div class="card" style="flex:1;gap:20px;padding:40px">
<p class="eyebrow">ĐỒ THỊ CÓ HƯỚNG</p>
<p class="formula">Σ deg⁺(v) = Σ deg⁻(v) = m</p>
<p>Tổng bán bậc ra bằng tổng bán bậc vào và bằng số cung.</p>
<p class="note">Vì mỗi cung đi ra khỏi đúng một đỉnh và đi vào đúng một đỉnh.</p>
</div>
</div>
<p class="lead" style="margin-top:44px"><b>Hệ quả.</b> Trong mọi đồ thị vô hướng, số đỉnh bậc lẻ luôn là một số chẵn.</p>''',
 'Hình ảnh bắt tay: mỗi cái bắt tay có hai người tham gia. Hệ quả: tổng bậc chẵn nên số đỉnh bậc lẻ phải chẵn; sẽ dùng lại ở chương 7 (Euler).',eyebrow=EY,title='Định lý bắt tay')

# ---------- 20. Bài tập
qa=[('Đồ thị vô hướng 5 đỉnh có bậc lần lượt là 2, 3, 2, 1, 2. Đồ thị có bao nhiêu cạnh?','5 cạnh'),
    ('Đồ thị vô hướng có 6 đỉnh và 8 cạnh. Tổng bậc của các đỉnh là bao nhiêu?','16'),
    ('Đồ thị vô hướng có 5 đỉnh, 6 cạnh, bậc các đỉnh là 2, 2, 1, 2 và x. Tìm x.','x = 5'),
    ('Mỗi người bắt tay mỗi người khác đúng một lần, tổng cộng 28 cái bắt tay. Có bao nhiêu người?','8 người'),
    ('Lớp có 25 sinh viên, mỗi người bắt tay đúng 4 người khác. Có bao nhiêu cái bắt tay?','50 cái')]
rows=''.join(f'<div class="qa"><p class="num" style="width:56px">{chr(97+i)})</p><p class="q">{q}</p><p class="a fragment">{a}</p></div>' for i,(q,a) in enumerate(qa))
D.slide('bai-tap',f'<div class="stack" style="gap:22px">{rows}</div>',
 'Mỗi lần bấm hiện một đáp án. a) (2+3+2+1+2)/2 = 5. b) 2 × 8 = 16. c) 12 − 7 = 5. d) n(n − 1)/2 = 28 nên n = 8. e) 25 × 4 / 2 = 50.',eyebrow='BÀI TẬP TẠI LỚP',title='Áp dụng định lý bắt tay')

# ---------- 21. Chuyển phần: dạng đặc biệt
D.slide('phan-dang','''
<div class="stack" style="height:792px;justify-content:center;gap:32px">
<p class="eyebrow">MỤC 1.5</p>
<h1>Một số dạng đồ thị</h1>
<p class="lead">Đầy đủ · Vòng · Bánh xe · Hai phía · Bù · Phẳng</p>
</div>''','',cls='dark',section='Một số dạng đồ thị đặc biệt.')

# ---------- 22. Kn, Cn, Wn
K5=ring(list('12345'),220,200,150); C6=ring(list('123456'),220,200,150); W6={**ring(list('12345'),220,200,150),'0':(220,200)}
def c22(g,t,d,f): return f'<div class="col" style="align-items:center;gap:14px">{g}<h3>{t}</h3><p class="small" style="text-align:center">{d}</p><p class="formula">{f}</p></div>'
D.slide('day-du',f'''
<div class="row" style="gap:32px">
{c22(graph(K5,[(a,b) for a in '12345' for b in '12345' if a<b],440,380,label='Đồ thị đầy đủ K5'),'Đầy đủ Kₙ','Mỗi cặp đỉnh có đúng một cạnh','m = n(n – 1)/2')}
{c22(graph(C6,[(str(i),str(i%6+1)) for i in range(1,7)],440,380,label='Đồ thị vòng C6'),'Vòng Cₙ, n ≥ 3','Một chu trình duy nhất qua mọi đỉnh','m = n')}
{c22(graph(W6,[(str(i),str(i%5+1)) for i in range(1,6)]+[('0',str(i)) for i in range(1,6)],440,380,label='Đồ thị bánh xe W6: vòng 5 đỉnh và một đỉnh tâm',kinds={'0':'o'}),'Bánh xe Wₙ, n ≥ 4','Vòng Cₙ₋₁ và một đỉnh tâm nối với cả vòng','m = 2(n – 1)')}
</div>''','Hình: K₅, C₆, W₆. Lưu ý n của Wₙ là tổng số đỉnh, kể cả tâm (đỉnh màu cam). Cho lớp tự suy ra công thức số cạnh trước khi xem.',eyebrow=EY,title='Đầy đủ, vòng, bánh xe')

# ---------- 23. Hai phía
X={'1':(140,70),'2':(380,70),'3':(620,70)}; Y={'4':(60,330),'5':(280,330),'6':(500,330),'7':(700,330)}
D.slide('hai-phia',f'''
<div class="row">
<div class="col" style="flex:none;width:852px">
{graph({**X,**Y},[('1','4'),('1','5'),('2','5'),('2','6'),('3','6'),('3','7'),('1','6')],760,400,label='Đồ thị hai phía: phía X gồm 1, 2, 3 ở trên, phía Y gồm 4, 5, 6, 7 ở dưới',kinds={k:'g' for k in Y},z=1.12)}
<p class="cap">Phía X = {{1, 2, 3}} ở hàng trên, phía Y = {{4, 5, 6, 7}} ở hàng dưới.</p>
</div>
<div class="col">
<p>Chia được tập đỉnh thành hai phần X và Y sao cho:</p>
<ul class="list">
<li>V = X ∪ Y, X ∩ Y = ∅, X và Y khác rỗng.</li>
<li><b class="ink">Mỗi cạnh nối một đỉnh của X với một đỉnh của Y.</b></li>
</ul>
<div class="card"><p class="ink"><b>Định lý.</b> Đồ thị là hai phía khi và chỉ khi không có chu trình độ dài lẻ.</p></div>
</div>
</div>''','Ví dụ: phân công ứng viên với công việc. Hỏi: C₅ có phải hai phía không? Không, vì nó là chu trình độ dài 5. Thuật toán kiểm tra bằng BFS học ở tuần 3.',eyebrow=EY,title='Đồ thị hai phía')

# ---------- 24. Đồ thị bù
P=ring(list('12345'),210,200,150); GE=[('1','2'),('2','3'),('3','4'),('4','5'),('5','1'),('1','3')]
HE=[(a,b,{'k':'o'}) for a in '12345' for b in '12345' if a<b and (a,b) not in GE and (b,a) not in GE]
D.slide('do-thi-bu',f'''
<div class="row" style="gap:40px">
{fig(graph(P,GE,420,380,label='Đồ thị G trên 5 đỉnh với 6 cạnh',z=1.1),'G: 6 cạnh')}
{fig(graph(P,HE,420,380,label='Đồ thị H là đồ thị bù của G, gồm 4 cạnh 1–4, 2–4, 2–5, 3–5',z=1.1),'H, đồ thị bù của G: 4 cạnh')}
<div class="col">
<p>H là <b class="ink">đồ thị bù</b> của G nếu:</p>
<ul class="list">
<li>H có cùng tập đỉnh với G;</li>
<li>H chứa đúng những cạnh cần thêm vào G để G thành đồ thị đầy đủ.</li>
</ul>
<p class="formula">m(G) + m(H) = n(n – 1)/2</p>
<p class="small">Ở đây 6 + 4 = 10, số cạnh của K₅.</p>
</div>
</div>''','Hai đỉnh kề nhau trong H khi và chỉ khi chúng không kề nhau trong G. Hỏi: đỉnh 1 có bậc 3 trong G thì bậc mấy trong H? 4 − 3 = 1.',eyebrow=EY,title='Đồ thị bù')

# ---------- 25. Đồ thị phẳng
SQ={'1':(70,70),'2':(350,70),'3':(350,330),'4':(70,330)}; TR={'1':(210,60),'2':(380,340),'4':(40,340),'3':(210,235)}
K4=[(a,b) for a in '1234' for b in '1234' if a<b]
D.slide('do-thi-phang',f'''
<div class="row" style="gap:40px">
{fig(graph(SQ,K4,420,400,label='K4 vẽ theo hình vuông, hai đường chéo cắt nhau',z=1.1),'K₄: hai cạnh cắt nhau')}
{fig(graph(TR,K4,420,400,label='K4 vẽ lại với đỉnh 3 ở trong tam giác, không có cạnh nào cắt nhau',z=1.1),'K₄ vẽ lại: không cạnh nào cắt nhau')}
<div class="col">
<p class="lead"><b>Đồ thị phẳng</b> là đồ thị có thể vẽ trên mặt phẳng sao cho các cạnh không cắt nhau.</p>
<p>Chỉ cần có một cách vẽ như vậy. Vì thế K₄ là đồ thị phẳng.</p>
<p class="small">K₅ và K₃,₃ không phẳng: vẽ cách nào cũng có cạnh cắt nhau.</p>
</div>
</div>''','Nhắc lại slide "Hai hình vẽ, một đồ thị": tính phẳng là tính chất của đồ thị, không phải của hình vẽ. Ứng dụng: thiết kế mạch in.',eyebrow=EY,title='Đồ thị phẳng')

# ---------- 26. Tổng kết
D.slide('tong-ket','''
<div class="row" style="gap:48px;align-items:stretch">
<div class="col" style="flex:1.5">
<ul class="list">
<li>Đồ thị G = (V, E) gồm tập đỉnh và tập cạnh.</li>
<li>Phân loại theo ba câu hỏi: có hướng, có cạnh song song hoặc khuyên, có trọng số.</li>
<li>Thuật ngữ cần thuộc: kề, liên thuộc, đường đi, chu trình, liên thông, đỉnh khớp, cầu.</li>
<li>Định lý bắt tay: tổng bậc bằng 2 lần số cạnh.</li>
<li>Các dạng thường gặp: Kₙ, Cₙ, Wₙ, hai phía, đồ thị bù, đồ thị phẳng.</li>
</ul>
</div>
<div class="col">
<div class="card"><p class="eyebrow">TỰ HỌC</p><p class="ink">Đọc bài và chạy demo các chủ đề 01 đến 04:</p><p class="ink"><b>github.com/hoadm-net/GT_Demo</b></p></div>
<div class="card"><p class="eyebrow">TUẦN SAU</p><p class="ink">Chương 2: biểu diễn đồ thị trên máy tính bằng ma trận kề, danh sách kề và danh sách cạnh.</p></div>
</div>
</div>''','Thực hành tuần này: Bài 1, nhập xuất đồ thị và các thao tác cơ bản.',eyebrow=EY,title='Tóm tắt buổi học',section='Tổng kết và chuẩn bị cho tuần sau.')

D.write()
D.export(os.path.join(HERE, '..', 'week-01.html'))
if '--preview' in sys.argv: D.preview(os.path.join(HERE, 'build', 'preview-w01'))
print(len(D.order), 'slide')
