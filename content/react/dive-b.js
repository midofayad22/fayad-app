// Deep-dive layer for the React track, lessons 16-30 (see content/_deep.js). Original explanations; references point to primary documentation.
import { D, Q } from "../_deep.js";

const R = "https://react.dev/";
const esc = (c) => c.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pre = (c) => `<pre><code>${esc(c)}</code></pre>`;
/** Deep card: title pair, then paragraph(ar,en) + shared code + paragraph(ar,en). */
const dp = (ta, te, a1, e1, code, a2, e2) => ({ t: D(ta, te), html: D(`<p>${a1}</p>${pre(code)}<p>${a2}</p>`, `<p>${e1}</p>${pre(code)}<p>${e2}</p>`) });
const I = (lv, qa, qe, aa, ae) => ({ lv, q: D(qa, qe), a: D(`<p>${aa}</p>`, `<p>${ae}</p>`) });
const L = (u, ta, te) => ({ s: "DOCS", u: u.startsWith("http") ? u : R + u, t: D(ta, te) });


export const DEEP = {
  "react-16": {
    deep: [
      dp(`Context وإعادة العرض: هوية قيمة الـ Provider`, `Context and re-renders: the identity of the Provider value`,
        `تسمح <code>useContext</code> بقراءة قيمة من أقرب Provider فوق المكون دون تمريرها عبر كل مستوى. لكن React تقارن قيمة الـ Provider بين عرضين بـ <code>Object.is</code>: إن تغيرت الهوية أُعيد عرض <strong>كل</strong> مستهلك لهذا السياق. كتابة كائن حرفي مباشرة في <code>value</code> يصنع هوية جديدة عند كل عرض للأب، فيُعاد عرض المستهلكين حتى لو لم تتغير البيانات.`,
        `<code>useContext</code> reads a value from the nearest Provider above without passing it through every level. But React compares the Provider value between renders with <code>Object.is</code>: if the identity changes, <strong>every</strong> consumer of that context re-renders. Writing an object literal straight into <code>value</code> creates a new identity on each parent render, so consumers re-render even though the data did not change.`,
        `const ThemeCtx = createContext("light");

function App() {
  const [user, setUser] = useState(null);
  // stable identity unless user changes
  const value = useMemo(() => ({ user, setUser }), [user]);
  return (
    <AuthCtx.Provider value={value}>
      <Layout />
    </AuthCtx.Provider>
  );
}`,
        `القيمة الافتراضية في <code>createContext</code> لا تُستخدم إلا حين لا يوجد Provider فوق المكون. وإذا كانت بياناتك تتغير بمعدلات مختلفة فافصلها إلى أكثر من سياق (مثلًا بيانات المستخدم في سياق ودوال التحديث في آخر).`,
        `The default passed to <code>createContext</code> is used only when no Provider sits above the component. If your data changes at different rates, split it into several contexts (for example user data in one and update functions in another).`),
    ],
    interview: [
      I("junior", `ما المشكلة التي تحلها Context؟`, `What problem does Context solve?`,
        `تحل مشكلة تمرير الـ props عبر مستويات وسيطة لا تستخدمها (prop drilling). يضع الأب قيمة في Provider ويقرؤها أي حفيد مباشرة بـ useContext.`,
        `It solves prop drilling: passing props through intermediate levels that do not use them. A parent puts a value in a Provider and any descendant reads it directly with useContext.`),
      I("junior", `ماذا يحدث إذا استخدمت useContext بلا Provider؟`, `What happens if you call useContext without a Provider?`,
        `تحصل على القيمة الافتراضية الممررة إلى createContext. لا يُرمى خطأ تلقائيًا، لذلك يكتب كثيرون hook مخصصًا يتحقق من null ويرمي خطأ واضحًا.`,
        `You get the default value given to createContext. No error is thrown automatically, which is why many people write a custom hook that checks for null and throws a clear error.`),
      I("mid", `لماذا يُعاد عرض المستهلكين رغم أن بيانات السياق لم تتغير؟`, `Why do consumers re-render even though the context data did not change?`,
        `لأن الأب أعاد العرض وأنشأ كائنًا جديدًا في value، فاختلفت الهوية بحسب Object.is. الحل تثبيت القيمة بـ useMemo أو إبقاؤها في state، أو تقسيم السياق.`,
        `Because the parent re-rendered and built a new object in value, so the identity differs under Object.is. Fix it by memoizing the value with useMemo, keeping it in state, or splitting the context.`),
      I("senior", `متى لا تكون Context الخيار الصحيح؟`, `When is Context not the right choice?`,
        `عندما تتغير القيمة بسرعة وتستهلكها مكونات كثيرة، إذ لا توجد قراءة جزئية (selector) فيها فيُعاد عرض الجميع. هنا يناسب مخزن خارجي مع useSyncExternalStore أو مكتبة تدعم الاشتراك الانتقائي. وهي مناسبة للقيم النادرة التغير كالثيم واللغة والمستخدم الحالي.`,
        `When the value changes fast and many components consume it, because Context has no selector-style partial reads so everyone re-renders. An external store with useSyncExternalStore, or a library with selective subscriptions, fits better. Context suits rarely changing values such as theme, locale and the current user.`),
    ],
    refs: [L(`learn/passing-data-deeply-with-context`, `تمرير البيانات بعمق باستخدام Context`, `Passing Data Deeply with Context`), L(`reference/react/useContext`, `مرجع useContext`, `useContext reference`)],
    quiz: [
      Q(`Provider يضع <code>value={{ a, b }}</code> مباشرة، والأب يعيد العرض بسبب حالة أخرى لا علاقة لها بالسياق. ماذا يحدث للمستهلكين؟`, `A Provider uses <code>value={{ a, b }}</code> inline, and the parent re-renders because of unrelated state. What happens to the consumers?`,
        [[`يُعاد عرضهم لأن الكائن الجديد له هوية مختلفة`, `They re-render because the new object has a different identity`], [`لا يُعاد عرضهم لأن محتوى a وb لم يتغير`, `They do not re-render because a and b did not change`], [`يُعاد عرضهم فقط إذا استخدموا a`, `They re-render only if they use a`], [`يرمي React خطأ تحذيريًا ويتجاهل التحديث`, `React throws a warning and ignores the update`]], 0,
        `المقارنة بـ Object.is على الكائن نفسه لا على محتواه، ولا يوجد تتبع لأي حقل يقرؤه المستهلك.`,
        `The comparison uses Object.is on the object itself, not its contents, and React does not track which field a consumer reads.`),
    ],
  },

  "react-17": {
    deep: [
      dp(`Custom Hooks تشارك المنطق لا الحالة`, `Custom Hooks share logic, not state`,
        `الـ Hook المخصص دالة تبدأ باسم <code>use</code> وتستدعي hooks أخرى. أهم ما يُساء فهمه أنه يشارك <strong>المنطق</strong> وليس <strong>الحالة</strong>: كل استدعاء لـ hook داخل مكون يحصل على state مستقلة خاصة به. لذلك مكونان يستخدمان <code>useToggle</code> لا يتأثر أحدهما بالآخر. وللمشاركة الفعلية للقيمة تحتاج رفع الحالة أو Context أو مخزنًا خارجيًا.`,
        `A custom Hook is a function whose name starts with <code>use</code> and which calls other hooks. The most misunderstood point is that it shares <strong>logic</strong>, not <strong>state</strong>: every call inside a component gets its own independent state. Two components using <code>useToggle</code> never affect each other. To really share a value you need lifted state, Context or an external store.`,
        `function useToggle(initial = false) {
  const [on, setOn] = useState(initial);
  const toggle = useCallback(() => setOn((v) => !v), []);
  return [on, toggle];
}

// each call owns separate state
const [a, toggleA] = useToggle();
const [b, toggleB] = useToggle();`,
        `البادئة <code>use</code> ليست زينة: هي ما يسمح لأدوات الفحص (linter) بتطبيق قواعد الـ Hooks على الدالة، ولا يُستدعى الـ hook داخل شرط أو حلقة أو دالة عادية.`,
        `The <code>use</code> prefix is not decoration: it lets the linter apply the Rules of Hooks to the function, and a hook must never be called inside a condition, loop or regular function.`),
    ],
    interview: [
      I("junior", `ما هو الـ Custom Hook ولماذا ننشئه؟`, `What is a custom Hook and why create one?`,
        `دالة تبدأ بـ use وتجمع منطقًا متكررًا يعتمد على hooks (مثل جلب بيانات أو تتبع حجم النافذة) لتعيد استخدامه في عدة مكونات بدل تكراره.`,
        `A function starting with use that bundles repeated hook-based logic (like data fetching or tracking window size) so several components can reuse it instead of duplicating it.`),
      I("junior", `هل يشارك Hook مخصص الحالة بين المكونات التي تستدعيه؟`, `Does a custom Hook share state between components that call it?`,
        `لا. كل استدعاء ينشئ state مستقلة. المشاركة تتطلب رفع الحالة أو Context أو مخزنًا خارجيًا.`,
        `No. Each call creates independent state. Sharing needs lifted state, Context or an external store.`),
      I("mid", `ما الفرق بين Custom Hook ودالة مساعدة عادية؟`, `How is a custom Hook different from a regular helper function?`,
        `الدالة العادية لا تستدعي hooks. الـ hook المخصص يستدعيها، فيجب أن يُستدعى فقط في المستوى الأعلى من مكون أو hook آخر وبالترتيب نفسه في كل عرض، ويتبع قواعد الـ Hooks.`,
        `A regular helper cannot call hooks. A custom Hook does, so it must be called only at the top level of a component or another hook, in the same order on every render, and it follows the Rules of Hooks.`),
      I("senior", `كيف تصمم واجهة Hook مخصص قابلة لإعادة الاستخدام؟`, `How do you design the API of a reusable custom Hook?`,
        `اجعله يعبّر عن الغرض (useOnlineStatus) لا عن دورة الحياة (useMount)، وأعد قيمًا بسيطة أو كائنًا مسمى، وثبّت هوية الدوال المعادة عند اللزوم، ونظّف الاشتراكات في الـ effect، وتجنب الاعتماد على قيم غير مستقرة كالدوال المنشأة في كل عرض دون تثبيتها.`,
        `Make it express a purpose (useOnlineStatus) rather than a lifecycle (useMount), return simple values or a named object, keep returned function identities stable where needed, clean up subscriptions in the effect, and avoid depending on unstable values such as functions recreated each render without stabilizing them.`),
    ],
    refs: [L(`learn/reusing-logic-with-custom-hooks`, `إعادة استخدام المنطق بـ Custom Hooks`, `Reusing Logic with Custom Hooks`), L(`reference/rules/rules-of-hooks`, `قواعد الـ Hooks`, `Rules of Hooks`)],
    quiz: [
      Q(`مكونان يستدعي كل منهما <code>useCounter()</code> الذي يخزن العدّاد بـ useState. المستخدم يضغط زيادة في الأول. ماذا يحدث للثاني؟`, `Two components each call <code>useCounter()</code>, which stores the count with useState. The user clicks increment in the first. What happens in the second?`,
        [[`لا يتغير لأن لكل استدعاء حالة مستقلة`, `Nothing changes because each call has independent state`], [`يزداد أيضًا لأن الـ hook نفسه`, `It also increments because it is the same hook`], [`يُعاد عرضه فقط ثم يعود للصفر`, `It re-renders and then resets to zero`], [`يرمي React خطأ لأن الـ hook استُدعي مرتين`, `React throws because the hook was called twice`]], 0,
        `الـ hooks تخزن حالتها في المكون المستدعي، لا في تعريف الدالة.`,
        `Hooks store their state in the calling component, not in the function definition.`),
    ],
  },

  "react-18": {
    deep: [
      dp(`React Router: التنقل من جهة العميل والمعاملات`, `React Router: client-side navigation and params`,
        `يطابق الـ Router المسار الحالي مع شجرة مسارات متداخلة ويعرض المكونات المطابقة، ويظهر المسار الابن داخل الأب عبر <code>Outlet</code>. المكون <code>Link</code> يغيّر العنوان باستخدام History API دون إعادة تحميل الصفحة، بخلاف <code>a</code> العادية التي تطلب مستندًا جديدًا. وقيم <code>useParams</code> دائمًا <strong>نصوص</strong>، فيجب تحويل المعرّف الرقمي صراحة قبل استخدامه.`,
        `The router matches the current URL against a tree of nested routes and renders the matching components, with a child route appearing inside its parent through <code>Outlet</code>. <code>Link</code> changes the URL using the History API without a page reload, unlike a plain <code>a</code> which requests a new document. Values from <code>useParams</code> are always <strong>strings</strong>, so convert a numeric id explicitly before using it.`,
        `const router = createBrowserRouter([
  { path: "/", element: <Layout />, children: [
    { index: true, element: <Home /> },
    { path: "users/:id", element: <User /> },
  ]},
]);

function User() {
  const { id } = useParams();     // "42", a string
  const userId = Number(id);
  return <h1>User {userId}</h1>;
}`,
        `عند النشر على استضافة ثابتة يجب توجيه كل المسارات إلى <code>index.html</code> وإلا أعطى تحديث الصفحة على مسار داخلي خطأ 404 من الخادم.`,
        `When deploying to static hosting, all paths must fall back to <code>index.html</code>, otherwise refreshing on an inner route gives a server 404.`),
    ],
    interview: [
      I("junior", `ما الفرق بين Link وعنصر a؟`, `What is the difference between Link and an a element?`,
        `Link يتنقل داخل التطبيق دون إعادة تحميل كاملة فتبقى الحالة وتكون الاستجابة أسرع، أما a العادية فتطلب صفحة جديدة من الخادم.`,
        `Link navigates inside the app without a full reload, so state survives and it feels faster, while a plain a requests a new page from the server.`),
      I("junior", `كيف تقرأ معاملًا من المسار مثل users/:id؟`, `How do you read a path parameter like users/:id?`,
        `باستدعاء useParams داخل المكون المطابق، وتذكر أن القيمة نص.`,
        `Call useParams inside the matched component, and remember the value is a string.`),
      I("mid", `ما دور Outlet والمسارات المتداخلة؟`, `What do Outlet and nested routes do?`,
        `تسمح بتخطيط مشترك (شريط علوي وقائمة) يبقى ثابتًا بينما يتبدل المحتوى الابن في موضع Outlet، وتعكس بنية الـ URL بنية الواجهة.`,
        `They let a shared layout (header and sidebar) stay mounted while the child content swaps at the Outlet position, so the URL structure mirrors the UI structure.`),
      I("senior", `كيف تحمي مسارًا يتطلب تسجيل دخول وما حدود ذلك؟`, `How do you protect a route that requires login, and what are the limits?`,
        `تلف المسار بمكون يتحقق من حالة المصادقة ويعيد Navigate إلى صفحة الدخول (مع حفظ الوجهة الأصلية)، أو تفعل ذلك في loader. لكنه حماية للواجهة فقط: الكود يصل المتصفح، لذلك يجب أن يتحقق الخادم من الصلاحيات في كل طلب API.`,
        `Wrap the route in a component that checks auth state and returns Navigate to the login page (remembering the original destination), or do it in a loader. This only protects the UI: the code still reaches the browser, so the server must verify permissions on every API request.`),
    ],
    refs: [L(`https://reactrouter.com/start/data/routing`, `التوجيه في React Router`, `Routing in React Router`), L(`https://reactrouter.com/api/hooks/useParams`, `مرجع useParams`, `useParams reference`)],
    quiz: [
      Q(`المسار <code>users/:id</code> والرابط <code>/users/7</code>. ما نتيجة <code>id === 7</code> داخل المكون بعد <code>const { id } = useParams()</code>؟`, `The route is <code>users/:id</code> and the URL is <code>/users/7</code>. Is <code>id === 7</code> true inside the component after <code>const { id } = useParams()</code>?`,
        [[`false لأن id نص "7"`, `false because id is the string "7"`], [`true لأن Router يحول الأرقام تلقائيًا`, `true because the router converts numbers automatically`], [`يرمي خطأ لأن id غير معرّف`, `It throws because id is undefined`], [`true فقط في الوضع الصارم`, `true only in Strict Mode`]], 0,
        `معاملات المسار تُقرأ من الـ URL كنصوص دائمًا؛ استخدم Number(id) عند الحاجة.`,
        `Path params come from the URL and are always strings; use Number(id) when needed.`),
    ],
  },

  "react-19": {
    deep: [
      dp(`جلب البيانات في Effect: التنظيف وسباق الطلبات`, `Fetching in an Effect: cleanup and request races`,
        `<code>fetch</code> لا يرفض الوعد عند أخطاء HTTP مثل 404 و500، بل عند أعطال الشبكة فقط، لذلك افحص <code>res.ok</code> بنفسك. ومشكلة أخرى هي سباق الطلبات: إن تغير الـ prop بسرعة فقد يصل رد قديم بعد رد أحدث فيكتب فوقه. الحل أن تُلغي الطلب في دالة التنظيف باستخدام <code>AbortController</code> أو تتجاهل نتيجته بمتغير. وفي التطوير تشغّل <strong>Strict Mode</strong> الـ effect مرتين ليكشف غياب التنظيف.`,
        `<code>fetch</code> does not reject on HTTP errors such as 404 and 500, only on network failures, so check <code>res.ok</code> yourself. Another problem is the request race: if a prop changes quickly, an old response can arrive after a newer one and overwrite it. The fix is to cancel in the cleanup function with <code>AbortController</code> or to ignore the result with a flag. In development <strong>Strict Mode</strong> runs the effect twice to expose missing cleanup.`,
        `useEffect(() => {
  const ctrl = new AbortController();
  fetch("/api/users/" + id, { signal: ctrl.signal })
    .then((res) => {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    })
    .then(setUser)
    .catch((e) => { if (e.name !== "AbortError") setError(e); });
  return () => ctrl.abort();
}, [id]);`,
        `إلغاء الطلب يرمي <code>AbortError</code> يجب ألا تعامله كخطأ حقيقي. وفي تطبيقات الإنتاج تخفف مكتبات مثل TanStack Query أو أطر العمل هذا العبء عبر التخزين المؤقت وإزالة التكرار.`,
        `Aborting throws an <code>AbortError</code> that you must not treat as a real failure. In production apps, libraries such as TanStack Query or frameworks reduce this burden with caching and de-duplication.`),
    ],
    interview: [
      I("junior", `أين نضع طلب API في مكون React؟`, `Where do you put an API request in a React component?`,
        `لجلب بيانات عند ظهور المكون نستخدم useEffect بمصفوفة اعتماديات مناسبة، أما الطلب الناتج عن فعل المستخدم كإرسال نموذج فمكانه معالج الحدث مباشرة.`,
        `To load data when a component appears you use useEffect with a proper dependency array, while a request caused by a user action such as a form submit belongs directly in the event handler.`),
      I("junior", `هل يرمي fetch خطأً عند استجابة 404؟`, `Does fetch throw on a 404 response?`,
        `لا. يكتمل الوعد بنجاح مع res.ok مساوية false. يجب فحصها يدويًا ورمي خطأ.`,
        `No. The promise resolves with res.ok equal to false. You must check it manually and throw.`),
      I("mid", `ما هو سباق الطلبات وكيف تمنعه؟`, `What is a request race and how do you prevent it?`,
        `ردان لطلبين متتاليين قد يصلان بترتيب معكوس فتظهر بيانات قديمة. تمنعه بإلغاء الطلب السابق في cleanup عبر AbortController أو بعلامة ignore تتجاهل النتيجة المتأخرة.`,
        `Two consecutive requests can respond in reverse order and show stale data. Prevent it by aborting the previous request in cleanup with AbortController, or with an ignore flag that discards the late result.`),
      I("senior", `لماذا لا يكفي useEffect للجلب في تطبيق كبير وما البدائل؟`, `Why is useEffect alone not enough for fetching in a large app, and what are the alternatives?`,
        `لا يوفر تخزينًا مؤقتًا ولا مشاركة الطلبات المتطابقة ولا إعادة المحاولة ولا تحديثًا في الخلفية، وقد يسبب شلالات طلبات (waterfalls) لأنه يبدأ بعد العرض. البدائل مكتبات بيانات الخادم (TanStack Query، SWR) أو الجلب في loaders وأطر العمل قبل العرض.`,
        `It gives no caching, no sharing of identical requests, no retries and no background refresh, and it can cause request waterfalls because it starts after render. Alternatives are server-state libraries (TanStack Query, SWR) or fetching in router loaders and frameworks before render.`),
    ],
    refs: [L(`learn/synchronizing-with-effects`, `مزامنة المكونات مع Effects`, `Synchronizing with Effects`), L(`https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch`, `استخدام Fetch على MDN`, `Using Fetch on MDN`)],
    quiz: [
      Q(`الخادم يعيد 500 وكودك <code>fetch(url).then(r =&gt; r.json()).catch(showError)</code>. ما السلوك المحتمل؟`, `The server returns 500 and your code is <code>fetch(url).then(r =&gt; r.json()).catch(showError)</code>. What is the likely behavior?`,
        [[`لا يُستدعى catch بسبب 500 نفسها، وقد يفشل json() فقط إن لم يكن الجسم JSON`, `catch is not called because of the 500 itself; only json() may fail if the body is not JSON`], [`يُستدعى catch دائمًا عند أي رمز غير 200`, `catch is always called for any non-200 status`], [`يعيد fetch قيمة null`, `fetch returns null`], [`يعيد React المحاولة تلقائيًا`, `React retries automatically`]], 0,
        `fetch يرفض فقط عند فشل الشبكة، لذا افحص res.ok ثم ارم خطأً قبل قراءة الجسم.`,
        `fetch rejects only on network failure, so check res.ok and throw before reading the body.`),
    ],
  },

  "react-20": {
    deep: [
      dp(`حالات التحميل والخطأ: آلة حالات وحدود الأخطاء`, `Loading and error states: a status machine and error boundaries`,
        `بدل ثلاثة متغيرات منطقية قد تتناقض (<code>loading</code> و<code>error</code> و<code>data</code>) استخدم متغير حالة واحدًا بقيم محددة مثل idle وloading وsuccess وerror، فيستحيل أن تكون الواجهة في تحميل ونجاح معًا. وللأخطاء أثناء العرض استخدم <strong>Error Boundary</strong>، لكنه لا يلتقط أخطاء معالجات الأحداث ولا الكود غير المتزامن ولا الأخطاء داخل الحد نفسه، فتلك تعالجها بـ <code>try/catch</code> وحالتك.`,
        `Instead of three booleans that can contradict each other (<code>loading</code>, <code>error</code>, <code>data</code>) use one status variable with fixed values such as idle, loading, success and error, so the UI cannot be loading and successful at once. For errors thrown during rendering use an <strong>Error Boundary</strong>, but it does not catch errors in event handlers, asynchronous code or in the boundary itself, which you handle with <code>try/catch</code> and your own state.`,
        `const [state, setState] = useState({ status: "idle" });

// transitions: idle -> loading -> success | error
setState({ status: "loading" });
setState({ status: "success", data });
setState({ status: "error", error });

if (state.status === "loading") return <Spinner />;
if (state.status === "error") return <ErrorMsg e={state.error} />;`,
        `لا تنسَ حالة رابعة: القائمة الفارغة. نجاح الطلب مع صفر عناصر يحتاج رسالة مستقلة، وإلا ظنّ المستخدم أن الصفحة معطلة.`,
        `Do not forget a fourth state: the empty list. A successful request with zero items needs its own message, otherwise the user thinks the page is broken.`),
    ],
    interview: [
      I("junior", `ما الحالات التي يجب أن تعرضها لطلب بيانات؟`, `Which states should you show for a data request?`,
        `التحميل، والنجاح، والخطأ مع إمكانية إعادة المحاولة، والحالة الفارغة. إهمال أي منها يترك المستخدم في صفحة بيضاء أو غامضة.`,
        `Loading, success, error with a way to retry, and empty. Skipping any of them leaves the user on a blank or confusing page.`),
      I("junior", `لماذا لا تكفي متغيرات loading وerror منفصلة؟`, `Why are separate loading and error variables not enough?`,
        `لأنها قد تصل لتركيبات مستحيلة (loading وerror معًا) إذا نسيت تصفير إحداها. حالة واحدة بقيم محددة تجعل التركيبات الممكنة محصورة.`,
        `Because they can reach impossible combinations (loading and error together) if you forget to reset one. A single status with fixed values limits the combinations.`),
      I("mid", `ماذا يلتقط Error Boundary وماذا لا يلتقط؟`, `What does an Error Boundary catch and what does it not?`,
        `يلتقط الأخطاء أثناء العرض ودوال دورة الحياة في شجرته الفرعية ويعرض بديلًا. لا يلتقط أخطاء معالجات الأحداث ولا setTimeout ولا الوعود المرفوضة ولا العرض من جهة الخادم.`,
        `It catches errors thrown during rendering and lifecycle methods in its subtree and shows a fallback. It does not catch errors in event handlers, setTimeout, rejected promises or server-side rendering.`),
      I("senior", `أين تضع حدود الأخطاء في تطبيق حقيقي؟`, `Where do you place error boundaries in a real app?`,
        `على مستوى ثلاثة: حد عام يمنع انهيار التطبيق كله، وحد لكل مسار أو منطقة كبيرة، وحد حول أجزاء مستقلة قد تفشل (ودجت خارجي). يوفر كل حد زر إعادة المحاولة (reset) ويسجل الخطأ في خدمة مراقبة، ويتحدد النطاق بحسب ما يمكن للمستخدم متابعته بعد الفشل.`,
        `At three levels: a global one that keeps the whole app from crashing, one per route or large region, and one around independent parts that may fail (a third-party widget). Each provides a reset or retry button and logs to a monitoring service, and the scope follows what the user can still do after the failure.`),
    ],
    refs: [L(`reference/react/Component`, `مرجع Component وحدود الأخطاء`, `Component reference and error boundaries`), L(`reference/react/Suspense`, `مرجع Suspense`, `Suspense reference`)],
    quiz: [
      Q(`داخل معالج <code>onClick</code> يُرمى خطأ. المكون محاط بـ Error Boundary. ماذا يحدث؟`, `An error is thrown inside an <code>onClick</code> handler. The component is wrapped in an Error Boundary. What happens?`,
        [[`لا يلتقطه الحد؛ يجب استخدام try/catch في المعالج`, `The boundary does not catch it; use try/catch in the handler`], [`يعرض الحد واجهته البديلة`, `The boundary shows its fallback UI`], [`يعيد React العرض تلقائيًا`, `React re-renders automatically`], [`يلتقطه الحد فقط في الإنتاج`, `The boundary catches it only in production`]], 0,
        `المعالجات لا تجري أثناء العرض، لذا تخرج عن نطاق Error Boundary.`,
        `Handlers do not run during rendering, so they fall outside an Error Boundary.`),
    ],
  },

  "react-21": {
    deep: [
      dp(`الأداء يبدأ بالقياس ثم تضييق نطاق الحالة`, `Performance starts with measuring, then narrowing state`,
        `قبل أي تحسين قِس باستخدام <strong>React DevTools Profiler</strong> وفي نسخة الإنتاج، لأن نسخة التطوير أبطأ بشكل ملحوظ. أكثر الحلول فعالية غالبًا تغيير البنية: <strong>انقل الحالة</strong> إلى أدنى مكون يحتاجها، أو مرّر الجزء الثابت كـ <code>children</code> فلا يُعاد إنشاؤه عندما تتغير حالة الغلاف. وبعد ذلك فقط تفكّر في <code>memo</code>، ثم virtualization للقوائم الضخمة والتحميل الكسول للمسارات الثقيلة.`,
        `Before any optimization, measure with the <strong>React DevTools Profiler</strong> in a production build, because development is noticeably slower. The most effective fixes are often structural: <strong>move state down</strong> to the lowest component that needs it, or pass the static part as <code>children</code> so it is not recreated when the wrapper's state changes. Only then think about <code>memo</code>, followed by virtualization for huge lists and lazy loading for heavy routes.`,
        `function Tracker({ children }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  return (
    <div onPointerMove={(e) => setPos({ x: e.clientX, y: e.clientY })}>
      <Dot pos={pos} />
      {children}   {/* same element identity: not re-rendered */}
    </div>
  );
}`,
        `يعمل نمط <code>children</code> لأن العناصر المُمرَّرة أُنشئت في الأب الذي لم يُعد العرض، فتبقى هويتها كما هي ويتخطاها React.`,
        `The <code>children</code> pattern works because the passed elements were created in a parent that did not re-render, so their identity is unchanged and React skips them.`),
    ],
    interview: [
      I("junior", `ما الذي يسبب إعادة عرض مكون؟`, `What causes a component to re-render?`,
        `تغير حالته، أو إعادة عرض أبيه، أو تغير سياق يستهلكه. تغير props نفسه ليس سببًا مستقلًا: الأب هو الذي أعاد العرض فمرّر props جديدة.`,
        `A change to its own state, a re-render of its parent, or a change in a context it consumes. A props change is not an independent cause: the parent re-rendered and passed new props.`),
      I("junior", `هل إعادة العرض دائمًا مشكلة؟`, `Is a re-render always a problem?`,
        `لا. إعادة العرض رخيصة غالبًا. المشكلة تكون حين يكون العرض ثقيلًا أو متكررًا بشدة وتلاحظ بطءًا فعليًا عند القياس.`,
        `No. Re-rendering is usually cheap. It is a problem only when the render is heavy or extremely frequent and you measure real slowness.`),
      I("mid", `ما الخطوات التي تتبعها عند شكوى المستخدمين من بطء واجهة؟`, `What steps do you follow when users complain a UI is slow?`,
        `أعيد إنتاج المشكلة في نسخة إنتاج، وأسجل في Profiler لأجد المكونات الأغلى، وأسأل لماذا أُعيد عرضها، ثم أصلح بالترتيب: تضييق الحالة، تخفيف الحساب، ثم memo، وأخيرًا virtualization أو تقسيم الكود. وأقيس مجددًا للتأكد.`,
        `I reproduce it in a production build, record in the Profiler to find the costliest components, ask why they re-rendered, then fix in order: narrow state, reduce the work, then memo, and finally virtualization or code splitting. Then I measure again to confirm.`),
      I("senior", `كيف تعالج قائمة من عشرة آلاف عنصر؟`, `How do you handle a list of ten thousand items?`,
        `بالـ virtualization (windowing) عبر مكتبة مثل react-window أو TanStack Virtual فتُنشأ عناصر DOM للمنطقة المرئية فقط، مع تقسيم البيانات في الخادم (pagination أو مسح لا نهائي) عند الإمكان، ومفاتيح مستقرة، وتثبيت ارتفاع الصف لتسهيل الحساب.`,
        `With virtualization (windowing) using a library such as react-window or TanStack Virtual so DOM nodes exist only for the visible region, plus server-side pagination or infinite scroll where possible, stable keys, and a fixed row height to simplify calculation.`),
    ],
    refs: [L(`reference/react/Profiler`, `مرجع Profiler`, `Profiler reference`), L(`reference/react/lazy`, `مرجع lazy للتحميل الكسول`, `lazy reference for code splitting`)],
    quiz: [
      Q(`مكون ثقيل يظهر أسفل حقل بحث، وكل ضغطة مفتاح تحدّث state في مكون الصفحة فيتباطأ الحقل. ما أول حل بنيوي مناسب؟`, `A heavy component sits below a search input, and each keystroke updates state in the page component so typing lags. What is the best first structural fix?`,
        [[`نقل حالة الحقل إلى مكون صغير خاص به`, `Move the input state into its own small component`], [`إضافة setTimeout حول كل setState`, `Wrap each setState in setTimeout`], [`استبدال useState بمتغير عادي`, `Replace useState with a plain variable`], [`نسخ المكون الثقيل إلى ملف آخر`, `Copy the heavy component into another file`]], 0,
        `تضييق نطاق الحالة يمنع إعادة عرض الشجرة الثقيلة أصلًا دون ذاكرة مؤقتة.`,
        `Narrowing state scope stops the heavy tree from re-rendering in the first place, with no caching needed.`),
    ],
  },

  "react-22": {
    deep: [
      dp(`React.memo: مقارنة سطحية تكسرها الهويات الجديدة`, `React.memo: a shallow comparison broken by new identities`,
        `يغلّف <code>memo</code> المكون فيتخطى React إعادة عرضه إذا كانت كل props مساوية للسابقة بمقارنة <code>Object.is</code> لكل خاصية (مقارنة سطحية). لكن الكائنات والمصفوفات والدوال المكتوبة داخل جسم الأب تُنشأ من جديد عند كل عرض، فتبدو مختلفة دائمًا ويفقد <code>memo</code> أثره. كذلك لا يمنع <code>memo</code> إعادة العرض الناتجة عن <strong>حالة المكون نفسه</strong> أو عن سياق يستهلكه.`,
        `<code>memo</code> wraps a component so React skips re-rendering it when every prop equals the previous one under <code>Object.is</code> per property (a shallow comparison). But objects, arrays and functions written inside the parent body are recreated on each render, so they always look different and <code>memo</code> loses its effect. Also, <code>memo</code> does not stop re-renders caused by the component's <strong>own state</strong> or by a context it consumes.`,
        `const Row = memo(function Row({ item, onSelect }) {
  return <li onClick={() => onSelect(item.id)}>{item.name}</li>;
});

function List({ items }) {
  // stable function identity, otherwise memo(Row) never helps
  const onSelect = useCallback((id) => select(id), []);
  return items.map((i) => <Row key={i.id} item={i} onSelect={onSelect} />);
}`,
        `يقبل <code>memo</code> دالة مقارنة مخصصة كمعامل ثانٍ، لكنها تزيد خطر الأخطاء الصامتة (نسيان prop تتغير) فتُستخدم بحذر وبعد قياس.`,
        `<code>memo</code> accepts a custom comparison function as a second argument, but it raises the risk of silent bugs (forgetting a prop that changes), so use it carefully and after measuring.`),
    ],
    interview: [
      I("junior", `ماذا يفعل React.memo؟`, `What does React.memo do?`,
        `يجعل React تتخطى إعادة عرض المكون عندما تكون props نفسها كما في العرض السابق.`,
        `It makes React skip re-rendering the component when its props are the same as in the previous render.`),
      I("junior", `هل يجب لف كل المكونات بـ memo؟`, `Should you wrap every component in memo?`,
        `لا. المقارنة نفسها لها كلفة، وتفيد فقط حين يكون العرض مكلفًا وprops ثابتة غالبًا. ابدأ بقياس المشكلة.`,
        `No. The comparison itself has a cost and helps only when rendering is expensive and props are mostly stable. Start by measuring the problem.`),
      I("mid", `لماذا لا يعمل memo حتى مع props تبدو متطابقة؟`, `Why does memo not work even when props look identical?`,
        `لأن إحدى props كائن أو مصفوفة أو دالة تُنشأ في كل عرض للأب، فتختلف الهوية. تُثبَّت بـ useMemo أو useCallback، أو تُنقل خارج المكون إن كانت ثابتة فعلًا، أو تُمرَّر قيم أولية بدل الكائن.`,
        `Because one prop is an object, array or function created on each parent render, so its identity differs. Stabilize it with useMemo or useCallback, move it outside the component if it is truly constant, or pass primitives instead of the object.`),
      I("senior", `ما الحالات التي يكون فيها memo غير مجدٍ رغم ثبات props؟`, `In which cases is memo ineffective even with stable props?`,
        `عندما يغيّر المكون state داخلية، أو يستهلك سياقًا يتغير، أو يستقبل children جديدة في كل عرض (لأن JSX المُمرَّر عنصر جديد). كما أن المكون الرخيص قد تكلف مقارنة props فيه أكثر من عرضه.`,
        `When the component updates internal state, consumes a context that changes, or receives fresh children on each render (since passed JSX is a new element). And for a cheap component the props comparison can cost more than rendering it.`),
    ],
    refs: [L(`reference/react/memo`, `مرجع memo`, `memo reference`), L(`learn/render-and-commit`, `العرض والتثبيت`, `Render and Commit`)],
    quiz: [
      Q(`<code>Child</code> ملفوف بـ memo ويستقبل <code>style={{ color: "red" }}</code> من أبيه الذي يعيد العرض كثيرًا. ما النتيجة؟`, `<code>Child</code> is wrapped in memo and receives <code>style={{ color: "red" }}</code> from its parent, which re-renders often. What is the result?`,
        [[`يُعاد عرضه كل مرة لأن كائن style جديد الهوية`, `It re-renders every time because the style object has a new identity`], [`يتخطى العرض لأن المحتوى متطابق`, `It skips rendering because the content is identical`], [`يرمي React تحذيرًا ويتجاهل memo`, `React warns and ignores memo`], [`يُعاد عرضه فقط أول مرة`, `It re-renders only the first time`]], 0,
        `المقارنة سطحية بـ Object.is، فالكائن الحرفي الجديد يختلف حتى بمحتوى متطابق.`,
        `The comparison is shallow with Object.is, so a fresh object literal differs even with identical content.`),
    ],
  },

  "react-23": {
    deep: [
      dp(`useMemo وuseCallback: تخزين بين العروض لا ضمان دلالي`, `useMemo and useCallback: caching between renders, not a semantic guarantee`,
        `<code>useMemo</code> يخزن نتيجة حساب بين العروض ما دامت الاعتماديات كما هي، و<code>useCallback(fn, deps)</code> يعادل <code>useMemo(() =&gt; fn, deps)</code> لكنه يخزن الدالة نفسها. الفائدة الفعلية في ثلاث حالات: حساب مكلف فعلًا، أو تمرير قيمة إلى مكون ملفوف بـ <code>memo</code>، أو استخدامها اعتمادية في <code>useEffect</code>. وتذكّر أن React قد <strong>تتخلى</strong> عن القيمة المخزنة لأسباب داخلية، لذا لا يجوز أن يعتمد صحة برنامجك عليها.`,
        `<code>useMemo</code> caches a computed result between renders while the dependencies are unchanged, and <code>useCallback(fn, deps)</code> is equivalent to <code>useMemo(() =&gt; fn, deps)</code> but caches the function itself. It pays off in three cases: a genuinely expensive calculation, passing a value to a component wrapped in <code>memo</code>, or using it as a dependency of <code>useEffect</code>. Remember React may <strong>discard</strong> the cached value for internal reasons, so correctness must not depend on it.`,
        `const visible = useMemo(
  () => todos.filter((t) => t.text.includes(query)),
  [todos, query]
);

const onSave = useCallback(
  (draft) => api.save(userId, draft),
  [userId]
);`,
        `أخطر خطأ هو نسيان اعتمادية فتقرأ الدالة قيمة قديمة (stale closure). التزم بقاعدة الـ linter الخاصة بالاعتماديات، ويمكن للـ React Compiler أن يؤتمت هذا التخزين في كثير من الحالات.`,
        `The most dangerous mistake is leaving out a dependency so the function reads a stale value (a stale closure). Follow the linter's dependency rule, and the React Compiler can automate this caching in many cases.`),
    ],
    interview: [
      I("junior", `ما الفرق بين useMemo وuseCallback؟`, `What is the difference between useMemo and useCallback?`,
        `useMemo يخزن قيمة ناتجة عن حساب، وuseCallback يخزن دالة. الثانية اختصار للأولى عند تخزين دوال.`,
        `useMemo caches a computed value, useCallback caches a function. The second is shorthand for the first when caching functions.`),
      I("junior", `ما وظيفة مصفوفة الاعتماديات؟`, `What does the dependency array do?`,
        `تحدد متى تُعاد العملية: إن تغيرت أي قيمة فيها (Object.is) أُعيد الحساب أو أُنشئت دالة جديدة، وإلا استُخدمت المخزنة.`,
        `It decides when to recompute: if any value in it changes (Object.is) the calculation reruns or a new function is created, otherwise the cached one is used.`),
      I("mid", `متى يكون useCallback بلا فائدة؟`, `When is useCallback pointless?`,
        `حين تُمرَّر الدالة إلى مكون غير ملفوف بـ memo ولا تدخل في اعتماديات effect؛ فإعادة العرض ستحدث على أي حال وتكلفة التخزين تضيع.`,
        `When the function goes to a component not wrapped in memo and is not an effect dependency; the re-render happens anyway and the caching cost is wasted.`),
      I("senior", `كيف تتجنب الحاجة إلى هذه الـ hooks أصلًا؟`, `How do you avoid needing these hooks in the first place?`,
        `بنقل الحساب إلى مكان لا يعاد كثيرًا، أو تقليل الحالة إلى أدنى مكون، أو استخدام صيغة التحديث الدالّية setState(prev => ...) لإزالة اعتمادية، أو نقل الدوال غير المعتمدة على المكون خارجه. كما يتولى React Compiler التخزين تلقائيًا في المشاريع التي تفعّله.`,
        `By moving the calculation somewhere that renders less, narrowing state to the lowest component, using the functional update form setState(prev => ...) to drop a dependency, or moving component-independent functions outside it. React Compiler also handles caching automatically in projects that enable it.`),
    ],
    refs: [L(`reference/react/useMemo`, `مرجع useMemo`, `useMemo reference`), L(`reference/react/useCallback`, `مرجع useCallback`, `useCallback reference`)],
    quiz: [
      Q(`<code>useCallback(() =&gt; log(count), [])</code> يُستدعى بعد أن زاد <code>count</code> إلى 5. ماذا يسجّل؟`, `<code>useCallback(() =&gt; log(count), [])</code> is called after <code>count</code> has grown to 5. What does it log?`,
        [[`القيمة القديمة التي التُقطت في العرض الأول`, `The old value captured on the first render`], [`5 لأن React تحدّث الدالة تلقائيًا`, `5 because React updates the function automatically`], [`undefined`, `undefined`], [`يرمي خطأ لأن الاعتماديات ناقصة`, `It throws because dependencies are missing`]], 0,
        `الاعتماديات الفارغة تُبقي الدالة الأولى بقيمة count التي أُغلقت عليها (stale closure).`,
        `Empty dependencies keep the first function with the count value it closed over (a stale closure).`),
    ],
  },

  "react-24": {
    deep: [
      dp(`إدارة الحالة: اختر الأداة بحسب نوع الحالة`, `State management: choose the tool by kind of state`,
        `ليست كل الحالة متشابهة. <strong>حالة محلية</strong> لمكون واحد تكفيها <code>useState</code>؛ وحالة مشتركة بين أخوين ترفعها إلى أقرب أب مشترك؛ ومنطق انتقالات معقد يناسبه <code>useReducer</code>؛ وقيم نادرة التغير تعمّمها Context. أما <strong>بيانات الخادم</strong> فهي نسخة مخزنة مؤقتًا من مصدر بعيد وتحتاج مكتبة مخصصة، ولا تُنسخ يدويًا في مخزن عام. ومن الخطأ تخزين قيمة يمكن اشتقاقها من حالة أخرى.`,
        `Not all state is alike. <strong>Local state</strong> for one component fits <code>useState</code>; state shared between siblings is lifted to the nearest common parent; complex transition logic suits <code>useReducer</code>; and rarely changing values can be shared with Context. <strong>Server data</strong> is a cached copy of a remote source and needs a dedicated library rather than being copied by hand into a global store. And it is a mistake to store a value that can be derived from other state.`,
        `function reducer(state, action) {
  switch (action.type) {
    case "added":
      return { ...state, items: [...state.items, action.item] };
    case "removed":
      return { ...state, items: state.items.filter((i) => i.id !== action.id) };
    default:
      throw new Error("unknown action " + action.type);
  }
}
const [state, dispatch] = useReducer(reducer, { items: [] });
const count = state.items.length;   // derived, not stored`,
        `عندما تتسع الحاجة إلى مخزن عام فمكتبات مثل Redux Toolkit وZustand تعطي اشتراكًا انتقائيًا وأدوات تتبع، وهي تعتمد داخليًا على <code>useSyncExternalStore</code>.`,
        `When you do need a global store, libraries such as Redux Toolkit and Zustand give selective subscriptions and debugging tools, and they build internally on <code>useSyncExternalStore</code>.`),
    ],
    interview: [
      I("junior", `ما هو رفع الحالة Lifting State Up؟`, `What is lifting state up?`,
        `نقل الحالة من المكونين الأخوين إلى أبيهما المشترك وتمريرها لهما بـ props مع دوال التحديث، ليبقى مصدر الحقيقة واحدًا.`,
        `Moving state from two sibling components to their common parent and passing it down with props plus update functions, so there is a single source of truth.`),
      I("junior", `متى تستخدم useReducer بدل useState؟`, `When do you use useReducer instead of useState?`,
        `عندما تتعدد القيم المترابطة أو تكثر الأفعال التي تغيرها، فيجمع المخفّض (reducer) المنطق في مكان واحد قابل للاختبار.`,
        `When there are many related values or many actions changing them, since the reducer gathers the logic in one testable place.`),
      I("mid", `ما الفرق بين حالة الواجهة وحالة الخادم؟`, `What is the difference between UI state and server state?`,
        `حالة الواجهة (نافذة مفتوحة، نص حقل) يملكها التطبيق بالكامل. حالة الخادم يملكها طرف بعيد وقد تصبح قديمة، فتحتاج تخزينًا مؤقتًا وإعادة جلب وإبطالًا، وهذا ما توفره TanStack Query وSWR.`,
        `UI state (an open dialog, input text) is fully owned by the app. Server state is owned by a remote party and can go stale, so it needs caching, refetching and invalidation, which TanStack Query and SWR provide.`),
      I("senior", `كيف تقرر إن كنت بحاجة إلى Redux أو Zustand؟`, `How do you decide whether you need Redux or Zustand?`,
        `حين تتشارك مكونات بعيدة حالة كثيرة التحديث، وتحتاج اشتراكًا انتقائيًا لتجنب إعادة العرض الواسعة، أو أدوات تتبع وقابلية اختبار للمنطق خارج المكونات. إن كان حل الرفع أو Context كافيًا مع بيانات الخادم في مكتبة مخصصة فلا داعي لمخزن عام.`,
        `When distant components share frequently updated state, you need selective subscriptions to avoid wide re-renders, or you want debugging tools and testable logic outside components. If lifting or Context is enough and server data lives in a dedicated library, a global store is unnecessary.`),
    ],
    refs: [L(`learn/choosing-the-state-structure`, `اختيار بنية الحالة`, `Choosing the State Structure`), L(`learn/scaling-up-with-reducer-and-context`, `التوسع باستخدام Reducer وContext`, `Scaling Up with Reducer and Context`)],
    quiz: [
      Q(`تخزن في state مصفوفة <code>items</code> وأيضًا <code>total</code> المحسوب منها وتحدّثهما يدويًا. ما المشكلة الأساسية؟`, `You store an <code>items</code> array and also a <code>total</code> computed from it in state, updating both by hand. What is the core problem?`,
        [[`قد يختلان إن نسيت تحديث أحدهما؛ الأفضل اشتقاق total أثناء العرض`, `They can drift apart if you forget to update one; derive total during render instead`], [`useState لا يقبل أكثر من قيمة`, `useState accepts only one value`], [`الحساب أثناء العرض ممنوع في React`, `Computing during render is forbidden in React`], [`المصفوفات لا تُخزن في state`, `Arrays cannot be stored in state`]], 0,
        `القيمة المشتقة تُحسب من مصدر واحد فتبقى متسقة دائمًا ولا تحتاج مزامنة.`,
        `A derived value computed from one source is always consistent and needs no synchronization.`),
    ],
  },

  "react-25": {
    deep: [
      dp(`معمارية React: فصل العرض عن المنطق والبيانات`, `React architecture: separating view, logic and data`,
        `هدف المعمارية أن يعرف كل جزء مسؤوليته: مكونات <strong>عرض</strong> تستقبل props وتعيد JSX، و<strong>hooks</strong> تجمع منطق الحالة والتأثيرات، وطبقة <strong>بيانات</strong> (دوال API) لا تعرف شيئًا عن React. بذلك يمكنك تغيير مصدر البيانات أو اختبار المنطق دون لمس الواجهة. ويجب أن يسير الاعتماد باتجاه واحد (الواجهة تعتمد على المنطق، والمنطق على البيانات) وألا تستورد طبقة سفلى من طبقة أعلى.`,
        `The goal of architecture is for each part to know its responsibility: <strong>view</strong> components take props and return JSX, <strong>hooks</strong> gather state and effect logic, and a <strong>data</strong> layer (API functions) knows nothing about React. That lets you change the data source or test the logic without touching the UI. Dependencies should run one way (UI depends on logic, logic on data) and a lower layer must never import from a higher one.`,
        `// api/users.js  (no React)
export const getUser = (id) => fetch("/api/users/" + id).then((r) => r.json());

// hooks/useUser.js  (logic)
export function useUser(id) { /* state + effect calling getUser */ }

// components/UserCard.jsx  (view)
export function UserCard({ user }) { return <h2>{user.name}</h2>; }`,
        `لا تبالغ في التقسيم المبكر: ابدأ ببنية بسيطة وافصل عندما يظهر ألم حقيقي (تكرار، صعوبة اختبار)، فالتجريد قبل الحاجة يزيد التعقيد.`,
        `Do not over-split early: start simple and separate when real pain appears (duplication, hard-to-test code), because abstraction before the need adds complexity.`),
    ],
    interview: [
      I("junior", `لماذا نقسم التطبيق إلى مكونات صغيرة؟`, `Why split an app into small components?`,
        `لتسهل القراءة وإعادة الاستخدام والاختبار، ولأن كل مكون يتحمل مسؤولية واحدة واضحة.`,
        `For readability, reuse and testing, and because each component carries one clear responsibility.`),
      I("junior", `ما الفرق بين مكون عرض ومكون يحمل منطقًا؟`, `What is the difference between a presentational component and one holding logic?`,
        `مكون العرض يعتمد على props فقط ويرسم الواجهة، بينما الآخر يدير الحالة والجلب. اليوم يُستخرج المنطق غالبًا إلى hooks مخصصة بدل مكونات حاوية.`,
        `A presentational component depends only on props and draws the UI, while the other manages state and fetching. Today logic is usually extracted into custom hooks instead of container components.`),
      I("mid", `أين تضع الحالة المشتركة في بنية التطبيق؟`, `Where do you put shared state in the app structure?`,
        `في أدنى أب مشترك للمكونات التي تحتاجها. وإن كانت عامة (مستخدم، لغة) ففي Context أو مخزن على مستوى التطبيق. تجنب جعل كل شيء عامًا لأن ذلك يوسع إعادة العرض ويصعّب التتبع.`,
        `In the lowest common parent of the components that need it. If it is app-wide (user, language), in Context or an app-level store. Avoid making everything global because that widens re-rendering and makes tracing harder.`),
      I("senior", `كيف تحافظ على قابلية الصيانة عندما يكبر المشروع؟`, `How do you keep the project maintainable as it grows?`,
        `بتنظيم الكود حول الميزات، وفرض اتجاه الاعتماد (قاعدة lint تمنع الاستيراد العكسي بين الطبقات)، وعقود واضحة بين الطبقات (أنواع TypeScript للاستجابات)، واختبارات على المنطق والتكامل، ومراجعات تمنع تسرب منطق الأعمال إلى مكونات العرض.`,
        `By organizing code around features, enforcing dependency direction (a lint rule forbidding reverse imports between layers), clear contracts between layers (TypeScript types for responses), tests on logic and integration, and reviews that stop business logic leaking into view components.`),
    ],
    refs: [L(`learn/thinking-in-react`, `التفكير بطريقة React`, `Thinking in React`), L(`learn/sharing-state-between-components`, `مشاركة الحالة بين المكونات`, `Sharing State Between Components`)],
    quiz: [
      Q(`ملف <code>api/users.js</code> يستورد <code>useAuth</code> من مجلد hooks ليقرأ التوكن. ما العيب المعماري؟`, `The file <code>api/users.js</code> imports <code>useAuth</code> from the hooks folder to read the token. What is the architectural flaw?`,
        [[`طبقة البيانات صارت تعتمد على طبقة أعلى وعلى React، فلم يعد اختبارها أو إعادة استخدامها سهلًا`, `The data layer now depends on a higher layer and on React, so it is no longer easy to test or reuse`], [`لا عيب، فالاستيراد بين المجلدات مسموح دائمًا`, `No flaw, importing across folders is always fine`], [`المشكلة فقط في اسم الملف`, `The problem is only the file name`], [`hooks لا يمكن أن تقرأ توكنًا`, `Hooks cannot read a token`]], 0,
        `تمرر الطبقة العليا التوكن كمعامل إلى دالة API، وتبقى الأخيرة نقية من React.`,
        `The higher layer passes the token as a parameter to the API function, which stays free of React.`),
    ],
  },

  "react-26": {
    deep: [
      dp(`مكونات قابلة لإعادة الاستخدام: التركيب أفضل من كثرة الخيارات`, `Reusable components: composition beats piles of options`,
        `عندما يتضخم مكون بخصائص منطقية مثل <code>withIcon</code> و<code>isLarge</code> و<code>showFooter</code> يصبح مرهقًا. الأفضل <strong>التركيب</strong>: يستقبل المكون <code>children</code> أو مناطق مسماة كـ props تحمل JSX ويترك المستخدم يقرر المحتوى. وتذكّر الفرق بين المكون <strong>المضبوط</strong> (controlled) الذي تملك قيمته props والمكون <strong>غير المضبوط</strong> الذي يملك حالته داخليًا؛ والتصميم الجيد يدعم الاثنين عند الحاجة.`,
        `When a component bloats with boolean props like <code>withIcon</code>, <code>isLarge</code> and <code>showFooter</code> it becomes tiresome. <strong>Composition</strong> is better: the component accepts <code>children</code> or named slots as props carrying JSX and lets the caller decide the content. Remember the difference between a <strong>controlled</strong> component whose value is owned by props and an <strong>uncontrolled</strong> one that owns its state internally; good design supports both when needed.`,
        `function Card({ header, children, footer }) {
  return (
    <section className="card">
      {header && <header>{header}</header>}
      <div>{children}</div>
      {footer && <footer>{footer}</footer>}
    </section>
  );
}

<Card header={<h3>Title</h3>} footer={<Button>OK</Button>}>Body</Card>`,
        `مرّر بقية الخصائص (<code>...rest</code>) إلى العنصر الجذري كي يضيف المستخدم <code>aria-*</code> وأحداثًا. ومن React 19 يمكن استقبال <code>ref</code> كـ prop عادية في المكونات الدالّية دون <code>forwardRef</code>.`,
        `Spread the remaining props (<code>...rest</code>) onto the root element so callers can add <code>aria-*</code> attributes and events. From React 19 a function component can receive <code>ref</code> as a regular prop without <code>forwardRef</code>.`),
    ],
    interview: [
      I("junior", `ما هي prop اسمها children؟`, `What is the prop named children?`,
        `هي المحتوى الذي يكتبه المستخدم بين وسمي فتح وإغلاق المكون، وتتيح بناء مكونات غلاف مثل Card وModal.`,
        `It is the content written between the opening and closing tags of the component, and it enables wrapper components such as Card and Modal.`),
      I("junior", `كيف تجعل زرًّا قابلًا لإعادة الاستخدام؟`, `How do you make a button reusable?`,
        `بتمرير النص عبر children والتنوع (variant) والحالة (disabled) وبقية الخصائص عبر rest إلى عنصر button الحقيقي مع الإبقاء على الدلالات الصحيحة.`,
        `By passing the label through children, the variant and disabled state as props, and the remaining props through rest to the real button element while keeping correct semantics.`),
      I("mid", `ما الفرق بين المكون المضبوط وغير المضبوط؟`, `What is the difference between a controlled and an uncontrolled component?`,
        `المضبوط تأخذ قيمته من props ويُبلغ عن التغيير عبر onChange فيتحكم الأب فيه. غير المضبوط يحتفظ بحالته الداخلية (أو بالـ DOM) ويُقرأ عند الحاجة. تغيير أحدهما إلى الآخر أثناء عمر المكون يسبب تحذيرات وسلوكًا غير متوقع.`,
        `A controlled one takes its value from props and reports changes via onChange so the parent is in charge. An uncontrolled one keeps internal state (or relies on the DOM) and is read when needed. Switching from one mode to the other during the component's life causes warnings and unexpected behavior.`),
      I("senior", `كيف تصمم مكتبة مكونات داخلية تتوسع دون أن تتحول إلى كومة خيارات؟`, `How do you design an internal component library that scales without becoming a pile of options?`,
        `بنمط المكونات المركبة (Compound Components) مع Context داخلي بين الأجزاء (Tabs وTabs.List وTabs.Panel)، ودعم الوضعين المضبوط وغير المضبوط، وبنية headless تفصل السلوك وإمكانية الوصول عن الشكل، وتوثيق واضح، وقيود للأنواع، وتجنب الاعتماد على ترتيب الأبناء الضمني.`,
        `With compound components and an internal Context shared between parts (Tabs, Tabs.List, Tabs.Panel), support for both controlled and uncontrolled modes, a headless structure that separates behavior and accessibility from looks, clear docs, type constraints, and avoiding reliance on implicit child order.`),
    ],
    refs: [L(`learn/passing-props-to-a-component`, `تمرير props إلى مكون`, `Passing Props to a Component`), L(`learn/sharing-state-between-components`, `مشاركة الحالة بين المكونات`, `Sharing State Between Components`)],
    quiz: [
      Q(`مكون Input يستقبل <code>value</code> من props في البداية ثم يصبح <code>undefined</code> بعد حدث. ماذا ينتج؟`, `An Input component receives <code>value</code> from props at first and then it becomes <code>undefined</code> after an event. What results?`,
        [[`يتحول من مضبوط إلى غير مضبوط وتظهر تحذيرات وسلوك غير متسق`, `It switches from controlled to uncontrolled, producing warnings and inconsistent behavior`], [`يبقى مضبوطًا بقيمة فارغة تلقائيًا`, `It stays controlled with an empty value automatically`], [`لا شيء، فالحالتان متطابقتان`, `Nothing, the two modes are identical`], [`يمنع React الحدث`, `React blocks the event`]], 0,
        `استخدم قيمة افتراضية مثل نص فارغ كي يبقى المكون مضبوطًا طوال عمره.`,
        `Use a default such as an empty string so the component stays controlled for its whole life.`),
    ],
  },

  "react-27": {
    deep: [
      dp(`تنظيم المشروع حول الميزات وتجنب ملفات الفهرس الضخمة`, `Organizing around features and avoiding giant barrel files`,
        `التقسيم حسب نوع الملف (كل المكونات في مجلد وكل الـ hooks في آخر) يتعب مع كبر المشروع لأن تعديل ميزة واحدة يتطلب القفز بين مجلدات بعيدة. التقسيم حسب <strong>الميزة</strong> يضع مكوناتها وhooks وطلباتها واختباراتها معًا (<code>features/cart</code>) ويُبقي المكونات المشتركة فعلًا في مجلد عام. ويكفي كل مجلد ميزة <strong>واجهة عامة</strong> صغيرة تصدّر ما يحتاجه الخارج فقط، مع الحذر من ملفات <code>index.js</code> التي تعيد تصدير كل شيء لأنها قد تبطئ الأدوات وتخلق اعتماديات دائرية.`,
        `Splitting by file type (all components in one folder and all hooks in another) hurts as the project grows because changing one feature means jumping between distant folders. Splitting by <strong>feature</strong> keeps its components, hooks, requests and tests together (<code>features/cart</code>) and leaves only truly shared components in a common folder. Each feature folder needs a small <strong>public interface</strong> exporting only what outsiders need, and beware of <code>index.js</code> files re-exporting everything because they can slow tooling and create circular dependencies.`,
        `src/
  app/            routes, providers
  features/
    cart/
      CartPage.jsx
      useCart.js
      cartApi.js
      index.js    // exports only CartPage
  shared/
    ui/Button.jsx
    lib/format.js`,
        `اجعل قاعدة الاستيراد واضحة: الميزة تستورد من <code>shared</code> ولا تستورد من ميزة أخرى مباشرة، وتُضبط الأسماء المستعارة للمسارات (alias) كي لا تظهر سلاسل <code>../../..</code> الطويلة.`,
        `Keep the import rule clear: a feature imports from <code>shared</code> and never directly from another feature, and configure path aliases so long <code>../../..</code> chains disappear.`),
    ],
    interview: [
      I("junior", `لماذا يهم تنظيم المجلدات؟`, `Why does folder organization matter?`,
        `لأنه يسهّل العثور على الكود وفهمه وتقاسم العمل بين أفراد الفريق دون تعارض، ويقلل الوقت الضائع في البحث.`,
        `Because it makes code easier to find and understand and lets teammates share work without conflicts, cutting time wasted searching.`),
      I("junior", `أين يوضع المكون المستخدم في أكثر من مكان؟`, `Where does a component used in several places go?`,
        `في مجلد مشترك (shared أو components) بعدما يُستخدم فعلًا في موضعين على الأقل، أما قبل ذلك فيبقى بجانب الميزة التي تستخدمه.`,
        `In a shared folder (shared or components) once it is genuinely used in at least two places; before that it stays beside the feature that uses it.`),
      I("mid", `ما الفرق بين التنظيم بالنوع والتنظيم بالميزة؟`, `What is the difference between organizing by type and by feature?`,
        `بالنوع تجمع الملفات المتشابهة تقنيًا، وبالميزة تجمع ما يتغير معًا. الثاني يقلل التنقل ويوضح حدود المسؤولية ويسهل حذف ميزة كاملة.`,
        `By type you group technically similar files; by feature you group what changes together. The second cuts navigation, clarifies boundaries and makes removing a whole feature easy.`),
      I("senior", `كيف تمنع التبعيات الدائرية والتشابك بين الميزات؟`, `How do you prevent circular dependencies and tangling between features?`,
        `بواجهة عامة لكل ميزة وقاعدة ESLint (مثل import/no-cycle أو قيود الحدود) تمنع الاستيراد العميق من ملفات داخلية، ونقل المشترك الحقيقي إلى shared، وتمرير الاعتماديات كمعاملات أو عبر Context بدل استيراد ميزة لأخرى، ومراجعة الرسم البياني للاعتماديات دوريًا.`,
        `With a public interface per feature and an ESLint rule (such as import/no-cycle or boundary constraints) forbidding deep imports of internals, moving truly shared code to shared, passing dependencies as parameters or via Context instead of one feature importing another, and reviewing the dependency graph regularly.`),
    ],
    refs: [L(`learn/thinking-in-react`, `التفكير بطريقة React`, `Thinking in React`), L(`learn/importing-and-exporting-components`, `استيراد المكونات وتصديرها`, `Importing and Exporting Components`)],
    quiz: [
      Q(`ميزتان <code>cart</code> و<code>orders</code> تستورد كل منهما ملفات داخلية من الأخرى فيظهر خطأ اعتماد دائري. ما أفضل علاج؟`, `Two features <code>cart</code> and <code>orders</code> each import internal files from the other and a circular dependency error appears. What is the best remedy?`,
        [[`نقل الجزء المشترك إلى shared أو عكس الاعتماد بحيث يسير في اتجاه واحد`, `Move the common part to shared or invert the dependency so it runs one way`], [`دمج كل المشروع في ملف واحد`, `Merge the whole project into one file`], [`إضافة ملف index.js يعيد تصدير كل شيء`, `Add an index.js that re-exports everything`], [`تجاهل التحذير لأن البناء ينجح`, `Ignore the warning because the build succeeds`]], 0,
        `الدوائر تشير إلى أن الحدود خاطئة؛ استخراج المشترك أو قلب الاتجاه يعيد بنية اتجاهية واضحة.`,
        `Cycles signal wrong boundaries; extracting the shared part or flipping the direction restores a clear one-way structure.`),
    ],
  },

  "react-28": {
    deep: [
      dp(`أفضل الممارسات: مفاتيح مستقرة، حالة غير متغيرة، وEffects بحدود`, `Best practices: stable keys, immutable state, bounded Effects`,
        `ثلاث قواعد تمنع أغلب الأخطاء. أولًا، <code>key</code> في القوائم يجب أن يكون معرّفًا ثابتًا من بياناتك لا فهرس المصفوفة، وإلا انتقلت الحالة بين عناصر خاطئة عند الترتيب أو الحذف. ثانيًا، لا تعدّل state مباشرة (<code>push</code> أو <code>obj.x = 1</code>) بل أنشئ نسخة جديدة، وإلا لن ترى React التغيير. ثالثًا، لا تستخدم <strong>Effect</strong> لحساب قيمة مشتقة أو للرد على حدث؛ هو للمزامنة مع نظام خارجي فقط.`,
        `Three rules prevent most bugs. First, a list <code>key</code> must be a stable id from your data, not the array index, or state moves to the wrong items when sorting or deleting. Second, never mutate state directly (<code>push</code> or <code>obj.x = 1</code>); create a new copy, or React will not see the change. Third, do not use an <strong>Effect</strong> to compute a derived value or to respond to an event; it exists only to synchronize with an external system.`,
        `// wrong: mutation, same reference, no re-render
todos.push(newTodo); setTodos(todos);

// right: new array
setTodos([...todos, newTodo]);

// derived value: compute during render, no Effect
const done = todos.filter((t) => t.done).length;`,
        `استخدم الصيغة الدالّية <code>setCount(c =&gt; c + 1)</code> عندما تعتمد القيمة الجديدة على السابقة، وأضف دلالات HTML الصحيحة (<code>button</code> بدل <code>div</code> قابلة للنقر) لتحصل على إمكانية الوصول مجانًا.`,
        `Use the functional form <code>setCount(c =&gt; c + 1)</code> when the new value depends on the previous one, and use correct HTML semantics (<code>button</code> instead of a clickable <code>div</code>) to get accessibility for free.`),
    ],
    interview: [
      I("junior", `لماذا لا نستخدم index كمفتاح key؟`, `Why not use the index as a key?`,
        `لأن الفهرس يتغير عند إعادة الترتيب أو الحذف أو الإدراج في المنتصف، فتربط React الحالة والـ DOM بعناصر خاطئة. يصح فقط لقائمة ثابتة لا تتغير.`,
        `Because the index changes when you reorder, delete or insert in the middle, so React ties state and DOM to the wrong items. It is acceptable only for a static list that never changes.`),
      I("junior", `لماذا يجب ألا نعدّل الحالة مباشرة؟`, `Why must we not mutate state directly?`,
        `لأن React تقارن المرجع السابق بالجديد؛ التعديل المباشر يبقي المرجع نفسه فلا تُعاد الواجهة، كما يفسد ميزات مثل memo والمقارنة السطحية.`,
        `Because React compares the old reference with the new one; direct mutation keeps the same reference so the UI does not update, and it also breaks features like memo and shallow comparison.`),
      I("mid", `متى تحتاج فعلًا إلى useEffect؟`, `When do you actually need useEffect?`,
        `للمزامنة مع نظام خارج React: اشتراك بأحداث المتصفح، مؤقتات، اتصال WebSocket، تشغيل أداة خارجية. لا تحتاجه لتحويل بيانات للعرض أو للرد على نقرة، فهذه تُحسب أثناء العرض أو في معالج الحدث.`,
        `To synchronize with a system outside React: browser event subscriptions, timers, WebSocket connections, driving a third-party widget. You do not need it to transform data for rendering or to respond to a click; those happen during render or in the event handler.`),
      I("senior", `ما الأخطاء الشائعة في مراجعات كود React؟`, `What common issues come up in React code reviews?`,
        `حالة مكررة يمكن اشتقاقها، وEffects تضبط state تابعة لـ props، واعتماديات ناقصة أو مكبوتة بتجاهل linter، ومكونات معرّفة داخل مكونات، وprop drilling المفرط أو سياق واسع، وغياب حالات التحميل والخطأ، وإهمال إمكانية الوصول، وتحسينات مبكرة بلا قياس.`,
        `Duplicated state that could be derived, Effects that set state depending on props, missing or suppressed dependencies via ignoring the linter, components defined inside components, excessive prop drilling or an over-broad context, missing loading and error states, neglected accessibility, and premature optimization without measuring.`),
    ],
    refs: [L(`learn/you-might-not-need-an-effect`, `قد لا تحتاج إلى Effect`, `You Might Not Need an Effect`), L(`learn/updating-objects-in-state`, `تحديث الكائنات في الحالة`, `Updating Objects in State`)],
    quiz: [
      Q(`قائمة مفاتيحها فهارس المصفوفة وكل عنصر فيه حقل إدخال غير مضبوط. يحذف المستخدم العنصر الأول. ماذا يلاحظ غالبًا؟`, `A list uses array indexes as keys and every item has an uncontrolled input. The user deletes the first item. What is typically observed?`,
        [[`تظهر القيمة المكتوبة في الحقل الأول داخل العنصر الذي كان ثانيًا`, `The text typed in the first field shows up in the item that used to be second`], [`تُحذف قيم الحقول كلها`, `All field values are cleared`], [`لا يتغير شيء فالفهارس كافية`, `Nothing changes because indexes are enough`], [`يرمي React خطأً فوريًا`, `React throws an error immediately`]], 0,
        `الفهرس صفر يبقى مرتبطًا بنفس موضع DOM وحالته، فتنزاح القيم عن بياناتها.`,
        `Index zero stays tied to the same DOM node and state, so values shift away from their data.`),
    ],
  },

  "react-29": {
    deep: [
      dp(`React مع APIs: طبقة طلبات، تحديثات، وإبطال الذاكرة المؤقتة`, `React with APIs: a request layer, mutations and cache invalidation`,
        `اجمع الطلبات في وحدة منفصلة (<code>api/</code>) تعالج الأساسيات في مكان واحد: العنوان الأساسي، الترويسات، فحص <code>res.ok</code>، وتحويل الأخطاء إلى كائن موحد. وبعد <strong>عملية كتابة</strong> (إنشاء أو تعديل) لا تكفي رسالة نجاح؛ يجب أن تتأكد أن القوائم المخزنة تعكس الجديد، إما بإعادة الجلب أو بإبطال المفاتيح المرتبطة أو بتحديث متفائل (<strong>optimistic update</strong>) مع التراجع عند الفشل. ولا تضع أسرارًا في كود الواجهة: كل متغيرات البيئة المضمّنة في البناء تصبح مرئية للمستخدم.`,
        `Gather requests in a separate module (<code>api/</code>) that handles the basics in one place: the base URL, headers, the <code>res.ok</code> check and converting errors into one shape. After a <strong>write</strong> (create or update) a success message is not enough; you must ensure cached lists reflect the change, by refetching, invalidating related keys, or an <strong>optimistic update</strong> with rollback on failure. And never put secrets in front-end code: every environment variable bundled into the build becomes visible to users.`,
        `export async function request(path, options) {
  const res = await fetch(BASE + path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) throw new ApiError(res.status, await res.text());
  return res.status === 204 ? null : res.json();
}

// optimistic: update UI first, roll back on error
setTodos((t) => [...t, temp]);
request("/todos", { method: "POST", body: JSON.stringify(temp) })
  .catch(() => setTodos((t) => t.filter((x) => x.id !== temp.id)));`,
        `عند استخدام TanStack Query تصبح هذه الأنماط جاهزة عبر <code>useQuery</code> و<code>useMutation</code> مع <code>invalidateQueries</code>، لكن الفهم النظري أعلاه ما زال ضروريًا لاستخدامها بشكل صحيح.`,
        `With TanStack Query these patterns are built in through <code>useQuery</code> and <code>useMutation</code> with <code>invalidateQueries</code>, but the theory above is still needed to use them correctly.`),
    ],
    interview: [
      I("junior", `لماذا نفصل دوال الطلبات عن المكونات؟`, `Why separate request functions from components?`,
        `لتتجنب تكرار العنوان والترويسات ومعالجة الأخطاء، ولتسهل الاختبار وتغيير مصدر البيانات دون تعديل الواجهة.`,
        `To avoid repeating the URL, headers and error handling, and to make testing and swapping the data source easy without editing the UI.`),
      I("junior", `كيف ترسل بيانات نموذج إلى API؟`, `How do you send form data to an API?`,
        `في معالج onSubmit مع preventDefault، ثم fetch بطريقة POST وترويسة Content-Type وجسم JSON.stringify، مع تعطيل الزر أثناء الإرسال وعرض الخطأ عند الفشل.`,
        `In an onSubmit handler with preventDefault, then fetch with POST, a Content-Type header and a JSON.stringify body, disabling the button while sending and showing the error on failure.`),
      I("mid", `ما هو التحديث المتفائل Optimistic Update ومخاطره؟`, `What is an optimistic update and what are its risks?`,
        `تحديث الواجهة فورًا على افتراض نجاح الطلب لتبدو سريعة، مع التراجع إن فشل. المخاطر: ظهور بيانات خاطئة مؤقتًا، وتعارض مع طلبات متزامنة، ولذلك يلزم حفظ الحالة السابقة وإعادة المزامنة بعد النهاية.`,
        `Updating the UI immediately assuming the request will succeed so it feels fast, rolling back if it fails. Risks: briefly wrong data and conflicts with concurrent requests, so you need to keep the previous state and resync once it finishes.`),
      I("senior", `أين تخزن توكن المصادقة وكيف تتعامل مع انتهاء صلاحيته؟`, `Where do you store an auth token and how do you handle its expiry?`,
        `الأفضل كوكي httpOnly وSecure وSameSite يضبطها الخادم لتبقى بعيدة عن JavaScript، مع حماية CSRF. التخزين في localStorage معرّض للسرقة عبر XSS. عند 401 تستدعي نقطة التجديد مرة واحدة وتعيد الطلب، فإن فشلت وجّهت المستخدم لتسجيل الدخول، مع منع تجديدات متزامنة متعددة بوعد مشترك.`,
        `Preferably an httpOnly, Secure, SameSite cookie set by the server so it stays out of reach of JavaScript, with CSRF protection. localStorage is exposed to theft via XSS. On a 401 call the refresh endpoint once and retry the request, and if that fails send the user to login, preventing multiple concurrent refreshes with a shared promise.`),
    ],
    refs: [L(`learn/you-might-not-need-an-effect`, `قد لا تحتاج إلى Effect`, `You Might Not Need an Effect`), L(`https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS`, `CORS على MDN`, `CORS on MDN`)],
    quiz: [
      Q(`وضعت مفتاح API سريًا في <code>VITE_SECRET_KEY</code> داخل ملف .env واستخدمته في كود المتصفح. ما الوضع الأمني؟`, `You put a secret API key in <code>VITE_SECRET_KEY</code> in a .env file and used it in browser code. What is the security situation?`,
        [[`المفتاح مضمّن في حزمة JavaScript ويمكن لأي زائر قراءته`, `The key is bundled into the JavaScript and any visitor can read it`], [`آمن لأنه في ملف .env`, `Safe because it is in a .env file`], [`آمن لأن البادئة VITE تشفره`, `Safe because the VITE prefix encrypts it`], [`آمن طالما الموقع على HTTPS`, `Safe as long as the site uses HTTPS`]], 0,
        `متغيرات البيئة المكشوفة للعميل تُنسخ نصًا إلى الحزمة؛ الأسرار تبقى في الخادم ويمر الطلب عبر واجهة خلفية.`,
        `Client-exposed environment variables are inlined as text into the bundle; secrets stay on the server and requests go through a backend.`),
    ],
  },

  "react-30": {
    deep: [
      dp(`المشروع النهائي: شرائح عمودية ثم حالات الحافة ثم النشر`, `The final project: vertical slices, edge cases, then deployment`,
        `ابنِ المشروع بـ <strong>شرائح عمودية</strong>: ميزة واحدة كاملة من الواجهة إلى الطلب (مثل عرض القائمة ثم الإضافة ثم الحذف) بدل بناء كل الواجهات ثم كل المنطق. حدّد لكل قطعة حالة <strong>مالكها</strong> الواحد، واكتب حالات التحميل والخطأ والفراغ منذ البداية. ثم اختبر السلوك كما يراه المستخدم باستخدام React Testing Library (تبحث بالدور والنص لا بالتفاصيل الداخلية)، وأخيرًا شغّل <code>npm run build</code> محليًا وعاينه قبل النشر.`,
        `Build the project in <strong>vertical slices</strong>: one complete feature from UI to request (for example list, then add, then delete) instead of building every screen and then all the logic. Give every piece of state a single <strong>owner</strong>, and write loading, error and empty states from the start. Then test behavior as the user sees it with React Testing Library (query by role and text, not internal details), and finally run <code>npm run build</code> locally and preview it before deploying.`,
        `test("adds a todo", async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.type(screen.getByRole("textbox"), "Buy milk");
  await user.click(screen.getByRole("button", { name: /add/i }));
  expect(await screen.findByText("Buy milk")).toBeInTheDocument();
});`,
        `عند النشر على استضافة ثابتة اضبط مسار القاعدة (<code>base</code>) إن كان الموقع في مجلد فرعي، وأعد توجيه كل المسارات إلى <code>index.html</code> إذا استخدمت Router من جهة العميل.`,
        `When deploying to static hosting set the <code>base</code> path if the site lives in a subfolder, and redirect all paths to <code>index.html</code> if you use a client-side router.`),
    ],
    interview: [
      I("junior", `من أين تبدأ مشروع React جديدًا؟`, `Where do you start a new React project?`,
        `بتحديد النطاق الأدنى المفيد وتصميم الشاشات على الورق، ثم إنشاء المشروع بأداة مثل Vite، وتقسيم الواجهة إلى مكونات، وتحديد ما يملك كل جزء من حالة.`,
        `By defining the smallest useful scope and sketching screens, then creating the project with a tool such as Vite, splitting the UI into components and deciding which part owns which state.`),
      I("junior", `ما الذي يجعل المشروع جاهزًا للعرض في ملف أعمال؟`, `What makes a project ready for a portfolio?`,
        `يعمل بلا أخطاء، وفيه حالات تحميل وخطأ وفراغ، وتصميم متجاوب وقابل للوصول، وملف README يشرح الفكرة والتشغيل، ورابط مباشر، وكود نظيف بتاريخ commits واضح.`,
        `It runs without errors, has loading, error and empty states, a responsive and accessible design, a README explaining the idea and how to run it, a live link, and clean code with a clear commit history.`),
      I("mid", `كيف تختبر تطبيق React؟`, `How do you test a React app?`,
        `اختبارات وحدة للمنطق النقي والـ hooks، واختبارات مكونات بـ React Testing Library تحاكي المستخدم (النقر والكتابة والبحث بالدور)، وتحاكي الشبكة بأداة مثل MSW، وبضعة اختبارات طرف لطرف (Playwright) للمسارات الحرجة.`,
        `Unit tests for pure logic and hooks, component tests with React Testing Library that mimic the user (clicking, typing, querying by role), network mocking with a tool such as MSW, and a few end-to-end tests (Playwright) for critical flows.`),
      I("senior", `كيف تقدّم مشروعك النهائي في مقابلة وتدافع عن قراراته؟`, `How do you present your final project in an interview and defend its decisions?`,
        `أبدأ بالمشكلة والمستخدم، ثم أشرح خيارات البنية والحالة مع المفاضلات (لماذا Context لا Redux، لماذا هذه الحدود)، وأعرض مشكلة حقيقية واجهتها وكيف قستها وحللتها (Profiler مثلًا)، وأذكر ما سأغيره لو كبر المشروع، فهذا يُظهر نضجًا أكثر من ادعاء الكمال.`,
        `I start with the problem and the user, then explain structure and state choices with trade-offs (why Context rather than Redux, why these boundaries), show a real problem I hit and how I measured and fixed it (the Profiler, for example), and say what I would change if the project grew, which shows more maturity than claiming perfection.`),
    ],
    refs: [L(`learn/build-a-react-app-from-scratch`, `بناء تطبيق React من الصفر`, `Build a React App from Scratch`), L(`learn/thinking-in-react`, `التفكير بطريقة React`, `Thinking in React`)],
    quiz: [
      Q(`اختبار مكون يبحث عن الزر بـ <code>container.querySelector(".btn-3")</code>. بعد تغيير أسماء الأصناف في التصميم يفشل الاختبار رغم سلامة السلوك. ما الأسلوب الأفضل؟`, `A component test finds the button with <code>container.querySelector(".btn-3")</code>. After a styling class rename the test fails even though behavior is fine. What is the better approach?`,
        [[`البحث بالدور والاسم المتاح مثل getByRole("button", { name })`, `Query by role and accessible name such as getByRole("button", { name })`], [`تثبيت أسماء الأصناف وعدم تغييرها أبدًا`, `Freeze the class names and never change them`], [`حذف الاختبار`, `Delete the test`], [`استخدام فهرس العنصر في الصفحة`, `Use the element's index in the page`]], 0,
        `الاختبار بحسب ما يراه المستخدم أقل هشاشة أمام التغييرات الداخلية ويتحقق ضمنيًا من إمكانية الوصول.`,
        `Testing as the user sees it is less brittle against internal changes and implicitly checks accessibility.`),
    ],
  },
};
