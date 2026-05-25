// ═══════════════════════════════════════════════════════
//  C++ ACADEMY PRO — DATA.JS
//  Barcha mavzular, darslar, testlar (UZ / RU / EN)
// ═══════════════════════════════════════════════════════

const TOPICS = [

// ─────────────────────────────────────────────────────────────────────
// 1. C++ ASOSLARI
// ─────────────────────────────────────────────────────────────────────
{
  id:'basics', icon:'📦', color:'#0a84ff', bg:'rgba(10,132,255,0.15)',
  level:'beginner', badge:'hot',
  name:{ uz:"C++ Asoslari", ru:"Основы C++", en:"C++ Basics" },
  desc:{ uz:"O'zgaruvchilar, ma'lumot turlari, kiritish-chiqarish", ru:"Переменные, типы данных, ввод-вывод", en:"Variables, data types, I/O" },
  lessons:[
    {
      id:'b1', time:8,
      title:{ uz:"C++ nima va nima uchun?", ru:"Что такое C++ и зачем?", en:"What is C++ and why?" },
      steps:[
        {
          title:{ uz:"Kirish", ru:"Введение", en:"Introduction" },
          content:{
            uz:`<h2 class="lesson-section-title">C++ nima?</h2>
<p class="lesson-text">C++ — kuchli, tezkor, quyi darajali dasturlash tili bo'lib, 1983-yilda Bjarne Stroustrup tomonidan yaratilgan. U C tilining kengaytirilgan versiyasidir.</p>
<div class="lesson-note"><p>💡 C++ operatsion tizimlar, o'yinlar, brauzerlar va ko'plab zamonaviy dasturlarni yaratishda ishlatiladi.</p></div>
<p class="lesson-text">C++ ishlatiladigan joylar:</p>
<p class="lesson-text">• 🎮 O'yinlar (Unreal Engine, GTA, Call of Duty)<br>• 🖥️ Operatsion tizimlar (Windows kernel)<br>• 🌐 Brauzerlar (Chrome, Firefox)<br>• 🤖 Sun'iy intellekt va robotika<br>• 💹 Moliya tizimlari (HFT trading)<br>• 🚗 Avtomobil dasturlari (Tesla, BMW)</p>`,
            ru:`<h2 class="lesson-section-title">Что такое C++?</h2>
<p class="lesson-text">C++ — мощный, быстрый язык программирования низкого уровня, созданный Бьёрном Страуструпом в 1983 году. Это расширенная версия языка C.</p>
<div class="lesson-note"><p>💡 C++ используется для создания операционных систем, игр, браузеров и множества современных программ.</p></div>
<p class="lesson-text">Где применяется C++:</p>
<p class="lesson-text">• 🎮 Игры (Unreal Engine, GTA, Call of Duty)<br>• 🖥️ Операционные системы<br>• 🌐 Браузеры (Chrome, Firefox)<br>• 🤖 ИИ и робототехника<br>• 💹 Финансовые системы<br>• 🚗 Автомобильные системы (Tesla)</p>`,
            en:`<h2 class="lesson-section-title">What is C++?</h2>
<p class="lesson-text">C++ is a powerful, fast, low-level programming language created by Bjarne Stroustrup in 1983. It is an extended version of the C language.</p>
<div class="lesson-note"><p>💡 C++ is used to create operating systems, games, browsers, and many modern applications.</p></div>
<p class="lesson-text">Where C++ is used:</p>
<p class="lesson-text">• 🎮 Games (Unreal Engine, GTA, Call of Duty)<br>• 🖥️ Operating systems (Windows kernel)<br>• 🌐 Browsers (Chrome, Firefox)<br>• 🤖 AI and robotics<br>• 💹 Financial systems (HFT trading)<br>• 🚗 Automotive (Tesla, BMW)</p>`
          }
        },
        {
          title:{ uz:"Birinchi dastur", ru:"Первая программа", en:"First program" },
          content:{
            uz:`<h2 class="lesson-section-title">Birinchi C++ dastur</h2>
<p class="lesson-text">Har qanday dasturlash tilini o'rganishda an'anaviy "Salom, Dunyo!" dasturini yozamiz:</p>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="pp">#include</span> <span class="str">&lt;iostream&gt;</span>
<span class="kw">using namespace</span> <span class="cls">std</span>;

<span class="type">int</span> <span class="fn">main</span>() {
    <span class="cls">cout</span> &lt;&lt; <span class="str">"Salom, Dunyo!"</span> &lt;&lt; <span class="cls">endl</span>;
    <span class="kw">return</span> <span class="num">0</span>;
}</pre><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
<div class="lesson-note"><p>📌 <strong>#include &lt;iostream&gt;</strong> — kiritish/chiqarish kutubxonasini ulaydi<br>📌 <strong>main()</strong> — dastur shu yerdan boshlanadi<br>📌 <strong>cout</strong> — ekranga chiqarish uchun<br>📌 <strong>endl</strong> — yangi qatorga o'tish</p></div>`,
            ru:`<h2 class="lesson-section-title">Первая программа на C++</h2>
<p class="lesson-text">Традиционно начинаем с программы "Привет, мир!":</p>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="pp">#include</span> <span class="str">&lt;iostream&gt;</span>
<span class="kw">using namespace</span> <span class="cls">std</span>;

<span class="type">int</span> <span class="fn">main</span>() {
    <span class="cls">cout</span> &lt;&lt; <span class="str">"Привет, мир!"</span> &lt;&lt; <span class="cls">endl</span>;
    <span class="kw">return</span> <span class="num">0</span>;
}</pre><button class="code-copy" onclick="copyCode(this)">📋 Копировать</button></div>
<div class="lesson-note"><p>📌 <strong>#include &lt;iostream&gt;</strong> — подключает I/O библиотеку<br>📌 <strong>main()</strong> — точка входа программы<br>📌 <strong>cout</strong> — вывод на экран</p></div>`,
            en:`<h2 class="lesson-section-title">First C++ program</h2>
<p class="lesson-text">Let's write the traditional "Hello, World!" program:</p>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="pp">#include</span> <span class="str">&lt;iostream&gt;</span>
<span class="kw">using namespace</span> <span class="cls">std</span>;

<span class="type">int</span> <span class="fn">main</span>() {
    <span class="cls">cout</span> &lt;&lt; <span class="str">"Hello, World!"</span> &lt;&lt; <span class="cls">endl</span>;
    <span class="kw">return</span> <span class="num">0</span>;
}</pre><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div>
<div class="lesson-note"><p>📌 <strong>#include &lt;iostream&gt;</strong> — I/O library<br>📌 <strong>main()</strong> — entry point<br>📌 <strong>cout</strong> — print to screen</p></div>`
          }
        },
        {
          title:{ uz:"Kompilatsiya", ru:"Компиляция", en:"Compilation" },
          content:{
            uz:`<h2 class="lesson-section-title">Dasturni kompilyatsiya qilish</h2>
<p class="lesson-text">C++ kompilyatsiya qilinadigan til. Kodingiz avval mashina kodiga o'giriladi, keyin ishga tushiriladi.</p>
<div class="code-block"><div class="code-lang">Terminal</div><pre><span class="cmt"># G++ kompilyator bilan</span>
g++ -o hello hello.cpp

<span class="cmt"># C++17 standarti bilan</span>
g++ -std=c++17 -o hello hello.cpp

<span class="cmt"># Dasturni ishga tushirish</span>
./hello</pre></div>
<div class="lesson-warning"><p>⚠️ C++ har bir platformada kompilyatsiya qilinishi kerak. Windows uchun MinGW, Linux/Mac uchun GCC/Clang.</p></div>
<p class="lesson-text">Mashhur C++ IDE'lar: Visual Studio Code, CLion, Code::Blocks, Visual Studio, Qt Creator</p>`,
            ru:`<h2 class="lesson-section-title">Компиляция программы</h2>
<div class="code-block"><div class="code-lang">Terminal</div><pre><span class="cmt"># С компилятором G++</span>
g++ -o hello hello.cpp

<span class="cmt"># Со стандартом C++17</span>
g++ -std=c++17 -o hello hello.cpp

<span class="cmt"># Запуск</span>
./hello</pre></div>
<div class="lesson-warning"><p>⚠️ C++ компилируется под каждую платформу. MinGW для Windows, GCC для Linux.</p></div>`,
            en:`<h2 class="lesson-section-title">Compiling a program</h2>
<div class="code-block"><div class="code-lang">Terminal</div><pre><span class="cmt"># With G++ compiler</span>
g++ -o hello hello.cpp

<span class="cmt"># C++17 standard</span>
g++ -std=c++17 -o hello hello.cpp

<span class="cmt"># Run the program</span>
./hello</pre></div>
<div class="lesson-warning"><p>⚠️ C++ must be compiled for each platform. MinGW for Windows, GCC for Linux/Mac.</p></div>`
          }
        }
      ]
    },
    {
      id:'b2', time:12,
      title:{ uz:"O'zgaruvchilar va ma'lumot turlari", ru:"Переменные и типы данных", en:"Variables & Data Types" },
      steps:[
        {
          title:{ uz:"O'zgaruvchilar", ru:"Переменные", en:"Variables" },
          content:{
            uz:`<h2 class="lesson-section-title">O'zgaruvchilar nima?</h2>
<p class="lesson-text">O'zgaruvchi — ma'lumotni saqlash uchun xotira joyidir. C++ da har bir o'zgaruvchining turi aniq ko'rsatilishi kerak.</p>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span>    yosh      = <span class="num">20</span>;
<span class="type">double</span> ish_haqi  = <span class="num">1500.50</span>;
<span class="type">char</span>   harf      = <span class="str">'A'</span>;
<span class="type">bool</span>   ishlamoqda= <span class="kw">true</span>;
<span class="type">string</span> ism       = <span class="str">"Ali"</span>;

<span class="cmt">// const — o'zgarmas qiymat</span>
<span class="kw">const</span> <span class="type">double</span> PI = <span class="num">3.14159265</span>;

<span class="cmt">// auto — tur avtomatik aniqlanadi (C++11)</span>
<span class="kw">auto</span> son  = <span class="num">42</span>;       <span class="cmt">// int</span>
<span class="kw">auto</span> narx = <span class="num">9.99</span>;     <span class="cmt">// double</span>
<span class="kw">auto</span> text = <span class="str">"Salom"</span>s; <span class="cmt">// string</span></pre><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
<div class="lesson-note"><p>💡 O'zgaruvchi nomlash qoidalari: harf yoki _ bilan boshlash, bo'sh joy yo'q, kalit so'zlar emas.</p></div>`,
            ru:`<h2 class="lesson-section-title">Что такое переменные?</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span>    vozrast  = <span class="num">20</span>;
<span class="type">double</span> zarplata = <span class="num">1500.50</span>;
<span class="type">char</span>   bukva    = <span class="str">'A'</span>;
<span class="type">bool</span>   rabotaet = <span class="kw">true</span>;
<span class="type">string</span> imya     = <span class="str">"Ali"</span>;

<span class="kw">const</span> <span class="type">double</span> PI = <span class="num">3.14159265</span>;
<span class="kw">auto</span>  chislo  = <span class="num">42</span>; <span class="cmt">// C++11: вывод типа</span></pre><button class="code-copy" onclick="copyCode(this)">📋 Копировать</button></div>`,
            en:`<h2 class="lesson-section-title">Variables</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span>    age     = <span class="num">20</span>;
<span class="type">double</span> salary  = <span class="num">1500.50</span>;
<span class="type">char</span>   letter  = <span class="str">'A'</span>;
<span class="type">bool</span>   running = <span class="kw">true</span>;
<span class="type">string</span> name    = <span class="str">"Ali"</span>;

<span class="kw">const</span> <span class="type">double</span> PI = <span class="num">3.14159265</span>;
<span class="kw">auto</span>  num      = <span class="num">42</span>; <span class="cmt">// C++11 type inference</span></pre><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div>`
          }
        },
        {
          title:{ uz:"Ma'lumot turlari", ru:"Типы данных", en:"Data types" },
          content:{
            uz:`<h2 class="lesson-section-title">Asosiy ma'lumot turlari</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="cmt">// Butun sonlar (Integer)</span>
<span class="type">short</span>     s = <span class="num">32767</span>;        <span class="cmt">// 2 bayt: -32768 to 32767</span>
<span class="type">int</span>       i = <span class="num">2147483647</span>;   <span class="cmt">// 4 bayt: ±2.1 mlrd</span>
<span class="type">long</span>      l = <span class="num">9223372036</span>;   <span class="cmt">// 8 bayt</span>
<span class="type">long long</span> ll= <span class="num">9e18</span>;         <span class="cmt">// 8 bayt, katta son</span>

<span class="cmt">// Musbat faqat (unsigned)</span>
<span class="type">unsigned int</span> u = <span class="num">4294967295</span>; <span class="cmt">// 0 to 4.3 mlrd</span>

<span class="cmt">// Haqiqiy sonlar (Floating point)</span>
<span class="type">float</span>       f = <span class="num">3.14f</span>;  <span class="cmt">// 4 bayt, 7 ta aniqlik</span>
<span class="type">double</span>      d = <span class="num">3.14159265358979</span>; <span class="cmt">// 8 bayt</span>
<span class="type">long double</span> ld= <span class="num">3.14L</span>;  <span class="cmt">// 16 bayt</span>

<span class="cmt">// Belgi va mantiqiy</span>
<span class="type">char</span>  ch = <span class="str">'Z'</span>;    <span class="cmt">// 1 bayt, ASCII 0-127</span>
<span class="type">bool</span>  ok = <span class="kw">false</span>; <span class="cmt">// 1 bayt: true(1) / false(0)</span>

<span class="cmt">// Matn (STL string)</span>
<span class="type">string</span> s = <span class="str">"Salom C++!"</span>;</pre><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>`,
            ru:`<h2 class="lesson-section-title">Основные типы данных</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">short</span>     s = <span class="num">32767</span>;
<span class="type">int</span>       i = <span class="num">2147483647</span>;  <span class="cmt">// 4 байта</span>
<span class="type">long long</span> ll= <span class="num">9000000000</span>;
<span class="type">float</span>     f = <span class="num">3.14f</span>;
<span class="type">double</span>    d = <span class="num">3.14159265</span>;
<span class="type">char</span>      ch= <span class="str">'Z'</span>;
<span class="type">bool</span>      ok= <span class="kw">false</span>;
<span class="type">string</span>    s = <span class="str">"Привет!"</span>;</pre><button class="code-copy" onclick="copyCode(this)">📋 Копировать</button></div>`,
            en:`<h2 class="lesson-section-title">Data types</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">short</span>     s = <span class="num">32767</span>;
<span class="type">int</span>       i = <span class="num">2147483647</span>;  <span class="cmt">// 4 bytes</span>
<span class="type">long long</span> ll= <span class="num">9000000000</span>;
<span class="type">float</span>     f = <span class="num">3.14f</span>;
<span class="type">double</span>    d = <span class="num">3.14159265</span>;
<span class="type">char</span>      ch= <span class="str">'Z'</span>;
<span class="type">bool</span>      ok= <span class="kw">false</span>;
<span class="type">string</span>    s = <span class="str">"Hello!"</span>;</pre><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div>`
          }
        },
        {
          title:{ uz:"Kiritish va chiqarish", ru:"Ввод и вывод", en:"Input & Output" },
          content:{
            uz:`<h2 class="lesson-section-title">cin va cout</h2>
<p class="lesson-text">cin — klaviaturadan ma'lumot olish. cout — ekranga chiqarish.</p>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="pp">#include</span> <span class="str">&lt;iostream&gt;</span>
<span class="kw">using namespace</span> <span class="cls">std</span>;

<span class="type">int</span> <span class="fn">main</span>() {
    <span class="type">string</span> ism;
    <span class="type">int</span> yosh;

    <span class="cls">cout</span> &lt;&lt; <span class="str">"Ismingizni kiriting: "</span>;
    <span class="cls">cin</span> &gt;&gt; ism;

    <span class="cls">cout</span> &lt;&lt; <span class="str">"Yoshingizni kiriting: "</span>;
    <span class="cls">cin</span> &gt;&gt; yosh;

    <span class="cls">cout</span> &lt;&lt; <span class="str">"Salom, "</span> &lt;&lt; ism
         &lt;&lt; <span class="str">"! Siz "</span> &lt;&lt; yosh
         &lt;&lt; <span class="str">" yoshdasiz."</span> &lt;&lt; <span class="cls">endl</span>;

    <span class="kw">return</span> <span class="num">0</span>;
}

<span class="cmt">// Bo'shliqli matn uchun getline ishlatiladi</span>
<span class="type">string</span> toliism;
<span class="fn">getline</span>(<span class="cls">cin</span>, toliism);</pre><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>`,
            ru:`<h2 class="lesson-section-title">cin и cout</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="pp">#include</span> <span class="str">&lt;iostream&gt;</span>
<span class="kw">using namespace</span> <span class="cls">std</span>;
<span class="type">int</span> <span class="fn">main</span>() {
    <span class="type">string</span> imya;
    <span class="type">int</span> vozrast;
    <span class="cls">cout</span> &lt;&lt; <span class="str">"Введите имя: "</span>;
    <span class="cls">cin</span>  &gt;&gt; imya;
    <span class="cls">cout</span> &lt;&lt; <span class="str">"Возраст: "</span>;
    <span class="cls">cin</span>  &gt;&gt; vozrast;
    <span class="cls">cout</span> &lt;&lt; <span class="str">"Привет, "</span> &lt;&lt; imya &lt;&lt; <span class="str">"!"</span> &lt;&lt; <span class="cls">endl</span>;
    <span class="kw">return</span> <span class="num">0</span>;
}</pre><button class="code-copy" onclick="copyCode(this)">📋 Копировать</button></div>`,
            en:`<h2 class="lesson-section-title">Input & Output</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="pp">#include</span> <span class="str">&lt;iostream&gt;</span>
<span class="kw">using namespace</span> <span class="cls">std</span>;
<span class="type">int</span> <span class="fn">main</span>() {
    <span class="type">string</span> name;
    <span class="type">int</span> age;
    <span class="cls">cout</span> &lt;&lt; <span class="str">"Enter name: "</span>;
    <span class="cls">cin</span>  &gt;&gt; name;
    <span class="cls">cout</span> &lt;&lt; <span class="str">"Enter age: "</span>;
    <span class="cls">cin</span>  &gt;&gt; age;
    <span class="cls">cout</span> &lt;&lt; <span class="str">"Hello, "</span> &lt;&lt; name &lt;&lt; <span class="str">"!"</span> &lt;&lt; <span class="cls">endl</span>;
    <span class="kw">return</span> <span class="num">0</span>;
}</pre><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div>`
          }
        }
      ]
    },
    {
      id:'b3', time:10,
      title:{ uz:"Operatorlar va iboralar", ru:"Операторы и выражения", en:"Operators & Expressions" },
      steps:[
        {
          title:{ uz:"Arifmetik operatorlar", ru:"Арифметические операторы", en:"Arithmetic operators" },
          content:{
            uz:`<h2 class="lesson-section-title">Arifmetik operatorlar</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span> a = <span class="num">10</span>, b = <span class="num">3</span>;

<span class="cls">cout</span> &lt;&lt; a + b;   <span class="cmt">// 13 — qo'shish</span>
<span class="cls">cout</span> &lt;&lt; a - b;   <span class="cmt">// 7  — ayirish</span>
<span class="cls">cout</span> &lt;&lt; a * b;   <span class="cmt">// 30 — ko'paytirish</span>
<span class="cls">cout</span> &lt;&lt; a / b;   <span class="cmt">// 3  — bo'lish (butun)</span>
<span class="cls">cout</span> &lt;&lt; a % b;   <span class="cmt">// 1  — qoldiq</span>

<span class="cmt">// Haqiqiy bo'lish</span>
<span class="type">double</span> res = (<span class="type">double</span>)a / b; <span class="cmt">// 3.333...</span>

<span class="cmt">// Inkrement / dekrement</span>
a++;  <span class="cmt">// a = 11</span>
a--;  <span class="cmt">// a = 10</span>
++a;  <span class="cmt">// oldin oshir (prefix)</span>
a++;  <span class="cmt">// keyin oshir (postfix)</span>

<span class="cmt">// Qisqacha yozuv</span>
a += <span class="num">5</span>;  <span class="cmt">// a = a + 5</span>
a *= <span class="num">2</span>;  <span class="cmt">// a = a * 2</span>
a /= <span class="num">4</span>;  <span class="cmt">// a = a / 4</span></pre><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>`,
            ru:`<h2 class="lesson-section-title">Арифметические операторы</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span> a = <span class="num">10</span>, b = <span class="num">3</span>;
<span class="cls">cout</span> &lt;&lt; a + b;  <span class="cmt">// 13</span>
<span class="cls">cout</span> &lt;&lt; a - b;  <span class="cmt">// 7</span>
<span class="cls">cout</span> &lt;&lt; a * b;  <span class="cmt">// 30</span>
<span class="cls">cout</span> &lt;&lt; a / b;  <span class="cmt">// 3 (целочисленное)</span>
<span class="cls">cout</span> &lt;&lt; a % b;  <span class="cmt">// 1 (остаток)</span>
a += <span class="num">5</span>; a *= <span class="num">2</span>; a /= <span class="num">4</span>; <span class="cmt">// составные</span></pre><button class="code-copy" onclick="copyCode(this)">📋 Копировать</button></div>`,
            en:`<h2 class="lesson-section-title">Arithmetic operators</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span> a = <span class="num">10</span>, b = <span class="num">3</span>;
<span class="cls">cout</span> &lt;&lt; a + b;  <span class="cmt">// 13</span>
<span class="cls">cout</span> &lt;&lt; a - b;  <span class="cmt">// 7</span>
<span class="cls">cout</span> &lt;&lt; a * b;  <span class="cmt">// 30</span>
<span class="cls">cout</span> &lt;&lt; a / b;  <span class="cmt">// 3 (integer division)</span>
<span class="cls">cout</span> &lt;&lt; a % b;  <span class="cmt">// 1 (modulo)</span>
a += <span class="num">5</span>; a *= <span class="num">2</span>; a /= <span class="num">4</span>; <span class="cmt">// compound</span></pre><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div>`
          }
        },
        {
          title:{ uz:"Taqqoslash va mantiqiy", ru:"Сравнение и логика", en:"Comparison & Logic" },
          content:{
            uz:`<h2 class="lesson-section-title">Taqqoslash va mantiqiy operatorlar</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span> x = <span class="num">5</span>, y = <span class="num">10</span>;

<span class="cmt">// Taqqoslash operatorlari (bool qaytaradi)</span>
x == y   <span class="cmt">// false — teng</span>
x != y   <span class="cmt">// true  — teng emas</span>
x &lt;  y   <span class="cmt">// true  — kichik</span>
x &gt;  y   <span class="cmt">// false — katta</span>
x &lt;= y   <span class="cmt">// true  — kichik yoki teng</span>
x &gt;= y   <span class="cmt">// false — katta yoki teng</span>

<span class="cmt">// Mantiqiy operatorlar</span>
<span class="type">bool</span> a = <span class="kw">true</span>, b = <span class="kw">false</span>;
a &amp;&amp; b   <span class="cmt">// false — VA (AND)</span>
a || b   <span class="cmt">// true  — YOKI (OR)</span>
!a       <span class="cmt">// false — EMAS (NOT)</span>

<span class="cmt">// Amaliy misol</span>
<span class="type">int</span> yosh = <span class="num">20</span>;
<span class="kw">bool</span> ovoz = (yosh >= <span class="num">18</span>) &amp;&amp; (yosh &lt; <span class="num">65</span>);
<span class="cls">cout</span> &lt;&lt; ovoz; <span class="cmt">// true</span></pre><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>`,
            ru:`<h2 class="lesson-section-title">Операторы сравнения и логические</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span> x = <span class="num">5</span>, y = <span class="num">10</span>;
x == y  <span class="cmt">// false</span>
x != y  <span class="cmt">// true</span>
x &lt;  y  <span class="cmt">// true</span>
x &gt;  y  <span class="cmt">// false</span>

<span class="type">bool</span> a = <span class="kw">true</span>, b = <span class="kw">false</span>;
a &amp;&amp; b  <span class="cmt">// false (И)</span>
a || b  <span class="cmt">// true  (ИЛИ)</span>
!a      <span class="cmt">// false (НЕ)</span></pre><button class="code-copy" onclick="copyCode(this)">📋 Копировать</button></div>`,
            en:`<h2 class="lesson-section-title">Comparison & Logical operators</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span> x = <span class="num">5</span>, y = <span class="num">10</span>;
x == y  <span class="cmt">// false</span>
x != y  <span class="cmt">// true</span>
x &lt;  y  <span class="cmt">// true</span>
x &gt;  y  <span class="cmt">// false</span>

<span class="type">bool</span> a = <span class="kw">true</span>, b = <span class="kw">false</span>;
a &amp;&amp; b  <span class="cmt">// false (AND)</span>
a || b  <span class="cmt">// true  (OR)</span>
!a      <span class="cmt">// false (NOT)</span></pre><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div>`
          }
        }
      ]
    }
  ],
  quizzes:[
    {
      q:{ uz:"C++ qaysi yilda yaratilgan?", ru:"В каком году создан C++?", en:"When was C++ created?" },
      opts:{ uz:["1975","1983","1991","2001"], ru:["1975","1983","1991","2001"], en:["1975","1983","1991","2001"] },
      correct:1,
      explain:{ uz:"C++ 1983 yilda Bjarne Stroustrup tomonidan yaratilgan.", ru:"C++ создан Бьёрном Страуструпом в 1983 году.", en:"C++ was created by Bjarne Stroustrup in 1983." }
    },
    {
      q:{ uz:"C++ da butun son uchun qaysi tur?", ru:"Какой тип для целых чисел?", en:"Which type stores integers?" },
      opts:{ uz:["float","double","int","char"], ru:["float","double","int","char"], en:["float","double","int","char"] },
      correct:2,
      explain:{ uz:"int — butun sonlar uchun asosiy tur (4 bayt).", ru:"int — основной тип для целых чисел (4 байта).", en:"int is the basic integer type (4 bytes)." }
    },
    {
      q:{ uz:"cout nima uchun ishlatiladi?", ru:"Для чего cout?", en:"What is cout used for?" },
      opts:{ uz:["Kiritish","Chiqarish","Hisoblash","Saqlash"], ru:["Ввод","Вывод","Вычисление","Хранение"], en:["Input","Output","Computing","Storage"] },
      correct:1,
      explain:{ uz:"cout ekranga chiqarish uchun.", ru:"cout для вывода на экран.", en:"cout prints to the screen." }
    },
    {
      q:{ uz:"bool turi qanday qiymat oladi?", ru:"Какие значения принимает bool?", en:"What values does bool hold?" },
      opts:{ uz:["0 va 1","true va false","yes va no","on va off"], ru:["0 и 1","true и false","yes и no","on и off"], en:["0 and 1","true and false","yes and no","on and off"] },
      correct:1,
      explain:{ uz:"bool true yoki false qiymat oladi.", ru:"bool принимает true или false.", en:"bool holds true or false." }
    },
    {
      q:{ uz:"Qaysi kalit so'z o'zgarmas qiymat uchun?", ru:"Какое ключевое слово для константы?", en:"Which keyword declares a constant?" },
      opts:{ uz:["static","final","const","fixed"], ru:["static","final","const","fixed"], en:["static","final","const","fixed"] },
      correct:2,
      explain:{ uz:"const o'zgarmas qiymatni e'lon qiladi.", ru:"const объявляет константу.", en:"const declares an immutable value." }
    },
    {
      q:{ uz:"10 % 3 qancha?", ru:"Сколько будет 10 % 3?", en:"What is 10 % 3?" },
      opts:{ uz:["3","1","0","2"], ru:["3","1","0","2"], en:["3","1","0","2"] },
      correct:1,
      explain:{ uz:"% qoldiq operatori. 10 = 3*3 + 1, qoldiq 1.", ru:"% — остаток от деления. 10 = 3×3 + 1.", en:"% is modulo. 10 = 3×3 + 1, remainder 1." }
    },
    {
      q:{ uz:"auto kalit so'zi nima uchun?", ru:"Для чего ключевое слово auto?", en:"What does auto do?" },
      opts:{ uz:["Avtomatik xotira","Tur avtomatik aniqlanadi","Tezlashtiradi","Ishlatilmaydi"], ru:["Автопамять","Вывод типа","Ускорение","Не используется"], en:["Auto memory","Type inference","Speed up","Not used"] },
      correct:1,
      explain:{ uz:"auto C++11 da kiritilgan bo'lib, tur kompilyator tomonidan aniqlanadi.", ru:"auto введён в C++11, тип определяется компилятором.", en:"auto (C++11) lets the compiler deduce the type." }
    },
    {
      q:{ uz:"double va float farqi nima?", ru:"В чём разница double и float?", en:"Difference between double and float?" },
      opts:{ uz:["Farq yo'q","double 2x aniqroq","float kattaroq","double sekinroq"], ru:["Нет разницы","double точнее","float больше","double медленнее"], en:["No difference","double is more precise","float is larger","double is slower"] },
      correct:1,
      explain:{ uz:"double 8 bayt (15 raqam), float 4 bayt (7 raqam).", ru:"double 8 байт (15 знаков), float 4 байта (7 знаков).", en:"double is 8 bytes (15 digits), float is 4 bytes (7 digits)." }
    }
  ]
},

// ─────────────────────────────────────────────────────────────────────
// 2. SHARTLAR VA TSIKLLAR
// ─────────────────────────────────────────────────────────────────────
{
  id:'conditions', icon:'🔀', color:'#30d158', bg:'rgba(48,209,88,0.15)',
  level:'beginner', badge:'new',
  name:{ uz:"Shartlar va Tsikllar", ru:"Условия и Циклы", en:"Conditions & Loops" },
  desc:{ uz:"if/else, switch, for, while, do-while", ru:"if/else, switch, for, while, do-while", en:"if/else, switch, for, while, do-while" },
  lessons:[
    {
      id:'c1', time:10,
      title:{ uz:"if/else shartlari", ru:"Условия if/else", en:"if/else conditions" },
      steps:[
        {
          title:{ uz:"if/else asoslari", ru:"Основы if/else", en:"if/else basics" },
          content:{
            uz:`<h2 class="lesson-section-title">Shartli operatorlar</h2>
<p class="lesson-text">if/else — dasturda qarorlar qabul qilish uchun ishlatiladi.</p>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span> baho = <span class="num">85</span>;

<span class="kw">if</span> (baho >= <span class="num">90</span>) {
    <span class="cls">cout</span> &lt;&lt; <span class="str">"A'lo!"</span>;
} <span class="kw">else if</span> (baho >= <span class="num">75</span>) {
    <span class="cls">cout</span> &lt;&lt; <span class="str">"Yaxshi!"</span>;
} <span class="kw">else if</span> (baho >= <span class="num">60</span>) {
    <span class="cls">cout</span> &lt;&lt; <span class="str">"Qoniqarli"</span>;
} <span class="kw">else</span> {
    <span class="cls">cout</span> &lt;&lt; <span class="str">"Qayta topshing"</span>;
}
<span class="cmt">// Chiqarish: Yaxshi!</span>

<span class="cmt">// Qisqa uchlik operator (ternary)</span>
<span class="type">string</span> holat = (baho >= <span class="num">60</span>) ? <span class="str">"O'tdi"</span> : <span class="str">"O'tmadi"</span>;
<span class="cls">cout</span> &lt;&lt; holat; <span class="cmt">// O'tdi</span></pre><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>`,
            ru:`<h2 class="lesson-section-title">Условные операторы</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span> ocenka = <span class="num">85</span>;
<span class="kw">if</span> (ocenka >= <span class="num">90</span>) {
    <span class="cls">cout</span> &lt;&lt; <span class="str">"Отлично!"</span>;
} <span class="kw">else if</span> (ocenka >= <span class="num">75</span>) {
    <span class="cls">cout</span> &lt;&lt; <span class="str">"Хорошо!"</span>;
} <span class="kw">else</span> {
    <span class="cls">cout</span> &lt;&lt; <span class="str">"Удовлетворительно"</span>;
}
<span class="cmt">// Тернарный оператор</span>
<span class="type">string</span> res = (ocenka >= <span class="num">60</span>) ? <span class="str">"Сдано"</span> : <span class="str">"Не сдано"</span>;</pre><button class="code-copy" onclick="copyCode(this)">📋 Копировать</button></div>`,
            en:`<h2 class="lesson-section-title">if/else statements</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span> grade = <span class="num">85</span>;
<span class="kw">if</span> (grade >= <span class="num">90</span>) {
    <span class="cls">cout</span> &lt;&lt; <span class="str">"Excellent!"</span>;
} <span class="kw">else if</span> (grade >= <span class="num">75</span>) {
    <span class="cls">cout</span> &lt;&lt; <span class="str">"Good!"</span>;
} <span class="kw">else</span> {
    <span class="cls">cout</span> &lt;&lt; <span class="str">"Pass"</span>;
}
<span class="cmt">// Ternary operator</span>
<span class="type">string</span> res = (grade >= <span class="num">60</span>) ? <span class="str">"Passed"</span> : <span class="str">"Failed"</span>;</pre><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div>`
          }
        },
        {
          title:{ uz:"switch operatori", ru:"Оператор switch", en:"switch operator" },
          content:{
            uz:`<h2 class="lesson-section-title">switch — ko'p variant</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span> kun = <span class="num">3</span>;
<span class="kw">switch</span> (kun) {
    <span class="kw">case</span> <span class="num">1</span>:  <span class="cls">cout</span> &lt;&lt; <span class="str">"Dushanba"</span>;  <span class="kw">break</span>;
    <span class="kw">case</span> <span class="num">2</span>:  <span class="cls">cout</span> &lt;&lt; <span class="str">"Seshanba"</span>;   <span class="kw">break</span>;
    <span class="kw">case</span> <span class="num">3</span>:  <span class="cls">cout</span> &lt;&lt; <span class="str">"Chorshanba"</span>; <span class="kw">break</span>;
    <span class="kw">case</span> <span class="num">4</span>:  <span class="cls">cout</span> &lt;&lt; <span class="str">"Payshanba"</span>;  <span class="kw">break</span>;
    <span class="kw">case</span> <span class="num">5</span>:  <span class="cls">cout</span> &lt;&lt; <span class="str">"Juma"</span>;       <span class="kw">break</span>;
    <span class="kw">case</span> <span class="num">6</span>:  <span class="cls">cout</span> &lt;&lt; <span class="str">"Shanba"</span>;     <span class="kw">break</span>;
    <span class="kw">case</span> <span class="num">7</span>:  <span class="cls">cout</span> &lt;&lt; <span class="str">"Yakshanba"</span>; <span class="kw">break</span>;
    <span class="kw">default</span>: <span class="cls">cout</span> &lt;&lt; <span class="str">"Noto'g'ri"</span>;
}
<span class="cmt">// Chiqarish: Chorshanba</span></pre><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
<div class="lesson-warning"><p>⚠️ break yo'q bo'lsa, keyingi case ham ishga tushadi (fall-through).</p></div>`,
            ru:`<h2 class="lesson-section-title">switch — многовариантный выбор</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span> den = <span class="num">3</span>;
<span class="kw">switch</span> (den) {
    <span class="kw">case</span> <span class="num">1</span>:  <span class="cls">cout</span> &lt;&lt; <span class="str">"Понедельник"</span>; <span class="kw">break</span>;
    <span class="kw">case</span> <span class="num">2</span>:  <span class="cls">cout</span> &lt;&lt; <span class="str">"Вторник"</span>;     <span class="kw">break</span>;
    <span class="kw">case</span> <span class="num">3</span>:  <span class="cls">cout</span> &lt;&lt; <span class="str">"Среда"</span>;        <span class="kw">break</span>;
    <span class="kw">default</span>: <span class="cls">cout</span> &lt;&lt; <span class="str">"Другой"</span>;
}</pre><button class="code-copy" onclick="copyCode(this)">📋 Копировать</button></div>
<div class="lesson-warning"><p>⚠️ Без break выполняются следующие case (fall-through).</p></div>`,
            en:`<h2 class="lesson-section-title">switch — multiple choice</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span> day = <span class="num">3</span>;
<span class="kw">switch</span> (day) {
    <span class="kw">case</span> <span class="num">1</span>:  <span class="cls">cout</span> &lt;&lt; <span class="str">"Monday"</span>;    <span class="kw">break</span>;
    <span class="kw">case</span> <span class="num">2</span>:  <span class="cls">cout</span> &lt;&lt; <span class="str">"Tuesday"</span>;   <span class="kw">break</span>;
    <span class="kw">case</span> <span class="num">3</span>:  <span class="cls">cout</span> &lt;&lt; <span class="str">"Wednesday"</span>; <span class="kw">break</span>;
    <span class="kw">default</span>: <span class="cls">cout</span> &lt;&lt; <span class="str">"Other"</span>;
}</pre><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div>
<div class="lesson-warning"><p>⚠️ Without break, execution falls through to next case.</p></div>`
          }
        }
      ]
    },
    {
      id:'c2', time:14,
      title:{ uz:"Tsikllar: for, while, do-while", ru:"Циклы: for, while, do-while", en:"Loops: for, while, do-while" },
      steps:[
        {
          title:{ uz:"for tsikli", ru:"Цикл for", en:"for loop" },
          content:{
            uz:`<h2 class="lesson-section-title">for tsikli</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="cmt">// Klassik for</span>
<span class="kw">for</span> (<span class="type">int</span> i = <span class="num">1</span>; i &lt;= <span class="num">5</span>; i++) {
    <span class="cls">cout</span> &lt;&lt; i &lt;&lt; <span class="str">" "</span>;
}
<span class="cmt">// 1 2 3 4 5</span>

<span class="cmt">// Teskari</span>
<span class="kw">for</span> (<span class="type">int</span> i = <span class="num">10</span>; i >= <span class="num">1</span>; i--) {
    <span class="cls">cout</span> &lt;&lt; i &lt;&lt; <span class="str">" "</span>;
}
<span class="cmt">// 10 9 8 7 6 5 4 3 2 1</span>

<span class="cmt">// Range-based for (C++11)</span>
<span class="type">int</span> arr[] = {<span class="num">10</span>, <span class="num">20</span>, <span class="num">30</span>, <span class="num">40</span>};
<span class="kw">for</span> (<span class="type">int</span> x : arr) {
    <span class="cls">cout</span> &lt;&lt; x &lt;&lt; <span class="str">" "</span>;
}
<span class="cmt">// 10 20 30 40</span>

<span class="cmt">// Juft sonlar</span>
<span class="kw">for</span> (<span class="type">int</span> i = <span class="num">2</span>; i &lt;= <span class="num">20</span>; i += <span class="num">2</span>) {
    <span class="cls">cout</span> &lt;&lt; i &lt;&lt; <span class="str">" "</span>;
}</pre><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>`,
            ru:`<h2 class="lesson-section-title">Цикл for</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="kw">for</span> (<span class="type">int</span> i = <span class="num">1</span>; i &lt;= <span class="num">5</span>; i++) {
    <span class="cls">cout</span> &lt;&lt; i &lt;&lt; <span class="str">" "</span>;
}  <span class="cmt">// 1 2 3 4 5</span>

<span class="cmt">// Range-based for (C++11)</span>
<span class="type">int</span> arr[] = {<span class="num">10</span>, <span class="num">20</span>, <span class="num">30</span>};
<span class="kw">for</span> (<span class="type">int</span> x : arr) <span class="cls">cout</span> &lt;&lt; x &lt;&lt; <span class="str">" "</span>;</pre><button class="code-copy" onclick="copyCode(this)">📋 Копировать</button></div>`,
            en:`<h2 class="lesson-section-title">for loop</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="kw">for</span> (<span class="type">int</span> i = <span class="num">1</span>; i &lt;= <span class="num">5</span>; i++) {
    <span class="cls">cout</span> &lt;&lt; i &lt;&lt; <span class="str">" "</span>;
}  <span class="cmt">// 1 2 3 4 5</span>

<span class="cmt">// Range-based for (C++11)</span>
<span class="type">int</span> arr[] = {<span class="num">10</span>, <span class="num">20</span>, <span class="num">30</span>};
<span class="kw">for</span> (<span class="type">int</span> x : arr) <span class="cls">cout</span> &lt;&lt; x &lt;&lt; <span class="str">" "</span>;</pre><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div>`
          }
        },
        {
          title:{ uz:"while va do-while", ru:"while и do-while", en:"while and do-while" },
          content:{
            uz:`<h2 class="lesson-section-title">while va do-while tsikllar</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="cmt">// while — shart rost bo'lguncha</span>
<span class="type">int</span> n = <span class="num">1</span>;
<span class="kw">while</span> (n &lt;= <span class="num">5</span>) {
    <span class="cls">cout</span> &lt;&lt; n &lt;&lt; <span class="str">" "</span>;
    n++;
}
<span class="cmt">// 1 2 3 4 5</span>

<span class="cmt">// do-while — kamida bir marta ishlaydi</span>
<span class="type">int</span> x = <span class="num">10</span>;
<span class="kw">do</span> {
    <span class="cls">cout</span> &lt;&lt; <span class="str">"x = "</span> &lt;&lt; x &lt;&lt; <span class="cls">endl</span>;
    x--;
} <span class="kw">while</span> (x &gt; <span class="num">7</span>);
<span class="cmt">// x=10, x=9, x=8</span>

<span class="cmt">// break va continue</span>
<span class="kw">for</span> (<span class="type">int</span> i = <span class="num">0</span>; i &lt; <span class="num">10</span>; i++) {
    <span class="kw">if</span> (i == <span class="num">3</span>) <span class="kw">continue</span>; <span class="cmt">// 3 ni o'tkazib yuborish</span>
    <span class="kw">if</span> (i == <span class="num">7</span>) <span class="kw">break</span>;    <span class="cmt">// 7 da to'xtatish</span>
    <span class="cls">cout</span> &lt;&lt; i &lt;&lt; <span class="str">" "</span>;
}
<span class="cmt">// 0 1 2 4 5 6</span></pre><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>`,
            ru:`<h2 class="lesson-section-title">while и do-while</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span> n = <span class="num">1</span>;
<span class="kw">while</span> (n &lt;= <span class="num">5</span>) { <span class="cls">cout</span> &lt;&lt; n++; }
<span class="cmt">// 12345</span>

<span class="type">int</span> x = <span class="num">10</span>;
<span class="kw">do</span> {
    <span class="cls">cout</span> &lt;&lt; x-- &lt;&lt; <span class="str">" "</span>;
} <span class="kw">while</span> (x &gt; <span class="num">7</span>);
<span class="cmt">// 10 9 8</span>

<span class="kw">for</span> (<span class="type">int</span> i=<span class="num">0</span>; i&lt;<span class="num">10</span>; i++) {
    <span class="kw">if</span>(i==<span class="num">3</span>) <span class="kw">continue</span>;
    <span class="kw">if</span>(i==<span class="num">7</span>) <span class="kw">break</span>;
    <span class="cls">cout</span> &lt;&lt; i &lt;&lt; <span class="str">" "</span>;
}</pre><button class="code-copy" onclick="copyCode(this)">📋 Копировать</button></div>`,
            en:`<h2 class="lesson-section-title">while and do-while</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span> n = <span class="num">1</span>;
<span class="kw">while</span> (n &lt;= <span class="num">5</span>) { <span class="cls">cout</span> &lt;&lt; n++; }
<span class="cmt">// 12345</span>

<span class="type">int</span> x = <span class="num">10</span>;
<span class="kw">do</span> {
    <span class="cls">cout</span> &lt;&lt; x-- &lt;&lt; <span class="str">" "</span>;
} <span class="kw">while</span> (x &gt; <span class="num">7</span>);
<span class="cmt">// 10 9 8</span>

<span class="kw">for</span> (<span class="type">int</span> i=<span class="num">0</span>; i&lt;<span class="num">10</span>; i++) {
    <span class="kw">if</span>(i==<span class="num">3</span>) <span class="kw">continue</span>;
    <span class="kw">if</span>(i==<span class="num">7</span>) <span class="kw">break</span>;
    <span class="cls">cout</span> &lt;&lt; i &lt;&lt; <span class="str">" "</span>;
}</pre><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div>`
          }
        }
      ]
    }
  ],
  quizzes:[
    {
      q:{ uz:"if shartida >= nimani anglatadi?", ru:"Что означает >= ?", en:"What does >= mean?" },
      opts:{ uz:["Kichik yoki teng","Katta yoki teng","Teng","Katta"], ru:["Меньше или равно","Больше или равно","Равно","Больше"], en:["Less or equal","Greater or equal","Equal","Greater"] },
      correct:1,
      explain:{ uz:">= katta yoki teng degani.", ru:">= означает больше или равно.", en:">= means greater than or equal." }
    },
    {
      q:{ uz:"for tsiklida break nima qiladi?", ru:"Что делает break?", en:"What does break do?" },
      opts:{ uz:["Keyingi iteratsiyaga","Tsiklni to'xtatadi","Hech narsa","Qayta boshlaydi"], ru:["Следующая итерация","Останавливает цикл","Ничего","Перезапуск"], en:["Next iteration","Stops the loop","Nothing","Restarts"] },
      correct:1,
      explain:{ uz:"break tsiklni to'liq to'xtatadi.", ru:"break полностью останавливает цикл.", en:"break exits the loop entirely." }
    },
    {
      q:{ uz:"continue nima qiladi?", ru:"Что делает continue?", en:"What does continue do?" },
      opts:{ uz:["Tsiklni to'xtatadi","Joriy iteratsiyani o'tkazib yuboradi","Tsiklni boshlaydi","Dasturni to'xtatadi"], ru:["Останавливает цикл","Пропускает итерацию","Начинает цикл","Останавливает программу"], en:["Stops loop","Skips current iteration","Starts loop","Stops program"] },
      correct:1,
      explain:{ uz:"continue joriy iteratsiyani o'tkazib, keyingisiga o'tadi.", ru:"continue пропускает текущую итерацию.", en:"continue skips the current iteration." }
    },
    {
      q:{ uz:"do-while va while farqi nima?", ru:"Разница do-while и while?", en:"Difference between do-while and while?" },
      opts:{ uz:["Farq yo'q","do-while kamida bir marta","while tezroq","do-while faqat integerlar bilan"], ru:["Нет разницы","do-while хотя бы раз","while быстрее","do-while только с int"], en:["No difference","do-while runs at least once","while is faster","do-while only with int"] },
      correct:1,
      explain:{ uz:"do-while shart false bo'lsa ham kamida bir marta ishlaydi.", ru:"do-while выполняется хотя бы один раз, даже если условие ложно.", en:"do-while runs at least once even if condition is false." }
    },
    {
      q:{ uz:"switch da default nima uchun?", ru:"Для чего default в switch?", en:"What is default in switch?" },
      opts:{ uz:["Birinchi case","Hech qaysi case mos kelmaganda","Majburiy","Xato beradi"], ru:["Первый case","Когда нет совпадений","Обязательный","Ошибка"], en:["First case","When no case matches","Required","Causes error"] },
      correct:1,
      explain:{ uz:"default hech qaysi case mos kelmasa ishga tushadi.", ru:"default выполняется, когда ни один case не совпадает.", en:"default runs when no case matches." }
    },
    {
      q:{ uz:"Cheksiz for tsikli qanday yoziladi?", ru:"Как написать бесконечный цикл?", en:"How to write infinite loop?" },
      opts:{ uz:["for(;;)","for(0)","for(true)","for(inf)"], ru:["for(;;)","for(0)","for(true)","for(inf)"], en:["for(;;)","for(0)","for(true)","for(inf)"] },
      correct:0,
      explain:{ uz:"for(;;) — uchala qism bo'sh bo'lsa cheksiz tsikl.", ru:"for(;;) — все три части пустые = бесконечный цикл.", en:"for(;;) with all three parts empty creates an infinite loop." }
    }
  ]
},

// ─────────────────────────────────────────────────────────────────────
// 3. FUNKSIYALAR
// ─────────────────────────────────────────────────────────────────────
{
  id:'functions', icon:'⚡', color:'#ff9f0a', bg:'rgba(255,159,10,0.15)',
  level:'intermediate', badge:null,
  name:{ uz:"Funksiyalar", ru:"Функции", en:"Functions" },
  desc:{ uz:"Funksiya yaratish, parametrlar, overloading, rekursiya", ru:"Создание функций, параметры, перегрузка, рекурсия", en:"Functions, parameters, overloading, recursion" },
  lessons:[
    {
      id:'f1', time:11,
      title:{ uz:"Funksiya asoslari", ru:"Основы функций", en:"Function basics" },
      steps:[
        {
          title:{ uz:"Funksiya nima?", ru:"Что такое функция?", en:"What is a function?" },
          content:{
            uz:`<h2 class="lesson-section-title">Funksiyalar</h2>
<p class="lesson-text">Funksiya — muayyan vazifani bajaradigan qayta ishlatiladigan kod bloki.</p>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="cmt">// Funksiya e'lon qilish (declaration)</span>
<span class="type">int</span> <span class="fn">kvadrat</span>(<span class="type">int</span> n);  <span class="cmt">// prototip</span>

<span class="cmt">// Funksiya ta'riflash (definition)</span>
<span class="type">int</span> <span class="fn">kvadrat</span>(<span class="type">int</span> n) {
    <span class="kw">return</span> n * n;
}

<span class="cmt">// Void — qaytarish qiymati yo'q</span>
<span class="type">void</span> <span class="fn">salom</span>(<span class="type">string</span> ism) {
    <span class="cls">cout</span> &lt;&lt; <span class="str">"Salom, "</span> &lt;&lt; ism &lt;&lt; <span class="str">"!"</span> &lt;&lt; <span class="cls">endl</span>;
}

<span class="type">int</span> <span class="fn">main</span>() {
    <span class="cls">cout</span> &lt;&lt; <span class="fn">kvadrat</span>(<span class="num">5</span>);  <span class="cmt">// 25</span>
    <span class="fn">salom</span>(<span class="str">"Ali"</span>);         <span class="cmt">// Salom, Ali!</span>
    <span class="kw">return</span> <span class="num">0</span>;
}</pre><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
<div class="lesson-note"><p>💡 DRY: Don't Repeat Yourself — bir xil kodni takrorlamang, funksiyaga ajrating!</p></div>`,
            ru:`<h2 class="lesson-section-title">Функции</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span> <span class="fn">kvadrat</span>(<span class="type">int</span> n) {
    <span class="kw">return</span> n * n;
}

<span class="type">void</span> <span class="fn">privet</span>(<span class="type">string</span> imya) {
    <span class="cls">cout</span> &lt;&lt; <span class="str">"Привет, "</span> &lt;&lt; imya &lt;&lt; <span class="str">"!"</span>;
}

<span class="type">int</span> <span class="fn">main</span>() {
    <span class="cls">cout</span> &lt;&lt; <span class="fn">kvadrat</span>(<span class="num">5</span>);  <span class="cmt">// 25</span>
    <span class="fn">privet</span>(<span class="str">"Ali"</span>);
}</pre><button class="code-copy" onclick="copyCode(this)">📋 Копировать</button></div>`,
            en:`<h2 class="lesson-section-title">Functions</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span> <span class="fn">square</span>(<span class="type">int</span> n) {
    <span class="kw">return</span> n * n;
}

<span class="type">void</span> <span class="fn">greet</span>(<span class="type">string</span> name) {
    <span class="cls">cout</span> &lt;&lt; <span class="str">"Hello, "</span> &lt;&lt; name &lt;&lt; <span class="str">"!"</span>;
}

<span class="type">int</span> <span class="fn">main</span>() {
    <span class="cls">cout</span> &lt;&lt; <span class="fn">square</span>(<span class="num">5</span>);  <span class="cmt">// 25</span>
    <span class="fn">greet</span>(<span class="str">"Ali"</span>);
}</pre><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div>`
          }
        },
        {
          title:{ uz:"Parametr turlar", ru:"Типы параметров", en:"Parameter types" },
          content:{
            uz:`<h2 class="lesson-section-title">Parametrlar: qiymat, havola, konstant</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="cmt">// 1) Qiymat bo'yicha (by value) — nusxa uzatiladi</span>
<span class="type">void</span> <span class="fn">ikkilantir</span>(<span class="type">int</span> n) {
    n *= <span class="num">2</span>; <span class="cmt">// asl o'zgarmaydi</span>
}

<span class="cmt">// 2) Havola bo'yicha (by reference) — asl o'zgaradi</span>
<span class="type">void</span> <span class="fn">ikkilantirRef</span>(<span class="type">int</span>&amp; n) {
    n *= <span class="num">2</span>; <span class="cmt">// asl o'zgaradi!</span>
}

<span class="cmt">// 3) Konstant havola — o'qish uchun, samarali</span>
<span class="type">void</span> <span class="fn">chiqar</span>(<span class="kw">const</span> <span class="type">string</span>&amp; s) {
    <span class="cls">cout</span> &lt;&lt; s;
}

<span class="type">int</span> <span class="fn">main</span>() {
    <span class="type">int</span> x = <span class="num">10</span>;
    <span class="fn">ikkilantir</span>(x);    <span class="cls">cout</span> &lt;&lt; x; <span class="cmt">// 10</span>
    <span class="fn">ikkilantirRef</span>(x); <span class="cls">cout</span> &lt;&lt; x; <span class="cmt">// 20</span>
    <span class="fn">chiqar</span>(<span class="str">"Salom!"</span>);
}</pre><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>`,
            ru:`<h2 class="lesson-section-title">Типы передачи параметров</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="cmt">// По значению — копия</span>
<span class="type">void</span> <span class="fn">udvoyt</span>(<span class="type">int</span> n) { n *= <span class="num">2</span>; }

<span class="cmt">// По ссылке — оригинал меняется</span>
<span class="type">void</span> <span class="fn">udvoytRef</span>(<span class="type">int</span>&amp; n) { n *= <span class="num">2</span>; }

<span class="cmt">// Константная ссылка — только чтение</span>
<span class="type">void</span> <span class="fn">vivesti</span>(<span class="kw">const</span> <span class="type">string</span>&amp; s) { <span class="cls">cout</span> &lt;&lt; s; }

<span class="type">int</span> <span class="fn">main</span>() {
    <span class="type">int</span> x = <span class="num">10</span>;
    <span class="fn">udvoyt</span>(x);    <span class="cls">cout</span> &lt;&lt; x; <span class="cmt">// 10</span>
    <span class="fn">udvoytRef</span>(x); <span class="cls">cout</span> &lt;&lt; x; <span class="cmt">// 20</span>
}</pre><button class="code-copy" onclick="copyCode(this)">📋 Копировать</button></div>`,
            en:`<h2 class="lesson-section-title">Parameter passing types</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="cmt">// By value — copy is passed</span>
<span class="type">void</span> <span class="fn">doubleIt</span>(<span class="type">int</span> n) { n *= <span class="num">2</span>; }

<span class="cmt">// By reference — original changes</span>
<span class="type">void</span> <span class="fn">doubleRef</span>(<span class="type">int</span>&amp; n) { n *= <span class="num">2</span>; }

<span class="cmt">// Const reference — read-only, efficient</span>
<span class="type">void</span> <span class="fn">print</span>(<span class="kw">const</span> <span class="type">string</span>&amp; s) { <span class="cls">cout</span> &lt;&lt; s; }

<span class="type">int</span> <span class="fn">main</span>() {
    <span class="type">int</span> x = <span class="num">10</span>;
    <span class="fn">doubleIt</span>(x);  <span class="cls">cout</span> &lt;&lt; x; <span class="cmt">// 10</span>
    <span class="fn">doubleRef</span>(x); <span class="cls">cout</span> &lt;&lt; x; <span class="cmt">// 20</span>
}</pre><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div>`
          }
        }
      ]
    },
    {
      id:'f2', time:13,
      title:{ uz:"Rekursiya va overloading", ru:"Рекурсия и перегрузка", en:"Recursion & Overloading" },
      steps:[
        {
          title:{ uz:"Rekursiya", ru:"Рекурсия", en:"Recursion" },
          content:{
            uz:`<h2 class="lesson-section-title">Rekursiv funksiyalar</h2>
<p class="lesson-text">Rekursiya — funksiyaning o'zini o'zi chaqirishi.</p>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="cmt">// Faktorial: n! = n * (n-1)!</span>
<span class="type">int</span> <span class="fn">faktorial</span>(<span class="type">int</span> n) {
    <span class="kw">if</span> (n &lt;= <span class="num">1</span>) <span class="kw">return</span> <span class="num">1</span>; <span class="cmt">// Asosiy holat</span>
    <span class="kw">return</span> n * <span class="fn">faktorial</span>(n - <span class="num">1</span>);
}
<span class="cmt">// faktorial(5) = 5*4*3*2*1 = 120</span>

<span class="cmt">// Fibonacci ketma-ketligi</span>
<span class="type">int</span> <span class="fn">fib</span>(<span class="type">int</span> n) {
    <span class="kw">if</span> (n &lt;= <span class="num">1</span>) <span class="kw">return</span> n;
    <span class="kw">return</span> <span class="fn">fib</span>(n-<span class="num">1</span>) + <span class="fn">fib</span>(n-<span class="num">2</span>);
}
<span class="cmt">// fib(0)=0, fib(1)=1, fib(6)=8</span>

<span class="type">int</span> <span class="fn">main</span>() {
    <span class="cls">cout</span> &lt;&lt; <span class="fn">faktorial</span>(<span class="num">5</span>); <span class="cmt">// 120</span>
    <span class="kw">for</span>(<span class="type">int</span> i=<span class="num">0</span>; i&lt;<span class="num">8</span>; i++)
        <span class="cls">cout</span> &lt;&lt; <span class="fn">fib</span>(i) &lt;&lt; <span class="str">" "</span>;
    <span class="cmt">// 0 1 1 2 3 5 8 13</span>
}</pre><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
<div class="lesson-warning"><p>⚠️ Rekursiyada cheksiz tsikl oldini olish uchun asosiy holat (base case) bo'lishi shart!</p></div>`,
            ru:`<h2 class="lesson-section-title">Рекурсивные функции</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span> <span class="fn">factorial</span>(<span class="type">int</span> n) {
    <span class="kw">if</span> (n &lt;= <span class="num">1</span>) <span class="kw">return</span> <span class="num">1</span>;
    <span class="kw">return</span> n * <span class="fn">factorial</span>(n - <span class="num">1</span>);
}
<span class="cmt">// factorial(5) = 120</span>

<span class="type">int</span> <span class="fn">fib</span>(<span class="type">int</span> n) {
    <span class="kw">if</span>(n &lt;= <span class="num">1</span>) <span class="kw">return</span> n;
    <span class="kw">return</span> <span class="fn">fib</span>(n-<span class="num">1</span>) + <span class="fn">fib</span>(n-<span class="num">2</span>);
}</pre><button class="code-copy" onclick="copyCode(this)">📋 Копировать</button></div>`,
            en:`<h2 class="lesson-section-title">Recursive functions</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span> <span class="fn">factorial</span>(<span class="type">int</span> n) {
    <span class="kw">if</span> (n &lt;= <span class="num">1</span>) <span class="kw">return</span> <span class="num">1</span>;
    <span class="kw">return</span> n * <span class="fn">factorial</span>(n - <span class="num">1</span>);
}
<span class="cmt">// factorial(5) = 120</span>

<span class="type">int</span> <span class="fn">fib</span>(<span class="type">int</span> n) {
    <span class="kw">if</span>(n &lt;= <span class="num">1</span>) <span class="kw">return</span> n;
    <span class="kw">return</span> <span class="fn">fib</span>(n-<span class="num">1</span>) + <span class="fn">fib</span>(n-<span class="num">2</span>);
}</pre><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div>`
          }
        },
        {
          title:{ uz:"Function Overloading", ru:"Перегрузка функций", en:"Function Overloading" },
          content:{
            uz:`<h2 class="lesson-section-title">Funksiyani ortiqcha yuklash (Overloading)</h2>
<p class="lesson-text">Bir xil nomli lekin turli parametrli funksiyalar yaratish mumkin.</p>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="cmt">// Bir xil nom, turli parametrlar</span>
<span class="type">int</span>    <span class="fn">yig</span>(<span class="type">int</span> a, <span class="type">int</span> b)          { <span class="kw">return</span> a+b; }
<span class="type">double</span> <span class="fn">yig</span>(<span class="type">double</span> a, <span class="type">double</span> b)  { <span class="kw">return</span> a+b; }
<span class="type">string</span> <span class="fn">yig</span>(<span class="type">string</span> a, <span class="type">string</span> b)  { <span class="kw">return</span> a+b; }
<span class="type">int</span>    <span class="fn">yig</span>(<span class="type">int</span> a, <span class="type">int</span> b, <span class="type">int</span> c)  { <span class="kw">return</span> a+b+c; }

<span class="type">int</span> <span class="fn">main</span>() {
    <span class="cls">cout</span> &lt;&lt; <span class="fn">yig</span>(<span class="num">2</span>, <span class="num">3</span>);            <span class="cmt">// 5</span>
    <span class="cls">cout</span> &lt;&lt; <span class="fn">yig</span>(<span class="num">2.5</span>, <span class="num">3.7</span>);        <span class="cmt">// 6.2</span>
    <span class="cls">cout</span> &lt;&lt; <span class="fn">yig</span>(<span class="str">"C++"</span>, <span class="str">" Pro"</span>);  <span class="cmt">// C++ Pro</span>
    <span class="cls">cout</span> &lt;&lt; <span class="fn">yig</span>(<span class="num">1</span>, <span class="num">2</span>, <span class="num">3</span>);         <span class="cmt">// 6</span>
}

<span class="cmt">// Default parametrlar</span>
<span class="type">void</span> <span class="fn">chiziq</span>(<span class="type">char</span> belgi=<span class="str">'-'</span>, <span class="type">int</span> uzunlik=<span class="num">20</span>) {
    <span class="kw">for</span>(<span class="type">int</span> i=<span class="num">0</span>; i&lt;uzunlik; i++) <span class="cls">cout</span> &lt;&lt; belgi;
}
<span class="fn">chiziq</span>();         <span class="cmt">// --------------------</span>
<span class="fn">chiziq</span>(<span class="str">'='</span>, <span class="num">10</span>); <span class="cmt">// ==========</span></pre><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>`,
            ru:`<h2 class="lesson-section-title">Перегрузка функций</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span>    <span class="fn">sum</span>(<span class="type">int</span> a, <span class="type">int</span> b)         { <span class="kw">return</span> a+b; }
<span class="type">double</span> <span class="fn">sum</span>(<span class="type">double</span> a, <span class="type">double</span> b) { <span class="kw">return</span> a+b; }
<span class="type">string</span> <span class="fn">sum</span>(<span class="type">string</span> a, <span class="type">string</span> b) { <span class="kw">return</span> a+b; }

<span class="cmt">// Параметры по умолчанию</span>
<span class="type">void</span> <span class="fn">liniya</span>(<span class="type">char</span> c=<span class="str">'-'</span>, <span class="type">int</span> n=<span class="num">20</span>) {
    <span class="kw">for</span>(<span class="type">int</span> i=<span class="num">0</span>; i&lt;n; i++) <span class="cls">cout</span>&lt;&lt;c;
}</pre><button class="code-copy" onclick="copyCode(this)">📋 Копировать</button></div>`,
            en:`<h2 class="lesson-section-title">Function Overloading</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span>    <span class="fn">add</span>(<span class="type">int</span> a, <span class="type">int</span> b)         { <span class="kw">return</span> a+b; }
<span class="type">double</span> <span class="fn">add</span>(<span class="type">double</span> a, <span class="type">double</span> b) { <span class="kw">return</span> a+b; }
<span class="type">string</span> <span class="fn">add</span>(<span class="type">string</span> a, <span class="type">string</span> b) { <span class="kw">return</span> a+b; }

<span class="cmt">// Default parameters</span>
<span class="type">void</span> <span class="fn">line</span>(<span class="type">char</span> c=<span class="str">'-'</span>, <span class="type">int</span> n=<span class="num">20</span>) {
    <span class="kw">for</span>(<span class="type">int</span> i=<span class="num">0</span>; i&lt;n; i++) <span class="cls">cout</span>&lt;&lt;c;
}</pre><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div>`
          }
        }
      ]
    }
  ],
  quizzes:[
    {
      q:{ uz:"void funksiyada nima qaytariladi?", ru:"Что возвращает void функция?", en:"What does a void function return?" },
      opts:{ uz:["0","null","Hech narsa","false"], ru:["0","null","Ничего","false"], en:["0","null","Nothing","false"] },
      correct:2,
      explain:{ uz:"void — qaytarish qiymati yo'q degani.", ru:"void означает отсутствие возвращаемого значения.", en:"void means no return value." }
    },
    {
      q:{ uz:"Rekursiyada asosiy holat (base case) nima uchun kerak?", ru:"Зачем нужен базовый случай в рекурсии?", en:"Why is base case needed in recursion?" },
      opts:{ uz:["Tezroq ishlash","Cheksiz chaqiruvni oldini olish","Xotira tejash","Kerak emas"], ru:["Ускорение","Предотвращение бесконечного вызова","Экономия памяти","Не нужен"], en:["Speed up","Prevent infinite calls","Save memory","Not needed"] },
      correct:1,
      explain:{ uz:"Base case rekursiyani to'xtatadi. Bo'lmasa stack overflow bo'ladi.", ru:"Базовый случай останавливает рекурсию. Иначе stack overflow.", en:"Base case stops recursion. Without it you get a stack overflow." }
    },
    {
      q:{ uz:"Funksiya overloading nima?", ru:"Что такое перегрузка функций?", en:"What is function overloading?" },
      opts:{ uz:["Bir funksiyani ikki marta chaqirish","Bir xil nom, turli parametrlar","Xato","Rekursiya turi"], ru:["Вызов дважды","Одно имя, разные параметры","Ошибка","Вид рекурсии"], en:["Call twice","Same name, different parameters","Error","Type of recursion"] },
      correct:1,
      explain:{ uz:"Overloading: bir xil nomli lekin turli parametrli funksiyalar.", ru:"Перегрузка: одно имя, но разные параметры.", en:"Overloading: same name, different parameter types/counts." }
    },
    {
      q:{ uz:"int& parametr nima degani?", ru:"Что означает параметр int&?", en:"What does int& parameter mean?" },
      opts:{ uz:["Pointer","Havola (reference)","Massiv","Konstant"], ru:["Указатель","Ссылка","Массив","Константа"], en:["Pointer","Reference","Array","Constant"] },
      correct:1,
      explain:{ uz:"& reference (havola) degani — original o'zgaruvchi uzatiladi.", ru:"& означает ссылку — передаётся сама переменная.", en:"& means reference — the original variable is passed." }
    },
    {
      q:{ uz:"faktorial(0) qancha?", ru:"Чему равен factorial(0)?", en:"What is factorial(0)?" },
      opts:{ uz:["0","1","-1","undefined"], ru:["0","1","-1","undefined"], en:["0","1","-1","undefined"] },
      correct:1,
      explain:{ uz:"0! = 1. Matematik qoida bo'yicha.", ru:"0! = 1 по математическому определению.", en:"0! = 1 by mathematical definition." }
    }
  ]
},

// ─────────────────────────────────────────────────────────────────────
// 4. MASSIVLAR VA SATRLAR
// ─────────────────────────────────────────────────────────────────────
{
  id:'arrays', icon:'📋', color:'#bf5af2', bg:'rgba(191,90,242,0.15)',
  level:'intermediate', badge:null,
  name:{ uz:"Massivlar va Satrlar", ru:"Массивы и Строки", en:"Arrays & Strings" },
  desc:{ uz:"Array, 2D array, string metodlari, vector", ru:"Массивы, 2D массивы, методы string, vector", en:"Arrays, 2D arrays, string methods, vector" },
  lessons:[
    {
      id:'a1', time:10,
      title:{ uz:"Massivlar", ru:"Массивы", en:"Arrays" },
      steps:[
        {
          title:{ uz:"Array asoslari", ru:"Основы массивов", en:"Array basics" },
          content:{
            uz:`<h2 class="lesson-section-title">Massivlar</h2>
<p class="lesson-text">Massiv — bir xil turdagi ma'lumotlar to'plami. Indeks orqali elementlarga murojaat qilinadi.</p>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="cmt">// E'lon qilish va initsializatsiya</span>
<span class="type">int</span> baholar[<span class="num">5</span>] = {<span class="num">90</span>, <span class="num">85</span>, <span class="num">78</span>, <span class="num">92</span>, <span class="num">88</span>};
<span class="type">int</span> nollar[<span class="num">10</span>] = {}; <span class="cmt">// barchasi 0</span>
<span class="type">int</span> arr[] = {<span class="num">1</span>,<span class="num">2</span>,<span class="num">3</span>};  <span class="cmt">// o'lcham avtomatik (3)</span>

<span class="cmt">// Elementlarga murojaat (0 dan boshlanadi!)</span>
<span class="cls">cout</span> &lt;&lt; baholar[<span class="num">0</span>]; <span class="cmt">// 90 (birinchi)</span>
<span class="cls">cout</span> &lt;&lt; baholar[<span class="num">4</span>]; <span class="cmt">// 88 (oxirgi)</span>
baholar[<span class="num">2</span>] = <span class="num">95</span>;    <span class="cmt">// o'zgartirish</span>

<span class="cmt">// O'lchamni aniqlash</span>
<span class="type">int</span> uzunlik = <span class="kw">sizeof</span>(baholar) / <span class="kw">sizeof</span>(baholar[<span class="num">0</span>]); <span class="cmt">// 5</span>

<span class="cmt">// Aylanib chiqish</span>
<span class="kw">for</span> (<span class="type">int</span> i = <span class="num">0</span>; i &lt; uzunlik; i++) {
    <span class="cls">cout</span> &lt;&lt; baholar[i] &lt;&lt; <span class="str">" "</span>;
}

<span class="cmt">// Range-based (C++11)</span>
<span class="kw">for</span> (<span class="type">int</span> b : baholar) <span class="cls">cout</span> &lt;&lt; b &lt;&lt; <span class="str">" "</span>;</pre><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>`,
            ru:`<h2 class="lesson-section-title">Массивы</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span> ocenki[<span class="num">5</span>] = {<span class="num">90</span>, <span class="num">85</span>, <span class="num">78</span>, <span class="num">92</span>, <span class="num">88</span>};

<span class="cls">cout</span> &lt;&lt; ocenki[<span class="num">0</span>]; <span class="cmt">// 90</span>
ocenki[<span class="num">2</span>] = <span class="num">95</span>;   <span class="cmt">// изменение</span>

<span class="type">int</span> n = <span class="kw">sizeof</span>(ocenki)/<span class="kw">sizeof</span>(ocenki[<span class="num">0</span>]); <span class="cmt">// 5</span>
<span class="kw">for</span>(<span class="type">int</span> i=<span class="num">0</span>; i&lt;n; i++) <span class="cls">cout</span> &lt;&lt; ocenki[i]&lt;&lt;<span class="str">" "</span>;</pre><button class="code-copy" onclick="copyCode(this)">📋 Копировать</button></div>`,
            en:`<h2 class="lesson-section-title">Arrays</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span> grades[<span class="num">5</span>] = {<span class="num">90</span>, <span class="num">85</span>, <span class="num">78</span>, <span class="num">92</span>, <span class="num">88</span>};

<span class="cls">cout</span> &lt;&lt; grades[<span class="num">0</span>]; <span class="cmt">// 90</span>
grades[<span class="num">2</span>] = <span class="num">95</span>;   <span class="cmt">// modify</span>

<span class="type">int</span> n = <span class="kw">sizeof</span>(grades)/<span class="kw">sizeof</span>(grades[<span class="num">0</span>]); <span class="cmt">// 5</span>
<span class="kw">for</span>(<span class="type">int</span> i=<span class="num">0</span>; i&lt;n; i++) <span class="cls">cout</span> &lt;&lt; grades[i]&lt;&lt;<span class="str">" "</span>;</pre><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div>`
          }
        },
        {
          title:{ uz:"2D massivlar", ru:"2D массивы", en:"2D Arrays" },
          content:{
            uz:`<h2 class="lesson-section-title">Ikki o'lchamli massivlar</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="cmt">// 3x3 matritsa</span>
<span class="type">int</span> matritsa[<span class="num">3</span>][<span class="num">3</span>] = {
    {<span class="num">1</span>, <span class="num">2</span>, <span class="num">3</span>},
    {<span class="num">4</span>, <span class="num">5</span>, <span class="num">6</span>},
    {<span class="num">7</span>, <span class="num">8</span>, <span class="num">9</span>}
};

<span class="cmt">// Elementga murojaat [qator][ustun]</span>
<span class="cls">cout</span> &lt;&lt; matritsa[<span class="num">1</span>][<span class="num">2</span>]; <span class="cmt">// 6</span>

<span class="cmt">// Nested for bilan aylanish</span>
<span class="kw">for</span> (<span class="type">int</span> i = <span class="num">0</span>; i &lt; <span class="num">3</span>; i++) {
    <span class="kw">for</span> (<span class="type">int</span> j = <span class="num">0</span>; j &lt; <span class="num">3</span>; j++) {
        <span class="cls">cout</span> &lt;&lt; matritsa[i][j] &lt;&lt; <span class="str">"\t"</span>;
    }
    <span class="cls">cout</span> &lt;&lt; <span class="cls">endl</span>;
}
<span class="cmt">// 1  2  3
// 4  5  6
// 7  8  9</span></pre><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>`,
            ru:`<h2 class="lesson-section-title">Двумерные массивы</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span> m[<span class="num">3</span>][<span class="num">3</span>] = {{<span class="num">1</span>,<span class="num">2</span>,<span class="num">3</span>},{<span class="num">4</span>,<span class="num">5</span>,<span class="num">6</span>},{<span class="num">7</span>,<span class="num">8</span>,<span class="num">9</span>}};
<span class="cls">cout</span> &lt;&lt; m[<span class="num">1</span>][<span class="num">2</span>]; <span class="cmt">// 6</span>
<span class="kw">for</span>(<span class="type">int</span> i=<span class="num">0</span>; i&lt;<span class="num">3</span>; i++) {
    <span class="kw">for</span>(<span class="type">int</span> j=<span class="num">0</span>; j&lt;<span class="num">3</span>; j++)
        <span class="cls">cout</span> &lt;&lt; m[i][j] &lt;&lt; <span class="str">"\t"</span>;
    <span class="cls">cout</span> &lt;&lt; <span class="cls">endl</span>;
}</pre><button class="code-copy" onclick="copyCode(this)">📋 Копировать</button></div>`,
            en:`<h2 class="lesson-section-title">2D Arrays</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span> m[<span class="num">3</span>][<span class="num">3</span>] = {{<span class="num">1</span>,<span class="num">2</span>,<span class="num">3</span>},{<span class="num">4</span>,<span class="num">5</span>,<span class="num">6</span>},{<span class="num">7</span>,<span class="num">8</span>,<span class="num">9</span>}};
<span class="cls">cout</span> &lt;&lt; m[<span class="num">1</span>][<span class="num">2</span>]; <span class="cmt">// 6</span>
<span class="kw">for</span>(<span class="type">int</span> i=<span class="num">0</span>; i&lt;<span class="num">3</span>; i++) {
    <span class="kw">for</span>(<span class="type">int</span> j=<span class="num">0</span>; j&lt;<span class="num">3</span>; j++)
        <span class="cls">cout</span> &lt;&lt; m[i][j] &lt;&lt; <span class="str">"\t"</span>;
    <span class="cls">cout</span> &lt;&lt; <span class="cls">endl</span>;
}</pre><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div>`
          }
        }
      ]
    },
    {
      id:'a2', time:12,
      title:{ uz:"String metodlari", ru:"Методы строк", en:"String methods" },
      steps:[
        {
          title:{ uz:"std::string", ru:"std::string", en:"std::string" },
          content:{
            uz:`<h2 class="lesson-section-title">String — matn ishlash</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="pp">#include</span> <span class="str">&lt;string&gt;</span>
<span class="kw">using namespace</span> <span class="cls">std</span>;

<span class="type">string</span> s1 = <span class="str">"Salom"</span>;
<span class="type">string</span> s2 = <span class="str">"Dunyo"</span>;

<span class="cmt">// Birlashtirish</span>
<span class="type">string</span> s3 = s1 + <span class="str">", "</span> + s2 + <span class="str">"!"</span>;
<span class="cls">cout</span> &lt;&lt; s3; <span class="cmt">// Salom, Dunyo!</span>

<span class="cmt">// Uzunlik</span>
<span class="cls">cout</span> &lt;&lt; s1.<span class="fn">length</span>(); <span class="cmt">// 5</span>
<span class="cls">cout</span> &lt;&lt; s1.<span class="fn">size</span>();   <span class="cmt">// 5 (bir xil)</span>

<span class="cmt">// Elementga murojaat</span>
<span class="cls">cout</span> &lt;&lt; s1[<span class="num">0</span>]; <span class="cmt">// S</span>
<span class="cls">cout</span> &lt;&lt; s1.<span class="fn">at</span>(<span class="num">1</span>); <span class="cmt">// a</span>

<span class="cmt">// Topish va almashtirish</span>
<span class="type">size_t</span> pos = s3.<span class="fn">find</span>(<span class="str">"Dunyo"</span>);  <span class="cmt">// 7</span>
s3.<span class="fn">replace</span>(<span class="num">7</span>, <span class="num">5</span>, <span class="str">"C++"</span>);       <span class="cmt">// Salom, C++!</span>

<span class="cmt">// Qism satr</span>
<span class="type">string</span> qism = s3.<span class="fn">substr</span>(<span class="num">0</span>, <span class="num">5</span>); <span class="cmt">// Salom</span>

<span class="cmt">// Bo'sh yoki yo'q</span>
<span class="kw">if</span> (s1.<span class="fn">empty</span>()) <span class="cls">cout</span> &lt;&lt; <span class="str">"Bo'sh"</span>;

<span class="cmt">// Taqqoslash</span>
<span class="kw">if</span> (s1 == s2) <span class="cls">cout</span> &lt;&lt; <span class="str">"Teng"</span>;
<span class="kw">if</span> (s1 &lt; s2)  <span class="cls">cout</span> &lt;&lt; <span class="str">"S < D (alfabetik)"</span>;</pre><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>`,
            ru:`<h2 class="lesson-section-title">Работа со строками</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">string</span> s = <span class="str">"Привет, мир!"</span>;
<span class="cls">cout</span> &lt;&lt; s.<span class="fn">length</span>();           <span class="cmt">// длина</span>
<span class="cls">cout</span> &lt;&lt; s[<span class="num">0</span>];                <span class="cmt">// П</span>
<span class="cls">cout</span> &lt;&lt; s.<span class="fn">substr</span>(<span class="num">0</span>,<span class="num">6</span>);       <span class="cmt">// Привет</span>
<span class="cls">cout</span> &lt;&lt; s.<span class="fn">find</span>(<span class="str">"мир"</span>);        <span class="cmt">// 8</span>
s.<span class="fn">replace</span>(<span class="num">8</span>,<span class="num">3</span>,<span class="str">"C++"</span>);         <span class="cmt">// Привет, C++!</span></pre><button class="code-copy" onclick="copyCode(this)">📋 Копировать</button></div>`,
            en:`<h2 class="lesson-section-title">String methods</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">string</span> s = <span class="str">"Hello, World!"</span>;
<span class="cls">cout</span> &lt;&lt; s.<span class="fn">length</span>();          <span class="cmt">// 13</span>
<span class="cls">cout</span> &lt;&lt; s[<span class="num">0</span>];               <span class="cmt">// H</span>
<span class="cls">cout</span> &lt;&lt; s.<span class="fn">substr</span>(<span class="num">0</span>,<span class="num">5</span>);      <span class="cmt">// Hello</span>
<span class="cls">cout</span> &lt;&lt; s.<span class="fn">find</span>(<span class="str">"World"</span>);     <span class="cmt">// 7</span>
s.<span class="fn">replace</span>(<span class="num">7</span>,<span class="num">5</span>,<span class="str">"C++"</span>);        <span class="cmt">// Hello, C++!</span></pre><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div>`
          }
        }
      ]
    }
  ],
  quizzes:[
    {
      q:{ uz:"C++ da massiv indeksi nechidan boshlanadi?", ru:"С какого индекса начинается массив?", en:"From what index does an array start?" },
      opts:{ uz:["0","1","-1","Ixtiyoriy"], ru:["0","1","-1","Произвольного"], en:["0","1","-1","Arbitrary"] },
      correct:0,
      explain:{ uz:"C++ da massiv indekslari 0 dan boshlanadi.", ru:"Индексы массивов начинаются с 0.", en:"Array indices start from 0." }
    },
    {
      q:{ uz:"int arr[5] massivda nechta element?", ru:"Сколько элементов в int arr[5]?", en:"How many elements in int arr[5]?" },
      opts:{ uz:["4","5","6","0"], ru:["4","5","6","0"], en:["4","5","6","0"] },
      correct:1,
      explain:{ uz:"arr[5] — 5 ta element: arr[0] dan arr[4] gacha.", ru:"arr[5] — 5 элементов: arr[0]...arr[4].", en:"arr[5] has 5 elements: arr[0] through arr[4]." }
    },
    {
      q:{ uz:"string s = 'Salom'; s.length() necha?", ru:"string s='Привет'; s.length() = ?", en:"string s='Hello'; s.length() = ?" },
      opts:{ uz:["4","5","6","7"], ru:["5","6","7","8"], en:["4","5","6","7"] },
      correct:1,
      explain:{ uz:"'Salom' = 5 ta harf, length() = 5.", ru:"'Привет' = 6 букв.", en:"'Hello' = 5 characters, length() = 5." }
    },
    {
      q:{ uz:"2D massivda matritsa[2][3] nima?", ru:"Что такое matrix[2][3]?", en:"What is matrix[2][3]?" },
      opts:{ uz:["2 qator, 3 ustun","3 qator, 2 ustun","6 element","Xato"], ru:["2 строки, 3 столбца","3 строки, 2 столбца","6 элементов","Ошибка"], en:["2 rows, 3 cols","3 rows, 2 cols","6 elements","Error"] },
      correct:0,
      explain:{ uz:"birinchi son — qatorlar, ikkinchisi — ustunlar soni.", ru:"Первое число — строки, второе — столбцы.", en:"First number is rows, second is columns." }
    },
    {
      q:{ uz:"string s da s.find() nima qaytaradi?", ru:"Что возвращает s.find()?", en:"What does s.find() return?" },
      opts:{ uz:["true/false","Topilgan pozitsiya","Topilgan satr","Uzunlik"], ru:["true/false","Позицию","Строку","Длину"], en:["true/false","Found position","Found string","Length"] },
      correct:1,
      explain:{ uz:"find() topilgan belgining indeksini (pozitsiyasini) qaytaradi.", ru:"find() возвращает индекс (позицию) найденного символа.", en:"find() returns the index (position) of the found character." }
    }
  ]
},

// ─────────────────────────────────────────────────────────────────────
// 5. POINTERLAR
// ─────────────────────────────────────────────────────────────────────
{
  id:'pointers', icon:'🔮', color:'#ff453a', bg:'rgba(255,69,58,0.15)',
  level:'advanced', badge:null,
  name:{ uz:"Pointerlar va Xotira", ru:"Указатели и Память", en:"Pointers & Memory" },
  desc:{ uz:"Pointer, reference, new/delete, smart pointers", ru:"Указатели, ссылки, new/delete, умные указатели", en:"Pointers, references, new/delete, smart pointers" },
  lessons:[
    {
      id:'p1', time:15,
      title:{ uz:"Pointer asoslari", ru:"Основы указателей", en:"Pointer basics" },
      steps:[
        {
          title:{ uz:"Pointer nima?", ru:"Что такое указатель?", en:"What is a pointer?" },
          content:{
            uz:`<h2 class="lesson-section-title">Pointerlar</h2>
<p class="lesson-text">Pointer — xotira manzilini saqlovchi o'zgaruvchi. C++ ning eng kuchli va xavfli xususiyatlaridan biri.</p>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span> son = <span class="num">42</span>;
<span class="type">int</span>* ptr = &amp;son; <span class="cmt">// ptr — son ning manzili</span>

<span class="cls">cout</span> &lt;&lt; son;    <span class="cmt">// 42  — qiymat</span>
<span class="cls">cout</span> &lt;&lt; &amp;son;   <span class="cmt">// 0x7ffd... — xotira manzili</span>
<span class="cls">cout</span> &lt;&lt; ptr;    <span class="cmt">// 0x7ffd... — manzil (xuddi &son)</span>
<span class="cls">cout</span> &lt;&lt; *ptr;   <span class="cmt">// 42 — dereferencing (manzilidagi qiymat)</span>

<span class="cmt">// Pointer orqali qiymatni o'zgartirish</span>
*ptr = <span class="num">100</span>;
<span class="cls">cout</span> &lt;&lt; son;    <span class="cmt">// 100 — son ham o'zgardi!</span>

<span class="cmt">// Null pointer</span>
<span class="type">int</span>* np = <span class="kw">nullptr</span>;   <span class="cmt">// C++11 — null pointer</span>
<span class="kw">if</span> (np != <span class="kw">nullptr</span>) {
    <span class="cls">cout</span> &lt;&lt; *np;      <span class="cmt">// Xavfli! Tekshiring!</span>
}

<span class="cmt">// Pointer arifmetikasi</span>
<span class="type">int</span> arr[] = {<span class="num">10</span>, <span class="num">20</span>, <span class="num">30</span>};
<span class="type">int</span>* p = arr;
<span class="cls">cout</span> &lt;&lt; *p;     <span class="cmt">// 10</span>
<span class="cls">cout</span> &lt;&lt; *(p+<span class="num">1</span>); <span class="cmt">// 20</span>
<span class="cls">cout</span> &lt;&lt; *(p+<span class="num">2</span>); <span class="cmt">// 30</span></pre><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
<div class="lesson-warning"><p>⚠️ Null pointer dereferencing — eng keng tarqalgan C++ xatosi. Har doim tekshiring!</p></div>`,
            ru:`<h2 class="lesson-section-title">Указатели</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span> chislo = <span class="num">42</span>;
<span class="type">int</span>* ptr = &amp;chislo;

<span class="cls">cout</span> &lt;&lt; chislo;  <span class="cmt">// 42</span>
<span class="cls">cout</span> &lt;&lt; ptr;     <span class="cmt">// адрес памяти</span>
<span class="cls">cout</span> &lt;&lt; *ptr;    <span class="cmt">// 42 (разыменование)</span>

*ptr = <span class="num">100</span>;
<span class="cls">cout</span> &lt;&lt; chislo;  <span class="cmt">// 100</span>

<span class="type">int</span>* np = <span class="kw">nullptr</span>;  <span class="cmt">// null-указатель</span></pre><button class="code-copy" onclick="copyCode(this)">📋 Копировать</button></div>`,
            en:`<h2 class="lesson-section-title">Pointers</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span> number = <span class="num">42</span>;
<span class="type">int</span>* ptr = &amp;number;

<span class="cls">cout</span> &lt;&lt; number;  <span class="cmt">// 42</span>
<span class="cls">cout</span> &lt;&lt; ptr;     <span class="cmt">// memory address</span>
<span class="cls">cout</span> &lt;&lt; *ptr;    <span class="cmt">// 42 (dereference)</span>

*ptr = <span class="num">100</span>;
<span class="cls">cout</span> &lt;&lt; number;  <span class="cmt">// 100</span>

<span class="type">int</span>* np = <span class="kw">nullptr</span>; <span class="cmt">// null pointer</span></pre><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div>`
          }
        },
        {
          title:{ uz:"Dynamic xotira: new/delete", ru:"Динамическая память: new/delete", en:"Dynamic memory: new/delete" },
          content:{
            uz:`<h2 class="lesson-section-title">Heap xotira boshqaruvi</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="cmt">// Bitta element uchun</span>
<span class="type">int</span>* p = <span class="kw">new</span> <span class="type">int</span>(<span class="num">42</span>);
<span class="cls">cout</span> &lt;&lt; *p;   <span class="cmt">// 42</span>
<span class="kw">delete</span> p;     <span class="cmt">// xotirani ozod qilish</span>
p = <span class="kw">nullptr</span>; <span class="cmt">// dangling pointer oldini olish</span>

<span class="cmt">// Massiv uchun</span>
<span class="type">int</span>* arr = <span class="kw">new</span> <span class="type">int</span>[<span class="num">5</span>];
<span class="kw">for</span>(<span class="type">int</span> i=<span class="num">0</span>; i&lt;<span class="num">5</span>; i++) arr[i] = i*<span class="num">10</span>;
<span class="kw">delete</span>[] arr;  <span class="cmt">// massiv uchun delete[]</span>

<span class="cmt">// Smart pointers (C++11) — tavsiya qilinadi!</span>
<span class="pp">#include</span> <span class="str">&lt;memory&gt;</span>
<span class="type">unique_ptr</span>&lt;<span class="type">int</span>&gt; sp = <span class="fn">make_unique</span>&lt;<span class="type">int</span>&gt;(<span class="num">42</span>);
<span class="cls">cout</span> &lt;&lt; *sp;  <span class="cmt">// 42</span>
<span class="cmt">// delete kerak emas — avtomatik tozalanadi!</span></pre><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>
<div class="lesson-note"><p>💡 Modern C++ da raw pointer o'rniga smart pointer (unique_ptr, shared_ptr) ishlatiladi. Bu memory leak oldini oladi.</p></div>`,
            ru:`<h2 class="lesson-section-title">Динамическая память</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span>* p = <span class="kw">new</span> <span class="type">int</span>(<span class="num">42</span>);
<span class="cls">cout</span> &lt;&lt; *p;
<span class="kw">delete</span> p;
p = <span class="kw">nullptr</span>;

<span class="type">int</span>* arr = <span class="kw">new</span> <span class="type">int</span>[<span class="num">5</span>];
<span class="kw">delete</span>[] arr;

<span class="cmt">// C++11 smart pointers</span>
<span class="type">auto</span> sp = <span class="fn">make_unique</span>&lt;<span class="type">int</span>&gt;(<span class="num">42</span>);</pre><button class="code-copy" onclick="copyCode(this)">📋 Копировать</button></div>`,
            en:`<h2 class="lesson-section-title">Dynamic memory</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="type">int</span>* p = <span class="kw">new</span> <span class="type">int</span>(<span class="num">42</span>);
<span class="cls">cout</span> &lt;&lt; *p;
<span class="kw">delete</span> p;
p = <span class="kw">nullptr</span>;

<span class="type">int</span>* arr = <span class="kw">new</span> <span class="type">int</span>[<span class="num">5</span>];
<span class="kw">delete</span>[] arr;

<span class="cmt">// C++11 smart pointers</span>
<span class="type">auto</span> sp = <span class="fn">make_unique</span>&lt;<span class="type">int</span>&gt;(<span class="num">42</span>);</pre><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div>`
          }
        }
      ]
    }
  ],
  quizzes:[
    {
      q:{ uz:"int* ptr nima degan ma'noni anglatadi?", ru:"Что означает int* ptr?", en:"What does int* ptr mean?" },
      opts:{ uz:["int ko'paytmasi","int ga pointer","int massivi","int qiymati"], ru:["Умножение int","Указатель на int","Массив int","Значение int"], en:["Multiply int","Pointer to int","Array of int","Integer value"] },
      correct:1,
      explain:{ uz:"int* — int turga ko'rsatuvchi pointer.", ru:"int* — указатель на тип int.", en:"int* is a pointer to an integer." }
    },
    {
      q:{ uz:"*ptr nima qiladi?", ru:"Что делает *ptr?", en:"What does *ptr do?" },
      opts:{ uz:["Manzilni oladi","Qiymatni oladi (dereference)","Ko'paytiradi","Pointer yaratadi"], ru:["Берёт адрес","Берёт значение (разыменование)","Умножает","Создаёт указатель"], en:["Gets address","Gets value (dereference)","Multiplies","Creates pointer"] },
      correct:1,
      explain:{ uz:"* dereference operatori — pointer manzilida saqlangan qiymatni oladi.", ru:"* — оператор разыменования: получает значение по адресу.", en:"* dereferences the pointer — gets the value at that address." }
    },
    {
      q:{ uz:"new bilan ajratilgan xotirani qanday ozod qilish kerak?", ru:"Как освободить память выделенную new?", en:"How to free memory allocated with new?" },
      opts:{ uz:["free()","delete","remove","clear()"], ru:["free()","delete","remove","clear()"], en:["free()","delete","remove","clear()"] },
      correct:1,
      explain:{ uz:"new bilan ajratilgan xotira delete bilan ozod qilinadi.", ru:"Память, выделенная new, освобождается через delete.", en:"Memory allocated with new must be freed with delete." }
    },
    {
      q:{ uz:"nullptr nima?", ru:"Что такое nullptr?", en:"What is nullptr?" },
      opts:{ uz:["Bo'sh satr","Nol qiymat","Hech narsaga ko'rsatmaydi","Xato kodi"], ru:["Пустая строка","Ноль","Ни на что не указывает","Код ошибки"], en:["Empty string","Zero value","Points to nothing","Error code"] },
      correct:2,
      explain:{ uz:"nullptr — hech qanday xotira manziliga ko'rsatmaydigan null pointer (C++11).", ru:"nullptr — нулевой указатель, не указывает ни на какой адрес (C++11).", en:"nullptr is a null pointer that doesn't point to any memory address (C++11)." }
    },
    {
      q:{ uz:"unique_ptr va raw pointer farqi?", ru:"Разница unique_ptr и raw pointer?", en:"Difference between unique_ptr and raw pointer?" },
      opts:{ uz:["Farq yo'q","unique_ptr avtomatik xotirani ozod qiladi","raw pointer tezroq","unique_ptr faqat int uchun"], ru:["Нет разницы","unique_ptr автоматически освобождает","raw быстрее","unique_ptr только для int"], en:["No difference","unique_ptr auto-frees memory","raw is faster","unique_ptr is only for int"] },
      correct:1,
      explain:{ uz:"unique_ptr scope'dan chiqanda avtomatik delete qiladi — memory leak yo'q.", ru:"unique_ptr автоматически вызывает delete при выходе из области видимости.", en:"unique_ptr automatically calls delete when it goes out of scope — no memory leaks." }
    }
  ]
},

// ─────────────────────────────────────────────────────────────────────
// 6. OOP: SINFLAR
// ─────────────────────────────────────────────────────────────────────
{
  id:'oop', icon:'🏗️', color:'#40c8e0', bg:'rgba(64,200,224,0.15)',
  level:'advanced', badge:null,
  name:{ uz:"OOP: Sinflar va Ob'ektlar", ru:"ООП: Классы и Объекты", en:"OOP: Classes & Objects" },
  desc:{ uz:"Class, encapsulation, inheritance, polymorphism, virtual", ru:"Класс, инкапсуляция, наследование, полиморфизм", en:"Class, encapsulation, inheritance, polymorphism" },
  lessons:[
    {
      id:'o1', time:18,
      title:{ uz:"Sinf va ob'ekt", ru:"Класс и объект", en:"Class and object" },
      steps:[
        {
          title:{ uz:"Class yaratish", ru:"Создание класса", en:"Creating a class" },
          content:{
            uz:`<h2 class="lesson-section-title">Ob'ektga yo'naltirilgan dasturlash</h2>
<p class="lesson-text">OOP — dasturni ob'ektlar to'plami sifatida modellashtiradi.</p>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="kw">class</span> <span class="cls">Talaba</span> {
<span class="kw">private</span>:               <span class="cmt">// tashqaridan ko'rinmaydi</span>
    <span class="type">string</span> ism;
    <span class="type">int</span>    yosh;
    <span class="type">double</span> gpa;

<span class="kw">public</span>:                <span class="cmt">// tashqaridan ko'rinadi</span>
    <span class="cmt">// Constructor</span>
    <span class="fn">Talaba</span>(<span class="type">string</span> i, <span class="type">int</span> y, <span class="type">double</span> g)
        : ism(i), yosh(y), gpa(g) {}

    <span class="cmt">// Getter metodlar</span>
    <span class="type">string</span> <span class="fn">getIsm</span>()  { <span class="kw">return</span> ism; }
    <span class="type">int</span>    <span class="fn">getYosh</span>() { <span class="kw">return</span> yosh; }
    <span class="type">double</span> <span class="fn">getGpa</span>()  { <span class="kw">return</span> gpa; }

    <span class="cmt">// Setter</span>
    <span class="type">void</span> <span class="fn">setGpa</span>(<span class="type">double</span> g) {
        <span class="kw">if</span>(g >= <span class="num">0</span> &amp;&amp; g &lt;= <span class="num">4.0</span>) gpa = g;
    }

    <span class="type">void</span> <span class="fn">tanishtir</span>() {
        <span class="cls">cout</span> &lt;&lt; <span class="str">"Ism: "</span> &lt;&lt; ism
             &lt;&lt; <span class="str">", Yosh: "</span> &lt;&lt; yosh
             &lt;&lt; <span class="str">", GPA: "</span> &lt;&lt; gpa &lt;&lt; <span class="cls">endl</span>;
    }
};

<span class="type">int</span> <span class="fn">main</span>() {
    <span class="cls">Talaba</span> t1(<span class="str">"Ali"</span>, <span class="num">20</span>, <span class="num">3.8</span>);
    t1.<span class="fn">tanishtir</span>();
    t1.<span class="fn">setGpa</span>(<span class="num">4.0</span>);
    <span class="cls">cout</span> &lt;&lt; t1.<span class="fn">getIsm</span>();

    <span class="cmt">// Pointer orqali</span>
    <span class="cls">Talaba</span>* tp = <span class="kw">new</span> <span class="cls">Talaba</span>(<span class="str">"Vali"</span>, <span class="num">22</span>, <span class="num">3.5</span>);
    tp-&gt;<span class="fn">tanishtir</span>();    <span class="cmt">// -> operatori</span>
    <span class="kw">delete</span> tp;
    <span class="kw">return</span> <span class="num">0</span>;
}</pre><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>`,
            ru:`<h2 class="lesson-section-title">ООП — Классы</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="kw">class</span> <span class="cls">Student</span> {
<span class="kw">private</span>:
    <span class="type">string</span> imya;
    <span class="type">int</span>    vozrast;
    <span class="type">double</span> gpa;
<span class="kw">public</span>:
    <span class="fn">Student</span>(<span class="type">string</span> i, <span class="type">int</span> v, <span class="type">double</span> g)
        : imya(i), vozrast(v), gpa(g) {}
    <span class="type">void</span> <span class="fn">info</span>() {
        <span class="cls">cout</span> &lt;&lt; imya &lt;&lt; <span class="str">" "</span> &lt;&lt; vozrast &lt;&lt; <span class="cls">endl</span>;
    }
};
<span class="cls">Student</span> s(<span class="str">"Ali"</span>, <span class="num">20</span>, <span class="num">3.8</span>);
s.<span class="fn">info</span>();</pre><button class="code-copy" onclick="copyCode(this)">📋 Копировать</button></div>`,
            en:`<h2 class="lesson-section-title">OOP — Classes</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="kw">class</span> <span class="cls">Student</span> {
<span class="kw">private</span>:
    <span class="type">string</span> name;
    <span class="type">int</span>    age;
    <span class="type">double</span> gpa;
<span class="kw">public</span>:
    <span class="fn">Student</span>(<span class="type">string</span> n, <span class="type">int</span> a, <span class="type">double</span> g)
        : name(n), age(a), gpa(g) {}
    <span class="type">void</span> <span class="fn">info</span>() {
        <span class="cls">cout</span> &lt;&lt; name &lt;&lt; <span class="str">" "</span> &lt;&lt; age &lt;&lt; <span class="cls">endl</span>;
    }
};
<span class="cls">Student</span> s(<span class="str">"Ali"</span>, <span class="num">20</span>, <span class="num">3.8</span>);
s.<span class="fn">info</span>();</pre><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div>`
          }
        },
        {
          title:{ uz:"Meros olish (Inheritance)", ru:"Наследование", en:"Inheritance" },
          content:{
            uz:`<h2 class="lesson-section-title">Meros olish</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="cmt">// Asosiy sinf (Base class)</span>
<span class="kw">class</span> <span class="cls">Hayvon</span> {
<span class="kw">protected</span>:
    <span class="type">string</span> nomi;
    <span class="type">int</span>    yoshi;
<span class="kw">public</span>:
    <span class="fn">Hayvon</span>(<span class="type">string</span> n, <span class="type">int</span> y): nomi(n), yoshi(y) {}
    <span class="kw">virtual</span> <span class="type">void</span> <span class="fn">tovush</span>() {
        <span class="cls">cout</span> &lt;&lt; nomi &lt;&lt; <span class="str">": ..."</span> &lt;&lt; <span class="cls">endl</span>;
    }
    <span class="type">void</span> <span class="fn">info</span>() {
        <span class="cls">cout</span> &lt;&lt; nomi &lt;&lt; <span class="str">" ("<span class="num">"</span></span> &lt;&lt; yoshi &lt;&lt; <span class="str">" yosh)"</span>;
    }
};

<span class="cmt">// Meros oluvchi sinf (Derived)</span>
<span class="kw">class</span> <span class="cls">It</span> : <span class="kw">public</span> <span class="cls">Hayvon</span> {
<span class="kw">public</span>:
    <span class="fn">It</span>(<span class="type">string</span> n, <span class="type">int</span> y): <span class="fn">Hayvon</span>(n, y) {}
    <span class="kw">void</span> <span class="fn">tovush</span>() <span class="kw">override</span> {
        <span class="cls">cout</span> &lt;&lt; nomi &lt;&lt; <span class="str">": Hav-hav!"</span> &lt;&lt; <span class="cls">endl</span>;
    }
};

<span class="kw">class</span> <span class="cls">Mushuk</span> : <span class="kw">public</span> <span class="cls">Hayvon</span> {
<span class="kw">public</span>:
    <span class="fn">Mushuk</span>(<span class="type">string</span> n, <span class="type">int</span> y): <span class="fn">Hayvon</span>(n, y) {}
    <span class="kw">void</span> <span class="fn">tovush</span>() <span class="kw">override</span> {
        <span class="cls">cout</span> &lt;&lt; nomi &lt;&lt; <span class="str">": Miyov!"</span> &lt;&lt; <span class="cls">endl</span>;
    }
};

<span class="cmt">// Polimorfizm</span>
<span class="cls">Hayvon</span>* h1 = <span class="kw">new</span> <span class="cls">It</span>(<span class="str">"Bobik"</span>, <span class="num">3</span>);
<span class="cls">Hayvon</span>* h2 = <span class="kw">new</span> <span class="cls">Mushuk</span>(<span class="str">"Mursak"</span>, <span class="num">2</span>);
h1-&gt;<span class="fn">tovush</span>(); <span class="cmt">// Bobik: Hav-hav!</span>
h2-&gt;<span class="fn">tovush</span>(); <span class="cmt">// Mursak: Miyov!</span></pre><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>`,
            ru:`<h2 class="lesson-section-title">Наследование и полиморфизм</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="kw">class</span> <span class="cls">Animal</span> {
<span class="kw">protected</span>: <span class="type">string</span> name;
<span class="kw">public</span>:
    <span class="fn">Animal</span>(<span class="type">string</span> n): name(n) {}
    <span class="kw">virtual</span> <span class="type">void</span> <span class="fn">sound</span>() { <span class="cls">cout</span>&lt;&lt;name&lt;&lt;<span class="str">": ..."</span>; }
};
<span class="kw">class</span> <span class="cls">Dog</span> : <span class="kw">public</span> <span class="cls">Animal</span> {
<span class="kw">public</span>:
    <span class="fn">Dog</span>(<span class="type">string</span> n): <span class="fn">Animal</span>(n) {}
    <span class="type">void</span> <span class="fn">sound</span>() <span class="kw">override</span> { <span class="cls">cout</span>&lt;&lt;name&lt;&lt;<span class="str">": Гав!"</span>; }
};</pre><button class="code-copy" onclick="copyCode(this)">📋 Копировать</button></div>`,
            en:`<h2 class="lesson-section-title">Inheritance & Polymorphism</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="kw">class</span> <span class="cls">Animal</span> {
<span class="kw">protected</span>: <span class="type">string</span> name;
<span class="kw">public</span>:
    <span class="fn">Animal</span>(<span class="type">string</span> n): name(n) {}
    <span class="kw">virtual</span> <span class="type">void</span> <span class="fn">sound</span>() { <span class="cls">cout</span>&lt;&lt;name&lt;&lt;<span class="str">": ..."</span>; }
};
<span class="kw">class</span> <span class="cls">Dog</span> : <span class="kw">public</span> <span class="cls">Animal</span> {
<span class="kw">public</span>:
    <span class="fn">Dog</span>(<span class="type">string</span> n): <span class="fn">Animal</span>(n) {}
    <span class="type">void</span> <span class="fn">sound</span>() <span class="kw">override</span> { <span class="cls">cout</span>&lt;&lt;name&lt;&lt;<span class="str">": Woof!"</span>; }
};</pre><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div>`
          }
        }
      ]
    }
  ],
  quizzes:[
    {
      q:{ uz:"OOP da encapsulation nima?", ru:"Что такое инкапсуляция?", en:"What is encapsulation?" },
      opts:{ uz:["Kodni yashirish","Ma'lumot va metodlarni birlashtirish","Meros olish","Ko'p shakllilik"], ru:["Скрытие кода","Объединение данных и методов","Наследование","Полиморфизм"], en:["Hiding code","Combining data and methods","Inheritance","Polymorphism"] },
      correct:1,
      explain:{ uz:"Encapsulation ma'lumot va metodlarni sinfda birlashtiradi.", ru:"Инкапсуляция объединяет данные и методы в классе.", en:"Encapsulation bundles data and methods inside a class." }
    },
    {
      q:{ uz:"private va public farqi nima?", ru:"Разница private и public?", en:"Difference between private and public?" },
      opts:{ uz:["Farq yo'q","private faqat sinf ichida","public faqat sinf ichida","private tezroq"], ru:["Нет разницы","private только внутри класса","public только внутри","private быстрее"], en:["No difference","private only inside class","public only inside","private is faster"] },
      correct:1,
      explain:{ uz:"private — faqat sinf ichida ko'rinadi. public — tashqaridan ham murojaat qilinadi.", ru:"private — только внутри класса. public — доступен снаружи.", en:"private is only accessible inside the class. public can be accessed from outside." }
    },
    {
      q:{ uz:"virtual kalit so'zi nima uchun?", ru:"Для чего ключевое слово virtual?", en:"What is virtual keyword for?" },
      opts:{ uz:["Tezlashtirish","Polimorfizmni ta'minlash","Meros oldini olish","Constructor uchun"], ru:["Ускорение","Обеспечение полиморфизма","Запрет наследования","Для конструктора"], en:["Speed up","Enable polymorphism","Prevent inheritance","For constructor"] },
      correct:1,
      explain:{ uz:"virtual — polimorfizmni ta'minlaydi: asosiy sinfga pointer orqali chaqirilganda to'g'ri metod ishga tushadi.", ru:"virtual обеспечивает полиморфизм: вызывается правильный метод через указатель базового класса.", en:"virtual enables polymorphism: the correct method is called through a base class pointer." }
    },
    {
      q:{ uz:"override kalit so'zi nima uchun?", ru:"Для чего override?", en:"What is override for?" },
      opts:{ uz:["Yangi funksiya","Virtual metodini qayta yozish","Xato oldini olish","Tezlashtirish"], ru:["Новая функция","Переопределение виртуального метода","Предотвращение ошибок","Ускорение"], en:["New function","Redefine virtual method","Prevent errors","Speed up"] },
      correct:1,
      explain:{ uz:"override — ota sinfdan virtual metodini bolalar sinfda qayta ta'riflash.", ru:"override — переопределение виртуального метода в дочернем классе.", en:"override redefines a virtual method in a derived class." }
    },
    {
      q:{ uz:"Constructor nima?", ru:"Что такое конструктор?", en:"What is a constructor?" },
      opts:{ uz:["Sinf destruktori","Ob'ekt yaratilganda chaqiriladigan maxsus metod","Oddiy metod","Sinf nomi"], ru:["Деструктор","Специальный метод при создании объекта","Обычный метод","Имя класса"], en:["Destructor","Special method called when object is created","Regular method","Class name"] },
      correct:1,
      explain:{ uz:"Constructor ob'ekt yaratilganda avtomatik chaqiriladi va dastlabki qiymatlarni o'rnatadi.", ru:"Конструктор вызывается автоматически при создании объекта.", en:"Constructor is automatically called when an object is created to initialize it." }
    }
  ]
},

// ─────────────────────────────────────────────────────────────────────
// 7. STL — STANDART KUTUBXONA
// ─────────────────────────────────────────────────────────────────────
{
  id:'stl', icon:'🧰', color:'#5e5ce6', bg:'rgba(94,92,230,0.15)',
  level:'advanced', badge:null,
  name:{ uz:"STL — Standart Kutubxona", ru:"STL — Стандартная библиотека", en:"STL — Standard Library" },
  desc:{ uz:"vector, map, set, queue, stack, algorithm", ru:"vector, map, set, queue, stack, algorithm", en:"vector, map, set, queue, stack, algorithm" },
  lessons:[
    {
      id:'s1', time:16,
      title:{ uz:"vector va map", ru:"vector и map", en:"vector and map" },
      steps:[
        {
          title:{ uz:"std::vector", ru:"std::vector", en:"std::vector" },
          content:{
            uz:`<h2 class="lesson-section-title">std::vector — dinamik massiv</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="pp">#include</span> <span class="str">&lt;vector&gt;</span>
<span class="pp">#include</span> <span class="str">&lt;algorithm&gt;</span>
<span class="kw">using namespace</span> <span class="cls">std</span>;

<span class="type">int</span> <span class="fn">main</span>() {
    vector&lt;<span class="type">int</span>&gt; v = {<span class="num">5</span>, <span class="num">2</span>, <span class="num">8</span>, <span class="num">1</span>, <span class="num">9</span>};

    v.<span class="fn">push_back</span>(<span class="num">3</span>);    <span class="cmt">// Oxiriga qo'shish</span>
    v.<span class="fn">pop_back</span>();      <span class="cmt">// Oxirigini o'chirish</span>
    v.<span class="fn">insert</span>(v.<span class="fn">begin</span>(), <span class="num">0</span>); <span class="cmt">// Boshiga qo'shish</span>
    v.<span class="fn">erase</span>(v.<span class="fn">begin</span>());     <span class="cmt">// Birinchisini o'chirish</span>

    <span class="cls">cout</span> &lt;&lt; v.<span class="fn">size</span>();   <span class="cmt">// Elementlar soni</span>
    <span class="cls">cout</span> &lt;&lt; v.<span class="fn">front</span>(); <span class="cmt">// Birinchi element</span>
    <span class="cls">cout</span> &lt;&lt; v.<span class="fn">back</span>();  <span class="cmt">// Oxirgi element</span>
    <span class="cls">cout</span> &lt;&lt; v[<span class="num">2</span>];      <span class="cmt">// Indeks bilan</span>

    <span class="fn">sort</span>(v.<span class="fn">begin</span>(), v.<span class="fn">end</span>());         <span class="cmt">// O'sish tartibida</span>
    <span class="fn">sort</span>(v.<span class="fn">rbegin</span>(), v.<span class="fn">rend</span>());       <span class="cmt">// Kamayish tartibida</span>
    <span class="fn">reverse</span>(v.<span class="fn">begin</span>(), v.<span class="fn">end</span>());      <span class="cmt">// Teskari</span>

    <span class="kw">for</span> (<span class="type">auto</span> x : v) <span class="cls">cout</span> &lt;&lt; x &lt;&lt; <span class="str">" "</span>;
    <span class="kw">return</span> <span class="num">0</span>;
}</pre><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>`,
            ru:`<h2 class="lesson-section-title">std::vector</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="pp">#include</span> <span class="str">&lt;vector&gt;</span>
<span class="pp">#include</span> <span class="str">&lt;algorithm&gt;</span>
vector&lt;<span class="type">int</span>&gt; v = {<span class="num">5</span>, <span class="num">2</span>, <span class="num">8</span>, <span class="num">1</span>};
v.<span class="fn">push_back</span>(<span class="num">3</span>);
<span class="fn">sort</span>(v.<span class="fn">begin</span>(), v.<span class="fn">end</span>());
<span class="kw">for</span>(<span class="type">auto</span> x: v) <span class="cls">cout</span>&lt;&lt;x&lt;&lt;<span class="str">" "</span>; <span class="cmt">// 1 2 3 5 8</span></pre><button class="code-copy" onclick="copyCode(this)">📋 Копировать</button></div>`,
            en:`<h2 class="lesson-section-title">std::vector</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="pp">#include</span> <span class="str">&lt;vector&gt;</span>
<span class="pp">#include</span> <span class="str">&lt;algorithm&gt;</span>
vector&lt;<span class="type">int</span>&gt; v = {<span class="num">5</span>, <span class="num">2</span>, <span class="num">8</span>, <span class="num">1</span>};
v.<span class="fn">push_back</span>(<span class="num">3</span>);
<span class="fn">sort</span>(v.<span class="fn">begin</span>(), v.<span class="fn">end</span>());
<span class="kw">for</span>(<span class="type">auto</span> x: v) <span class="cls">cout</span>&lt;&lt;x&lt;&lt;<span class="str">" "</span>; <span class="cmt">// 1 2 3 5 8</span></pre><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div>`
          }
        },
        {
          title:{ uz:"std::map va std::set", ru:"std::map и std::set", en:"std::map and std::set" },
          content:{
            uz:`<h2 class="lesson-section-title">map va set</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="pp">#include</span> <span class="str">&lt;map&gt;</span>
<span class="pp">#include</span> <span class="str">&lt;set&gt;</span>
<span class="kw">using namespace</span> <span class="cls">std</span>;

<span class="cmt">// map — kalit:qiymat juftligi</span>
map&lt;<span class="type">string</span>, <span class="type">int</span>&gt; talabalar;
talabalar[<span class="str">"Ali"</span>]    = <span class="num">90</span>;
talabalar[<span class="str">"Vali"</span>]   = <span class="num">85</span>;
talabalar[<span class="str">"Malika"</span>] = <span class="num">95</span>;

<span class="cls">cout</span> &lt;&lt; talabalar[<span class="str">"Ali"</span>]; <span class="cmt">// 90</span>

<span class="kw">for</span> (<span class="type">auto</span>&amp; [ism, baho] : talabalar) {
    <span class="cls">cout</span> &lt;&lt; ism &lt;&lt; <span class="str">": "</span> &lt;&lt; baho &lt;&lt; <span class="cls">endl</span>;
}

<span class="cmt">// set — unikal elementlar</span>
set&lt;<span class="type">int</span>&gt; sonlar = {<span class="num">5</span>, <span class="num">3</span>, <span class="num">8</span>, <span class="num">1</span>, <span class="num">3</span>, <span class="num">5</span>};
<span class="cmt">// {1, 3, 5, 8} — dublikatlar yo'q!</span>
sonlar.<span class="fn">insert</span>(<span class="num">7</span>);
<span class="kw">bool</span> bor = (sonlar.<span class="fn">count</span>(<span class="num">3</span>) &gt; <span class="num">0</span>); <span class="cmt">// true</span></pre><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>`,
            ru:`<h2 class="lesson-section-title">map и set</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="pp">#include</span> <span class="str">&lt;map&gt;</span>
<span class="pp">#include</span> <span class="str">&lt;set&gt;</span>
map&lt;<span class="type">string</span>, <span class="type">int</span>&gt; students;
students[<span class="str">"Ali"</span>] = <span class="num">90</span>;
students[<span class="str">"Bob"</span>] = <span class="num">85</span>;
<span class="kw">for</span>(<span class="type">auto</span>&amp; [k,v]: students)
    <span class="cls">cout</span>&lt;&lt;k&lt;&lt;<span class="str">": "</span>&lt;&lt;v&lt;&lt;<span class="cls">endl</span>;

set&lt;<span class="type">int</span>&gt; nums = {<span class="num">5</span>,<span class="num">3</span>,<span class="num">8</span>,<span class="num">1</span>,<span class="num">3</span>,<span class="num">5</span>};
<span class="cmt">// {1,3,5,8} дубликаты удалены</span></pre><button class="code-copy" onclick="copyCode(this)">📋 Копировать</button></div>`,
            en:`<h2 class="lesson-section-title">map and set</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="pp">#include</span> <span class="str">&lt;map&gt;</span>
<span class="pp">#include</span> <span class="str">&lt;set&gt;</span>
map&lt;<span class="type">string</span>, <span class="type">int</span>&gt; scores;
scores[<span class="str">"Ali"</span>] = <span class="num">90</span>;
scores[<span class="str">"Bob"</span>] = <span class="num">85</span>;
<span class="kw">for</span>(<span class="type">auto</span>&amp; [k,v]: scores)
    <span class="cls">cout</span>&lt;&lt;k&lt;&lt;<span class="str">": "</span>&lt;&lt;v&lt;&lt;<span class="cls">endl</span>;

set&lt;<span class="type">int</span>&gt; nums = {<span class="num">5</span>,<span class="num">3</span>,<span class="num">8</span>,<span class="num">1</span>,<span class="num">3</span>,<span class="num">5</span>};
<span class="cmt">// {1,3,5,8} no duplicates!</span></pre><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div>`
          }
        }
      ]
    },
    {
      id:'s2', time:14,
      title:{ uz:"queue, stack va algoritmlar", ru:"queue, stack и алгоритмы", en:"queue, stack and algorithms" },
      steps:[
        {
          title:{ uz:"Stack va Queue", ru:"Stack и Queue", en:"Stack and Queue" },
          content:{
            uz:`<h2 class="lesson-section-title">Stack, Queue va deque</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="pp">#include</span> <span class="str">&lt;stack&gt;</span>
<span class="pp">#include</span> <span class="str">&lt;queue&gt;</span>

<span class="cmt">// Stack — LIFO (oxirgi kirgani birinchi chiqadi)</span>
stack&lt;<span class="type">int</span>&gt; st;
st.<span class="fn">push</span>(<span class="num">1</span>); st.<span class="fn">push</span>(<span class="num">2</span>); st.<span class="fn">push</span>(<span class="num">3</span>);
<span class="cls">cout</span> &lt;&lt; st.<span class="fn">top</span>();   <span class="cmt">// 3 (tepasi)</span>
st.<span class="fn">pop</span>();
<span class="cls">cout</span> &lt;&lt; st.<span class="fn">size</span>(); <span class="cmt">// 2</span>

<span class="cmt">// Queue — FIFO (birinchi kirgani birinchi chiqadi)</span>
queue&lt;<span class="type">int</span>&gt; q;
q.<span class="fn">push</span>(<span class="num">10</span>); q.<span class="fn">push</span>(<span class="num">20</span>); q.<span class="fn">push</span>(<span class="num">30</span>);
<span class="cls">cout</span> &lt;&lt; q.<span class="fn">front</span>(); <span class="cmt">// 10 (oldi)</span>
<span class="cls">cout</span> &lt;&lt; q.<span class="fn">back</span>();  <span class="cmt">// 30 (orqa)</span>
q.<span class="fn">pop</span>();           <span class="cmt">// 10 ni chiqarish</span></pre><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>`,
            ru:`<h2 class="lesson-section-title">Stack и Queue</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="pp">#include</span> <span class="str">&lt;stack&gt;</span>
<span class="pp">#include</span> <span class="str">&lt;queue&gt;</span>

stack&lt;<span class="type">int</span>&gt; st;
st.<span class="fn">push</span>(<span class="num">1</span>); st.<span class="fn">push</span>(<span class="num">2</span>); st.<span class="fn">push</span>(<span class="num">3</span>);
<span class="cls">cout</span> &lt;&lt; st.<span class="fn">top</span>();  <span class="cmt">// 3 (LIFO)</span>

queue&lt;<span class="type">int</span>&gt; q;
q.<span class="fn">push</span>(<span class="num">10</span>); q.<span class="fn">push</span>(<span class="num">20</span>);
<span class="cls">cout</span> &lt;&lt; q.<span class="fn">front</span>(); <span class="cmt">// 10 (FIFO)</span></pre><button class="code-copy" onclick="copyCode(this)">📋 Копировать</button></div>`,
            en:`<h2 class="lesson-section-title">Stack and Queue</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="pp">#include</span> <span class="str">&lt;stack&gt;</span>
<span class="pp">#include</span> <span class="str">&lt;queue&gt;</span>

stack&lt;<span class="type">int</span>&gt; st;
st.<span class="fn">push</span>(<span class="num">1</span>); st.<span class="fn">push</span>(<span class="num">2</span>); st.<span class="fn">push</span>(<span class="num">3</span>);
<span class="cls">cout</span> &lt;&lt; st.<span class="fn">top</span>();  <span class="cmt">// 3 (LIFO)</span>

queue&lt;<span class="type">int</span>&gt; q;
q.<span class="fn">push</span>(<span class="num">10</span>); q.<span class="fn">push</span>(<span class="num">20</span>);
<span class="cls">cout</span> &lt;&lt; q.<span class="fn">front</span>(); <span class="cmt">// 10 (FIFO)</span></pre><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div>`
          }
        }
      ]
    }
  ],
  quizzes:[
    {
      q:{ uz:"vector ga element qo'shish uchun?", ru:"Как добавить элемент в vector?", en:"How to add an element to a vector?" },
      opts:{ uz:["add()","append()","push_back()","insert_end()"], ru:["add()","append()","push_back()","insert_end()"], en:["add()","append()","push_back()","insert_end()"] },
      correct:2,
      explain:{ uz:"push_back() oxiriga element qo'shadi.", ru:"push_back() добавляет в конец.", en:"push_back() adds an element to the end." }
    },
    {
      q:{ uz:"map nima?", ru:"Что такое map?", en:"What is a map?" },
      opts:{ uz:["Massiv","Kalit:qiymat juftligi","Saralangan ro'yxat","Set"], ru:["Массив","Ключ:значение пары","Отсортированный список","Set"], en:["Array","Key:value pairs","Sorted list","Set"] },
      correct:1,
      explain:{ uz:"map kalit:qiymat juftliklarini saralab saqlaydi.", ru:"map хранит пары ключ:значение в отсортированном виде.", en:"map stores key:value pairs in sorted order." }
    },
    {
      q:{ uz:"Stack qanday tartibda ishlaydi?", ru:"В каком порядке работает stack?", en:"In what order does stack work?" },
      opts:{ uz:["FIFO","LIFO","Random","Saralangan"], ru:["FIFO","LIFO","Произвольный","Отсортированный"], en:["FIFO","LIFO","Random","Sorted"] },
      correct:1,
      explain:{ uz:"Stack LIFO — oxirgi kirgani birinchi chiqadi (Last In First Out).", ru:"Stack работает по принципу LIFO — последним пришёл, первым ушёл.", en:"Stack works LIFO — Last In First Out." }
    },
    {
      q:{ uz:"set da dublikat element bo'ladimi?", ru:"Могут ли быть дубликаты в set?", en:"Can set have duplicate elements?" },
      opts:{ uz:["Ha","Yo'q","Ba'zida","Bog'liq"], ru:["Да","Нет","Иногда","Зависит"], en:["Yes","No","Sometimes","Depends"] },
      correct:1,
      explain:{ uz:"set faqat unikal elementlarni saqlaydi.", ru:"set хранит только уникальные элементы.", en:"set stores only unique elements." }
    },
    {
      q:{ uz:"sort() funksiyasi qaysi kutubxonada?", ru:"В какой библиотеке sort()?", en:"Which library has sort()?" },
      opts:{ uz:["<vector>","<sort>","<algorithm>","<stdlib>"], ru:["<vector>","<sort>","<algorithm>","<stdlib>"], en:["<vector>","<sort>","<algorithm>","<stdlib>"] },
      correct:2,
      explain:{ uz:"sort() <algorithm> kutubxonasida.", ru:"sort() находится в библиотеке <algorithm>.", en:"sort() is in the <algorithm> library." }
    }
  ]
},

// ─────────────────────────────────────────────────────────────────────
// 8. TEMPLATES VA GENERIC DASTURLASH
// ─────────────────────────────────────────────────────────────────────
{
  id:'templates', icon:'🔧', color:'#ff375f', bg:'rgba(255,55,95,0.15)',
  level:'advanced', badge:'new',
  name:{ uz:"Templates", ru:"Шаблоны", en:"Templates" },
  desc:{ uz:"Function va class templatelar, generic dasturlash", ru:"Шаблоны функций и классов, обобщённое программирование", en:"Function & class templates, generic programming" },
  lessons:[
    {
      id:'t1', time:15,
      title:{ uz:"Template funksiyalar", ru:"Шаблонные функции", en:"Template functions" },
      steps:[
        {
          title:{ uz:"Template nima?", ru:"Что такое шаблон?", en:"What is a template?" },
          content:{
            uz:`<h2 class="lesson-section-title">Templates — generik dasturlash</h2>
<p class="lesson-text">Template — turdan mustaqil kod yozish imkonini beradi. Bir marta yozing, har xil tur bilan ishlating.</p>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="cmt">// Template funksiya</span>
<span class="kw">template</span>&lt;<span class="kw">typename</span> T&gt;
T <span class="fn">maksimum</span>(T a, T b) {
    <span class="kw">return</span> (a &gt; b) ? a : b;
}

<span class="cmt">// Bir funksiya, har xil turlar!</span>
<span class="cls">cout</span> &lt;&lt; <span class="fn">maksimum</span>(<span class="num">3</span>, <span class="num">7</span>);        <span class="cmt">// int: 7</span>
<span class="cls">cout</span> &lt;&lt; <span class="fn">maksimum</span>(<span class="num">3.14</span>, <span class="num">2.71</span>); <span class="cmt">// double: 3.14</span>
<span class="cls">cout</span> &lt;&lt; <span class="fn">maksimum</span>(<span class="str">'A'</span>, <span class="str">'Z'</span>);   <span class="cmt">// char: Z</span>

<span class="cmt">// Ko'p template parametrlar</span>
<span class="kw">template</span>&lt;<span class="kw">typename</span> T, <span class="kw">typename</span> U&gt;
<span class="type">void</span> <span class="fn">chiqar</span>(T a, U b) {
    <span class="cls">cout</span> &lt;&lt; a &lt;&lt; <span class="str">": "</span> &lt;&lt; b &lt;&lt; <span class="cls">endl</span>;
}
<span class="fn">chiqar</span>(<span class="str">"Yosh"</span>, <span class="num">20</span>);      <span class="cmt">// string, int</span>
<span class="fn">chiqar</span>(<span class="str">"Narx"</span>, <span class="num">9.99</span>);   <span class="cmt">// string, double</span>

<span class="cmt">// Template class</span>
<span class="kw">template</span>&lt;<span class="kw">typename</span> T&gt;
<span class="kw">class</span> <span class="cls">Juft</span> {
<span class="kw">public</span>:
    T birinchi, ikkinchi;
    <span class="fn">Juft</span>(T a, T b): birinchi(a), ikkinchi(b) {}
    T <span class="fn">yig</span>() { <span class="kw">return</span> birinchi + ikkinchi; }
};

<span class="cls">Juft</span>&lt;<span class="type">int</span>&gt;    intJuft(<span class="num">3</span>, <span class="num">5</span>);
<span class="cls">Juft</span>&lt;<span class="type">double</span>&gt; dblJuft(<span class="num">1.5</span>, <span class="num">2.5</span>);
<span class="cls">cout</span> &lt;&lt; intJuft.<span class="fn">yig</span>();  <span class="cmt">// 8</span>
<span class="cls">cout</span> &lt;&lt; dblJuft.<span class="fn">yig</span>(); <span class="cmt">// 4.0</span></pre><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>`,
            ru:`<h2 class="lesson-section-title">Шаблоны</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="kw">template</span>&lt;<span class="kw">typename</span> T&gt;
T <span class="fn">maximum</span>(T a, T b) {
    <span class="kw">return</span> (a &gt; b) ? a : b;
}
<span class="cls">cout</span> &lt;&lt; <span class="fn">maximum</span>(<span class="num">3</span>, <span class="num">7</span>);       <span class="cmt">// 7</span>
<span class="cls">cout</span> &lt;&lt; <span class="fn">maximum</span>(<span class="num">3.14</span>, <span class="num">2.71</span>);<span class="cmt">// 3.14</span>

<span class="kw">template</span>&lt;<span class="kw">typename</span> T&gt;
<span class="kw">class</span> <span class="cls">Pair</span> {
<span class="kw">public</span>:
    T first, second;
    <span class="fn">Pair</span>(T a, T b): first(a), second(b) {}
    T <span class="fn">sum</span>() { <span class="kw">return</span> first+second; }
};</pre><button class="code-copy" onclick="copyCode(this)">📋 Копировать</button></div>`,
            en:`<h2 class="lesson-section-title">Templates</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="kw">template</span>&lt;<span class="kw">typename</span> T&gt;
T <span class="fn">maximum</span>(T a, T b) {
    <span class="kw">return</span> (a &gt; b) ? a : b;
}
<span class="cls">cout</span> &lt;&lt; <span class="fn">maximum</span>(<span class="num">3</span>, <span class="num">7</span>);       <span class="cmt">// 7</span>
<span class="cls">cout</span> &lt;&lt; <span class="fn">maximum</span>(<span class="num">3.14</span>, <span class="num">2.71</span>);<span class="cmt">// 3.14</span>

<span class="kw">template</span>&lt;<span class="kw">typename</span> T&gt;
<span class="kw">class</span> <span class="cls">Pair</span> {
<span class="kw">public</span>:
    T first, second;
    <span class="fn">Pair</span>(T a, T b): first(a), second(b) {}
    T <span class="fn">sum</span>() { <span class="kw">return</span> first+second; }
};</pre><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div>`
          }
        }
      ]
    }
  ],
  quizzes:[
    {
      q:{ uz:"template<typename T> da T nima?", ru:"Что такое T в template<typename T>?", en:"What is T in template<typename T>?" },
      opts:{ uz:["O'zgaruvchi","Tur parametri","Funksiya","Kalit so'z"], ru:["Переменная","Параметр типа","Функция","Ключевое слово"], en:["Variable","Type parameter","Function","Keyword"] },
      correct:1,
      explain:{ uz:"T — tur parametri. Kompilyatsiya vaqtida aniq tur bilan almashtiriladi.", ru:"T — параметр типа, заменяется конкретным типом при компиляции.", en:"T is a type parameter replaced with a concrete type at compile time." }
    },
    {
      q:{ uz:"Template asosiy afzalligi nima?", ru:"Главное преимущество шаблонов?", en:"Main advantage of templates?" },
      opts:{ uz:["Tezroq","Turdan mustaqil qayta ishlatiladigan kod","Kichikroq fayl","Debug osonroq"], ru:["Быстрее","Универсальный код без зависимости от типа","Меньше файл","Легче отлаживать"], en:["Faster","Type-independent reusable code","Smaller file","Easier debugging"] },
      correct:1,
      explain:{ uz:"Template bir marta yozib, har xil tur bilan ishlash imkonini beradi.", ru:"Шаблон позволяет писать код один раз и использовать с разными типами.", en:"Templates let you write code once and use it with different types." }
    }
  ]
},

// ─────────────────────────────────────────────────────────────────────
// 9. FAYL BILAN ISHLASH
// ─────────────────────────────────────────────────────────────────────
{
  id:'files', icon:'📁', color:'#ffd60a', bg:'rgba(255,214,10,0.15)',
  level:'intermediate', badge:null,
  name:{ uz:"Fayl bilan Ishlash", ru:"Работа с файлами", en:"File I/O" },
  desc:{ uz:"fstream, ofstream, ifstream, fayl o'qish-yozish", ru:"fstream, ofstream, ifstream, чтение-запись файлов", en:"fstream, ofstream, ifstream, read/write files" },
  lessons:[
    {
      id:'fi1', time:13,
      title:{ uz:"Faylga yozish va o'qish", ru:"Запись и чтение файлов", en:"Writing and reading files" },
      steps:[
        {
          title:{ uz:"fstream asoslari", ru:"Основы fstream", en:"fstream basics" },
          content:{
            uz:`<h2 class="lesson-section-title">Fayl operatsiyalari</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="pp">#include</span> <span class="str">&lt;fstream&gt;</span>
<span class="pp">#include</span> <span class="str">&lt;sstream&gt;</span>
<span class="kw">using namespace</span> <span class="cls">std</span>;

<span class="cmt">// 1. Faylga yozish</span>
<span class="type">ofstream</span> yoz(<span class="str">"talabalar.txt"</span>);
<span class="kw">if</span> (yoz.<span class="fn">is_open</span>()) {
    yoz &lt;&lt; <span class="str">"Ali 90"</span>  &lt;&lt; <span class="cls">endl</span>;
    yoz &lt;&lt; <span class="str">"Vali 85"</span> &lt;&lt; <span class="cls">endl</span>;
    yoz.<span class="fn">close</span>();
}

<span class="cmt">// 2. Fayldan o'qish</span>
<span class="type">ifstream</span> oqi(<span class="str">"talabalar.txt"</span>);
<span class="type">string</span> qator;
<span class="kw">while</span> (<span class="fn">getline</span>(oqi, qator)) {
    <span class="cls">cout</span> &lt;&lt; qator &lt;&lt; <span class="cls">endl</span>;
}
oqi.<span class="fn">close</span>();

<span class="cmt">// 3. Oxiriga qo'shib yozish</span>
<span class="type">ofstream</span> qosh(<span class="str">"talabalar.txt"</span>, ios::<span class="fn">app</span>);
qosh &lt;&lt; <span class="str">"Malika 95"</span> &lt;&lt; <span class="cls">endl</span>;
qosh.<span class="fn">close</span>();

<span class="cmt">// 4. Fayl mavjudmi tekshirish</span>
<span class="type">ifstream</span> tekshir(<span class="str">"fayl.txt"</span>);
<span class="kw">if</span> (!tekshir) {
    <span class="cls">cout</span> &lt;&lt; <span class="str">"Fayl topilmadi!"</span>;
}</pre><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>`,
            ru:`<h2 class="lesson-section-title">Работа с файлами</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="pp">#include</span> <span class="str">&lt;fstream&gt;</span>

<span class="cmt">// Запись</span>
<span class="type">ofstream</span> fout(<span class="str">"data.txt"</span>);
fout &lt;&lt; <span class="str">"Привет, файл!"</span> &lt;&lt; <span class="cls">endl</span>;
fout.<span class="fn">close</span>();

<span class="cmt">// Чтение</span>
<span class="type">ifstream</span> fin(<span class="str">"data.txt"</span>);
<span class="type">string</span> line;
<span class="kw">while</span>(<span class="fn">getline</span>(fin, line))
    <span class="cls">cout</span> &lt;&lt; line &lt;&lt; <span class="cls">endl</span>;
fin.<span class="fn">close</span>();</pre><button class="code-copy" onclick="copyCode(this)">📋 Копировать</button></div>`,
            en:`<h2 class="lesson-section-title">File operations</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="pp">#include</span> <span class="str">&lt;fstream&gt;</span>

<span class="cmt">// Write to file</span>
<span class="type">ofstream</span> fout(<span class="str">"data.txt"</span>);
fout &lt;&lt; <span class="str">"Hello, file!"</span> &lt;&lt; <span class="cls">endl</span>;
fout.<span class="fn">close</span>();

<span class="cmt">// Read from file</span>
<span class="type">ifstream</span> fin(<span class="str">"data.txt"</span>);
<span class="type">string</span> line;
<span class="kw">while</span>(<span class="fn">getline</span>(fin, line))
    <span class="cls">cout</span> &lt;&lt; line &lt;&lt; <span class="cls">endl</span>;
fin.<span class="fn">close</span>();</pre><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div>`
          }
        }
      ]
    }
  ],
  quizzes:[
    {
      q:{ uz:"Fayldan o'qish uchun qaysi class?", ru:"Какой класс для чтения файла?", en:"Which class reads a file?" },
      opts:{ uz:["ofstream","fstream","ifstream","iostream"], ru:["ofstream","fstream","ifstream","iostream"], en:["ofstream","fstream","ifstream","iostream"] },
      correct:2,
      explain:{ uz:"ifstream — input file stream, fayldan o'qish uchun.", ru:"ifstream — поток чтения из файла.", en:"ifstream is the input file stream for reading files." }
    },
    {
      q:{ uz:"Faylga yozish uchun qaysi class?", ru:"Какой класс для записи в файл?", en:"Which class writes to a file?" },
      opts:{ uz:["ofstream","ifstream","filestream","writestream"], ru:["ofstream","ifstream","filestream","writestream"], en:["ofstream","ifstream","filestream","writestream"] },
      correct:0,
      explain:{ uz:"ofstream — output file stream, faylga yozish uchun.", ru:"ofstream — поток записи в файл.", en:"ofstream is the output file stream for writing to files." }
    },
    {
      q:{ uz:"ios::app rejimi nima?", ru:"Что означает режим ios::app?", en:"What does ios::app mode mean?" },
      opts:{ uz:["Faylni o'chiradi","Oxiriga qo'shib yozadi","Yangi fayl","Binary rejim"], ru:["Удаляет файл","Дописывает в конец","Новый файл","Двоичный режим"], en:["Deletes file","Appends to end","New file","Binary mode"] },
      correct:1,
      explain:{ uz:"ios::app faylning oxiriga qo'shib yozadi, mavjud ma'lumotlarni o'chmaydi.", ru:"ios::app дописывает в конец файла, не затирая данные.", en:"ios::app appends to the end of the file without overwriting." }
    }
  ]
},

// ─────────────────────────────────────────────────────────────────────
// 10. EXCEPTION HANDLING — XATOLARNI BOSHQARISH
// ─────────────────────────────────────────────────────────────────────
{
  id:'exceptions', icon:'🛡️', color:'#30d158', bg:'rgba(48,209,88,0.12)',
  level:'intermediate', badge:null,
  name:{ uz:"Xatolarni Boshqarish", ru:"Обработка Исключений", en:"Exception Handling" },
  desc:{ uz:"try/catch/throw, exception sinflar, custom exception", ru:"try/catch/throw, классы исключений, пользовательские исключения", en:"try/catch/throw, exception classes, custom exceptions" },
  lessons:[
    {
      id:'ex1', time:12,
      title:{ uz:"try/catch/throw", ru:"try/catch/throw", en:"try/catch/throw" },
      steps:[
        {
          title:{ uz:"Exception nima?", ru:"Что такое исключение?", en:"What is an exception?" },
          content:{
            uz:`<h2 class="lesson-section-title">Xatolarni boshqarish</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="pp">#include</span> <span class="str">&lt;stdexcept&gt;</span>
<span class="kw">using namespace</span> <span class="cls">std</span>;

<span class="type">double</span> <span class="fn">bo_lish</span>(<span class="type">double</span> a, <span class="type">double</span> b) {
    <span class="kw">if</span> (b == <span class="num">0</span>)
        <span class="kw">throw</span> invalid_argument(<span class="str">"Nolga bo'lish mumkin emas!"</span>);
    <span class="kw">return</span> a / b;
}

<span class="type">int</span> <span class="fn">main</span>() {
    <span class="kw">try</span> {
        <span class="cls">cout</span> &lt;&lt; <span class="fn">bo_lish</span>(<span class="num">10</span>, <span class="num">2</span>);  <span class="cmt">// 5</span>
        <span class="cls">cout</span> &lt;&lt; <span class="fn">bo_lish</span>(<span class="num">10</span>, <span class="num">0</span>);  <span class="cmt">// Exception!</span>
    }
    <span class="kw">catch</span> (<span class="kw">const</span> invalid_argument&amp; e) {
        <span class="cls">cout</span> &lt;&lt; <span class="str">"Xato: "</span> &lt;&lt; e.<span class="fn">what</span>() &lt;&lt; <span class="cls">endl</span>;
    }
    <span class="kw">catch</span> (<span class="kw">const</span> exception&amp; e) {
        <span class="cls">cout</span> &lt;&lt; <span class="str">"Umumiy xato: "</span> &lt;&lt; e.<span class="fn">what</span>();
    }
    <span class="kw">catch</span> (...) {
        <span class="cls">cout</span> &lt;&lt; <span class="str">"Noma'lum xato"</span>;  <span class="cmt">// Har qanday xato</span>
    }

    <span class="cmt">// Custom exception</span>
    <span class="kw">class</span> <span class="cls">MeningXatom</span> : <span class="kw">public</span> <span class="cls">exception</span> {
    <span class="kw">public</span>:
        <span class="kw">const</span> <span class="type">char</span>* <span class="fn">what</span>() <span class="kw">const noexcept override</span> {
            <span class="kw">return</span> <span class="str">"Mening xatom yuz berdi!"</span>;
        }
    };
    <span class="kw">return</span> <span class="num">0</span>;
}</pre><button class="code-copy" onclick="copyCode(this)">📋 Nusxa</button></div>`,
            ru:`<h2 class="lesson-section-title">Обработка исключений</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="pp">#include</span> <span class="str">&lt;stdexcept&gt;</span>

<span class="type">double</span> <span class="fn">divide</span>(<span class="type">double</span> a, <span class="type">double</span> b) {
    <span class="kw">if</span>(b == <span class="num">0</span>)
        <span class="kw">throw</span> invalid_argument(<span class="str">"Деление на ноль!"</span>);
    <span class="kw">return</span> a/b;
}

<span class="kw">try</span> {
    <span class="cls">cout</span> &lt;&lt; <span class="fn">divide</span>(<span class="num">10</span>, <span class="num">0</span>);
} <span class="kw">catch</span>(<span class="kw">const</span> exception&amp; e) {
    <span class="cls">cout</span> &lt;&lt; <span class="str">"Ошибка: "</span> &lt;&lt; e.<span class="fn">what</span>();
}</pre><button class="code-copy" onclick="copyCode(this)">📋 Копировать</button></div>`,
            en:`<h2 class="lesson-section-title">Exception handling</h2>
<div class="code-block"><div class="code-lang">C++</div><pre><span class="pp">#include</span> <span class="str">&lt;stdexcept&gt;</span>

<span class="type">double</span> <span class="fn">divide</span>(<span class="type">double</span> a, <span class="type">double</span> b) {
    <span class="kw">if</span>(b == <span class="num">0</span>)
        <span class="kw">throw</span> invalid_argument(<span class="str">"Division by zero!"</span>);
    <span class="kw">return</span> a/b;
}

<span class="kw">try</span> {
    <span class="cls">cout</span> &lt;&lt; <span class="fn">divide</span>(<span class="num">10</span>, <span class="num">0</span>);
} <span class="kw">catch</span>(<span class="kw">const</span> exception&amp; e) {
    <span class="cls">cout</span> &lt;&lt; <span class="str">"Error: "</span> &lt;&lt; e.<span class="fn">what</span>();
}</pre><button class="code-copy" onclick="copyCode(this)">📋 Copy</button></div>`
          }
        }
      ]
    }
  ],
  quizzes:[
    {
      q:{ uz:"Exception tashlash uchun qaysi kalit so'z?", ru:"Какое ключевое слово бросает исключение?", en:"Which keyword throws an exception?" },
      opts:{ uz:["catch","try","throw","error"], ru:["catch","try","throw","error"], en:["catch","try","throw","error"] },
      correct:2,
      explain:{ uz:"throw — exception tashlaydi.", ru:"throw — бросает исключение.", en:"throw is used to throw an exception." }
    },
    {
      q:{ uz:"catch(...) nima ushlaydi?", ru:"Что ловит catch(...)?", en:"What does catch(...) catch?" },
      opts:{ uz:["Faqat int","Faqat string","Barcha xatolar","Hech narsa"], ru:["Только int","Только string","Все исключения","Ничего"], en:["Only int","Only string","All exceptions","Nothing"] },
      correct:2,
      explain:{ uz:"catch(...) — har qanday turdagi xatoni ushlaydi.", ru:"catch(...) ловит исключения любого типа.", en:"catch(...) catches exceptions of any type." }
    },
    {
      q:{ uz:"e.what() nima qaytaradi?", ru:"Что возвращает e.what()?", en:"What does e.what() return?" },
      opts:{ uz:["Xato kodi","Xato xabari matni","true/false","Xato turi"], ru:["Код ошибки","Текст сообщения","true/false","Тип ошибки"], en:["Error code","Error message text","true/false","Error type"] },
      correct:1,
      explain:{ uz:"what() exception xabarining matnini qaytaradi.", ru:"what() возвращает текст сообщения об ошибке.", en:"what() returns the exception error message text." }
    }
  ]
}

]; // END TOPICS

// ═══════════════════════════════════════════════════════
//  LEADERBOARD DATA
// ═══════════════════════════════════════════════════════
const LEADERS = [
  { rank:1, name:"Dilnoza T.",      pts:4820, emoji:"👑", color:"var(--ios-yellow)" },
  { rank:2, name:"Jasur K.",        pts:4150, emoji:"🥈", color:"var(--ios-text3)" },
  { rank:3, name:"Malika R.",       pts:3870, emoji:"🥉", color:"var(--ios-orange)" },
  { rank:4, name:{ uz:"Siz", ru:"Вы", en:"You" }, pts:1240, emoji:"⭐", color:"var(--ios-blue)", isMe:true },
  { rank:5, name:"Sherzod N.",      pts:980,  emoji:"🔥", color:"var(--ios-red)" },
  { rank:6, name:"Gulnora A.",      pts:740,  emoji:"💫", color:"var(--ios-purple)" },
  { rank:7, name:"Bobur M.",        pts:620,  emoji:"🚀", color:"var(--ios-green)" },
  { rank:8, name:"Kamola I.",       pts:510,  emoji:"✨", color:"var(--ios-teal)" },
  { rank:9, name:"Sardor T.",       pts:430,  emoji:"⚡", color:"var(--ios-yellow)" },
  { rank:10,name:"Nilufar K.",      pts:310,  emoji:"🌟", color:"var(--ios-pink)" }
];