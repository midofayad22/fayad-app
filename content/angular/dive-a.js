// Deep-dive layer for the Angular track, lessons 01-16 (see content/_deep.js). Original explanations; references point to angular.dev.
import { D, Q } from "../_deep.js";

const A = "https://angular.dev/";
const esc = (c) => c.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const pre = (c) => `<pre><code>${esc(c)}</code></pre>`;
const I = (lv, qa, qe, aa, ae) => ({ lv, q: D(qa, qe), a: D(`<p>${aa}</p>`, `<p>${ae}</p>`) });
const R = (u, ta, te) => ({ s: "DOCS", u: A + u, t: D(ta, te) });

export const DEEP = {
  "angular-01": {
    deep: [
      { t: D("ماذا يفعل Angular فعليًا عند الإقلاع", "What Angular actually does at bootstrap"),
        html: D(
          `<p>تطبيق Angular الحديث يبدأ من الدالة <code>bootstrapApplication</code> التي تأخذ المكوّن الجذري وكائن إعدادات فيه <code>providers</code>. هنا تُسجَّل الخدمات العامة مثل الموجّه وعميل HTTP. لا يوجد <code>NgModule</code> إلزامي بعد الآن.</p>${pre(`import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

bootstrapApplication(AppComponent, {
  providers: [provideRouter(routes), provideHttpClient()],
});`)}<p>الفرق عن المكتبات الصغيرة أن Angular إطار كامل: يأتي بحقن التبعيات والموجّه والنماذج وأدوات الاختبار جاهزة، فتتوحد بنية الفريق مقابل مرونة أقل.</p>`,
          `<p>A modern Angular app starts from <code>bootstrapApplication</code>, which takes the root component and a config object with <code>providers</code>. This is where global services such as the router and the HTTP client are registered. A mandatory <code>NgModule</code> is no longer needed.</p>${pre(`import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

bootstrapApplication(AppComponent, {
  providers: [provideRouter(routes), provideHttpClient()],
});`)}<p>The difference from small libraries is that Angular is a full framework: dependency injection, router, forms and testing tools ship together, so team structure is uniform at the cost of some flexibility.</p>`) },
    ],
    interview: [
      I("junior", "ما الفرق بين Angular و AngularJS؟", "What is the difference between Angular and AngularJS?", "AngularJS هو الإصدار 1.x المبني على JavaScript و<code>$scope</code>. أما Angular فإعادة كتابة كاملة بـ TypeScript ومكوّنات ومعمارية مختلفة، ولا يوجد ترقية مباشرة بينهما.", "AngularJS is the 1.x line built on JavaScript and <code>$scope</code>. Angular is a complete rewrite in TypeScript with components and a different architecture, and there is no direct upgrade path between them."),
      I("junior", "لماذا يعتمد Angular على TypeScript؟", "Why does Angular rely on TypeScript?", "لأن الأنواع تكشف الأخطاء قبل التشغيل وتدعم الإكمال التلقائي وإعادة الهيكلة في المحررات، والمزخرفات (decorators) والحقن يستفيدان من البيانات الوصفية للأنواع.", "Types catch mistakes before runtime and power autocomplete and refactoring in editors, and decorators plus injection benefit from type metadata."),
      I("mid", "ما معنى أن Angular «opinionated» وما أثره؟", "What does it mean that Angular is opinionated, and what does it cost?", "أي أنه يفرض طريقة محددة لتنظيم الكود والحقن والتوجيه. الأثر إيجابي في الفرق الكبيرة لأن الكل يكتب بالأسلوب نفسه، والكلفة منحنى تعلم أعلى وحرية أقل في اختيار الأدوات.", "It prescribes how to structure code, inject dependencies and route. That is a plus on large teams because everyone writes the same way, and the cost is a steeper learning curve and less freedom in choosing tools."),
      I("senior", "كيف يختلف نموذج Angular عن React في اكتشاف التغيير؟", "How does Angular's model of change detection differ from React's?", "React يعيد تنفيذ دوال المكوّنات ويقارن شجرة افتراضية. Angular يربط القوالب المترجمة بالبيانات ويفحص الارتباطات، وبالإشارات (signals) صار يستطيع تحديث الأماكن المتأثرة فقط دون المرور على كل الشجرة.", "React re-runs component functions and diffs a virtual tree. Angular compiles templates into bindings and checks them, and with signals it can update only the affected places without walking the whole tree."),
    ],
    refs: [R("overview", "نظرة عامة على Angular", "Angular overview"), R("tutorials/learn-angular", "تعلّم Angular", "Learn Angular")],
    quiz: [
      Q("أي مما يلي يصف <code>bootstrapApplication</code> بدقة؟", "Which best describes <code>bootstrapApplication</code>?",
        [["يقلع مكوّنًا مستقلًا ويسجل مزوّدات التطبيق دون <code>NgModule</code>", "Boots a standalone component and registers app providers without an <code>NgModule</code>"], ["يبني المشروع للإنتاج", "Builds the project for production"], ["يولّد مكوّنًا جديدًا", "Generates a new component"], ["يشغّل الاختبارات", "Runs the tests"]], 0,
        "الدالة تقلع المكوّن الجذري المستقل وتأخذ <code>providers</code> للإعداد العام.",
        "It boots the standalone root component and takes <code>providers</code> for global configuration."),
    ],
  },

  "angular-02": {
    deep: [
      { t: D("ما وراء ng serve: المُنشئ والمهام", "Beyond ng serve: builders and targets"),
        html: D(
          `<p>كل أمر في الواجهة مثل <code>ng build</code> يُحلّ إلى «target» في الملف <code>angular.json</code> له builder. المشاريع الحديثة تستعمل builder مبنيًا على esbuild ويدعم HMR. يمكنك تعريف إعدادات متعددة (configurations) مثل production تستبدل ملفات البيئة وتفعّل التحسين.</p>${pre(`"build": {
  "builder": "@angular/build:application",
  "configurations": {
    "production": { "outputHashing": "all" },
    "development": { "optimization": false }
  },
  "defaultConfiguration": "production"
}`)}<p>الأمر <code>ng generate</code> يستعمل schematics، وهي قوالب كود قابلة للبرمجة. يمكنك ضبط الافتراضيات في <code>angular.json</code> مثل جعل المكوّنات بنمط <code>OnPush</code> دائمًا.</p>`,
          `<p>Every CLI command such as <code>ng build</code> resolves to a target in <code>angular.json</code> that has a builder. Modern projects use an esbuild-based builder with HMR support. You can define several configurations such as production that swap environment files and enable optimization.</p>${pre(`"build": {
  "builder": "@angular/build:application",
  "configurations": {
    "production": { "outputHashing": "all" },
    "development": { "optimization": false }
  },
  "defaultConfiguration": "production"
}`)}<p><code>ng generate</code> uses schematics, which are programmable code templates. You can set defaults in <code>angular.json</code>, such as making every component <code>OnPush</code>.</p>`) },
    ],
    interview: [
      I("junior", "ما الفرق بين <code>ng serve</code> و <code>ng build</code>؟", "What is the difference between <code>ng serve</code> and <code>ng build</code>?", "<code>ng serve</code> يشغّل خادم تطوير مع إعادة تحميل عند الحفظ ولا يكتب ملفات على القرص. <code>ng build</code> ينتج مجلد الإخراج الجاهز للنشر.", "<code>ng serve</code> runs a dev server with reload on save and writes nothing to disk. <code>ng build</code> produces the output folder ready for deployment."),
      I("junior", "كيف تنشئ مكوّنًا جديدًا بالأوامر؟", "How do you create a new component from the command line?", "بالأمر <code>ng generate component name</code>. ينشئ ملفات TypeScript وقالبًا وأنماطًا واختبارًا، ويمكن إضافة <code>--inline-template</code> أو <code>--skip-tests</code> لتغيير الناتج.", "With <code>ng generate component name</code>. It creates the TypeScript, template, styles and spec files, and flags like <code>--inline-template</code> or <code>--skip-tests</code> change the output."),
      I("mid", "ما هي schematics ولماذا تهم الفرق؟", "What are schematics and why do they matter for teams?", "هي قواعد تعدّل الملفات برمجيًا. تُستعمل في الإنشاء وفي الترقية <code>ng update</code> التي تهاجر الكود تلقائيًا. الفرق تكتب schematics خاصة لتوحيد البنية.", "They are rules that transform files programmatically. They power generation and also <code>ng update</code>, which migrates code automatically. Teams write custom ones to enforce structure."),
      I("senior", "كيف تقلل حجم الحزمة النهائية وتتحقق منه؟", "How do you reduce and verify the final bundle size?", "فعّل budgets في <code>angular.json</code> لتفشل البنية عند التضخم، واستعمل التحميل الكسول للمسارات، وحلّل الحزم بأداة مثل source-map-explorer، وتجنب استيراد مكتبات كاملة.", "Set budgets in <code>angular.json</code> so the build fails on growth, lazy-load routes, analyze bundles with a tool like source-map-explorer, and avoid importing whole libraries."),
    ],
    refs: [R("tools/cli", "أدوات سطر أوامر Angular", "Angular CLI"), R("tools/cli/build", "بناء التطبيق", "Building the app")],
    quiz: [
      Q("أين تضبط ميزانيات الحجم (budgets) التي تفشل البنية عند تجاوزها؟", "Where do you configure size budgets that fail the build when exceeded?",
        [["في إعدادات build الإنتاجية داخل <code>angular.json</code>", "In the production build configuration inside <code>angular.json</code>"], ["في <code>package.json</code> فقط", "Only in <code>package.json</code>"], ["في ملف القالب", "In the template file"], ["في <code>main.ts</code>", "In <code>main.ts</code>"]], 0,
        "الميزانيات جزء من خيارات builder في <code>angular.json</code>.",
        "Budgets are part of the builder options in <code>angular.json</code>."),
    ],
  },

  "angular-03": {
    deep: [
      { t: D("ملفات المشروع التي تهم فعلًا", "The project files that actually matter"),
        html: D(
          `<p>في المشروع الحديث الإعداد العام يعيش في <code>app.config.ts</code> بدل وحدة جذرية. هناك تُجمع المزوّدات، وفي <code>app.routes.ts</code> تُعرّف المسارات. فصل الإعداد عن المكوّن الجذري يسهّل الاختبار لأنك تستطيع إقلاع التطبيق بإعداد بديل.</p>${pre(`// app.config.ts
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withInterceptors([authInterceptor])),
  ],
};`)}<p>المجلد <code>public</code> يُنسخ كما هو للنشر، أما <code>tsconfig.json</code> فضع فيه <code>strict</code> منذ اليوم الأول، فإضافته لاحقًا مؤلمة.</p>`,
          `<p>In a modern project global setup lives in <code>app.config.ts</code> instead of a root module. Providers are gathered there, and routes are defined in <code>app.routes.ts</code>. Separating config from the root component makes testing easier because you can boot the app with a substitute config.</p>${pre(`// app.config.ts
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withInterceptors([authInterceptor])),
  ],
};`)}<p>The <code>public</code> folder is copied as-is for deployment, and in <code>tsconfig.json</code> you should enable <code>strict</code> from day one because adding it later is painful.</p>`) },
    ],
    interview: [
      I("junior", "أين يبدأ تنفيذ التطبيق؟", "Where does the application start executing?", "من <code>main.ts</code> الذي يستدعي <code>bootstrapApplication</code>، ثم يُعرض المكوّن الجذري عبر محدده في <code>index.html</code>.", "From <code>main.ts</code>, which calls <code>bootstrapApplication</code>; then the root component renders at its selector in <code>index.html</code>."),
      I("junior", "ما وظيفة <code>app.config.ts</code>؟", "What is <code>app.config.ts</code> for?", "يجمع مزوّدات التطبيق العامة كالموجّه وHTTP والرسوم المتحركة في كائن واحد يُمرَّر للإقلاع.", "It collects global app providers such as router, HTTP and animations into one object passed to bootstrap."),
      I("mid", "كيف تنظّم مجلدات مشروع كبير؟", "How do you organize folders in a large project?", "تنظيم بالميزة (feature folders) أفضل من التنظيم بالنوع: كل ميزة تحوي مكوّناتها وخدماتها ومساراتها، ومجلد <code>shared</code> للأجزاء المشتركة، و<code>core</code> للخدمات المفردة.", "Organizing by feature beats organizing by type: each feature holds its components, services and routes, with a <code>shared</code> folder for common parts and <code>core</code> for singleton services."),
      I("senior", "ما أثر <code>strict</code> في tsconfig وإعدادات القوالب؟", "What does <code>strict</code> in tsconfig and template settings buy you?", "يفعّل فحص null والأنواع الضمنية، و<code>strictTemplates</code> يفحص ارتباطات القوالب بالأنواع، فتظهر الأخطاء وقت البناء بدل المستخدم.", "It turns on null checks and implicit-any errors, and <code>strictTemplates</code> type-checks template bindings so errors surface at build time instead of for users."),
    ],
    refs: [R("reference/configs/workspace-config", "إعدادات مساحة العمل", "Workspace configuration"), R("style-guide", "دليل أسلوب Angular", "Angular style guide")],
    quiz: [
      Q("ما فائدة <code>strictTemplates</code>؟", "What does <code>strictTemplates</code> give you?",
        [["فحص أنواع الارتباطات في القوالب وقت البناء", "Type-checks template bindings at build time"], ["يضغط ملفات الأنماط", "Minifies the styles"], ["يمنع التحميل الكسول", "Disables lazy loading"], ["يجعل الاختبارات أسرع", "Makes tests faster"]], 0,
        "الخيار يوسّع فحص TypeScript ليشمل القوالب.",
        "It extends TypeScript checking into templates."),
    ],
  },

  "angular-04": {
    deep: [
      { t: D("المكوّن المستقل وبيانات decorator", "The standalone component and its decorator metadata"),
        html: D(
          `<p>المكوّن صنف مزخرف بـ <code>@Component</code>. في الوضع المستقل يصرّح بما يستعمله قالبه عبر <code>imports</code>، فلا حاجة لوحدة. إن استعملت مكوّنًا آخر في القالب ولم تستورده يعطيك المترجم خطأ.</p>${pre(`@Component({
  selector: 'app-badge',
  imports: [NgOptimizedImage],
  template: '<img [ngSrc]="src()" width="32" height="32" />',
  styles: ':host { display: inline-block }',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BadgeComponent { src = input.required<string>(); }`)}<p>الانتقاء <code>:host</code> يُنسّق العنصر المضيف نفسه، و<code>OnPush</code> يقلل الفحص كما سنرى لاحقًا.</p>`,
          `<p>A component is a class decorated with <code>@Component</code>. In standalone mode it declares what its template uses via <code>imports</code>, so no module is needed. If you use another component in the template without importing it, the compiler reports an error.</p>${pre(`@Component({
  selector: 'app-badge',
  imports: [NgOptimizedImage],
  template: '<img [ngSrc]="src()" width="32" height="32" />',
  styles: ':host { display: inline-block }',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BadgeComponent { src = input.required<string>(); }`)}<p>The <code>:host</code> selector styles the host element itself, and <code>OnPush</code> reduces checking as we will see later.</p>`) },
    ],
    interview: [
      I("junior", "ما الذي يميز المكوّن عن صنف TypeScript عادي؟", "What makes a component different from a plain TypeScript class?", "المزخرف <code>@Component</code> يربط الصنف بمحدد وقالب وأنماط، فيعرف Angular كيف ينشئه ويعرضه في الصفحة.", "The <code>@Component</code> decorator ties the class to a selector, template and styles so Angular knows how to create and render it."),
      I("junior", "ما الفرق بين <code>template</code> و <code>templateUrl</code>؟", "What is the difference between <code>template</code> and <code>templateUrl</code>?", "الأول قالب مضمّن كنص داخل الصنف، والثاني مسار لملف HTML منفصل. الاثنان يُترجمان وقت البناء بنفس الطريقة.", "The first is an inline template string inside the class, the second a path to a separate HTML file. Both are compiled at build time the same way."),
      I("mid", "كيف تعمل عزلة الأنماط في المكوّن؟", "How does style encapsulation work in a component?", "الافتراضي <code>Emulated</code>: يضيف Angular سمات فريدة للعناصر وللقواعد فلا تتسرب الأنماط. <code>ShadowDom</code> يستعمل shadow root حقيقيًا، و<code>None</code> يجعل الأنماط عامة.", "The default is <code>Emulated</code>: Angular adds unique attributes to elements and rules so styles do not leak. <code>ShadowDom</code> uses a real shadow root and <code>None</code> makes styles global."),
      I("senior", "متى تقسم مكوّنًا كبيرًا وكيف تقرر الحدود؟", "When do you split a large component and how do you pick boundaries?", "حين يختلط عرض البيانات بمنطق الوصول إليها. اجعل مكوّنات العرض نقية (inputs وoutputs مع OnPush) والمكوّنات الحاوية هي التي تتحدث مع الخدمات، فيسهل اختبارها وإعادة استخدامها.", "When data presentation mixes with data access logic. Keep presentational components pure (inputs and outputs with OnPush) and let container components talk to services, which makes them easy to test and reuse."),
    ],
    refs: [R("guide/components", "أساسيات المكوّنات", "Components fundamentals"), R("guide/components/styling", "تنسيق المكوّنات", "Component styling")],
    quiz: [
      Q("استعملت <code>&lt;app-card&gt;</code> داخل قالب مكوّن مستقل ولم تضفه إلى <code>imports</code>. ماذا يحدث؟", "You used <code>&lt;app-card&gt;</code> in a standalone component's template without adding it to <code>imports</code>. What happens?",
        [["خطأ ترجمة يخبرك أن العنصر غير معروف", "A compile error says the element is unknown"], ["يعمل لأن Angular يبحث عنه تلقائيًا", "It works because Angular finds it automatically"], ["يُعرض كنص عادي بصمت دائمًا", "It silently renders as plain text always"], ["يُحمَّل كسولًا عند أول استعمال", "It is lazy-loaded on first use"]], 0,
        "المكوّنات المستقلة لا ترى إلا ما استوردته صراحة.",
        "Standalone components only see what they explicitly import."),
    ],
  },

  "angular-05": {
    deep: [
      { t: D("القوالب مترجمة لا مفسَّرة", "Templates are compiled, not interpreted"),
        html: D(
          `<p>مترجم Angular (AOT) يحوّل القالب إلى دوال جافاسكربت تنشئ DOM وتحدّثه. لذلك تُكتشف أخطاء الأسماء والأنواع وقت البناء. ويمكنك تعريف متغيرات محلية داخل القالب بالكتلة <code>@let</code> لتجنب تكرار تعبير مكلف.</p>${pre(`@let total = price() * qty();
<p>Total: {{ total }}</p>
<input #name placeholder="Name" />
<button (click)="save(name.value)">Save</button>`)}<p>المتغير المرجعي <code>#name</code> يشير إلى عنصر DOM داخل القالب نفسه فقط. وتذكر أن القالب لا يصل إلى كائنات عامة مثل <code>window</code> مباشرة.</p>`,
          `<p>Angular's AOT compiler turns a template into JavaScript functions that create and update the DOM. That is why name and type errors are caught at build time. You can declare local variables inside the template with the <code>@let</code> block to avoid repeating an expensive expression.</p>${pre(`@let total = price() * qty();
<p>Total: {{ total }}</p>
<input #name placeholder="Name" />
<button (click)="save(name.value)">Save</button>`)}<p>The reference variable <code>#name</code> points to a DOM element only inside the same template. Also remember templates cannot reach globals such as <code>window</code> directly.</p>`) },
    ],
    interview: [
      I("junior", "ما الذي يمكن كتابته داخل التعبيرات في القالب؟", "What can you write inside template expressions?", "تعبيرات بسيطة: قراءة خصائص واستدعاء دوال وعوامل ثلاثية. لا يُسمح بالتعيين المركب ولا <code>new</code> ولا الدمج بعوامل الزيادة.", "Simple expressions: property reads, function calls and ternaries. Compound assignment, <code>new</code> and increment operators are not allowed."),
      I("junior", "ما المتغير المرجعي في القالب؟", "What is a template reference variable?", "اسم يبدأ بـ <code>#</code> يشير إلى عنصر DOM أو مكوّن أو توجيه ويمكن استعماله في بقية القالب.", "A name starting with <code>#</code> that refers to a DOM element, component or directive and can be used elsewhere in the template."),
      I("mid", "لماذا يُنصح بعدم استدعاء دوال ثقيلة في القالب؟", "Why is calling heavy functions in a template discouraged?", "لأن التعبير يُعاد تقييمه في كل دورة كشف تغيير. استخدم <code>computed</code> أو pipe نقي حتى يُخزَّن الناتج ولا يُعاد حسابه دون سبب.", "Because the expression is re-evaluated on every change detection pass. Use <code>computed</code> or a pure pipe so the result is cached and not recomputed needlessly."),
      I("senior", "ما الفرق بين <code>ng-template</code> و <code>ng-container</code> و <code>ng-content</code>؟", "What is the difference between <code>ng-template</code>, <code>ng-container</code> and <code>ng-content</code>?", "<code>ng-template</code> قالب لا يُعرض حتى يستدعيه توجيه. <code>ng-container</code> مجموعة منطقية بلا عنصر DOM. <code>ng-content</code> نقطة إسقاط لمحتوى يمرره الأب.", "<code>ng-template</code> is a template not rendered until a directive instantiates it. <code>ng-container</code> is a logical group with no DOM element. <code>ng-content</code> is a projection slot for content the parent passes in."),
    ],
    refs: [R("guide/templates", "أساسيات القوالب", "Templates fundamentals"), R("guide/templates/variables", "المتغيرات في القوالب", "Variables in templates")],
    quiz: [
      Q("أي ما يلي غير مسموح داخل تعبير قالب؟", "Which of these is not allowed inside a template expression?",
        [["<code>count += 1</code>", "<code>count += 1</code>"], ["<code>user?.name</code>", "<code>user?.name</code>"], ["<code>a ? b : c</code>", "<code>a ? b : c</code>"], ["<code>items().length</code>", "<code>items().length</code>"]], 0,
        "التعيين المركب ممنوع في التعبيرات، بينما التنقل الآمن والثلاثي واستدعاء الإشارات مسموحة.",
        "Compound assignment is forbidden in expressions, while safe navigation, ternaries and signal calls are fine."),
    ],
  },

  "angular-06": {
    deep: [
      { t: D("أنواع الربط الأربعة واتجاه البيانات", "The four binding kinds and data direction"),
        html: D(
          `<p>الربط في Angular أربعة اتجاهات: من الصنف إلى العرض <code>{{ }}</code> و <code>[prop]</code>، ومن العرض إلى الصنف <code>(event)</code>، وثنائي <code>[(x)]</code>. القاعدة الذهبية أن البيانات تنزل بالخصائص وترتفع بالأحداث. الربط الثنائي مجرد اختصار لهما.</p>${pre(`<input [value]="name()" (input)="name.set($any($event.target).value)" />
<p>{{ name() }}</p>
<p [attr.aria-label]="label()" [class.active]="on()" [style.width.px]="w()"></p>`)}<p>هناك أيضًا ربط السمات <code>attr.</code> والأصناف <code>class.</code> والأنماط <code>style.</code> وكلٌّ يُحدّث جزءًا واحدًا فقط دون إعادة كتابة الباقي.</p>`,
          `<p>Angular bindings come in four directions: class to view with <code>{{ }}</code> and <code>[prop]</code>, view to class with <code>(event)</code>, and two-way <code>[(x)]</code>. The golden rule is that data flows down through properties and up through events. Two-way binding is just shorthand for both.</p>${pre(`<input [value]="name()" (input)="name.set($any($event.target).value)" />
<p>{{ name() }}</p>
<p [attr.aria-label]="label()" [class.active]="on()" [style.width.px]="w()"></p>`)}<p>There are also <code>attr.</code>, <code>class.</code> and <code>style.</code> bindings, each updating one piece without rewriting the rest.</p>`) },
    ],
    interview: [
      I("junior", "ما أنواع ربط البيانات في Angular؟", "What kinds of data binding does Angular have?", "الاستيفاء، وربط الخصائص، وربط الأحداث، والربط الثنائي. الأولان من الصنف إلى القالب والثالث بالعكس والرابع الاثنان معًا.", "Interpolation, property binding, event binding and two-way binding. The first two go class to template, the third the reverse, and the fourth both."),
      I("junior", "متى تستعمل <code>[attr.x]</code> بدل <code>[x]</code>؟", "When do you use <code>[attr.x]</code> instead of <code>[x]</code>?", "حين لا توجد خاصية DOM مقابلة للسمة، كسمات ARIA أو <code>colspan</code>. الربط بالخاصية يستهدف خصائص كائن DOM لا سمات HTML.", "When there is no matching DOM property for the attribute, such as ARIA attributes or <code>colspan</code>. Property binding targets DOM object properties, not HTML attributes."),
      I("mid", "ما الفرق بين سمة HTML وخاصية DOM؟", "What is the difference between an HTML attribute and a DOM property?", "السمة تعرّف القيمة الابتدائية في الترميز، والخاصية هي الحالة الحية للعنصر. مثلًا <code>value</code> في input يتغير بالكتابة بينما السمة تبقى كما كتبتها.", "The attribute sets the initial value in markup while the property is the live element state. For an input, <code>value</code> changes as the user types but the attribute stays as written."),
      I("senior", "كيف تحمي من حقن XSS عند ربط HTML؟", "How do you stay safe from XSS when binding HTML?", "Angular يعقّم القيم افتراضيًا عند الربط إلى <code>innerHTML</code>. لا تستعمل <code>bypassSecurityTrust</code> إلا لمحتوى تثق به كليًا، لأنه يعطل الحماية.", "Angular sanitizes values by default when binding to <code>innerHTML</code>. Only use <code>bypassSecurityTrust</code> for content you fully trust because it disables the protection."),
    ],
    refs: [R("guide/templates/binding", "ربط البيانات", "Binding"), R("best-practices/security", "الأمان في Angular", "Security in Angular")],
    quiz: [
      Q("الربط الثنائي <code>[(value)]=&quot;x&quot;</code> يعادل أي زوج؟", "Two-way <code>[(value)]=&quot;x&quot;</code> is equivalent to which pair?",
        [["<code>[value]</code> مع <code>(valueChange)</code>", "<code>[value]</code> plus <code>(valueChange)</code>"], ["<code>[value]</code> مع <code>(value)</code>", "<code>[value]</code> plus <code>(value)</code>"], ["<code>(value)</code> مع <code>(change)</code>", "<code>(value)</code> plus <code>(change)</code>"], ["<code>{{ value }}</code> مع <code>[change]</code>", "<code>{{ value }}</code> plus <code>[change]</code>"]], 0,
        "الاسم الاصطلاحي للحدث هو اسم الخاصية مع اللاحقة <code>Change</code>.",
        "By convention the event is the property name plus the <code>Change</code> suffix."),
    ],
  },

  "angular-07": {
    deep: [
      { t: D("الاستيفاء: ما يُعرض فعليًا", "Interpolation: what actually gets rendered"),
        html: D(
          `<p>الاستيفاء <code>{{ expr }}</code> يحوّل الناتج إلى نص عبر <code>toString</code> ويضعه كعقدة نصية، فلا يُفسَّر كـ HTML أبدًا. القيم <code>null</code> و<code>undefined</code> تُعرض نصًا فارغًا. وعامل التنقل الآمن يمنع الخطأ عند غياب الكائن.</p>${pre(`<h2>{{ user()?.name ?? 'Guest' }}</h2>
<p>{{ price() | currency:'USD' }}</p>
<p>{{ '<b>x</b>' }}</p>`)}<p>السطر الأخير يطبع الوسوم نصًا حرفيًا لأن النص يُهرَّب. وللتعامل مع القيم غير المتزامنة استعمل pipe اسمه <code>async</code> أو إشارة بدل الاشتراك اليدوي.</p>`,
          `<p>Interpolation <code>{{ expr }}</code> converts the result to a string with <code>toString</code> and puts it in a text node, so it is never interpreted as HTML. <code>null</code> and <code>undefined</code> render as empty text. The safe navigation operator avoids an error when the object is missing.</p>${pre(`<h2>{{ user()?.name ?? 'Guest' }}</h2>
<p>{{ price() | currency:'USD' }}</p>
<p>{{ '<b>x</b>' }}</p>`)}<p>The last line prints the tags literally because the text is escaped. For asynchronous values use a pipe named <code>async</code> or a signal instead of subscribing by hand.</p>`) },
    ],
    interview: [
      I("junior", "ما صيغة الاستيفاء؟", "What is the interpolation syntax?", "أقواس مزدوجة <code>{{ }}</code> حول تعبير. يُقيَّم التعبير في سياق المكوّن ويُعرض ناتجه نصًا.", "Double curly braces <code>{{ }}</code> around an expression. It is evaluated in the component context and the result is shown as text."),
      I("junior", "ماذا يعرض الاستيفاء عندما تكون القيمة <code>undefined</code>؟", "What does interpolation show for an <code>undefined</code> value?", "يعرض نصًا فارغًا ولا يرمي خطأ. الخطأ يحدث فقط عند محاولة قراءة خاصية من قيمة غير معرّفة دون تنقل آمن.", "It shows empty text and does not throw. An error only happens when reading a property of an undefined value without safe navigation."),
      I("mid", "هل يحلل الاستيفاء HTML؟ وكيف تعرض HTML موثوقًا؟", "Does interpolation parse HTML, and how do you show trusted HTML?", "لا، يهرّب الناتج. لعرض HTML استعمل <code>[innerHTML]</code> الذي يمر عبر المعقّم، وتجنب تجاوزه إلا للضرورة.", "No, it escapes the output. To show HTML use <code>[innerHTML]</code>, which goes through the sanitizer, and avoid bypassing it unless necessary."),
      I("senior", "كيف يكتشف Angular أن قيمة استيفاء تغيّرت؟", "How does Angular know an interpolated value changed?", "في كل مرور لكشف التغيير يقارن القيمة الجديدة بالمخزنة بمعادلة صارمة، وإن اختلفت حدّث العقدة النصية فقط. ومع الإشارات يُعلَم القالب مباشرة عند تغير القيمة.", "On each change detection pass it compares the new value to the stored one with strict equality, and only updates the text node if they differ. With signals the template is notified directly when the value changes."),
    ],
    refs: [R("guide/templates/binding", "الربط والاستيفاء", "Binding and interpolation"), R("guide/templates/expression-syntax", "صيغة التعبيرات", "Expression syntax")],
    quiz: [
      Q("ما ناتج <code>{{ '&lt;b&gt;hi&lt;/b&gt;' }}</code> في Angular؟", "What does <code>{{ '&lt;b&gt;hi&lt;/b&gt;' }}</code> render in Angular?",
        [["النص الحرفي مع الوسوم", "The literal text including the tags"], ["كلمة hi بخط عريض", "The word hi in bold"], ["خطأ ترجمة", "A compile error"], ["نص فارغ", "Empty text"]], 0,
        "الاستيفاء ينتج عقدة نصية مهرَّبة.",
        "Interpolation produces an escaped text node."),
    ],
  },

  "angular-08": {
    deep: [
      { t: D("ربط الخصائص ودورة المدخلات", "Property binding and the input lifecycle"),
        html: D(
          `<p>الربط <code>[disabled]="busy()"</code> يضبط خاصية DOM مباشرة عند كل تغيير، أما الاستيفاء داخل السمة فيحوّل إلى نص دائمًا. للقيم المنطقية استعمل الربط بالخاصية، لأن <code>disabled="false"</code> كنص يبقى فعليًا مفعّلًا لوجود السمة.</p>${pre(`<button [disabled]="busy()">Save</button>
<!-- trap: this is always disabled -->
<button disabled="{{ busy() }}">Save</button>
<app-chart [data]="points()" />`)}<p>الربط إلى مدخل مكوّن يستعمل الصيغة نفسها، فيتدفق التغيير من الأب إلى الابن عند كل تحديث للقيمة.</p>`,
          `<p>The binding <code>[disabled]="busy()"</code> sets the DOM property directly on every change, while interpolation inside an attribute always converts to a string. For booleans use property binding, because <code>disabled="false"</code> as text is still disabled since the attribute is present.</p>${pre(`<button [disabled]="busy()">Save</button>
<!-- trap: this is always disabled -->
<button disabled="{{ busy() }}">Save</button>
<app-chart [data]="points()" />`)}<p>Binding to a component input uses the same syntax, so a change flows from parent to child each time the value updates.</p>`) },
    ],
    interview: [
      I("junior", "كيف تعطّل زرًا بناءً على متغير؟", "How do you disable a button based on a variable?", "بالربط <code>[disabled]=&quot;flag&quot;</code>. لا تكتب السمة نصًا لأن وجودها يعني التعطيل مهما كانت قيمتها.", "With <code>[disabled]=&quot;flag&quot;</code>. Do not write the attribute as text because its presence means disabled regardless of value."),
      I("junior", "كيف تربط صنف CSS بشرط؟", "How do you bind a CSS class to a condition?", "بالصيغة <code>[class.active]=&quot;isActive()&quot;</code> لصنف واحد، أو <code>[class]</code> بكائن أو نص لعدة أصناف.", "With <code>[class.active]=&quot;isActive()&quot;</code> for one class, or <code>[class]</code> with an object or string for several."),
      I("mid", "لماذا يحذف Angular ربط <code>[innerHTML]</code> لبعض الوسوم؟", "Why does Angular strip some tags in an <code>[innerHTML]</code> binding?", "المعقّم يزيل الوسوم والسمات الخطرة مثل <code>script</code> ومعالجات الأحداث لمنع XSS، ويسجل تحذيرًا في وضع التطوير.", "The sanitizer removes dangerous tags and attributes such as <code>script</code> and event handlers to prevent XSS, and logs a warning in development."),
      I("senior", "كيف يحدد Angular أن مدخلًا يحتاج تحديثًا؟", "How does Angular decide an input needs updating?", "يقارن المرجع بقيمة سابقة بالمعادلة الصارمة. تعديل كائن في مكانه لا يغيّر مرجعه فلا يُكتشف مع OnPush، ولهذا نفضّل الكائنات غير القابلة للتعديل أو الإشارات.", "It compares the reference to the previous value with strict equality. Mutating an object in place does not change its reference so OnPush misses it, which is why we prefer immutable objects or signals."),
    ],
    refs: [R("guide/templates/binding", "ربط الخصائص", "Property binding"), R("guide/templates/class-binding", "ربط الأصناف والأنماط", "Class and style binding")],
    quiz: [
      Q("ما سلوك <code>&lt;button disabled=&quot;{{ false }}&quot;&gt;</code>؟", "What does <code>&lt;button disabled=&quot;{{ false }}&quot;&gt;</code> do?",
        [["الزر معطّل لأن الاستيفاء يعطي نصًا والسمة موجودة", "The button is disabled because interpolation yields a string and the attribute exists"], ["الزر مفعّل لأن القيمة false", "The button is enabled because the value is false"], ["خطأ ترجمة", "A compile error"], ["يُتجاهل الربط كليًا", "The binding is ignored entirely"]], 0,
        "الاستيفاء يحوّل إلى نص، ووجود السمة المنطقية يكفي لتفعيلها.",
        "Interpolation yields a string, and presence of the boolean attribute is enough to enable it."),
    ],
  },

  "angular-09": {
    deep: [
      { t: D("ربط الأحداث و$event والتجميع", "Event binding, $event and coalescing"),
        html: D(
          `<p>الصيغة <code>(click)="save()"</code> تضيف مستمع DOM. المتغير <code>$event</code> يمثل الحدث الأصلي، أو القيمة المُرسلة إن كان الحدث مخرجًا لمكوّن. يمكنك تصفية الأحداث بالمفاتيح مباشرة في القالب دون كود إضافي.</p>${pre(`<input (keyup.enter)="add(box.value); box.value = ''" #box />
<button (click)="toggle(); $event.stopPropagation()">Toggle</button>
<app-row (picked)="select($event)" />`)}<p>كل حدث DOM يمر عبر zone.js ويشغّل كشف التغيير في الوضع التقليدي. ويمكن تفعيل <code>provideZoneChangeDetection({ eventCoalescing: true })</code> لدمج أحداث متتالية في دورة واحدة.</p>`,
          `<p>The syntax <code>(click)="save()"</code> adds a DOM listener. The <code>$event</code> variable is the native event, or the emitted value if the event is a component output. You can filter keyboard events by key right in the template with no extra code.</p>${pre(`<input (keyup.enter)="add(box.value); box.value = ''" #box />
<button (click)="toggle(); $event.stopPropagation()">Toggle</button>
<app-row (picked)="select($event)" />`)}<p>Every DOM event passes through zone.js and triggers change detection in the classic mode. You can enable <code>provideZoneChangeDetection({ eventCoalescing: true })</code> to merge consecutive events into one cycle.</p>`) },
    ],
    interview: [
      I("junior", "كيف تستجيب لضغط زر؟", "How do you respond to a button click?", "بالصيغة <code>(click)=&quot;method()&quot;</code> في القالب، والدالة معرّفة في صنف المكوّن.", "With <code>(click)=&quot;method()&quot;</code> in the template, with the method defined in the component class."),
      I("junior", "ما هو <code>$event</code>؟", "What is <code>$event</code>?", "كائن الحدث الأصلي للأحداث المعتادة، أو القيمة المرسلة من <code>output</code> في المكوّنات المخصصة.", "The native event object for ordinary events, or the value emitted by an <code>output</code> for custom components."),
      I("mid", "كيف تستمع لحدث على <code>window</code> أو <code>document</code> من مكوّن؟", "How do you listen to a <code>window</code> or <code>document</code> event from a component?", "بالخاصية <code>host</code> في المزخرف مثل <code>'(window:resize)': 'onResize()'</code>، وفي الإصدارات الأقدم <code>@HostListener</code>. يُنظَّف المستمع تلقائيًا عند تدمير المكوّن.", "With the <code>host</code> property in the decorator such as <code>'(window:resize)': 'onResize()'</code>, or <code>@HostListener</code> in older versions. The listener is cleaned up automatically when the component is destroyed."),
      I("senior", "لماذا قد يسبب حدث <code>mousemove</code> بطئًا وكيف تعالجه؟", "Why can a <code>mousemove</code> handler cause slowness and how do you fix it?", "كل استدعاء يشغّل كشف تغيير. شغّل المستمع خارج المنطقة بـ <code>NgZone.runOutsideAngular</code> أو استعمل إشارات وOnPush، وحدّ المعدل بـ throttle.", "Each call triggers change detection. Attach the listener outside the zone with <code>NgZone.runOutsideAngular</code> or use signals with OnPush, and throttle the rate."),
    ],
    refs: [R("guide/templates/event-listeners", "الاستماع للأحداث", "Event listeners"), R("guide/components/host-elements", "العناصر المضيفة", "Host elements")],
    quiz: [
      Q("ما فائدة <code>(keyup.enter)</code>؟", "What is <code>(keyup.enter)</code> for?",
        [["يستجيب فقط عند رفع مفتاح Enter", "It fires only when the Enter key is released"], ["يستجيب لأي مفتاح", "It fires for any key"], ["يمنع الإرسال الافتراضي دائمًا", "It always prevents default submit"], ["يعمل على الأجهزة اللمسية فقط", "It works only on touch devices"]], 0,
        "الاسم المركّب يرشّح الحدث بمفتاح محدد.",
        "The compound name filters the event by a specific key."),
    ],
  },

  "angular-10": {
    deep: [
      { t: D("الربط الثنائي بين <code>ngModel</code> و <code>model()</code>", "Two-way binding: <code>ngModel</code> and <code>model()</code>"),
        html: D(
          `<p>مع النماذج المبنية على القوالب يعمل <code>[(ngModel)]</code> بعد استيراد <code>FormsModule</code>. وللمكوّنات الخاصة يوفّر Angular الدالة <code>model()</code> التي تنشئ مدخلًا ومخرجًا مترابطين، فيصلح لها الربط الثنائي مباشرة.</p>${pre(`@Component({
  selector: 'app-counter',
  template: '<button (click)="value.set(value() + 1)">{{ value() }}</button>',
})
export class CounterComponent { value = model(0); }

// parent: <app-counter [(value)]="count" />`)}<p>الأب يمرر إشارة قابلة للكتابة، فأي تغيير في الابن ينعكس عليها دون كتابة مخرج يدويًا.</p>`,
          `<p>With template-driven forms <code>[(ngModel)]</code> works after importing <code>FormsModule</code>. For custom components Angular provides the <code>model()</code> function, which creates a linked input and output pair so two-way binding works directly.</p>${pre(`@Component({
  selector: 'app-counter',
  template: '<button (click)="value.set(value() + 1)">{{ value() }}</button>',
})
export class CounterComponent { value = model(0); }

// parent: <app-counter [(value)]="count" />`)}<p>The parent passes a writable signal, so any change in the child is reflected on it without writing an output by hand.</p>`) },
    ],
    interview: [
      I("junior", "ما الذي تحتاجه لاستعمال <code>ngModel</code>؟", "What do you need to use <code>ngModel</code>?", "استيراد <code>FormsModule</code> في المكوّن المستقل ثم الربط <code>[(ngModel)]=&quot;field&quot;</code> على عنصر إدخال مع <code>name</code> إن كان داخل form.", "Import <code>FormsModule</code> in the standalone component, then bind <code>[(ngModel)]=&quot;field&quot;</code> on an input, with a <code>name</code> if it is inside a form."),
      I("junior", "ما الذي يعادله <code>[(x)]</code> بالتفصيل؟", "What does <code>[(x)]</code> expand to?", "إلى <code>[x]=&quot;v&quot;</code> مع <code>(xChange)=&quot;v = $event&quot;</code>، فالاتجاهان مفصولان داخليًا.", "To <code>[x]=&quot;v&quot;</code> plus <code>(xChange)=&quot;v = $event&quot;</code>, so the two directions are separate under the hood."),
      I("mid", "متى تتجنب الربط الثنائي؟", "When should you avoid two-way binding?", "في النماذج المعقدة وعند الحاجة للتحقق والتحويل، ففيها النماذج التفاعلية أوضح وأسهل اختبارًا. الربط الثنائي مناسب للحقول البسيطة.", "In complex forms needing validation and transformation, where reactive forms are clearer and easier to test. Two-way binding suits simple fields."),
      I("senior", "كيف تبني حقل إدخال مخصصًا يعمل مع النماذج التفاعلية؟", "How do you build a custom input that works with reactive forms?", "تطبّق الواجهة <code>ControlValueAccessor</code> وتسجّلها بالمزوّد <code>NG_VALUE_ACCESSOR</code>، فتعرّف <code>writeValue</code> و<code>registerOnChange</code> و<code>registerOnTouched</code>.", "Implement the <code>ControlValueAccessor</code> interface and register it with the <code>NG_VALUE_ACCESSOR</code> provider, defining <code>writeValue</code>, <code>registerOnChange</code> and <code>registerOnTouched</code>."),
    ],
    refs: [R("guide/signals/model", "إشارات model", "Model inputs"), R("guide/forms", "نظرة على النماذج", "Forms overview")],
    quiz: [
      Q("ماذا تنشئ الدالة <code>model()</code>؟", "What does the <code>model()</code> function create?",
        [["مدخلًا قابلًا للكتابة ومخرجًا بالاسم نفسه مع <code>Change</code>", "A writable input plus an output with the same name and <code>Change</code>"], ["خدمة عامة", "A global service"], ["نموذجًا تفاعليًا كاملًا", "A full reactive form"], ["مسارًا جديدًا", "A new route"]], 0,
        "هي سكر لربط ثنائي بين مدخل ومخرج.",
        "It is sugar for a two-way input and output pair."),
    ],
  },

  "angular-11": {
    deep: [
      { t: D("ثلاثة أنواع من التوجيهات", "Three kinds of directives"),
        html: D(
          `<p>المكوّن توجيه له قالب. وتوجيه السمات يغيّر مظهر أو سلوك عنصر موجود. والتوجيه البنيوي يضيف أو يزيل عناصر. يمكنك كتابة توجيه سمات صغير يستفيد من الحقن والمضيف.</p>${pre(`@Directive({
  selector: '[appHighlight]',
  host: { '(mouseenter)': 'on()', '(mouseleave)': 'off()' },
})
export class HighlightDirective {
  private el = inject(ElementRef<HTMLElement>);
  on() { this.el.nativeElement.style.background = 'gold'; }
  off() { this.el.nativeElement.style.background = ''; }
}`)}<p>وفي الإصدارات الحديثة يمكنك تركيب توجيهات على مكوّن عبر <code>hostDirectives</code> لإعادة استعمال السلوك دون وراثة.</p>`,
          `<p>A component is a directive with a template. An attribute directive changes the look or behavior of an existing element. A structural directive adds or removes elements. You can write a small attribute directive that uses injection and the host.</p>${pre(`@Directive({
  selector: '[appHighlight]',
  host: { '(mouseenter)': 'on()', '(mouseleave)': 'off()' },
})
export class HighlightDirective {
  private el = inject(ElementRef<HTMLElement>);
  on() { this.el.nativeElement.style.background = 'gold'; }
  off() { this.el.nativeElement.style.background = ''; }
}`)}<p>In recent versions you can compose directives onto a component through <code>hostDirectives</code> to reuse behavior without inheritance.</p>`) },
    ],
    interview: [
      I("junior", "ما الفرق بين توجيه سمات وتوجيه بنيوي؟", "What is the difference between attribute and structural directives?", "الأول يعدّل عنصرًا موجودًا كالأنماط والأصناف، والثاني يغيّر بنية DOM بإضافة أو حذف أجزاء مثل <code>*ngIf</code> سابقًا.", "The first modifies an existing element like styles and classes, the second changes DOM structure by adding or removing parts such as <code>*ngIf</code> previously."),
      I("junior", "كيف تنشئ توجيهًا؟", "How do you create a directive?", "بالأمر <code>ng generate directive name</code> أو صنف مزخرف بـ <code>@Directive</code> له محدد سمة بين أقواس مربعة.", "With <code>ng generate directive name</code> or a class decorated with <code>@Directive</code> whose selector is an attribute in square brackets."),
      I("mid", "ما الذي تعنيه علامة النجمة <code>*</code> في التوجيهات؟", "What does the asterisk <code>*</code> mean on directives?", "اختصار يحوّل العنصر إلى <code>ng-template</code> يحيط به التوجيه، فالتوجيه يتحكم بتوليد المحتوى في <code>ViewContainerRef</code>.", "Shorthand that wraps the element in an <code>ng-template</code>, so the directive controls creation of the content in a <code>ViewContainerRef</code>."),
      I("senior", "متى تفضّل <code>hostDirectives</code> على الوراثة؟", "When do you prefer <code>hostDirectives</code> over inheritance?", "عندما تريد تركيب عدة سلوكيات مستقلة (تركيز وتلميح وإتاحة) على مكوّنات مختلفة، فالتركيب أوضح ويتجنب هرميات الوراثة الهشة.", "When you want to compose several independent behaviors (focus, tooltip, accessibility) onto different components, since composition is clearer and avoids brittle inheritance hierarchies."),
    ],
    refs: [R("guide/directives", "التوجيهات", "Directives"), R("guide/directives/directive-composition-api", "تركيب التوجيهات", "Directive composition API")],
    quiz: [
      Q("ما وظيفة <code>hostDirectives</code>؟", "What is <code>hostDirectives</code> for?",
        [["تطبيق توجيهات على مكوّن من داخل تعريفه", "Applying directives to a component from inside its definition"], ["تحميل توجيهات من الخادم", "Loading directives from the server"], ["حذف التوجيهات غير المستعملة", "Removing unused directives"], ["تعطيل التوجيهات عند الإنتاج", "Disabling directives in production"]], 0,
        "تعيد استعمال السلوك بالتركيب.",
        "It reuses behavior by composition."),
    ],
  },

  "angular-12": {
    deep: [
      { t: D("كتلة <code>@if</code> بدل <code>*ngIf</code>", "The <code>@if</code> block instead of <code>*ngIf</code>"),
        html: D(
          `<p>تدفق التحكم المدمج <code>@if</code> جزء من صيغة القالب نفسها، فلا يحتاج استيرادًا ويعطي أنواعًا أدق. يدعم <code>@else if</code> و<code>@else</code> وحفظ الناتج في اسم مستعار بـ <code>as</code>.</p>${pre(`@if (user(); as u) {
  <p>Hi {{ u.name }}</p>
} @else if (loading()) {
  <p>Loading...</p>
} @else {
  <a routerLink="/login">Sign in</a>
}`)}<p>القيمة المحفوظة <code>u</code> تضيّق النوع داخل الكتلة فيزول <code>null</code>. أما <code>@switch</code> فمناسب لقيم متعددة محددة. ويمكن ترحيل الشيفرة القديمة آليًا بـ <code>ng generate @angular/core:control-flow</code>.</p>`,
          `<p>The built-in control flow <code>@if</code> is part of the template syntax itself, so it needs no import and yields sharper types. It supports <code>@else if</code>, <code>@else</code> and storing the result under an alias with <code>as</code>.</p>${pre(`@if (user(); as u) {
  <p>Hi {{ u.name }}</p>
} @else if (loading()) {
  <p>Loading...</p>
} @else {
  <a routerLink="/login">Sign in</a>
}`)}<p>The stored value <code>u</code> narrows the type inside the block so <code>null</code> disappears. <code>@switch</code> suits several specific values. Old code can be migrated automatically with <code>ng generate @angular/core:control-flow</code>.</p>`) },
    ],
    interview: [
      I("junior", "كيف تعرض عنصرًا بشرط؟", "How do you show an element conditionally?", "بالكتلة <code>@if (cond) { ... }</code> مع <code>@else</code> اختياريًا. في الشيفرة القديمة <code>*ngIf</code>.", "With the <code>@if (cond) { ... }</code> block and an optional <code>@else</code>. In older code, <code>*ngIf</code>."),
      I("junior", "ما الفرق بين إخفاء عنصر بـ <code>[hidden]</code> وإزالته بـ <code>@if</code>؟", "What is the difference between hiding with <code>[hidden]</code> and removing with <code>@if</code>?", "<code>[hidden]</code> يبقي العنصر في DOM بنمط إخفاء. <code>@if</code> ينشئه ويدمّره، فيوفّر الذاكرة ويعيد تشغيل دورة حياته عند الظهور.", "<code>[hidden]</code> keeps the element in the DOM with a hiding style. <code>@if</code> creates and destroys it, saving memory and rerunning its lifecycle when it appears."),
      I("mid", "ما فائدة <code>@defer</code> مقارنة بـ <code>@if</code>؟", "What does <code>@defer</code> offer compared with <code>@if</code>?", "يؤجل تحميل شيفرة المكوّن نفسها حتى حدوث مشغّل كالظهور في الشاشة أو الخمول، ويدعم كتل <code>@placeholder</code> و<code>@loading</code>.", "It delays loading the component's code itself until a trigger such as viewport entry or idle, and supports <code>@placeholder</code> and <code>@loading</code> blocks."),
      I("senior", "لماذا الصيغة الجديدة أسرع من <code>*ngIf</code>؟", "Why is the new syntax faster than <code>*ngIf</code>?", "تُترجم مباشرة إلى تعليمات القالب دون توجيه وسيط وقوالب <code>ng-template</code> إضافية، فتقل الكائنات المنشأة ويصغر حجم الحزمة.", "It compiles directly to template instructions without an intermediate directive and extra <code>ng-template</code> wrappers, so fewer objects are created and the bundle is smaller."),
    ],
    refs: [R("guide/templates/control-flow", "تدفق التحكم", "Control flow"), R("guide/templates/defer", "التحميل المؤجل في القوالب", "Deferrable views")],
    quiz: [
      Q("ما فائدة <code>@if (user(); as u)</code>؟", "What does <code>@if (user(); as u)</code> give you?",
        [["اسم مستعار للقيمة مع تضييق النوع داخل الكتلة", "An alias for the value with type narrowing inside the block"], ["اشتراك دائم في الإشارة", "A permanent subscription to the signal"], ["إعادة تحميل المكوّن", "A component reload"], ["تعطيل كشف التغيير", "Disabling change detection"]], 0,
        "الاسم المستعار يخزّن الناتج ويضيّق النوع.",
        "The alias stores the result and narrows the type."),
    ],
  },

  "angular-13": {
    deep: [
      { t: D("<code>@for</code> و <code>track</code> الإلزامي", "<code>@for</code> and its mandatory <code>track</code>"),
        html: D(
          `<p>الكتلة <code>@for</code> تتطلب تعبير <code>track</code> ليعرف Angular أي عنصر في DOM يقابل أي عنصر في المصفوفة. المفتاح المستقر (معرّف) يسمح بإعادة استعمال العقد عند إعادة الترتيب بدل إعادة بنائها. تتبع الفهرس يصلح للقوائم الثابتة فقط.</p>${pre(`@for (t of todos(); track t.id; let i = $index, last = $last) {
  <li [class.last]="last">{{ i + 1 }}. {{ t.title }}</li>
} @empty {
  <li>Nothing to do</li>
}`)}<p>الكتلة <code>@empty</code> تعرض بديلًا للمصفوفة الفارغة. والمتغيرات الضمنية مثل <code>$index</code> و<code>$first</code> و<code>$count</code> متاحة دون تعريف.</p>`,
          `<p>The <code>@for</code> block requires a <code>track</code> expression so Angular knows which DOM node maps to which array item. A stable key (an id) lets nodes be reused on reorder instead of rebuilt. Tracking by index suits only static lists.</p>${pre(`@for (t of todos(); track t.id; let i = $index, last = $last) {
  <li [class.last]="last">{{ i + 1 }}. {{ t.title }}</li>
} @empty {
  <li>Nothing to do</li>
}`)}<p>The <code>@empty</code> block shows a fallback for an empty array. Implicit variables like <code>$index</code>, <code>$first</code> and <code>$count</code> are available without declaring them.</p>`) },
    ],
    interview: [
      I("junior", "كيف تعرض قائمة من المصفوفة؟", "How do you render a list from an array?", "بالكتلة <code>@for (item of items; track item.id) { ... }</code>. وفي الشيفرة القديمة <code>*ngFor</code>.", "With the <code>@for (item of items; track item.id) { ... }</code> block. In older code, <code>*ngFor</code>."),
      I("junior", "لماذا <code>track</code> إلزامي؟", "Why is <code>track</code> required?", "لأن غيابه يجعل Angular يعيد بناء عناصر كثيرة عند التغيير. فرضه يمنع خطأ أداء شائعًا.", "Because without it Angular rebuilds many elements on change. Enforcing it prevents a common performance mistake."),
      I("mid", "ما أثر <code>track $index</code> على قائمة قابلة لإعادة الترتيب؟", "What does <code>track $index</code> do on a reorderable list?", "يربط العقدة بموضعها لا بهويتها، فعند إعادة الترتيب تُحدَّث محتويات العقد وتضيع حالة المدخلات داخلها. استعمل معرّفًا فريدًا.", "It ties a node to its position rather than identity, so after reordering node contents are updated and state in inputs inside them is lost. Use a unique id."),
      I("senior", "كيف تتعامل مع قائمة ضخمة بآلاف العناصر؟", "How do you handle a list with thousands of items?", "استعمل التمرير الافتراضي من مكتبة CDK (<code>cdk-virtual-scroll-viewport</code>) أو الترقيم، مع <code>track</code> مستقر وOnPush، وتجنب حسابات ثقيلة في صف القائمة.", "Use CDK virtual scrolling (<code>cdk-virtual-scroll-viewport</code>) or pagination, with a stable <code>track</code> and OnPush, and avoid heavy computations per row."),
    ],
    refs: [R("guide/templates/control-flow", "كتلة for", "The for block"), R("best-practices/runtime-performance", "أداء وقت التشغيل", "Runtime performance")],
    quiz: [
      Q("لماذا يفضّل <code>track item.id</code> على <code>track $index</code> عند إعادة ترتيب القائمة؟", "Why prefer <code>track item.id</code> over <code>track $index</code> when the list reorders?",
        [["لأن العقد تتبع الهوية فتُنقل بدل أن تُعاد كتابتها", "Nodes follow identity so they move instead of being rewritten"], ["لأن <code>$index</code> غير مسموح", "Because <code>$index</code> is not allowed"], ["لأن المعرّف يجعل القائمة أقصر", "Because ids make the list shorter"], ["لا فرق بينهما", "There is no difference"]], 0,
        "التتبع بالهوية يحفظ حالة العقد ويقلل التعديل على DOM.",
        "Tracking by identity preserves node state and minimizes DOM work."),
    ],
  },

  "angular-14": {
    deep: [
      { t: D("أنماط الاتصال بين المكوّنات", "Component communication patterns"),
        html: D(
          `<p>للأب والابن: مدخلات ومخارج. لإخوة بعيدين: خدمة مشتركة تحمل إشارة أو subject. وللوصول إلى ابن بعينه تستعمل <code>viewChild</code> الذي يعيد إشارة. اختر الأبسط: كلما ارتبط مكوّنان بمرجع مباشر زاد الاقتران بينهما.</p>${pre(`@Component({ selector: 'app-panel', template: '<app-form #f />' })
export class PanelComponent {
  form = viewChild.required(FormComponent);
  reset() { this.form().clear(); }
}`)}<p>الإسقاط بـ <code>ng-content</code> يمرر محتوى القالب نفسه من الأب، وهو أنظف من تمرير عشرات المدخلات حين يكون الجزء المتغير عرضًا لا بيانات.</p>`,
          `<p>For parent and child: inputs and outputs. For distant siblings: a shared service holding a signal or subject. To reach a specific child use <code>viewChild</code>, which returns a signal. Choose the simplest: the more two components hold direct references, the more coupled they become.</p>${pre(`@Component({ selector: 'app-panel', template: '<app-form #f />' })
export class PanelComponent {
  form = viewChild.required(FormComponent);
  reset() { this.form().clear(); }
}`)}<p>Projection with <code>ng-content</code> passes template content itself from the parent, which is cleaner than passing dozens of inputs when the varying part is presentation, not data.</p>`) },
    ],
    interview: [
      I("junior", "كيف يرسل الأب بيانات إلى الابن؟", "How does a parent send data to a child?", "عبر مدخل <code>input</code> يُعرَّف في الابن ويُربط بخاصية في قالب الأب بالصيغة <code>[name]</code>.", "Through an <code>input</code> declared in the child and bound to a property in the parent template with <code>[name]</code>."),
      I("junior", "كيف يخبر الابن الأب بحدث؟", "How does a child tell its parent about an event?", "عبر مخرج <code>output</code> يرسل قيمة، والأب يستمع بـ <code>(name)=&quot;handler($event)&quot;</code>.", "Through an <code>output</code> that emits a value, and the parent listens with <code>(name)=&quot;handler($event)&quot;</code>."),
      I("mid", "متى تستعمل خدمة بدل المدخلات والمخارج؟", "When do you use a service instead of inputs and outputs?", "حين تتجاوز المكوّنات مستوى أو مستويين من التداخل أو لا تكون بينها علاقة أب وابن، فالتمرير عبر طبقات وسيطة (prop drilling) يصبح مرهقًا.", "When components are more than a level or two apart or have no parent-child relation, since passing through intermediate layers (prop drilling) becomes tedious."),
      I("senior", "ما مخاطر الوصول إلى مكوّن ابن بـ <code>viewChild</code>؟", "What are the risks of reaching a child with <code>viewChild</code>?", "يخلق اقترانًا قويًا بتنفيذ الابن ويكسر عند تغييره، والنتيجة غير متاحة قبل اكتمال العرض الأول. فضّل المدخلات والمخارج وأبقِ <code>viewChild</code> للحالات الضرورية كالتركيز.", "It creates tight coupling to the child's implementation that breaks when it changes, and the result is unavailable before the first render completes. Prefer inputs and outputs and keep <code>viewChild</code> for necessary cases such as focus."),
    ],
    refs: [R("guide/components/inputs", "مدخلات المكوّن", "Component inputs"), R("guide/components/queries", "استعلامات العرض", "View queries")],
    quiz: [
      Q("ماذا تُرجع <code>viewChild()</code> في الإصدارات الحديثة؟", "What does <code>viewChild()</code> return in recent versions?",
        [["إشارة للعنصر أو المكوّن المطابق", "A signal for the matching element or component"], ["نسخة من القالب", "A copy of the template"], ["Promise", "A Promise"], ["Observable يحتاج اشتراكًا", "An Observable that needs subscribing"]], 0,
        "استعلامات الإشارات تعيد إشارة للقراءة بين التحديثات.",
        "Signal queries return a signal you read between updates."),
    ],
  },

  "angular-15": {
    deep: [
      { t: D("<code>input()</code> المبنية على الإشارات", "Signal-based <code>input()</code>"),
        html: D(
          `<p>الدالة <code>input()</code> تنشئ مدخلًا للقراءة فقط كإشارة، فيصلح استعماله داخل <code>computed</code> و<code>effect</code>. الخيار <code>required</code> يجبر الأب على تمريره وقت الترجمة، و<code>transform</code> يحوّل القيمة الواردة.</p>${pre(`export class UserCard {
  name = input.required<string>();
  size = input(32, { transform: numberAttribute });
  initials = computed(() => this.name().slice(0, 2).toUpperCase());
}`)}<p>القيمة الواردة لا تُكتب من داخل الابن لأنها للقراءة فقط. إن أردت تعديلها محليًا انسخها لإشارة قابلة للكتابة أو استعمل <code>model()</code>.</p>`,
          `<p>The <code>input()</code> function creates a read-only input exposed as a signal, so it works inside <code>computed</code> and <code>effect</code>. The <code>required</code> option forces the parent to pass it at compile time, and <code>transform</code> converts the incoming value.</p>${pre(`export class UserCard {
  name = input.required<string>();
  size = input(32, { transform: numberAttribute });
  initials = computed(() => this.name().slice(0, 2).toUpperCase());
}`)}<p>The incoming value cannot be written from the child since it is read-only. To edit it locally copy it into a writable signal or use <code>model()</code>.</p>`) },
    ],
    interview: [
      I("junior", "كيف تعرّف مدخلًا إلزاميًا؟", "How do you define a required input?", "بـ <code>input.required&lt;T&gt;()</code>، فيعطي المترجم خطأ إن لم يمرره الأب.", "With <code>input.required&lt;T&gt;()</code>, so the compiler errors if the parent does not pass it."),
      I("junior", "كيف تقرأ قيمة مدخل إشارة؟", "How do you read a signal input's value?", "باستدعائه كدالة <code>name()</code> في الصنف أو القالب، وتُتتبع القراءة تلقائيًا داخل <code>computed</code>.", "By calling it as a function, <code>name()</code>, in the class or template, and the read is tracked automatically inside <code>computed</code>."),
      I("mid", "ما الفرق بين <code>@Input()</code> و <code>input()</code>؟", "What is the difference between <code>@Input()</code> and <code>input()</code>?", "الأولى خاصية عادية تُحدَّث وتحتاج <code>ngOnChanges</code> لمراقبتها. الثانية إشارة تعمل مع <code>computed</code> وتُتتبع تلقائيًا وتدعم فحص النوع الأقوى.", "The first is a plain property that gets updated and needs <code>ngOnChanges</code> to observe. The second is a signal that works with <code>computed</code>, is tracked automatically and has stronger type checking."),
      I("senior", "كيف تشتق حالة محلية تعتمد على مدخل وتسمح بتعديلها؟", "How do you derive local state from an input and still allow edits?", "استعمل <code>linkedSignal</code> الذي يُعاد حسابه عند تغير المصدر لكن يمكن كتابته محليًا، بدل <code>effect</code> يكتب إشارة أخرى وهو نمط مرفوض.", "Use <code>linkedSignal</code>, which resets when the source changes yet can be written locally, instead of an <code>effect</code> writing another signal, which is discouraged."),
    ],
    refs: [R("guide/components/inputs", "المدخلات", "Inputs"), R("guide/signals/linked-signal", "الإشارة المرتبطة", "Linked signal")],
    quiz: [
      Q("ما مصير الاستدعاء <code>this.name.set('x')</code> على <code>input()</code>؟", "What happens with <code>this.name.set('x')</code> on an <code>input()</code>?",
        [["غير ممكن لأن المدخل للقراءة فقط", "Not possible because the input is read-only"], ["يغيّر قيمة الأب", "It changes the parent's value"], ["يعمل بصمت فقط في الإنتاج", "It works silently only in production"], ["يطلق مخرجًا تلقائيًا", "It emits an output automatically"]], 0,
        "مدخلات الإشارة لا تملك <code>set</code>.",
        "Signal inputs have no <code>set</code> method."),
    ],
  },

  "angular-16": {
    deep: [
      { t: D("<code>output()</code> وتصميم واجهة المكوّن", "<code>output()</code> and designing a component API"),
        html: D(
          `<p>الدالة <code>output()</code> تنشئ مخرجًا ذا نوع. الاستدعاء <code>emit</code> يرسل القيمة للأب. سمِّ الأحداث بما حدث (<code>saved</code>) لا بما يجب فعله (<code>doSave</code>)، ولا تُصدر كائنات مبنية على تفاصيل داخلية.</p>${pre(`export class RatingComponent {
  value = input(0);
  rated = output<number>();
  pick(n: number) { this.rated.emit(n); }
}
// <app-rating [value]="3" (rated)="onRate($event)" />`)}<p>أنت لا تحتاج لإلغاء الاشتراك في مخرجات القالب لأن Angular ينظّفها، لكن عند الاشتراك يدويًا عبر <code>outputToObservable</code> أو <code>subscribe</code> عليك التنظيف.</p>`,
          `<p>The <code>output()</code> function creates a typed output. Calling <code>emit</code> sends the value to the parent. Name events for what happened (<code>saved</code>), not what should be done (<code>doSave</code>), and do not emit objects built on internal details.</p>${pre(`export class RatingComponent {
  value = input(0);
  rated = output<number>();
  pick(n: number) { this.rated.emit(n); }
}
// <app-rating [value]="3" (rated)="onRate($event)" />`)}<p>You do not need to unsubscribe from outputs in templates because Angular cleans them up, but when subscribing manually via <code>outputToObservable</code> or <code>subscribe</code> you must clean up.</p>`) },
    ],
    interview: [
      I("junior", "كيف ترسل حدثًا مخصصًا من مكوّن؟", "How do you emit a custom event from a component?", "تعرّف <code>saved = output&lt;Item&gt;()</code> ثم تستدعي <code>this.saved.emit(item)</code>.", "Define <code>saved = output&lt;Item&gt;()</code> and call <code>this.saved.emit(item)</code>."),
      I("junior", "ما الفرق بين <code>output()</code> و <code>@Output() + EventEmitter</code>؟", "What is the difference between <code>output()</code> and <code>@Output() + EventEmitter</code>?", "<code>output()</code> أبسط ولا يعتمد على RxJS ويقدم أنواعًا أدق، بينما <code>EventEmitter</code> يمتد من Subject وهو الأسلوب الأقدم.", "<code>output()</code> is simpler, does not depend on RxJS and has tighter types, while <code>EventEmitter</code> extends Subject and is the older style."),
      I("mid", "لماذا لا يُنصح بتمرير دوال رد نداء كمدخلات؟", "Why avoid passing callback functions as inputs?", "لأنها تخفي تدفق البيانات وتعقّد السياق <code>this</code> والاختبار. المخرجات تعبّر عن العقد بوضوح وتُنظَّف تلقائيًا.", "They hide data flow and complicate <code>this</code> context and testing. Outputs state the contract clearly and are cleaned up automatically."),
      I("senior", "كيف تصمم مكوّنًا قابلًا لإعادة الاستعمال بحالة مضبوطة من الخارج؟", "How do you design a reusable component with externally controlled state?", "اعرض <code>model()</code> للقيمة الأساسية، مع مدخلات للتهيئة ومخرجات للأحداث، واترك للأب حرية التحكم الكامل أو تركه يعمل بحالة داخلية افتراضية.", "Expose a <code>model()</code> for the main value, inputs for configuration and outputs for events, letting the parent either fully control it or leave it on a default internal state."),
    ],
    refs: [R("guide/components/outputs", "مخرجات المكوّن", "Component outputs"), R("guide/components/inputs", "مدخلات المكوّن", "Component inputs")],
    quiz: [
      Q("ماذا يفعل <code>rated.emit(4)</code> للمخرج <code>rated = output&lt;number&gt;()</code>؟", "What does <code>rated.emit(4)</code> do for <code>rated = output&lt;number&gt;()</code>?",
        [["يرسل 4 لمن يستمع في قالب الأب", "Sends 4 to whoever listens in the parent template"], ["يغيّر مدخلًا بالاسم نفسه", "Changes an input of the same name"], ["يعيد تحميل المكوّن", "Reloads the component"], ["يخزن 4 في الخدمات العامة", "Stores 4 in global services"]], 0,
        "المخرج قناة أحداث من الابن إلى الأب.",
        "An output is an event channel from child to parent."),
    ],
  },
};
