// Deep-dive layer for the Angular track, lessons 17-32 (see content/_deep.js). Original explanations; references point to angular.dev.
import { D, Q } from "../_deep.js";

const A = "https://angular.dev/";
const esc = (c) => c.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const pre = (c) => `<pre><code>${esc(c)}</code></pre>`;
const I = (lv, qa, qe, aa, ae) => ({ lv, q: D(qa, qe), a: D(`<p>${aa}</p>`, `<p>${ae}</p>`) });
const R = (u, ta, te) => ({ s: "DOCS", u: A + u, t: D(ta, te) });

export const DEEP = {
  "angular-17": {
    deep: [
      { t: D("الخدمة كمصدر حقيقة وحيد", "A service as a single source of truth"),
        html: D(
          `<p>الخدمة صنف عادي مزخرف بـ <code>@Injectable</code>. الخيار <code>providedIn: 'root'</code> يجعلها مفردة (singleton) على مستوى التطبيق وقابلة لإزالتها من الحزمة إن لم تُستعمل (tree-shaking). ضع فيها المنطق والحالة المشتركة وأبقِ المكوّنات رقيقة.</p>${pre(`@Injectable({ providedIn: 'root' })
export class CartService {
  private items = signal<Item[]>([]);
  readonly count = computed(() => this.items().length);
  add(i: Item) { this.items.update((l) => [...l, i]); }
}`)}<p>اعرض للقراءة إشارات مشتقة فقط وأبقِ الإشارة القابلة للكتابة خاصة، فتتحكم الخدمة وحدها بطريقة تغيير الحالة.</p>`,
          `<p>A service is a plain class decorated with <code>@Injectable</code>. The <code>providedIn: 'root'</code> option makes it an app-wide singleton that can be dropped from the bundle if unused (tree-shaking). Put shared logic and state in it and keep components thin.</p>${pre(`@Injectable({ providedIn: 'root' })
export class CartService {
  private items = signal<Item[]>([]);
  readonly count = computed(() => this.items().length);
  add(i: Item) { this.items.update((l) => [...l, i]); }
}`)}<p>Expose only derived read signals and keep the writable signal private, so the service alone controls how state changes.</p>`) },
    ],
    interview: [
      I("junior", "لماذا نضع المنطق في خدمة لا في المكوّن؟", "Why put logic in a service rather than a component?", "لإعادة استعماله بين مكوّنات عدة ولأن المكوّن يبقى مسؤولًا عن العرض فقط، ولأن اختبار الخدمة أسهل دون DOM.", "To reuse it across components, keep the component responsible for presentation only, and because a service is easier to test without a DOM."),
      I("junior", "ماذا تعني <code>providedIn: 'root'</code>؟", "What does <code>providedIn: 'root'</code> mean?", "تسجيل الخدمة في الحاقن الجذري، فتوجد منها نسخة واحدة لكل التطبيق ويُنشئها Angular عند أول طلب.", "It registers the service in the root injector, so one instance exists for the whole app and Angular creates it on first request."),
      I("mid", "كيف تجعل لكل مكوّن نسخته من خدمة؟", "How do you give each component its own instance of a service?", "بإدراجها في <code>providers</code> الخاصة بالمكوّن بدل الجذر، فتُنشأ نسخة جديدة مع كل مكوّن وتُدمَّر معه.", "List it in the component's own <code>providers</code> instead of root, so a new instance is created with each component and destroyed with it."),
      I("senior", "كيف تختبر خدمة تعتمد على <code>HttpClient</code>؟", "How do you test a service that depends on <code>HttpClient</code>?", "استعمل <code>provideHttpClientTesting</code> مع <code>HttpTestingController</code> لاعتراض الطلبات والتحقق منها وتزويد ردود جاهزة، بدل استدعاء الشبكة الحقيقية.", "Use <code>provideHttpClientTesting</code> with <code>HttpTestingController</code> to intercept and verify requests and supply canned responses instead of hitting the real network."),
    ],
    refs: [R("guide/di/creating-injectable-service", "إنشاء خدمة قابلة للحقن", "Creating an injectable service"), R("guide/di", "الحقن بالتبعيات", "Dependency injection")],
    quiz: [
      Q("أين تُنشأ نسخة جديدة من خدمة مُدرجة في <code>providers</code> داخل <code>@Component</code>؟", "Where is a fresh instance created for a service listed in the <code>providers</code> of a <code>@Component</code>?",
        [["مع كل مثيل من ذلك المكوّن", "With every instance of that component"], ["مرة واحدة للتطبيق", "Once for the whole app"], ["مرة لكل مسار", "Once per route"], ["لا تُنشأ أبدًا", "Never created"]], 0,
        "مزوّدات المكوّن تعيش بعمره.",
        "Component providers live as long as the component."),
    ],
  },

  "angular-18": {
    deep: [
      { t: D("<code>inject()</code> وتسلسل الحاقنات", "<code>inject()</code> and the injector hierarchy"),
        html: D(
          `<p>الدالة <code>inject()</code> تعمل في سياق الحقن: المُنشئ ومُهيّئات الحقول والدوال التي تُنفَّذ داخل سياق مثل المزوّدات. هي بديل أنظف من حقن المُنشئ وتدعم الوراثة والدوال المساعدة. البحث يبدأ من حاقن العنصر ويصعد حتى الجذر.</p>${pre(`export const API = new InjectionToken<string>('API');

@Component({ providers: [{ provide: API, useValue: '/v2' }] })
export class Page {
  private http = inject(HttpClient);
  private api = inject(API);
  private parent = inject(Parent, { optional: true, skipSelf: true });
}`)}<p>الخيارات <code>optional</code> و<code>self</code> و<code>skipSelf</code> و<code>host</code> تضبط مكان البحث. وللقيم غير الأصناف مثل النصوص نحتاج رمز <code>InjectionToken</code>.</p>`,
          `<p>The <code>inject()</code> function works in an injection context: constructors, field initializers and functions running inside a context such as providers. It is a cleaner alternative to constructor injection and supports inheritance and helper functions. Lookup starts at the element injector and climbs to the root.</p>${pre(`export const API = new InjectionToken<string>('API');

@Component({ providers: [{ provide: API, useValue: '/v2' }] })
export class Page {
  private http = inject(HttpClient);
  private api = inject(API);
  private parent = inject(Parent, { optional: true, skipSelf: true });
}`)}<p>The options <code>optional</code>, <code>self</code>, <code>skipSelf</code> and <code>host</code> control where lookup happens. For non-class values such as strings we need an <code>InjectionToken</code>.</p>`) },
    ],
    interview: [
      I("junior", "ما هو الحقن بالتبعيات ولماذا نستخدمه؟", "What is dependency injection and why use it?", "نمط يطلب فيه الصنف ما يحتاجه من إطار العمل بدل إنشائه بنفسه، فيسهل استبدال التنفيذ في الاختبار وتقل الاقترانات.", "A pattern where a class asks the framework for what it needs instead of building it, making implementations swappable in tests and reducing coupling."),
      I("junior", "كيف تطلب خدمة داخل مكوّن؟", "How do you request a service inside a component?", "بـ <code>private svc = inject(MyService)</code> كحقل، أو كوسيط في المُنشئ.", "With <code>private svc = inject(MyService)</code> as a field, or as a constructor parameter."),
      I("mid", "متى تحتاج <code>InjectionToken</code>؟", "When do you need an <code>InjectionToken</code>?", "حين تكون التبعية قيمة أو واجهة TypeScript لا تملك وجودًا وقت التشغيل، كإعدادات أو عنوان API، فالرمز هو المفتاح الذي يُسجَّل به.", "When the dependency is a value or a TypeScript interface with no runtime existence, such as config or an API URL, since the token is the key it is registered under."),
      I("senior", "اشرح الفرق بين <code>useClass</code> و<code>useFactory</code> و<code>useExisting</code>.", "Explain <code>useClass</code>, <code>useFactory</code> and <code>useExisting</code>.", "<code>useClass</code> ينشئ صنفًا بديلًا، و<code>useFactory</code> يستدعي دالة تبني القيمة وقد تحقن غيرها، و<code>useExisting</code> يجعل رمزًا اسمًا مستعارًا لمزوّد قائم بنسخة واحدة.", "<code>useClass</code> instantiates a substitute class, <code>useFactory</code> calls a function that builds the value and may inject others, and <code>useExisting</code> makes a token an alias of an existing provider with one shared instance."),
    ],
    refs: [R("guide/di/dependency-injection-context", "سياق الحقن", "Injection context"), R("guide/di/hierarchical-dependency-injection", "التسلسل الهرمي للحاقنات", "Hierarchical injectors")],
    quiz: [
      Q("استدعيت <code>inject(Service)</code> داخل <code>setTimeout</code> في مكوّن. ماذا يحدث؟", "You call <code>inject(Service)</code> inside a <code>setTimeout</code> in a component. What happens?",
        [["خطأ لأنه خارج سياق الحقن", "An error because it is outside the injection context"], ["يعمل دائمًا", "It always works"], ["يعيد null", "It returns null"], ["يُنشئ حاقنًا جديدًا", "It creates a new injector"]], 0,
        "يجب استدعاء <code>inject</code> أثناء الإنشاء، أو عبر <code>runInInjectionContext</code>.",
        "Call <code>inject</code> during construction, or via <code>runInInjectionContext</code>."),
    ],
  },

  "angular-19": {
    deep: [
      { t: D("الموجّه: مسارات كسولة وحراس وظيفية", "Router: lazy routes and functional guards"),
        html: D(
          `<p>المسار يربط عنوانًا بمكوّن. التحميل الكسول بـ <code>loadComponent</code> أو <code>loadChildren</code> يقسّم الحزمة بحيث لا يُحمَّل الكود إلا عند زيارة المسار. الحراس اليوم دوال عادية تستعمل <code>inject()</code> وتُرجع قيمة منطقية أو <code>UrlTree</code> للتحويل.</p>${pre(`export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'admin', canActivate: [() => inject(Auth).isAdmin() || inject(Router).parseUrl('/login')],
    loadComponent: () => import('./admin').then((m) => m.AdminComponent) },
  { path: '**', component: NotFoundComponent },
];`)}<p>ترتيب المسارات مهم لأن أول مطابقة تفوز، لذلك يوضع المسار العام <code>**</code> في النهاية.</p>`,
          `<p>A route maps a URL to a component. Lazy loading with <code>loadComponent</code> or <code>loadChildren</code> splits the bundle so code loads only when the route is visited. Guards today are plain functions that use <code>inject()</code> and return a boolean or a <code>UrlTree</code> to redirect.</p>${pre(`export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'admin', canActivate: [() => inject(Auth).isAdmin() || inject(Router).parseUrl('/login')],
    loadComponent: () => import('./admin').then((m) => m.AdminComponent) },
  { path: '**', component: NotFoundComponent },
];`)}<p>Route order matters because the first match wins, so the wildcard <code>**</code> goes last.</p>`) },
    ],
    interview: [
      I("junior", "ما الفرق بين <code>routerLink</code> و <code>href</code>؟", "What is the difference between <code>routerLink</code> and <code>href</code>?", "<code>routerLink</code> ينتقل داخل التطبيق دون إعادة تحميل الصفحة، بينما <code>href</code> يطلب صفحة جديدة من الخادم.", "<code>routerLink</code> navigates inside the app without reloading the page, whereas <code>href</code> requests a new page from the server."),
      I("junior", "ما وظيفة <code>router-outlet</code>؟", "What does <code>router-outlet</code> do?", "هو المكان في القالب الذي يعرض فيه الموجّه مكوّن المسار الحالي.", "It is the place in the template where the router renders the component of the current route."),
      I("mid", "كيف تعمل المسارات المتداخلة وكيف تُظهر الأبناء؟", "How do nested routes work and how do children render?", "مسار الأب له <code>children</code>، ومكوّن الأب يحوي <code>router-outlet</code> خاصًا به يعرض الابن، فيبقى هيكل الصفحة ثابتًا ويتغير الجزء الداخلي.", "A parent route has <code>children</code>, and the parent component contains its own <code>router-outlet</code> that renders the child, so page layout stays and only the inner part changes."),
      I("senior", "كيف تحمّل بيانات قبل عرض المسار وما بدائلها؟", "How do you load data before a route renders and what are the alternatives?", "عبر <code>resolve</code> الذي يُرجع البيانات قبل التفعيل. أو اعرض المكوّن فورًا مع حالة تحميل، وهو غالبًا أفضل تجربة لأن الانتقال لا يتأخر.", "Through <code>resolve</code>, which returns data before activation. Or render the component immediately with a loading state, often a better experience since navigation does not stall."),
    ],
    refs: [R("guide/routing", "التوجيه", "Routing"), R("guide/routing/route-guards", "حراس المسارات", "Route guards")],
    quiz: [
      Q("لماذا يوضع المسار <code>**</code> في آخر المصفوفة؟", "Why is the <code>**</code> route placed last?",
        [["لأن أول مسار مطابق يُختار ويطابق الكل", "Because the first matching route wins and it matches everything"], ["لأنه الأسرع تحميلًا", "Because it loads fastest"], ["لأن Angular يرتّب المسارات أبجديًا", "Because Angular sorts routes alphabetically"], ["لأنه يمنع التحميل الكسول", "Because it prevents lazy loading"]], 0,
        "المطابقة تتم بالترتيب.",
        "Matching proceeds in order."),
    ],
  },

  "angular-20": {
    deep: [
      { t: D("معاملات المسار كمدخلات", "Route params as component inputs"),
        html: D(
          `<p>يمكنك قراءة المعاملات من <code>ActivatedRoute</code> كتدفقات، أو تفعيل <code>withComponentInputBinding()</code> فتصل معاملات المسار والاستعلام وبيانات <code>resolve</code> إلى المكوّن كمدخلات عادية بالاسم نفسه. هذا أبسط ويسهّل اختبار المكوّن.</p>${pre(`// provideRouter(routes, withComponentInputBinding())
// { path: 'user/:id', component: UserPage }
export class UserPage {
  id = input.required<string>();
  user = toSignal(toObservable(this.id).pipe(
    switchMap((id) => inject(UserApi).load(id))));
}`)}<p>لاحظ <code>switchMap</code>: عند تغير المعامل يُلغى الطلب السابق. وإعادة استعمال المكوّن عند تغير المعامل فقط يعني أن <code>ngOnInit</code> لن يعاد تشغيله.</p>`,
          `<p>You can read params from <code>ActivatedRoute</code> as streams, or enable <code>withComponentInputBinding()</code> so route params, query params and <code>resolve</code> data arrive at the component as ordinary inputs of the same name. This is simpler and makes the component easier to test.</p>${pre(`// provideRouter(routes, withComponentInputBinding())
// { path: 'user/:id', component: UserPage }
export class UserPage {
  id = input.required<string>();
  user = toSignal(toObservable(this.id).pipe(
    switchMap((id) => inject(UserApi).load(id))));
}`)}<p>Note <code>switchMap</code>: when the param changes the previous request is cancelled. Also, when only the param changes the component is reused, so <code>ngOnInit</code> will not run again.</p>`) },
    ],
    interview: [
      I("junior", "كيف تعرّف مسارًا بمعامل؟", "How do you define a route with a parameter?", "بكتابة نقطتين قبل الاسم في المسار مثل <code>user/:id</code>، ثم تقرأ القيمة من الموجّه.", "By prefixing the name with a colon in the path, like <code>user/:id</code>, then reading the value from the router."),
      I("junior", "ما الفرق بين معامل المسار ومعامل الاستعلام؟", "What is the difference between a route param and a query param?", "معامل المسار جزء من البنية ويحدد المورد (<code>/user/5</code>)، ومعامل الاستعلام اختياري بعد علامة الاستفهام ويناسب المرشحات والترتيب.", "A route param is part of the path and identifies the resource (<code>/user/5</code>), while a query param is optional after the question mark and suits filters and sorting."),
      I("mid", "لماذا لا يعيد المكوّن تحميل بياناته عند الانتقال من <code>user/1</code> إلى <code>user/2</code>؟", "Why does the component not reload data when moving from <code>user/1</code> to <code>user/2</code>?", "لأن Angular يعيد استعمال المثيل نفسه عند اختلاف المعامل فقط، فلا يُستدعى <code>ngOnInit</code> ثانيةً. اشترك في تدفق المعامل أو استعمل المدخل الإشاري المشتق.", "Because Angular reuses the same instance when only the param differs, so <code>ngOnInit</code> is not called again. Subscribe to the param stream or use the derived signal input."),
      I("senior", "كيف تحافظ على حالة التصفية في الرابط؟", "How do you keep filter state in the URL?", "اجعل الرابط مصدر الحقيقة: اكتب المرشحات في معاملات الاستعلام بـ <code>router.navigate</code> مع <code>queryParams</code>، واقرأها لاشتقاق الحالة، فيعمل زر الرجوع والمشاركة.", "Make the URL the source of truth: write filters into query params with <code>router.navigate</code> and <code>queryParams</code>, and read them to derive state, so back and share links work."),
    ],
    refs: [R("guide/routing/read-route-state", "قراءة حالة المسار", "Reading route state"), R("guide/routing/common-router-tasks", "مهام الموجّه الشائعة", "Common routing tasks")],
    quiz: [
      Q("بأي خيار تصل معاملات المسار إلى المدخلات تلقائيًا؟", "Which option delivers route params to inputs automatically?",
        [["<code>withComponentInputBinding()</code>", "<code>withComponentInputBinding()</code>"], ["<code>withHashLocation()</code>", "<code>withHashLocation()</code>"], ["<code>withDebugTracing()</code>", "<code>withDebugTracing()</code>"], ["<code>withInMemoryScrolling()</code>", "<code>withInMemoryScrolling()</code>"]], 0,
        "الخيار الأول يربط بيانات الموجّه بمدخلات المكوّن.",
        "The first option binds router data to component inputs."),
    ],
  },

  "angular-21": {
    deep: [
      { t: D("النماذج التفاعلية: مصدر الحقيقة في الصنف", "Reactive forms: the class as source of truth"),
        html: D(
          `<p>في النماذج التفاعلية تبني الشجرة بـ <code>FormGroup</code> و<code>FormControl</code> في الصنف، والقالب يرتبط بها. هذا يعطي تحكمًا كاملًا وقابلية اختبار دون DOM. استعمل <code>FormBuilder</code> مع <code>nonNullable</code> ليكون النوع دقيقًا بدل <code>null</code> بعد إعادة الضبط.</p>${pre(`private fb = inject(NonNullableFormBuilder);
form = this.fb.group({
  email: ['', [Validators.required, Validators.email]],
  age: [18],
});
submit() { if (this.form.valid) save(this.form.getRawValue()); }
// <form [formGroup]="form" (ngSubmit)="submit()">`)}<p>الأنواع تُستنتج من البنية، فلن يخطئ <code>form.value.email</code> بنوعه. وللتغيير التفاعلي استعمل <code>valueChanges</code> مع <code>debounceTime</code>.</p>`,
          `<p>In reactive forms you build the tree with <code>FormGroup</code> and <code>FormControl</code> in the class and the template binds to it. This gives full control and DOM-free testability. Use <code>FormBuilder</code> with <code>nonNullable</code> so types stay precise instead of becoming <code>null</code> after a reset.</p>${pre(`private fb = inject(NonNullableFormBuilder);
form = this.fb.group({
  email: ['', [Validators.required, Validators.email]],
  age: [18],
});
submit() { if (this.form.valid) save(this.form.getRawValue()); }
// <form [formGroup]="form" (ngSubmit)="submit()">`)}<p>Types are inferred from the structure, so <code>form.value.email</code> has a reliable type. For reactive behavior use <code>valueChanges</code> with <code>debounceTime</code>.</p>`) },
    ],
    interview: [
      I("junior", "ما الفرق بين النماذج القائمة على القوالب والتفاعلية؟", "What is the difference between template-driven and reactive forms?", "الأولى تُعرَّف في القالب بـ <code>ngModel</code> وتناسب النماذج البسيطة. الثانية تُعرَّف في الصنف وتناسب النماذج المعقدة والديناميكية والمُختبرة.", "The first is defined in the template with <code>ngModel</code> and suits simple forms. The second is defined in the class and suits complex, dynamic, well-tested forms."),
      I("junior", "ما الذي يمثله <code>FormControl</code>؟", "What does a <code>FormControl</code> represent?", "حقلًا واحدًا في النموذج مع قيمته الحالية وحالته (صالح، ملموس، متسخ) وأي أخطاء تحقق.", "A single form field together with its current value, its status (valid, touched, dirty) and any validation errors."),
      I("mid", "لماذا <code>getRawValue()</code> مفيدة؟", "Why is <code>getRawValue()</code> useful?", "لأن <code>value</code> يستثني الحقول المعطّلة، بينما <code>getRawValue()</code> يعيد الجميع بما فيها المعطّلة.", "Because <code>value</code> omits disabled controls while <code>getRawValue()</code> returns all of them including disabled ones."),
      I("senior", "كيف تبني قسمًا ديناميكيًا يتكرر في النموذج؟", "How do you build a repeating dynamic section in a form?", "استعمل <code>FormArray</code> وأضف عناصره وأزلها برمجيًا، واعرضه بـ <code>@for</code> فوق <code>controls</code> مع <code>track</code> مناسب للحفاظ على الحالة.", "Use a <code>FormArray</code> and add or remove its items programmatically, rendering it with <code>@for</code> over <code>controls</code> with a suitable <code>track</code> to preserve state."),
    ],
    refs: [R("guide/forms/reactive-forms", "النماذج التفاعلية", "Reactive forms"), R("guide/forms/typed-forms", "النماذج المُنمَّطة", "Typed forms")],
    quiz: [
      Q("ما الذي يحذفه <code>form.value</code> مقارنة بـ <code>getRawValue()</code>؟", "What does <code>form.value</code> omit compared with <code>getRawValue()</code>?",
        [["الحقول المعطّلة", "Disabled controls"], ["الحقول الفارغة", "Empty controls"], ["الحقول الرقمية", "Numeric controls"], ["الحقول غير الملموسة", "Untouched controls"]], 0,
        "القيمة العادية تتجاهل الحقول المعطّلة.",
        "The plain value ignores disabled controls."),
    ],
  },

  "angular-22": {
    deep: [
      { t: D("مدققات مخصصة ومتزامنة وغير متزامنة", "Custom, sync and async validators"),
        html: D(
          `<p>المدقق دالة تأخذ تحكمًا وترجع <code>null</code> إن كان صالحًا أو كائن أخطاء. للمدققات التي تعتمد على حقول متعددة طبّقها على <code>FormGroup</code>. أما المدققات غير المتزامنة (كفحص اسم المستخدم على الخادم) فترجع Observable وتعمل فقط حين تنجح المتزامنة.</p>${pre(`export const match = (a: string, b: string): ValidatorFn => (g) =>
  g.get(a)?.value === g.get(b)?.value ? null : { mismatch: true };

const uniqueName: AsyncValidatorFn = (c) =>
  timer(300).pipe(switchMap(() => api.exists(c.value)),
    map((x) => (x ? { taken: true } : null)));`)}<p>التأخير بـ <code>timer</code> مع <code>switchMap</code> يمنع طلبًا لكل ضغطة مفتاح. واعرض الأخطاء فقط بعد اللمس: <code>control.touched &amp;&amp; control.errors</code>.</p>`,
          `<p>A validator is a function that takes a control and returns <code>null</code> if valid or an errors object. Validators that depend on several fields should be applied to the <code>FormGroup</code>. Async validators (such as a server username check) return an Observable and run only when the sync ones pass.</p>${pre(`export const match = (a: string, b: string): ValidatorFn => (g) =>
  g.get(a)?.value === g.get(b)?.value ? null : { mismatch: true };

const uniqueName: AsyncValidatorFn = (c) =>
  timer(300).pipe(switchMap(() => api.exists(c.value)),
    map((x) => (x ? { taken: true } : null)));`)}<p>The delay with <code>timer</code> plus <code>switchMap</code> avoids a request per keystroke. Show errors only after touch: <code>control.touched &amp;&amp; control.errors</code>.</p>`) },
    ],
    interview: [
      I("junior", "ما المدققات المدمجة؟", "What built-in validators exist?", "من بينها <code>required</code> و<code>minLength</code> و<code>maxLength</code> و<code>email</code> و<code>pattern</code> و<code>min</code> و<code>max</code> في الفئة <code>Validators</code>.", "Among them <code>required</code>, <code>minLength</code>, <code>maxLength</code>, <code>email</code>, <code>pattern</code>, <code>min</code> and <code>max</code> in the <code>Validators</code> class."),
      I("junior", "متى تعرض رسالة الخطأ؟", "When should you show an error message?", "بعد أن يلمس المستخدم الحقل أو يحاول الإرسال، لا فور تحميل الصفحة، حتى لا يرى أخطاء قبل أن يكتب شيئًا.", "After the user touches the field or tries to submit, not on page load, so they do not see errors before typing anything."),
      I("mid", "ما الفرق بين <code>touched</code> و<code>dirty</code>؟", "What is the difference between <code>touched</code> and <code>dirty</code>?", "<code>touched</code> يعني أن الحقل فقد التركيز، و<code>dirty</code> يعني أن القيمة تغيّرت من المستخدم. قد يكون الحقل لمس دون تعديل.", "<code>touched</code> means the field lost focus and <code>dirty</code> means the user changed the value. A field can be touched without being edited."),
      I("senior", "كيف تتفادى فحص اسم المستخدم لكل ضغطة؟", "How do you avoid a username check on every keystroke?", "ضع التأخير <code>timer</code> قبل الطلب داخل المدقق غير المتزامن مع <code>switchMap</code> لإلغاء السابق، أو اضبط <code>updateOn: 'blur'</code> ليعمل التحقق عند فقد التركيز.", "Put a <code>timer</code> delay before the request inside the async validator with <code>switchMap</code> to cancel the previous one, or set <code>updateOn: 'blur'</code> so validation runs on blur."),
    ],
    refs: [R("guide/forms/form-validation", "التحقق من النماذج", "Form validation"), R("guide/forms/reactive-forms", "النماذج التفاعلية", "Reactive forms")],
    quiz: [
      Q("ماذا يُرجع المدقق عندما يكون الحقل صالحًا؟", "What does a validator return when the control is valid?",
        [["<code>null</code>", "<code>null</code>"], ["<code>true</code>", "<code>true</code>"], ["<code>{}</code>", "<code>{}</code>"], ["<code>undefined</code> فقط", "<code>undefined</code> only"]], 0,
        "الصلاحية تُعبَّر عنها بغياب كائن الأخطاء، أي <code>null</code>.",
        "Validity is expressed by the absence of an errors object, that is <code>null</code>."),
    ],
  },

  "angular-23": {
    deep: [
      { t: D("<code>HttpClient</code> والمعترضات الوظيفية", "<code>HttpClient</code> and functional interceptors"),
        html: D(
          `<p>يُسجَّل العميل بـ <code>provideHttpClient()</code>. الطلبات تعيد Observable باردًا: لا يُرسل شيء قبل الاشتراك. المعترضات دوال تلتف حول كل طلب لإضافة ترويسة التوثيق أو معالجة الأخطاء مركزيًا.</p>${pre(`export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(Auth).token();
  return next(token ? req.clone({ setHeaders: { Authorization: 'Bearer ' + token } }) : req);
};
// provideHttpClient(withInterceptors([authInterceptor]))

users$ = inject(HttpClient).get<User[]>('/api/users');`)}<p>الطلب كائن غير قابل للتعديل لذا نستعمل <code>clone</code>. وللتعامل مع الخطأ استعمل <code>catchError</code> في الخدمة أو معترض عام.</p>`,
          `<p>The client is registered with <code>provideHttpClient()</code>. Requests return a cold Observable: nothing is sent before subscription. Interceptors are functions that wrap every request to add an auth header or handle errors centrally.</p>${pre(`export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(Auth).token();
  return next(token ? req.clone({ setHeaders: { Authorization: 'Bearer ' + token } }) : req);
};
// provideHttpClient(withInterceptors([authInterceptor]))

users$ = inject(HttpClient).get<User[]>('/api/users');`)}<p>The request is immutable so we use <code>clone</code>. To handle errors use <code>catchError</code> in the service or a global interceptor.</p>`) },
    ],
    interview: [
      I("junior", "لماذا لا يُرسل الطلب حتى لو استدعيت <code>http.get</code>؟", "Why is no request sent even though you called <code>http.get</code>?", "لأن Observable بارد ولا يبدأ قبل الاشتراك، بـ <code>subscribe</code> أو <code>async</code> أو <code>toSignal</code>.", "Because the Observable is cold and does not start before subscription, via <code>subscribe</code>, <code>async</code> or <code>toSignal</code>."),
      I("junior", "كيف تمرر معاملات استعلام؟", "How do you pass query parameters?", "بالخيار <code>params</code> في الاستدعاء: <code>http.get(url, { params: { q: 'a' } })</code> ويُشفّرها العميل تلقائيًا.", "With the <code>params</code> option in the call: <code>http.get(url, { params: { q: 'a' } })</code>, which the client encodes automatically."),
      I("mid", "ما فائدة <code>resource</code> أو <code>httpResource</code> مقارنة بـ <code>subscribe</code> اليدوي؟", "What do <code>resource</code> or <code>httpResource</code> offer over manual <code>subscribe</code>?", "يربطان الطلب بإشارات مدخلة فيُعاد التحميل عند تغيرها، ويوفران إشارات للحالة والخطأ والقيمة، ويلغيان الطلب القديم تلقائيًا.", "They tie a request to input signals so it reloads when they change, expose signals for status, error and value, and cancel the stale request automatically."),
      I("senior", "كيف تعيد محاولة طلب فشل بذكاء؟", "How do you retry a failed request intelligently?", "استعمل <code>retry</code> مع تأخير متصاعد، وأعد المحاولة فقط لأخطاء الشبكة أو 5xx لا 4xx، وللطلبات غير idempotent كـ POST كن حذرًا لتجنب التكرار.", "Use <code>retry</code> with growing delay, retry only network or 5xx errors rather than 4xx, and be careful with non-idempotent requests such as POST to avoid duplicates."),
    ],
    refs: [R("guide/http", "العميل HTTP", "HTTP client"), R("guide/http/interceptors", "المعترضات", "Interceptors")],
    quiz: [
      Q("لماذا نستعمل <code>req.clone()</code> داخل المعترض؟", "Why do we use <code>req.clone()</code> inside an interceptor?",
        [["لأن كائن الطلب غير قابل للتعديل", "Because the request object is immutable"], ["لأنه يسرّع الشبكة", "Because it speeds up the network"], ["لأن <code>clone</code> يلغي الاشتراك", "Because <code>clone</code> unsubscribes"], ["لأنه يخزّن الاستجابة", "Because it caches the response"]], 0,
        "نبني نسخة معدّلة ونمررها بدل تعديل الأصل.",
        "We build a modified copy and pass it on instead of mutating the original."),
    ],
  },

  "angular-24": {
    deep: [
      { t: D("Observable البارد والساخن والتدفق", "Cold versus hot Observables and streams"),
        html: D(
          `<p>الـ Observable وصفة لتدفق قيم عبر الزمن، ولا ينفّذ شيئًا قبل الاشتراك. الاشتراك يُنشئ تنفيذًا مستقلًا (بارد). أما مشاركة تنفيذ واحد بين عدة مشتركين فتتم بـ <code>shareReplay</code> أو subject. وتذكر إنهاء الاشتراكات كي لا تتسرب الذاكرة.</p>${pre(`const timer$ = new Observable<number>((sub) => {
  let n = 0; const id = setInterval(() => sub.next(n++), 1000);
  return () => clearInterval(id);        // teardown
});
timer$.pipe(takeUntilDestroyed()).subscribe(console.log);`)}<p>الدالة المُرجَعة هي التنظيف عند إلغاء الاشتراك. و<code>takeUntilDestroyed</code> يلغيه تلقائيًا عند تدمير المكوّن.</p>`,
          `<p>An Observable is a recipe for a stream of values over time and runs nothing before subscription. Each subscription creates an independent execution (cold). Sharing one execution among several subscribers is done with <code>shareReplay</code> or a subject. Remember to end subscriptions so memory does not leak.</p>${pre(`const timer$ = new Observable<number>((sub) => {
  let n = 0; const id = setInterval(() => sub.next(n++), 1000);
  return () => clearInterval(id);        // teardown
});
timer$.pipe(takeUntilDestroyed()).subscribe(console.log);`)}<p>The returned function is the cleanup on unsubscribe. And <code>takeUntilDestroyed</code> unsubscribes automatically when the component is destroyed.</p>`) },
    ],
    interview: [
      I("junior", "ما الفرق بين Observable و Promise؟", "What is the difference between an Observable and a Promise?", "الوعد يعطي قيمة واحدة وينفَّذ فورًا ولا يُلغى. الـ Observable يعطي قيمًا متعددة وكسول ويمكن إلغاؤه وتركيبه بالمعاملات.", "A Promise yields one value, runs eagerly and cannot be cancelled. An Observable yields many values, is lazy, cancellable and composable with operators."),
      I("junior", "لماذا يجب إلغاء الاشتراك؟", "Why must you unsubscribe?", "لأن التدفقات الطويلة كالمؤقتات والأحداث تبقي المستمع حيًا بعد تدمير المكوّن فتتسرب الذاكرة وتنفَّذ منطقًا غير مرغوب.", "Because long-lived streams like timers and events keep the listener alive after the component is destroyed, leaking memory and running unwanted logic."),
      I("mid", "ما فائدة <code>async</code> pipe؟", "What is the <code>async</code> pipe good for?", "يشترك في Observable ويعرض آخر قيمة ويلغي الاشتراك تلقائيًا عند التدمير، ويعلّم المكوّن للفحص، فيزيل الحاجة لإدارة الاشتراكات يدويًا.", "It subscribes to an Observable, shows the latest value, unsubscribes automatically on destroy and marks the component for check, removing manual subscription management."),
      I("senior", "ما الفرق بين Subject و BehaviorSubject و ReplaySubject؟", "What is the difference between Subject, BehaviorSubject and ReplaySubject?", "<code>Subject</code> يبث للمشتركين الحاليين فقط. <code>BehaviorSubject</code> يحتفظ بآخر قيمة ويعطيها فورًا للمشترك الجديد ويحتاج قيمة أولية. <code>ReplaySubject</code> يعيد آخر N قيمة.", "<code>Subject</code> multicasts to current subscribers only. <code>BehaviorSubject</code> holds the latest value and gives it immediately to a new subscriber, needing an initial value. <code>ReplaySubject</code> replays the last N values."),
    ],
    refs: [R("guide/rxjs-interop", "التشغيل البيني بين RxJS والإشارات", "RxJS interop"), R("guide/http", "العميل HTTP", "HTTP client")],
    quiz: [
      Q("اشتركت مرتين في <code>http.get(url)</code> نفسه. كم طلبًا يُرسل؟", "You subscribe twice to the same <code>http.get(url)</code>. How many requests are sent?",
        [["طلبان لأن الـ Observable بارد", "Two, since the Observable is cold"], ["طلب واحد دائمًا", "Always one"], ["لا شيء", "None"], ["ثلاثة", "Three"]], 0,
        "كل اشتراك ينفّذ الطلب من جديد ما لم تشارك التنفيذ.",
        "Each subscription runs the request again unless you share the execution."),
    ],
  },

  "angular-25": {
    deep: [
      { t: D("المعاملات الأساسية واختيار معامل التسطيح", "Core operators and picking a flattening operator"),
        html: D(
          `<p>المعاملات تحوّل التدفقات في <code>pipe</code>. الأهم هو معاملات التسطيح التي تحل مشكلة Observable داخل Observable: <code>switchMap</code> يلغي القديم (بحث)، <code>concatMap</code> يحافظ على الترتيب (حفظ متتابع)، <code>mergeMap</code> يشغّل بالتوازي، <code>exhaustMap</code> يتجاهل الجديد أثناء الانشغال (زر إرسال).</p>${pre(`search.valueChanges.pipe(
  debounceTime(300),
  distinctUntilChanged(),
  switchMap((q) => http.get<Hit[]>('/s', { params: { q } })),
  catchError(() => of([])),
).subscribe((hits) => results.set(hits));`)}<p>اختيار المعامل الخاطئ سبب شائع للأخطاء، مثل <code>mergeMap</code> في بحث فتصل نتائج قديمة متأخرة بعد الجديدة.</p>`,
          `<p>Operators transform streams inside <code>pipe</code>. The most important are the flattening operators that solve an Observable inside an Observable: <code>switchMap</code> cancels the old one (search), <code>concatMap</code> keeps order (sequential saves), <code>mergeMap</code> runs in parallel, <code>exhaustMap</code> ignores new ones while busy (submit button).</p>${pre(`search.valueChanges.pipe(
  debounceTime(300),
  distinctUntilChanged(),
  switchMap((q) => http.get<Hit[]>('/s', { params: { q } })),
  catchError(() => of([])),
).subscribe((hits) => results.set(hits));`)}<p>Choosing the wrong operator is a common bug source, such as <code>mergeMap</code> in a search where stale results arrive late after newer ones.</p>`) },
    ],
    interview: [
      I("junior", "ما وظيفة <code>map</code> و <code>filter</code> في RxJS؟", "What do <code>map</code> and <code>filter</code> do in RxJS?", "<code>map</code> يحوّل كل قيمة إلى أخرى، و<code>filter</code> يمرر القيم التي تحقق الشرط فقط، كما في المصفوفات لكن عبر الزمن.", "<code>map</code> transforms each value into another and <code>filter</code> lets through only values meeting a condition, like arrays but over time."),
      I("junior", "ما فائدة <code>debounceTime</code>؟", "What is <code>debounceTime</code> for?", "ينتظر هدوءًا لمدة محددة قبل إصدار آخر قيمة، فيقلل الطلبات أثناء الكتابة السريعة في حقل البحث.", "It waits for a quiet period before emitting the last value, reducing requests during fast typing in a search box."),
      I("mid", "متى تستعمل <code>combineLatest</code> بدل <code>forkJoin</code>؟", "When use <code>combineLatest</code> instead of <code>forkJoin</code>?", "<code>combineLatest</code> يصدر عند أي تغيير بعد أن يصدر كل مصدر مرة، لتدفقات مستمرة. <code>forkJoin</code> ينتظر اكتمال الكل ويصدر مرة واحدة، لطلبات HTTP المنتهية.", "<code>combineLatest</code> emits on any change after each source has emitted once, for ongoing streams. <code>forkJoin</code> waits for all to complete and emits once, for finite HTTP calls."),
      I("senior", "كيف تتعامل مع الأخطاء دون قتل التدفق الخارجي؟", "How do you handle errors without killing the outer stream?", "ضع <code>catchError</code> داخل <code>switchMap</code> على الطلب الداخلي، فيموت الداخلي وحده ويستمر الخارجي، بدل وضعه في آخر الخط الذي ينهي التدفق.", "Put <code>catchError</code> inside the <code>switchMap</code> on the inner request so only the inner stream dies and the outer continues, instead of at the end of the pipeline which ends the stream."),
    ],
    refs: [R("guide/rxjs-interop", "التشغيل البيني مع RxJS", "RxJS interop"), R("guide/http/making-requests", "إجراء الطلبات", "Making requests")],
    quiz: [
      Q("أي معامل مناسب لزر إرسال يجب ألا يُرسل مرتين إن نُقر بسرعة؟", "Which operator suits a submit button that must not send twice on rapid clicks?",
        [["<code>exhaustMap</code>", "<code>exhaustMap</code>"], ["<code>switchMap</code>", "<code>switchMap</code>"], ["<code>mergeMap</code>", "<code>mergeMap</code>"], ["<code>map</code>", "<code>map</code>"]], 0,
        "<code>exhaustMap</code> يتجاهل النقرات الجديدة ما دام الطلب قائمًا.",
        "<code>exhaustMap</code> ignores new clicks while the request is in flight."),
    ],
  },

  "angular-26": {
    deep: [
      { t: D("ترتيب خطافات دورة الحياة وما يناسب كلًا", "Lifecycle hook order and what fits each"),
        html: D(
          `<p>الترتيب: المُنشئ ثم <code>ngOnChanges</code> ثم <code>ngOnInit</code> ثم <code>ngDoCheck</code> ثم <code>ngAfterContentInit</code> ثم <code>ngAfterViewInit</code> وأخيرًا <code>ngOnDestroy</code>. استعمل <code>ngOnInit</code> للتهيئة بعد توفر المدخلات، و<code>ngAfterViewInit</code> للوصول إلى عناصر العرض.</p>${pre(`export class Chart implements OnDestroy {
  host = viewChild.required<ElementRef>('canvas');
  constructor() {
    afterNextRender(() => this.draw(this.host().nativeElement));
    inject(DestroyRef).onDestroy(() => this.dispose());
  }
}`)}<p>الدالتان <code>afterNextRender</code> و<code>DestroyRef</code> بدائل حديثة تعمل في المُنشئ، والأولى لا تُنفَّذ على الخادم وهذا مفيد للمكتبات التي تحتاج DOM.</p>`,
          `<p>The order: constructor, then <code>ngOnChanges</code>, <code>ngOnInit</code>, <code>ngDoCheck</code>, <code>ngAfterContentInit</code>, <code>ngAfterViewInit</code> and finally <code>ngOnDestroy</code>. Use <code>ngOnInit</code> for setup once inputs are available, and <code>ngAfterViewInit</code> to reach view elements.</p>${pre(`export class Chart implements OnDestroy {
  host = viewChild.required<ElementRef>('canvas');
  constructor() {
    afterNextRender(() => this.draw(this.host().nativeElement));
    inject(DestroyRef).onDestroy(() => this.dispose());
  }
}`)}<p><code>afterNextRender</code> and <code>DestroyRef</code> are modern alternatives that work in the constructor, and the first does not run on the server, which helps libraries that need the DOM.</p>`) },
    ],
    interview: [
      I("junior", "ما الفرق بين المُنشئ و <code>ngOnInit</code>؟", "What is the difference between the constructor and <code>ngOnInit</code>?", "المُنشئ للحقن وتهيئة الحقول، ولا تكون المدخلات جاهزة فيه بعد. <code>ngOnInit</code> يُستدعى بعد ضبط المدخلات الأولى فهو مكان التهيئة المعتمدة عليها.", "The constructor is for injection and field setup, and inputs are not ready yet. <code>ngOnInit</code> runs after the first inputs are set, so it is the place for setup that depends on them."),
      I("junior", "متى يُستدعى <code>ngOnDestroy</code>؟", "When is <code>ngOnDestroy</code> called?", "قبل إزالة المكوّن مباشرة، وهو المكان المناسب لإلغاء الاشتراكات وإزالة المستمعين ومؤقتات الزمن.", "Right before the component is removed, the right place to cancel subscriptions, remove listeners and clear timers."),
      I("mid", "لماذا لا نقرأ عناصر العرض في <code>ngOnInit</code>؟", "Why not read view elements in <code>ngOnInit</code>?", "لأن العرض لم يُنشأ بعد، واستعلامات <code>viewChild</code> تصبح جاهزة بعد <code>ngAfterViewInit</code> أو داخل <code>afterNextRender</code>.", "Because the view is not created yet, and <code>viewChild</code> queries are ready after <code>ngAfterViewInit</code> or inside <code>afterNextRender</code>."),
      I("senior", "ما سبب الخطأ <code>ExpressionChangedAfterItHasBeenChecked</code>؟", "What causes <code>ExpressionChangedAfterItHasBeenChecked</code>?", "تغيير قيمة مرتبطة بالقالب بعد أن فُحصت في الدورة نفسها، كتعديل حالة الأب من خطاف الابن. الحل بنقل التغيير لمرحلة مبكرة أو استعمال الإشارات.", "Changing a template-bound value after it was already checked in the same cycle, such as modifying parent state from a child hook. Fix it by moving the change earlier or by using signals."),
    ],
    refs: [R("guide/components/lifecycle", "دورة حياة المكوّن", "Component lifecycle"), R("api/core/afterNextRender", "afterNextRender", "afterNextRender")],
    quiz: [
      Q("أي خطاف يُنفَّذ أولًا؟", "Which hook runs first?",
        [["<code>ngOnChanges</code>", "<code>ngOnChanges</code>"], ["<code>ngOnInit</code>", "<code>ngOnInit</code>"], ["<code>ngAfterViewInit</code>", "<code>ngAfterViewInit</code>"], ["<code>ngOnDestroy</code>", "<code>ngOnDestroy</code>"]], 0,
        "<code>ngOnChanges</code> يسبق <code>ngOnInit</code> حين توجد مدخلات.",
        "<code>ngOnChanges</code> precedes <code>ngOnInit</code> when inputs exist."),
    ],
  },

  "angular-27": {
    deep: [
      { t: D("الأنابيب النقية وغير النقية", "Pure versus impure pipes"),
        html: D(
          `<p>الأنبوب النقي (الافتراضي) يُعاد تنفيذه فقط عند تغير مرجع المدخل، فهو ذاكرة تخزين مؤقتة رخيصة بديلة عن دالة في القالب. غير النقي (<code>pure: false</code>) يعمل في كل دورة فحص وهو مكلف. اكتب أنبوبك من صنف مع <code>transform</code>.</p>${pre(`@Pipe({ name: 'truncate' })
export class TruncatePipe implements PipeTransform {
  transform(v: string, max = 20) { return v.length > max ? v.slice(0, max) + '…' : v; }
}
// {{ title() | truncate:30 }}`)}<p>تعديل مصفوفة في مكانها لا يشغّل الأنبوب النقي لأن المرجع لم يتغير، لذلك استبدل المصفوفة بنسخة جديدة. وتجنب الأنابيب غير النقية للتصفية الثقيلة.</p>`,
          `<p>A pure pipe (the default) re-runs only when the input reference changes, making it a cheap cache that replaces a function in the template. An impure one (<code>pure: false</code>) runs on every check and is costly. Write your pipe as a class with <code>transform</code>.</p>${pre(`@Pipe({ name: 'truncate' })
export class TruncatePipe implements PipeTransform {
  transform(v: string, max = 20) { return v.length > max ? v.slice(0, max) + '…' : v; }
}
// {{ title() | truncate:30 }}`)}<p>Mutating an array in place does not trigger a pure pipe because the reference did not change, so replace the array with a new copy. Avoid impure pipes for heavy filtering.</p>`) },
    ],
    interview: [
      I("junior", "ما الأنابيب الجاهزة المعروفة؟", "Which built-in pipes are commonly used?", "<code>date</code> و<code>currency</code> و<code>percent</code> و<code>uppercase</code> و<code>json</code> و<code>async</code> و<code>slice</code>.", "<code>date</code>, <code>currency</code>, <code>percent</code>, <code>uppercase</code>, <code>json</code>, <code>async</code> and <code>slice</code>."),
      I("junior", "كيف تمرر معاملات إلى أنبوب؟", "How do you pass arguments to a pipe?", "بعد نقطتين بعد اسم الأنبوب، مثل <code>date:'short'</code>، وتتعدد المعاملات بنقطتين لكل منها.", "After a colon following the pipe name, like <code>date:'short'</code>, with each extra argument preceded by another colon."),
      I("mid", "لماذا يُفضَّل الأنبوب النقي على دالة في القالب؟", "Why prefer a pure pipe to a function call in a template?", "الدالة تُستدعى في كل دورة فحص، أما الأنبوب النقي فيُخزّن الناتج ويعيد حسابه فقط عند تغير المدخلات.", "A function is called on every change detection pass, whereas a pure pipe caches the result and recomputes only when inputs change."),
      I("senior", "كيف تتعامل مع تصفية قائمة كبيرة دون أنبوب غير نقي؟", "How do you filter a large list without an impure pipe?", "اشتق القائمة المصفاة بـ <code>computed</code> من إشارة المصدر وإشارة المرشح، فيُعاد الحساب فقط عند تغير أحدهما ويُخزَّن الناتج.", "Derive the filtered list with <code>computed</code> from the source signal and the filter signal, so it recomputes only when one changes and the result is cached."),
    ],
    refs: [R("guide/templates/pipes", "الأنابيب", "Pipes"), R("guide/templates/pipes#creating-custom-pipes", "إنشاء أنبوب مخصص", "Creating custom pipes")],
    quiz: [
      Q("أضفت عنصرًا بـ <code>push</code> إلى مصفوفة تدخل أنبوبًا نقيًا. ماذا يحدث للعرض؟", "You <code>push</code> an item into an array fed to a pure pipe. What happens to the view?",
        [["لا يتحدث الناتج لأن المرجع لم يتغير", "The output does not update because the reference is unchanged"], ["يتحدث دائمًا", "It always updates"], ["يرمي خطأ", "It throws an error"], ["يعيد تحميل الصفحة", "It reloads the page"]], 0,
        "الأنبوب النقي يقارن المرجع فقط.",
        "A pure pipe compares only the reference."),
    ],
  },

  "angular-28": {
    deep: [
      { t: D("<code>signal</code> و<code>computed</code> و<code>effect</code>", "<code>signal</code>, <code>computed</code> and <code>effect</code>"),
        html: D(
          `<p>الإشارة قيمة تُخطر قارئيها عند تغيرها. <code>computed</code> يشتق قيمة كسولة تُخزَّن وتُعاد عند تغير تبعياتها فقط، و<code>effect</code> ينفّذ أثرًا جانبيًا كالتسجيل أو الكتابة في التخزين. التبعيات تُكتشف تلقائيًا من القراءات.</p>${pre(`const qty = signal(1);
const price = signal(10);
const total = computed(() => qty() * price());
effect(() => localStorage.setItem('total', String(total())));
qty.update((n) => n + 1);`)}<p>لا تكتب إشارات داخل <code>effect</code> لاشتقاق حالة، فالمكان الصحيح <code>computed</code> أو <code>linkedSignal</code>. وللقراءة دون تتبع استعمل <code>untracked</code>.</p>`,
          `<p>A signal is a value that notifies its readers when it changes. <code>computed</code> derives a lazy value that is cached and recomputed only when its dependencies change, and <code>effect</code> runs a side effect such as logging or writing to storage. Dependencies are discovered automatically from reads.</p>${pre(`const qty = signal(1);
const price = signal(10);
const total = computed(() => qty() * price());
effect(() => localStorage.setItem('total', String(total())));
qty.update((n) => n + 1);`)}<p>Do not write signals inside an <code>effect</code> to derive state; the right tool is <code>computed</code> or <code>linkedSignal</code>. To read without tracking use <code>untracked</code>.</p>`) },
    ],
    interview: [
      I("junior", "كيف تقرأ إشارة وكيف تغيّرها؟", "How do you read and change a signal?", "تقرأ باستدعائها <code>count()</code>، وتغيّر بـ <code>set</code> لقيمة جديدة أو <code>update</code> بدالة تأخذ القيمة الحالية.", "Read by calling it, <code>count()</code>, and change with <code>set</code> for a new value or <code>update</code> with a function of the current value."),
      I("junior", "ما الفرق بين <code>signal</code> و<code>computed</code>؟", "What is the difference between <code>signal</code> and <code>computed</code>?", "الأولى قيمة قابلة للكتابة، والثانية مشتقة للقراءة فقط من إشارات أخرى وتتحدث تلقائيًا.", "The first is a writable value, the second is derived from other signals, read-only and updates automatically."),
      I("mid", "لماذا <code>computed</code> كسولة وما فائدة ذلك؟", "Why is <code>computed</code> lazy and why does it help?", "لا تُحسب حتى تُقرأ أول مرة وتُخزَّن النتيجة وتُبطل عند تغير تبعية، فلا يضيع حساب لقيمة لا يحتاجها أحد.", "It is not calculated until first read, the result is cached and invalidated when a dependency changes, so no work is wasted on a value nobody needs."),
      I("senior", "ما الفرق بين الإشارات و RxJS ومتى تستعمل كلًا؟", "How do signals differ from RxJS and when to use each?", "الإشارات مناسبة لحالة متزامنة تُقرأ في القوالب ولها قيمة حالية دائمًا. RxJS للأحداث غير المتزامنة عبر الزمن كالطلبات والتأخير والإلغاء. وتربط بينهما <code>toSignal</code> و<code>toObservable</code>.", "Signals suit synchronous state read in templates that always has a current value. RxJS suits asynchronous events over time such as requests, delays and cancellation. <code>toSignal</code> and <code>toObservable</code> bridge them."),
    ],
    refs: [R("guide/signals", "نظرة على الإشارات", "Signals overview"), R("guide/signals/effect", "التأثيرات", "Effects")],
    quiz: [
      Q("ما الاستعمال الصحيح لحساب قيمة مشتقة من إشارتين؟", "What is the correct way to derive a value from two signals?",
        [["<code>computed</code>", "<code>computed</code>"], ["<code>effect</code> يكتب إشارة ثالثة", "An <code>effect</code> writing a third signal"], ["<code>setTimeout</code>", "A <code>setTimeout</code>"], ["متغير عادي", "A plain variable"]], 0,
        "<code>computed</code> مصمم للاشتقاق وهو كسول ومخزَّن.",
        "<code>computed</code> is built for derivation and is lazy and cached."),
    ],
  },

  "angular-29": {
    deep: [
      { t: D("المكوّنات المستقلة والتحميل الكسول والمزوّدات", "Standalone components, lazy loading and providers"),
        html: D(
          `<p>المكوّن المستقل لا ينتمي لوحدة، ويستورد ما يحتاجه صراحة، وصار الافتراضي في الإصدارات الحديثة. هذا يسهّل التحميل الكسول لكل مكوّن، ويمكن تسجيل مزوّدات على مستوى مسار لتعيش بعمر ذلك الفرع.</p>${pre(`export const routes: Routes = [{
  path: 'shop',
  providers: [CartStore],
  loadChildren: () => import('./shop/routes').then((m) => m.SHOP_ROUTES),
}];

@Component({ imports: [RouterLink, DatePipe], template: '...' })
export class Nav {}`)}<p>الحاقن الخاص بالمسار يقيّد مدى الخدمة. ولترحيل مشروع قديم استعمل مخطط <code>ng generate @angular/core:standalone</code> على ثلاث مراحل.</p>`,
          `<p>A standalone component belongs to no module and imports what it needs explicitly, and it became the default in recent versions. This makes lazy loading of any single component easy, and providers can be registered at route level to live as long as that branch.</p>${pre(`export const routes: Routes = [{
  path: 'shop',
  providers: [CartStore],
  loadChildren: () => import('./shop/routes').then((m) => m.SHOP_ROUTES),
}];

@Component({ imports: [RouterLink, DatePipe], template: '...' })
export class Nav {}`)}<p>The route-level injector scopes the service. To migrate an old project use the <code>ng generate @angular/core:standalone</code> schematic in three stages.</p>`) },
    ],
    interview: [
      I("junior", "ما معنى مكوّن مستقل؟", "What is a standalone component?", "مكوّن لا يحتاج لتعريفه في <code>NgModule</code>، ويعلن اعتماداته في <code>imports</code> الخاصة به.", "A component that does not need declaring in an <code>NgModule</code> and lists its dependencies in its own <code>imports</code>."),
      I("junior", "كيف تستعمل مكوّنًا مستقلًا آخر؟", "How do you use another standalone component?", "تستورده في مصفوفة <code>imports</code> للمكوّن المستعمِل ثم تستعمل محدده في القالب.", "Import it in the consuming component's <code>imports</code> array and then use its selector in the template."),
      I("mid", "ما أثر ذلك على حجم الحزمة؟", "How does this affect bundle size?", "كل مكوّن يصرّح باعتماداته الفعلية فيستطيع الأداة إزالة غير المستعمل بدقة، بينما الوحدات الكبيرة تسحب اعتمادات لا يحتاجها كل مكوّن فيها.", "Each component declares its real dependencies so tooling can drop unused code precisely, while big modules pull in dependencies not every component needs."),
      I("senior", "كيف تدمج مكتبة تعتمد على وحدات قديمة؟", "How do you use a library that still depends on legacy modules?", "استورد وحدتها مباشرة في <code>imports</code> المكوّن المستقل، فهذا مدعوم. أو استعمل <code>importProvidersFrom</code> لمزوّداتها عند الإقلاع.", "Import its module directly in the standalone component's <code>imports</code>, which is supported, or use <code>importProvidersFrom</code> for its providers at bootstrap."),
    ],
    refs: [R("guide/components/importing", "استيراد المكوّنات", "Importing components"), R("reference/migrations/standalone", "الترحيل إلى المستقل", "Standalone migration")],
    quiz: [
      Q("كيف يُعلن مكوّن مستقل اعتماده على <code>DatePipe</code>؟", "How does a standalone component declare its dependency on <code>DatePipe</code>?",
        [["بإضافته إلى <code>imports</code> في <code>@Component</code>", "By adding it to <code>imports</code> in <code>@Component</code>"], ["بإضافته إلى <code>declarations</code>", "By adding it to <code>declarations</code>"], ["لا حاجة لأنه عام", "No need, it is global"], ["بإضافته إلى <code>bootstrap</code>", "By adding it to <code>bootstrap</code>"]], 0,
        "المكوّنات المستقلة تستعمل <code>imports</code> بدل <code>declarations</code>.",
        "Standalone components use <code>imports</code> instead of <code>declarations</code>."),
    ],
  },

  "angular-30": {
    deep: [
      { t: D("مخزن حالة بسيط بالإشارات", "A lightweight signal store"),
        html: D(
          `<p>قبل جلب مكتبة كبيرة، خدمة بإشارات تكفي لمعظم التطبيقات: حالة خاصة، ومشتقات للقراءة، وطرق للتغيير. اجعل التحديثات غير قابلة للتعديل المباشر وأعد كائنات جديدة. استعمل NgRx حين يحتاج الفريق إلى أحداث موثقة وأدوات تتبع زمني وتأثيرات معقدة.</p>${pre(`@Injectable({ providedIn: 'root' })
export class TodoStore {
  private state = signal({ items: [] as Todo[], filter: 'all' });
  readonly visible = computed(() => {
    const { items, filter } = this.state();
    return filter === 'all' ? items : items.filter((t) => t.status === filter);
  });
  add(t: Todo) { this.state.update((s) => ({ ...s, items: [...s.items, t] })); }
}`)}<p>الواجهة العامة للقراءة فقط وتتغير الحالة عبر طرق معروفة فقط، فيسهل تتبع من غيّر ماذا.</p>`,
          `<p>Before reaching for a large library, a signal-based service is enough for most apps: private state, read-only derivations and methods to change it. Keep updates immutable and return new objects. Use NgRx when the team needs documented actions, time-travel tools and complex effects.</p>${pre(`@Injectable({ providedIn: 'root' })
export class TodoStore {
  private state = signal({ items: [] as Todo[], filter: 'all' });
  readonly visible = computed(() => {
    const { items, filter } = this.state();
    return filter === 'all' ? items : items.filter((t) => t.status === filter);
  });
  add(t: Todo) { this.state.update((s) => ({ ...s, items: [...s.items, t] })); }
}`)}<p>The public surface is read-only and state changes only through known methods, making it easy to trace who changed what.</p>`) },
    ],
    interview: [
      I("junior", "ما الحالة المحلية والحالة المشتركة؟", "What are local state and shared state?", "المحلية تخص مكوّنًا واحدًا وتبقى فيه كإشارة. المشتركة يحتاجها عدة مكوّنات فتوضع في خدمة.", "Local state belongs to one component and stays there as a signal. Shared state is needed by several components and lives in a service."),
      I("junior", "لماذا نتجنب تعديل الكائنات في مكانها؟", "Why avoid mutating objects in place?", "لأن تغيير المرجع هو ما يكتشفه OnPush والإشارات، فالتعديل الصامت يترك العرض قديمًا ويصعّب تتبع الأخطاء.", "Because a changed reference is what OnPush and signals detect, so silent mutation leaves the view stale and makes bugs hard to trace."),
      I("mid", "متى يستحق NgRx تعقيده؟", "When is NgRx worth its complexity?", "في تطبيقات كبيرة بفرق متعددة حين تحتاج تدفقًا أحاديًا موثقًا وإعادة تشغيل الأحداث وفصل التأثيرات الجانبية. للتطبيقات الصغيرة يكلّف أكثر مما يفيد.", "In large apps with several teams needing a documented one-way flow, event replay and isolated side effects. For small apps it costs more than it gives."),
      I("senior", "كيف تجمع بين حالة الخادم وحالة الواجهة؟", "How do you combine server state with UI state?", "افصلهما: حالة الخادم تُجلب وتُخزَّن وتُبطل (مع <code>resource</code> أو مكتبة تخزين مؤقت)، وحالة الواجهة كالمرشحات تبقى محلية، ثم تشتق العرض منهما بـ <code>computed</code>.", "Separate them: server state is fetched, cached and invalidated (with <code>resource</code> or a caching library), UI state such as filters stays local, and the view is derived from both with <code>computed</code>."),
    ],
    refs: [R("guide/signals", "الإشارات", "Signals"), R("guide/di", "الحقن بالتبعيات", "Dependency injection")],
    quiz: [
      Q("لماذا نبقي الإشارة القابلة للكتابة خاصة في المخزن؟", "Why keep the writable signal private in a store?",
        [["ليتحكم المخزن وحده في كيفية تغير الحالة", "So the store alone controls how state changes"], ["لأن الإشارات العامة لا تعمل", "Because public signals do not work"], ["لتسريع الحساب", "To speed up computation"], ["لأن القالب لا يقرأها", "Because templates cannot read them"]], 0,
        "تغليف الكتابة يحمي من تغييرات عشوائية من أي مكان.",
        "Encapsulating writes protects against arbitrary changes from anywhere."),
    ],
  },

  "angular-31": {
    deep: [
      { t: D("هيكلة بالميزات وحدود الاعتماد", "Feature structure and dependency boundaries"),
        html: D(
          `<p>معمارية قابلة للنمو تفصل بين طبقات: واجهة الميزة (مكوّنات)، ومنطقها (خدمات ومخازن)، والوصول للبيانات (عملاء API). اجعل الاعتماد في اتجاه واحد: الميزات تعتمد على <code>shared</code> و<code>core</code> ولا تعتمد على بعضها مباشرة.</p>${pre(`src/app/
  core/       // auth, interceptors, app-wide singletons
  shared/     // dumb UI, pipes, directives
  features/
    orders/
      orders.routes.ts
      data/orders-api.ts
      ui/order-list.ts
      orders.store.ts`)}<p>يمكن فرض الحدود بقواعد lint أو أدوات مثل Nx. المكوّنات الحاوية (smart) تتحدث للمخزن، ومكوّنات العرض (dumb) تأخذ مدخلات وتصدر أحداثًا فقط.</p>`,
          `<p>A scalable architecture separates layers: feature UI (components), its logic (services and stores) and data access (API clients). Keep dependencies one-directional: features depend on <code>shared</code> and <code>core</code> and not on each other directly.</p>${pre(`src/app/
  core/       // auth, interceptors, app-wide singletons
  shared/     // dumb UI, pipes, directives
  features/
    orders/
      orders.routes.ts
      data/orders-api.ts
      ui/order-list.ts
      orders.store.ts`)}<p>Boundaries can be enforced with lint rules or tools such as Nx. Container (smart) components talk to the store, and presentational (dumb) components take inputs and emit events only.</p>`) },
    ],
    interview: [
      I("junior", "ما فائدة تقسيم التطبيق إلى ميزات؟", "Why split an app into features?", "لتنظيم الكود حول ما يفعله المستخدم، وتسهيل التحميل الكسول لكل ميزة وتقليل التعارض بين أعضاء الفريق.", "To organize code around what users do, enable lazy loading per feature and reduce conflicts between team members."),
      I("junior", "ما الفرق بين مكوّن حاوٍ ومكوّن عرض؟", "What is the difference between a container and a presentational component?", "الحاوي يجلب البيانات ويتحدث للخدمات. مكوّن العرض يستقبل مدخلات ويصدر أحداثًا فقط فيسهل اختباره وإعادة استعماله.", "A container fetches data and talks to services. A presentational component receives inputs and emits events only, so it is easy to test and reuse."),
      I("mid", "أين تضع الخدمات المفردة والمشتركة؟", "Where do singleton and shared services go?", "الخدمات المفردة العامة كالتوثيق في <code>core</code> بـ <code>providedIn: 'root'</code>. أما ما يخص ميزة فيُسجَّل على مسارها ليعيش بعمرها.", "App-wide singleton services such as auth go in <code>core</code> with <code>providedIn: 'root'</code>. Feature-specific ones are registered on the feature route so they live with it."),
      I("senior", "كيف تمنع الاعتماد الدائري بين الميزات؟", "How do you prevent circular dependencies between features?", "ارفع المشترك إلى <code>shared</code> أو مكتبة، وتواصل بين الميزات عبر عقود (واجهات أو أحداث) لا استيراد مباشر، وفعّل فحص الدوائر في أدوات البناء.", "Move shared parts to <code>shared</code> or a library, communicate across features through contracts (interfaces or events) instead of direct imports, and enable cycle checks in tooling."),
    ],
    refs: [R("style-guide", "دليل الأسلوب", "Style guide"), R("guide/routing/lazy-loading", "التحميل الكسول للمسارات", "Lazy-loading routes")],
    quiz: [
      Q("أي اتجاه اعتماد يُعد صحيًا؟", "Which dependency direction is healthy?",
        [["ميزة تعتمد على shared", "A feature depending on shared"], ["shared تعتمد على ميزة", "Shared depending on a feature"], ["ميزتان تعتمدان على بعضهما", "Two features depending on each other"], ["core تعتمد على ميزة", "Core depending on a feature"]], 0,
        "الاعتماد يتجه نحو الأجزاء العامة الأكثر استقرارًا.",
        "Dependencies point toward the more stable, general parts."),
    ],
  },

  "angular-32": {
    deep: [
      { t: D("OnPush وأداء كشف التغيير", "OnPush and change detection performance"),
        html: D(
          `<p>مع <code>OnPush</code> يفحص Angular المكوّن فقط عند تغير مرجع مدخل أو عند حدث ناشئ منه أو عند تغير إشارة يقرأها قالبه أو استدعاء <code>markForCheck</code>. هذا يقلص الفحص كثيرًا. والتزام الإشارات والبيانات غير القابلة للتعديل يجعل OnPush يعمل بلا مفاجآت.</p>${pre(`@Component({
  selector: 'app-row',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '{{ vm().name }} - {{ total() }}',
})
export class Row {
  vm = input.required<RowVm>();
  total = computed(() => this.vm().items.reduce((s, i) => s + i.price, 0));
}`)}<p>ثبّت <code>track</code> في القوائم وحمّل الأجزاء الثقيلة بـ <code>@defer</code> وراقب الأداء بأدوات Angular DevTools. ولا تحسّن قبل أن تقيس.</p>`,
          `<p>With <code>OnPush</code> Angular checks the component only when an input reference changes, an event originates from it, a signal its template reads changes, or <code>markForCheck</code> is called. This cuts checking considerably. Sticking to signals and immutable data makes OnPush work without surprises.</p>${pre(`@Component({
  selector: 'app-row',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '{{ vm().name }} - {{ total() }}',
})
export class Row {
  vm = input.required<RowVm>();
  total = computed(() => this.vm().items.reduce((s, i) => s + i.price, 0));
}`)}<p>Set a stable <code>track</code> in lists, load heavy parts with <code>@defer</code> and profile with Angular DevTools. Do not optimize before you measure.</p>`) },
    ],
    interview: [
      I("junior", "ما أهم ممارسات Angular للأداء؟", "What are key Angular performance practices?", "تحميل كسول للمسارات، و<code>OnPush</code>، و<code>track</code> في القوائم، وتجنب الدوال الثقيلة في القوالب، وصور محسّنة بـ <code>NgOptimizedImage</code>.", "Lazy-load routes, use <code>OnPush</code>, set <code>track</code> in lists, avoid heavy functions in templates and optimize images with <code>NgOptimizedImage</code>."),
      I("junior", "لماذا نفعّل الوضع الصارم في TypeScript؟", "Why enable strict mode in TypeScript?", "لأنه يكتشف مشاكل null والأنواع الضمنية مبكرًا فيقل عدد أخطاء التشغيل وتسهل إعادة الهيكلة.", "Because it catches null and implicit-any issues early, reducing runtime errors and easing refactoring."),
      I("mid", "متى يُفحص مكوّن OnPush؟", "When is an OnPush component checked?", "عند تغير مرجع مدخل، أو حدث من القالب، أو تغير إشارة مقروءة في قالبه، أو <code>async</code> pipe يُصدر قيمة، أو استدعاء صريح لـ <code>markForCheck</code>.", "When an input reference changes, an event fires from its template, a signal read in its template changes, an <code>async</code> pipe emits, or <code>markForCheck</code> is called explicitly."),
      I("senior", "ما مستقبل Angular بدون zone.js وما أثره؟", "What does zoneless Angular mean and what changes?", "يعتمد الكشف على الإشارات والأحداث بدل تغليف zone.js لكل واجهة غير متزامنة، فيقل الحجم وتتحسن قابلية التنبؤ. يلزم أن تعتمد الحالة على الإشارات أو تستدعي <code>markForCheck</code>.", "Detection relies on signals and events instead of zone.js patching every async API, shrinking size and improving predictability. State must be signal-based or call <code>markForCheck</code>."),
    ],
    refs: [R("best-practices/runtime-performance", "أداء وقت التشغيل", "Runtime performance"), R("guide/zoneless", "Angular بلا zone.js", "Zoneless Angular")],
    quiz: [
      Q("عدّلت خاصية داخل كائن يُمرَّر كمدخل لمكوّن <code>OnPush</code> دون تغيير المرجع. ماذا يحدث؟", "You mutate a property inside an object passed as input to an <code>OnPush</code> component without changing the reference. What happens?",
        [["قد لا يتحدث العرض لأن المرجع لم يتغير", "The view may not update because the reference did not change"], ["يتحدث دائمًا", "It always updates"], ["يرمي Angular خطأ", "Angular throws"], ["يعاد تحميل المكوّن", "The component reloads"]], 0,
        "OnPush يقارن المراجع، لذا استعمل كائنات جديدة أو إشارات.",
        "OnPush compares references, so use new objects or signals."),
    ],
  },
};
