// Deep-dive layer for the Vue track, lessons 12-22 (see content/_deep.js). Original explanations; references point to primary documentation.
import { D, Q } from "../_deep.js";

const V = "https://vuejs.org/";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pre = (c) => `<pre><code>${esc(c)}</code></pre>`;
const p = (x) => `<p>${x}</p>`;
const k = (s) => `<code>${esc(s)}</code>`;
const vue = (path, ar, en) => ({ s: "DOCS", u: V + path, t: D(ar, en) });
const rt = (path, ar, en) => ({ s: "DOCS", u: "https://router.vuejs.org/" + path, t: D(ar, en) });
const pi = (path, ar, en) => ({ s: "DOCS", u: "https://pinia.vuejs.org/" + path, t: D(ar, en) });
const IQ = (lv, qa, qe, aa, ae) => ({ lv, q: D(qa, qe), a: D(p(aa), p(ae)) });

const C12 = pre(`<div :class="['btn', { active: on, 'is-big': big }, size]"
     :style="{ color: c, '--gap': gap + 'px', fontSize: fs + 'px' }"></div>
<Child class="extra" :class="{ ok }" />   <!-- merged onto the child's root element -->
<div :style="[base, override]"></div>     <!-- later object wins per property -->`);
const C13 = pre(`<!-- Parent.vue -->
<script setup>
import Card from "./Card.vue";            // local registration
</script>
<template>
  <Card><template #header>Title</template>Body</Card>
</template>
<!-- Card.vue -->
<template><section><slot name="header" /><slot /></section></template>`);
const C14 = pre(`const props = defineProps({
  size: { type: Number, default: 1, validator: (v) => v > 0 },
  tags: { type: Array, default: () => [] },
});
props.size = 2;            // warning: props are readonly
const { size } = props;    // plain copy: loses reactivity (3.5 compiles this reactively)
const local = ref(props.size);       // initial value only
const doubled = computed(() => props.size * 2);`);
const C15 = pre(`const emit = defineEmits({
  save: (payload) => typeof payload.id === "number",   // validator
  close: null,
});
emit("save", { id: 1 });
// parent: <Form @save="onSave" @close.once="hide" />
// a native click on the root element also reaches the parent unless declared in emits`);
const C16 = pre(`<script setup>
import { ref, computed, onMounted } from "vue";
const count = ref(0);
const double = computed(() => count.value * 2);
function inc() { count.value++; }
onMounted(() => console.log("ready"));
</script>
<!-- same logic can move into a composable: const { count, inc } = useCounter() -->`);
const C17 = pre(`const state = reactive({ n: 1, user: { a: 1 } });
let { n } = state;         // copy: not reactive
const nRef = toRef(state, "n");  // keeps the link
state = reactive({});      // not allowed with const; reassigning breaks references
const r = ref({ x: 1 });
r.value.x++;               // deep reactive; r.value = {...} replaces the object
const s = shallowRef({ x: 1 });
s.value.x++;               // NOT tracked; only s.value = ... triggers`);
const C18 = pre(`watch(() => props.id, async (id, old, onCleanup) => {
  const ctrl = new AbortController();
  onCleanup(() => ctrl.abort());          // runs before the next call
  data.value = await (await fetch("/api/" + id, { signal: ctrl.signal })).json();
}, { immediate: true });
watch(state, cb);                          // reactive object: deep by default
watch(() => state.user, cb, { deep: true });
watchEffect(() => console.log(a.value + b.value));  // tracks what it reads`);
const C19 = pre(`onBeforeMount(() => {});
onMounted(() => { timer = setInterval(tick, 1000); });
onBeforeUnmount(() => clearInterval(timer));   // always clean up
onUpdated(() => {});                           // avoid mutating state here
onErrorCaptured((err) => { log(err); return false; });
// setup() itself runs at creation; there is no onCreated in the Composition API`);
const C20 = pre(`const form = reactive({ email: "", age: 0 });
const touched = reactive({ email: false });
const errors = computed(() => ({
  email: /^\\S+@\\S+\\.\\S+$/.test(form.email) ? "" : "Invalid email",
}));
async function submit() {
  Object.keys(touched).forEach((f) => (touched[f] = true));
  if (Object.values(errors.value).some(Boolean)) return;
  await api.save({ ...form });
}`);
const C21 = pre(`const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/users/:id", component: User, props: true, meta: { auth: true } },
    { path: "/:pathMatch(.*)*", component: NotFound },
  ],
});
router.beforeEach((to) => {
  if (to.meta.auth && !loggedIn()) return { name: "login", query: { next: to.fullPath } };
});
// in a component: const route = useRoute(); const router = useRouter();`);
const C22 = pre(`export const useCart = defineStore("cart", () => {
  const items = ref([]);
  const total = computed(() => items.value.reduce((s, i) => s + i.price, 0));
  function add(i) { items.value.push(i); }
  return { items, total, add };
});
const cart = useCart();
const { items } = storeToRefs(cart);   // keeps reactivity; actions are taken directly
cart.$patch({ items: [] });`);

export const DEEP = {
  "vue-12": {
    deep: [
      { t: D("ربط class و style: الدمج والأولوية", "Binding class and style: merging and precedence"),
        html: D(
          p(`يقبل ${k(":class")} سلسلة أو كائنًا أو مصفوفة، ويمكن خلط الأشكال داخل المصفوفة. المفتاح في الكائن هو اسم الصنف والقيمة شرط تفعيله. و${k(":class")} لا يستبدل ${k("class")} الثابتة بل يُضاف إليها. وعند وضع class على مكوّن يُدمج مع الجذر الوحيد للمكوّن الابن، وإن كان للابن عدة جذور فعليك ربط ${k("$attrs.class")} يدويًا.`) + C12 +
          p(`${k(":style")} يقبل كائنًا بأسماء camelCase أو kebab-case بين علامات اقتباس، ويدعم المتغيرات المخصصة (${k("--gap")}). مصفوفة الأنماط تدمج الكائنات والقيمة المتأخرة تفوز لكل خاصية. وVue يضيف بادئات المتصفح تلقائيًا عند الحاجة، ويمكن تمرير مصفوفة قيم احتياطية لخاصية واحدة.`),
          p(`${k(":class")} accepts a string, an object or an array, and the forms can be mixed inside an array. In an object the key is the class name and the value is the condition. ${k(":class")} does not replace a static ${k("class")}; it is added to it. A class on a component is merged onto the single root of the child, and if the child has several roots you must bind ${k("$attrs.class")} yourself.`) + C12 +
          p(`${k(":style")} takes an object with camelCase names or quoted kebab-case names, and supports custom properties (${k("--gap")}). An array of styles merges the objects and the later value wins per property. Vue adds vendor prefixes automatically when needed, and you can pass an array of fallback values for one property.`)) },
    ],
    interview: [
      IQ("junior", "ما الفرق بين class الثابتة و :class؟", "What is the difference between a static class and :class?",
        `${k("class")} نص ثابت لا يتغير، و${k(":class")} تعبير يُحسب تفاعليًا ويضيف أو يزيل أصنافًا حسب الحالة. يمكن استخدامهما معًا على نفس العنصر ويُدمجان دون تعارض.`,
        `${k("class")} is fixed text that never changes, while ${k(":class")} is an expression evaluated reactively that adds or removes classes depending on state. You can use both on the same element and they are merged without conflict.`),
      IQ("junior", "كيف أطبّق صنفًا بشرط؟", "How do I apply a class conditionally?",
        `بصيغة الكائن: ${k(":class=&quot;{ active: isActive }&quot;")} فيُضاف الصنف حين تكون القيمة صحيحة. وبصيغة المصفوفة يمكن استخدام تعبير ثلاثي مثل ${k("[ok ? 'a' : 'b']")} لاختيار صنف من اثنين.`,
        `With the object syntax: ${k(":class=&quot;{ active: isActive }&quot;")} so the class is added when the value is truthy. With the array syntax you can use a ternary such as ${k("[ok ? 'a' : 'b']")} to choose between two classes.`),
      IQ("mid", "ماذا يحدث عند تمرير class إلى مكوّن له أكثر من عنصر جذر؟", "What happens when you pass class to a component with more than one root element?",
        `يظهر تحذير لأن Vue لا يعرف أي جذر يستقبل الصنف (سلوك تمرير السمات الاعتيادي). الحل أن تربط ${k("$attrs")} أو ${k("$attrs.class")} صراحة على العنصر المطلوب، أو أن تلف الجذور بعنصر واحد.`,
        `A warning appears because Vue does not know which root should receive the class (the usual attribute fallthrough). The fix is to bind ${k("$attrs")} or ${k("$attrs.class")} explicitly on the intended element, or to wrap the roots in a single element.`),
      IQ("mid", "متى تفضّل class على style المضمّن؟", "When do you prefer a class over inline style?",
        `الأصناف أفضل للقيم الثابتة والتصميم القابل للصيانة لأنها تدعم الحالات (hover وmedia) وإعادة الاستخدام. أما ${k(":style")} فللقيم الديناميكية فعلًا مثل عرض شريط تقدم أو لون من البيانات، والأفضل غالبًا تمرير القيمة كمتغير CSS وترك القاعدة في الورقة.`,
        `Classes are better for fixed values and maintainable styling because they support states (hover, media queries) and reuse. ${k(":style")} is for truly dynamic values such as a progress bar width or a color from data, and it is often best to pass the value as a CSS variable and keep the rule in the stylesheet.`),
      IQ("senior", "كيف تصمم نظام variants لمكوّن زر دون أن تتضخم القوالب؟", "How would you design a button variant system without bloating templates?",
        `عرّف خاصيتي ${k("variant")} و${k("size")} بقيم محصورة، واحسب مصفوفة الأصناف في خاصية محسوبة من خريطة (variant إلى صنف)، وأدمج ${k("$attrs.class")} في النهاية ليتمكن المستهلك من التخصيص. بهذا يبقى القالب سطرًا واحدًا، والتركيبات قابلة للاختبار كدالة نقية.`,
        `Define ${k("variant")} and ${k("size")} props with restricted values, compute the class array in a computed property from a map (variant to class), and merge ${k("$attrs.class")} last so consumers can customize. The template stays one line, and the combinations are testable as a pure function.`),
    ],
    refs: [
      vue("guide/essentials/class-and-style.html", "ربط Class و Style", "Class and Style bindings"),
      vue("guide/components/attrs.html", "السمات المتمررة", "Fallthrough attributes"),
    ],
    quiz: [
      Q(`عنصر <code>&lt;div class=&quot;a&quot; :class=&quot;{ b: false, c: 1 }&quot;&gt;</code>. ما الأصناف النهائية؟`,
        `An element <code>&lt;div class=&quot;a&quot; :class=&quot;{ b: false, c: 1 }&quot;&gt;</code>. What are the final classes?`,
        [[`a فقط`, `a only`], [`a و c`, `a and c`], [`b و c`, `b and c`], [`a و b و c`, `a, b and c`]], 1,
        `الصنف الثابت يبقى، والمفتاح ${k("b")} قيمته false فلا يُضاف، و${k("c")} قيمته 1 (صحيحة) فيُضاف.`,
        `The static class stays, key ${k("b")} is false so it is not added, and ${k("c")} is 1 (truthy) so it is added.`),
    ],
  },

  "vue-13": {
    deep: [
      { t: D("المكوّنات: التسجيل والـ slots وعزل النطاق", "Components: registration, slots and scope isolation"),
        html: D(
          p(`في ${k("script setup")} يكفي استيراد المكوّن ليصبح متاحًا في القالب، وهذا تسجيل محلي. التسجيل العام بـ ${k("app.component")} مريح لكنه يمنع إزالة الكود غير المستخدم (tree-shaking) ويخفي مصدر المكوّن. اختر دائمًا PascalCase في الملفات.`) + C13 +
          p(`الـ slots تمرر محتوى القالب من الأب إلى الابن. ما يُكتب داخل slot يُحسب في نطاق الأب، فلا يرى حالة الابن إلا عبر scoped slot يمرر الابن قيمًا بـ ${k("&lt;slot :item=&quot;x&quot;&gt;")}. المحتوى الافتراضي يظهر فقط حين لا يُمرَّر شيء.`),
          p(`In ${k("script setup")} importing a component is enough to make it available in the template, and this is local registration. Global registration with ${k("app.component")} is convenient but blocks tree-shaking and hides where a component comes from. Prefer PascalCase in files.`) + C13 +
          p(`Slots pass template content from parent to child. Whatever is written inside a slot is evaluated in the parent scope, so it cannot see the child state except through a scoped slot where the child passes values with ${k("&lt;slot :item=&quot;x&quot;&gt;")}. Default content appears only when nothing is passed.`)) },
    ],
    interview: [
      IQ("junior", "ما هو المكوّن ولماذا نستخدمه؟", "What is a component and why use one?",
        `المكوّن وحدة واجهة مستقلة تجمع القالب والمنطق والتنسيق، قابلة لإعادة الاستخدام والاختبار. يقسّم التطبيق إلى أجزاء صغيرة بحدود واضحة (مدخلات props ومخرجات events).`,
        `A component is a self-contained UI unit combining template, logic and style that is reusable and testable. It splits the application into small parts with clear boundaries (props in, events out).`),
      IQ("junior", "ما الفرق بين التسجيل المحلي والعام؟", "What is the difference between local and global registration?",
        `المحلي يستورد المكوّن حيث يُستخدم فقط، ويسمح بـ tree-shaking ويوضح الاعتماديات. العام يتيحه في كل التطبيق عبر ${k("app.component")} فيسهل الاستخدام لكنه يزيد حجم الحزمة ويصعّب التتبع.`,
        `Local registration imports the component only where it is used, enabling tree-shaking and making dependencies clear. Global registration makes it available app-wide through ${k("app.component")}, which is easy but increases bundle size and makes tracing harder.`),
      IQ("mid", "ما الـ scoped slot ومتى تحتاجه؟", "What is a scoped slot and when do you need it?",
        `scoped slot يسمح للابن بتمرير بيانات إلى قالب الأب، مثل مكوّن قائمة يمرر كل عنصر ليقرر الأب كيف يُعرض. تحتاجه حين يملك الابن البيانات ويملك الأب طريقة العرض (نمط renderless أو جدول قابل للتخصيص).`,
        `A scoped slot lets the child pass data to the parent template, such as a list component passing each item so the parent decides how it renders. You need it when the child owns the data and the parent owns the presentation (renderless pattern or a customizable table).`),
      IQ("mid", "كيف تعمل المكوّنات الديناميكية و KeepAlive؟", "How do dynamic components and KeepAlive work?",
        `${k("&lt;component :is=&quot;current&quot;&gt;")} يعرض مكوّنًا يتغير حسب القيمة. بدون ${k("KeepAlive")} يُدمَّر المكوّن عند التبديل وتضيع حالته، ومعه يبقى في الذاكرة وتُستدعى ${k("onActivated")} و${k("onDeactivated")}، ويمكن تحديد ما يُخزَّن بـ ${k("include")} و${k("max")}.`,
        `${k("&lt;component :is=&quot;current&quot;&gt;")} renders a component that changes with the value. Without ${k("KeepAlive")} the component is destroyed on switch and its state is lost; with it, the component stays in memory and ${k("onActivated")} and ${k("onDeactivated")} are called, and you can limit what is cached with ${k("include")} and ${k("max")}.`),
      IQ("senior", "متى تقسّم مكوّنًا كبيرًا وكيف تقرر حدود المكوّنات؟", "When do you split a large component and how do you decide boundaries?",
        `أقسّم حين يكون له أكثر من مسؤولية، أو حين يتكرر جزء، أو حين تصبح الحالة المحلية متشابكة. أضع الحدود عند نقاط تغيّر البيانات أو الأحداث، وأفصل مكوّنات العرض (props وevents) عن مكوّنات الحاوية التي تملك الحالة، وأنقل المنطق المشترك إلى composables بدل مكوّنات إضافية.`,
        `I split when it has more than one responsibility, when a part repeats, or when local state becomes tangled. I put boundaries at points where data or events change, separate presentational components (props and events) from container components that own state, and move shared logic into composables rather than extra components.`),
    ],
    refs: [
      vue("guide/essentials/component-basics.html", "أساسيات المكوّنات", "Component basics"),
      vue("guide/components/slots.html", "Slots", "Slots"),
    ],
    quiz: [
      Q(`داخل قالب الأب كتبت <code>&lt;Card&gt;{{ title }}&lt;/Card&gt;</code>، وللابن Card خاصية داخلية اسمها <code>title</code> أيضًا. أي <code>title</code> يظهر؟`,
        `In the parent template you wrote <code>&lt;Card&gt;{{ title }}&lt;/Card&gt;</code>, and the child Card also has an internal state named <code>title</code>. Which <code>title</code> is shown?`,
        [[`حالة الابن لأنه يعرض المحتوى`, `The child state because it renders the content`],
         [`حالة الأب لأن محتوى slot يُحسب في نطاق الأب`, `The parent state because slot content is evaluated in the parent scope`],
         [`يُدمج الاثنان`, `Both are merged`], [`خطأ تعارض أسماء`, `A name conflict error`]], 1,
        `محتوى الـ slot يُصرَّف في نطاق الأب. للوصول إلى حالة الابن يجب أن يمررها عبر scoped slot.`,
        `Slot content is compiled in the parent scope. To reach child state the child must pass it through a scoped slot.`),
    ],
  },

  "vue-14": {
    deep: [
      { t: D("Props: التدفق أحادي الاتجاه والتحقق", "Props: one-way flow and validation"),
        html: D(
          p(`التدفق أحادي الاتجاه: يمرر الأب القيم والابن لا يعدّلها. محاولة تعديل ${k("props")} تعطي تحذيرًا. إن احتجت نسخة قابلة للتعديل فأنشئ حالة محلية من القيمة الابتدائية، أو خاصية محسوبة للتحويل. أما كائن أو مصفوفة مرّرا كـ prop فتعديل داخلهما ممكن تقنيًا لكنه يكسر وضوح التدفق ويجب تجنبه.`) + C14 +
          p(`التحقق يتم في التطوير فقط: ${k("type")} و${k("required")} و${k("default")} و${k("validator")}. القيم الافتراضية للكائنات والمصفوفات يجب أن تكون دوال. وفي HTML تُكتب الأسماء بـ kebab-case بينما تُصرَّح في JavaScript بـ camelCase، وسمة منطقية بلا قيمة تعني true.`),
          p(`The flow is one-way: the parent passes values and the child does not modify them. Trying to mutate ${k("props")} produces a warning. If you need an editable copy, create local state from the initial value, or a computed property for transformation. Mutating inside an object or array passed as a prop is technically possible but breaks the clarity of the flow and should be avoided.`) + C14 +
          p(`Validation happens in development only: ${k("type")}, ${k("required")}, ${k("default")} and ${k("validator")}. Defaults for objects and arrays must be functions. In HTML names are written in kebab-case while declared in JavaScript as camelCase, and a boolean attribute with no value means true.`)) },
    ],
    interview: [
      IQ("junior", "ما هي props وكيف تمررها؟", "What are props and how do you pass them?",
        `سمات مخصصة يعلنها المكوّن الابن ليستقبل بها بيانات من الأب. تُمرر في القالب كسمات: نص ثابت ${k("title=&quot;Hi&quot;")} أو تعبير ديناميكي ${k(":count=&quot;n&quot;")}، وتصل الأرقام والقيم المنطقية بشكلها الصحيح فقط مع ${k("v-bind")}.`,
        `Custom attributes a child component declares to receive data from the parent. They are passed in the template as attributes: static text ${k("title=&quot;Hi&quot;")} or a dynamic expression ${k(":count=&quot;n&quot;")}, and numbers and booleans arrive with the right type only with ${k("v-bind")}.`),
      IQ("junior", "لماذا لا يجوز تعديل prop داخل الابن؟", "Why must a child not modify a prop?",
        `لأن مصدر الحقيقة عند الأب، والتعديل المحلي يُكتب فوقه عند أول تحديث ويصعّب تتبع من غيّر القيمة. الصحيح أن يطلق الابن حدثًا ليطلب التغيير، أو ينسخ القيمة إلى حالة محلية.`,
        `Because the source of truth belongs to the parent, and a local change gets overwritten on the next update and makes it hard to trace who changed the value. The right way is for the child to emit an event to request the change, or to copy the value into local state.`),
      IQ("mid", "كيف تحقق من props وتضبط قيمًا افتراضية؟", "How do you validate props and set defaults?",
        `بصيغة الكائن في ${k("defineProps")}: النوع ${k("type")}، والإلزام ${k("required")}، والافتراضي ${k("default")} (دالة للكائنات والمصفوفات)، ودالة ${k("validator")} للقيود المخصصة. وفي TypeScript يمكن الإعلان بواجهة مع ${k("withDefaults")}. التحقق للتطوير فقط ولا يحمي الإنتاج.`,
        `With the object syntax of ${k("defineProps")}: ${k("type")}, ${k("required")}, ${k("default")} (a function for objects and arrays) and a ${k("validator")} function for custom constraints. In TypeScript you can declare it with an interface plus ${k("withDefaults")}. Validation is for development only and does not protect production.`),
      IQ("mid", "ما مشكلة تفكيك props إلى متغيرات؟", "What is the problem with destructuring props into variables?",
        `قبل Vue 3.5 تفقد المتغيرات المفككة التفاعل لأنها نسخ قيم، فتستخدم ${k("toRefs")} أو ${k("toRef")}. ومن 3.5 يحوّل المترجم التفكيك داخل ${k("script setup")} إلى وصول تفاعلي، لكن تمرير المتغير المفكك إلى watch يتطلب دالة getter.`,
        `Before Vue 3.5 destructured variables lose reactivity because they are value copies, so you use ${k("toRefs")} or ${k("toRef")}. From 3.5 the compiler turns destructuring inside ${k("script setup")} into reactive access, but passing a destructured variable to a watch still requires a getter function.`),
      IQ("senior", "كيف تتعامل مع كثرة props (prop drilling) وما البدائل؟", "How do you deal with many props (prop drilling) and what are the alternatives?",
        `أولًا أعيد النظر في الحدود: ربما يجب تجميع props في كائن معبّر أو استخدام slots لتمرير محتوى بدل بيانات. للتمرير عبر طبقات عدة أستخدم ${k("provide/inject")} أو مخزنًا مثل Pinia، لكن أحافظ على صراحة العقد في الحالات المحلية لأن الاعتماد الخفي يصعّب الاختبار وإعادة الاستخدام.`,
        `First I revisit the boundaries: props might be grouped into a meaningful object, or slots can pass content instead of data. For passing through many layers I use ${k("provide/inject")} or a store such as Pinia, but I keep the contract explicit for local cases because hidden dependencies make testing and reuse harder.`),
    ],
    refs: [
      vue("guide/components/props.html", "Props", "Props"),
      vue("guide/components/provide-inject.html", "Provide / Inject", "Provide / Inject"),
    ],
    quiz: [
      Q(`مكوّن يعلن <code>tags: { type: Array, default: [] }</code>. ما المشكلة؟`,
        `A component declares <code>tags: { type: Array, default: [] }</code>. What is the problem?`,
        [[`لا مشكلة`, `No problem`],
         [`القيم الافتراضية للمصفوفات والكائنات يجب أن تكون دالة تُرجعها لتجنب مشاركة نفس المرجع`, `Defaults for arrays and objects must be a factory function to avoid sharing the same reference`],
         [`Array ليس نوعًا مدعومًا`, `Array is not a supported type`], [`default لا يعمل مع required`, `default does not work with required`]], 1,
        `القيمة الحرفية تُنشأ مرة واحدة فتُشارك بين النسخ. الدالة ${k("default: () => []")} تنشئ مصفوفة جديدة لكل نسخة، وVue يحذّر من الشكل الأول.`,
        `A literal value is created once and shared between instances. The function ${k("default: () => []")} creates a fresh array per instance, and Vue warns about the first form.`),
    ],
  },

  "vue-15": {
    deep: [
      { t: D("Events و emits: العقد بين الابن والأب", "Events and emits: the contract between child and parent"),
        html: D(
          p(`الابن يعلن أحداثه بـ ${k("defineEmits")} ويطلقها بـ ${k("emit")}، والأب يستمع بـ ${k("@name")}. الإعلان يوثّق العقد ويسمح بالتحقق، ويمنع تمرير المستمع كسمة أصلية على الجذر. أسماء الأحداث تُكتب camelCase في الإطلاق وتقابلها kebab-case في القالب، والأحداث لا تفور (bubble) كأحداث DOM.`) + C15 +
          p(`المعدِّلات ${k(".once")} متاحة لأحداث المكوّنات، أما ${k(".stop")} و${k(".prevent")} فتخص أحداث DOM. وللتمرير الثنائي استخدم النمط ${k("update:prop")} أو ${k("v-model")}. وحمولة الحدث يجب أن تكون صغيرة وواضحة ويفضّل كائن بدل عدة وسائط.`),
          p(`The child declares its events with ${k("defineEmits")} and fires them with ${k("emit")}, and the parent listens with ${k("@name")}. The declaration documents the contract and allows validation, and prevents the listener from falling through as a native attribute on the root. Event names are camelCase when emitting and map to kebab-case in the template, and component events do not bubble like DOM events.`) + C15 +
          p(`The ${k(".once")} modifier works for component events, while ${k(".stop")} and ${k(".prevent")} concern DOM events. For two-way flow use the ${k("update:prop")} pattern or ${k("v-model")}. The event payload should be small and clear, preferably an object instead of several arguments.`)) },
    ],
    interview: [
      IQ("junior", "كيف يرسل الابن معلومة إلى الأب؟", "How does a child send information to the parent?",
        `يطلق حدثًا مخصصًا بـ ${k("emit('name', payload)")} ويستمع الأب بـ ${k("@name=&quot;handler&quot;")} ويستقبل الحمولة كوسيط للدالة. هكذا يبقى التدفق: props للأسفل وأحداث للأعلى.`,
        `It fires a custom event with ${k("emit('name', payload)")} and the parent listens with ${k("@name=&quot;handler&quot;")} and receives the payload as the function argument. This keeps the flow: props down, events up.`),
      IQ("junior", "ما فائدة إعلان الأحداث بـ defineEmits؟", "What is the benefit of declaring events with defineEmits?",
        `يوثّق ما يطلقه المكوّن، ويمنح أدوات التطوير إكمالًا وفحص أنواع، ويمنع المستمعين المعلنين من الانتقال كسمات أصلية إلى عنصر الجذر فلا يُستدعى المعالج مرتين.`,
        `It documents what the component emits, gives tooling completion and type checking, and stops declared listeners from falling through as native attributes onto the root element so the handler is not called twice.`),
      IQ("mid", "كيف تتحقق من حمولة الحدث؟", "How do you validate an event payload?",
        `بإعلان الأحداث بصيغة الكائن حيث تكون القيمة دالة تستقبل الوسائط وترجع منطقيًا؛ إن أرجعت false يظهر تحذير في التطوير. وفي TypeScript تُعلن الأنواع مباشرة بواجهة. هذا فحص للتطوير ولا يمنع وصول الحدث.`,
        `By declaring events with the object syntax where the value is a function that receives the arguments and returns a boolean; if it returns false a development warning appears. In TypeScript the types are declared directly with an interface. This is a development check and does not stop the event from arriving.`),
      IQ("mid", "متى تستخدم v-model بدل prop مع حدث؟", "When do you use v-model instead of a prop with an event?",
        `${k("v-model")} هو اختصار لـ prop باسم ${k("modelValue")} وحدث ${k("update:modelValue")}. أستخدمه حين يمثل المكوّن قيمة واحدة قابلة للتحرير (حقل، مفتاح تبديل) ليكتب الأب أقل. أما الأحداث الحرة (إرسال، إغلاق) فلا تُمثّل حالة فتبقى أحداثًا عادية.`,
        `${k("v-model")} is shorthand for a prop named ${k("modelValue")} and an event ${k("update:modelValue")}. I use it when the component represents a single editable value (a field, a toggle) so the parent writes less. Free-form events (submit, close) do not represent state and stay as regular events.`),
      IQ("senior", "متى يكون استخدام الأحداث خيارًا سيئًا للتواصل؟", "When are events a poor choice for communication?",
        `حين تتسلسل الأحداث عبر طبقات عدة (event drilling)، أو حين يحتاج مكوّنان بعيدان نفس الحالة. هنا مخزن (Pinia) أو provide/inject أنسب. كما أتجنب ناقل أحداث عام (event bus) لأنه يخفي من يرسل ومن يستقبل ويسرّب المستمعين إن لم تُزَل.`,
        `When events chain through several layers (event drilling), or when two distant components need the same state. A store (Pinia) or provide/inject fits better there. I also avoid a global event bus because it hides who sends and who receives, and leaks listeners if they are not removed.`),
    ],
    refs: [
      vue("guide/components/events.html", "أحداث المكوّنات", "Component events"),
      vue("guide/components/v-model.html", "v-model على المكوّنات", "Component v-model"),
    ],
    quiz: [
      Q(`الابن لا يعلن <code>emits</code> ويطلق <code>click</code> بينما الأب يكتب <code>@click=&quot;go&quot;</code> على المكوّن. ما الذي قد يحدث؟`,
        `The child does not declare <code>emits</code> and fires <code>click</code> while the parent writes <code>@click=&quot;go&quot;</code> on the component. What may happen?`,
        [[`لا يعمل المعالج أبدًا`, `The handler never runs`],
         [`قد يُستدعى المعالج مرتين: مرة من الحدث المطلق ومرة من نقرة DOM الأصلية على الجذر`, `The handler may run twice: once from the emitted event and once from the native DOM click on the root`],
         [`خطأ في الترجمة`, `A compile error`], [`يُتجاهل الحدث المطلق`, `The emitted event is ignored`]], 1,
        `المستمع غير المعلن ينتقل إلى الجذر كمستمع أصلي. إعلان ${k("click")} في ${k("emits")} يزيل هذا الازدواج.`,
        `An undeclared listener falls through to the root as a native listener. Declaring ${k("click")} in ${k("emits")} removes the duplication.`),
    ],
  },

  "vue-16": {
    deep: [
      { t: D("Composition API: تنظيم المنطق حسب الاهتمام", "Composition API: organizing logic by concern"),
        html: D(
          p(`في Options API يتوزع المنطق الواحد على ${k("data")} و${k("methods")} و${k("computed")}. أما Composition API فتجمع الكود المرتبط معًا داخل ${k("setup")}، ويسهل استخراجه إلى دالة composable تُرجع حالة ودوالًا قابلة لإعادة الاستخدام، بخلاف mixins التي تخفي مصدر الأسماء وتتصادم.`) + C16 +
          p(`${k("script setup")} هو الشكل الموصى به: كل ما يُعرَّف على المستوى الأعلى متاح للقالب مباشرة دون ${k("return")}. تذكّر أن ${k("ref")} تُقرأ وتُكتب بـ ${k(".value")} في JavaScript وتُفكّ تلقائيًا في القالب، وأن ${k("this")} غير متاح داخل ${k("setup")}.`),
          p(`In the Options API one piece of logic is spread across ${k("data")}, ${k("methods")} and ${k("computed")}. The Composition API groups related code together inside ${k("setup")}, and it is easy to extract into a composable function returning reusable state and functions, unlike mixins which hide the origin of names and collide.`) + C16 +
          p(`${k("script setup")} is the recommended form: everything defined at the top level is available to the template directly without ${k("return")}. Remember that a ${k("ref")} is read and written with ${k(".value")} in JavaScript and is unwrapped automatically in the template, and that ${k("this")} is not available inside ${k("setup")}.`)) },
    ],
    interview: [
      IQ("junior", "ما الفرق بين Options API و Composition API؟", "What is the difference between the Options API and the Composition API?",
        `Options API ينظم الكود حسب النوع (data وmethods وcomputed) بكائن خيارات. Composition API ينظمه حسب المنطق داخل ${k("setup")} باستخدام دوال مثل ${k("ref")} و${k("computed")}. كلاهما رسمي ويمكن خلطهما، وCompositon أفضل للمكوّنات الكبيرة وإعادة الاستخدام.`,
        `The Options API organizes code by type (data, methods, computed) through an options object. The Composition API organizes it by logic inside ${k("setup")} using functions such as ${k("ref")} and ${k("computed")}. Both are official and can be mixed, and Composition is better for large components and reuse.`),
      IQ("junior", "ماذا يفعل script setup؟", "What does script setup do?",
        `صيغة مختصرة لتعريف ${k("setup")}: تُعرض كل المتغيرات والدوال والمكوّنات المستوردة على المستوى الأعلى للقالب تلقائيًا، وتُستخدم فيه الماكرو مثل ${k("defineProps")} و${k("defineEmits")}، وتُترجم إلى كود أكفأ.`,
        `A concise way to define ${k("setup")}: all top-level variables, functions and imported components are exposed to the template automatically, macros such as ${k("defineProps")} and ${k("defineEmits")} are used in it, and it compiles to more efficient code.`),
      IQ("mid", "ما هو composable وكيف يختلف عن mixin؟", "What is a composable and how does it differ from a mixin?",
        `دالة تستعمل واجهات التفاعل وتُرجع حالة ودوالًا، مثل ${k("useMouse()")}. الفرق أن المستهلك يسمّي ما يستلمه صراحة فلا تصادم أسماء، ومصدر كل قيمة واضح، ويمكن تمرير معاملات وتركيب composables داخل بعضها، وهو ما تعجز عنه mixins.`,
        `A function that uses the reactivity APIs and returns state and functions, such as ${k("useMouse()")}. The difference is that the consumer names what it receives explicitly so there are no name collisions, the origin of every value is clear, and you can pass parameters and compose composables inside each other, which mixins cannot do.`),
      IQ("mid", "أين يجوز استدعاء composables وما القيود؟", "Where can composables be called and what are the constraints?",
        `بشكل متزامن داخل ${k("setup")} أو ${k("script setup")} (أو داخل composable آخر) لأن الربط بالنسخة الحالية يعتمد على السياق النشط، ولا تُستدعى بعد ${k("await")} عادي أو في معالجات أحداث لاحقة. هذا يضمن ربط hooks والـ watchers وتنظيفها تلقائيًا عند التدمير.`,
        `Synchronously inside ${k("setup")} or ${k("script setup")} (or inside another composable) because binding to the current instance depends on the active context, and not after a plain ${k("await")} or in later event handlers. This guarantees hooks and watchers are bound and cleaned up automatically on destroy.`),
      IQ("senior", "كيف تصمم composable قابلًا للاختبار وآمنًا للتنظيف؟", "How do you design a composable that is testable and safe to clean up?",
        `أجعل المدخلات تقبل ref أو قيمة عبر ${k("toValue")}، وأرجع كائنًا بقيم refs وأفصل الآثار الجانبية (مستمعات، مؤقتات) وأنظّفها بـ ${k("onScopeDispose")}. بهذا يعمل خارج المكوّنات داخل ${k("effectScope")} في الاختبارات، ولا يتسرب شيء عند إعادة الاستخدام.`,
        `I let inputs accept a ref or a value through ${k("toValue")}, return an object of refs, and isolate side effects (listeners, timers) and clean them up with ${k("onScopeDispose")}. That way it works outside components inside an ${k("effectScope")} in tests, and nothing leaks on reuse.`),
    ],
    refs: [
      vue("guide/extras/composition-api-faq.html", "أسئلة Composition API", "Composition API FAQ"),
      vue("guide/reusability/composables.html", "Composables", "Composables"),
    ],
    quiz: [
      Q(`دالة composable تُستدعى داخل معالج نقر بعد تحميل الصفحة وتستعمل <code>onMounted</code> داخلها. ما النتيجة؟`,
        `A composable is called inside a click handler after the page has loaded and uses <code>onMounted</code> inside it. What is the result?`,
        [[`يعمل بشكل طبيعي`, `It works normally`],
         [`تحذير لأن لا نسخة مكوّن نشطة، فلا يُسجَّل الـ hook`, `A warning because there is no active component instance, so the hook is not registered`],
         [`يُنفَّذ الـ hook فورًا`, `The hook runs immediately`], [`يُنفَّذ مرتين`, `It runs twice`]], 1,
        `تسجيل hooks يحتاج سياق ${k("setup")} النشط. خارجه يُحذَّر ولا يعمل الـ hook.`,
        `Registering hooks needs the active ${k("setup")} context. Outside it Vue warns and the hook does not work.`),
    ],
  },

  "vue-17": {
    deep: [
      { t: D("ref و reactive: الفخاخ وبدائل الأداء", "ref and reactive: pitfalls and performance alternatives"),
        html: D(
          p(`${k("reactive")} يعمل على الكائنات فقط ويرجع Proxy، وفقدان التفاعل يحدث عند التفكيك أو إعادة إسناد المتغير بكائن جديد. ${k("ref")} يلف أي قيمة في كائن بخاصية ${k("value")}، ويحافظ على الإحالة عند تمريره أو إعادة إسناده، ولذلك يفضله كثيرون كخيار افتراضي.`) + C17 +
          p(`التفاعل عميق افتراضيًا، وقد يكلّف مع هياكل ضخمة. ${k("shallowRef")} يتتبع استبدال ${k("value")} فقط، و${k("markRaw")} يستثني كائنًا من التحويل، و${k("toRaw")} يعيد الأصل. وكائنات المكتبات (خرائط، محررات) تفضَّل خارج التفاعل العميق.`),
          p(`${k("reactive")} works on objects only and returns a Proxy, and reactivity is lost on destructuring or on reassigning the variable with a new object. ${k("ref")} wraps any value in an object with a ${k("value")} property and keeps the reference when passed around or reassigned, which is why many people prefer it as the default.`) + C17 +
          p(`Reactivity is deep by default, which can be costly with huge structures. ${k("shallowRef")} tracks only replacement of ${k("value")}, ${k("markRaw")} excludes an object from conversion, and ${k("toRaw")} returns the original. Library objects (maps, editors) are better kept outside deep reactivity.`)) },
    ],
    interview: [
      IQ("junior", "ما الفرق بين ref و reactive؟", "What is the difference between ref and reactive?",
        `${k("ref")} يقبل أي نوع ويُقرأ بـ ${k(".value")} في JavaScript، و${k("reactive")} للكائنات والمصفوفات ويُستخدم مباشرة دون ${k(".value")}. في القالب تُفكّ refs من المستوى الأعلى تلقائيًا.`,
        `${k("ref")} accepts any type and is read with ${k(".value")} in JavaScript, while ${k("reactive")} is for objects and arrays and is used directly without ${k(".value")}. In the template top-level refs are unwrapped automatically.`),
      IQ("junior", "لماذا يحتاج ref إلى .value؟", "Why does ref need .value?",
        `لأن JavaScript لا تستطيع اعتراض تغيير متغير بسيط. الـ ref كائن بخاصية ${k("value")} لها getter وsetter يتتبعان القراءة ويطلقان التحديث عند الكتابة.`,
        `Because JavaScript cannot intercept changes to a plain variable. A ref is an object with a ${k("value")} property that has a getter and setter which track reads and trigger updates on write.`),
      IQ("mid", "كيف تفقد reactive تفاعله وكيف تتجنب ذلك؟", "How does reactive lose reactivity and how do you avoid it?",
        `بتفكيك الخصائص إلى متغيرات (تصبح نسخًا)، أو إسناد الكائن إلى متغير جديد، أو تمرير خاصية بدل الكائن. الحل: استخدم ${k("toRefs")} أو ${k("toRef")}، أو مرّر الكائن نفسه، أو استخدم ${k("ref")} لتعدّل ${k(".value")} بكائن جديد دون كسر الإحالة.`,
        `By destructuring properties into variables (they become copies), assigning the object to a new variable, or passing a property instead of the object. The fix: use ${k("toRefs")} or ${k("toRef")}, pass the object itself, or use ${k("ref")} so you can replace ${k(".value")} with a new object without breaking the reference.`),
      IQ("mid", "متى تستخدم shallowRef؟", "When do you use shallowRef?",
        `حين تحمل البيانات هيكلًا ضخمًا أو كائنات غير مناسبة للتحويل إلى Proxy (نسخة مكتبة، بيانات مستلمة بالجملة) وتغيّرها باستبدال القيمة كاملة. يتجنب كلفة التتبع العميق، وللإجبار على التحديث بعد تعديل داخلي استخدم ${k("triggerRef")}.`,
        `When the data holds a huge structure or objects unsuited to Proxy conversion (a library instance, bulk-received data) and you change it by replacing the whole value. It avoids the cost of deep tracking, and to force an update after an internal mutation use ${k("triggerRef")}.`),
      IQ("senior", "كيف يتتبع نظام التفاعل الاعتماديات داخليًا؟", "How does the reactivity system track dependencies internally?",
        `عند تشغيل effect (قالب أو computed أو watcher) يسجَّل كأنه الـ effect النشط. كل قراءة عبر getter في Proxy أو ref تربط الخاصية بذلك الـ effect في خريطة اعتماديات، وكل كتابة تجد effects المرتبطة وتجدولها. لهذا فقراءة قيمة خارج effect لا تُتتبَّع، وتختلف الاعتماديات بين التشغيلات حسب الفروع المنفّذة.`,
        `When an effect (template, computed or watcher) runs it is registered as the active effect. Every read through a getter in a Proxy or ref links that property to the effect in a dependency map, and every write finds the linked effects and schedules them. That is why reading a value outside an effect is not tracked, and dependencies differ between runs depending on which branches executed.`),
    ],
    refs: [
      vue("guide/essentials/reactivity-fundamentals.html", "أساسيات التفاعل", "Reactivity fundamentals"),
      vue("guide/extras/reactivity-in-depth.html", "التفاعل بعمق", "Reactivity in depth"),
    ],
    quiz: [
      Q(`بعد <code>const s = shallowRef({ x: 1 }); s.value.x++</code> هل يتحدث القالب الذي يعرض <code>s.value.x</code>؟`,
        `After <code>const s = shallowRef({ x: 1 }); s.value.x++</code> does a template displaying <code>s.value.x</code> update?`,
        [[`نعم دائمًا`, `Yes, always`],
         [`لا، لأن shallowRef يتتبع استبدال value فقط ولا يتتبع الخصائص الداخلية`, `No, because shallowRef tracks only replacement of value and not inner properties`],
         [`نعم لكن بعد ثانية`, `Yes, but after a second`], [`خطأ في التشغيل`, `A runtime error`]], 1,
        `التتبع سطحي: يلزم ${k("s.value = { x: 2 }")} أو ${k("triggerRef(s)")} لإطلاق التحديث.`,
        `Tracking is shallow: you need ${k("s.value = { x: 2 }")} or ${k("triggerRef(s)")} to trigger the update.`),
    ],
  },

  "vue-18": {
    deep: [
      { t: D("watch: المصادر والتنظيف وتوقيت التنفيذ", "watch: sources, cleanup and flush timing"),
        html: D(
          p(`${k("watch")} يراقب مصدرًا صريحًا (ref أو getter أو مصفوفة منها) ويعطيك القيمة الجديدة والقديمة، بينما ${k("watchEffect")} يشغّل الدالة فورًا ويتتبع تلقائيًا كل ما تقرؤه. لمراقبة خاصية داخل reactive استخدم getter، فتمرير الخاصية نفسها لا يُتتبَّع. ومراقبة كائن reactive عميقة افتراضيًا.`) + C18 +
          p(`الدالة ${k("onCleanup")} تُنفَّذ قبل الاستدعاء التالي أو عند الإيقاف، وهي المكان الصحيح لإلغاء الطلبات القديمة وتفادي سباق الاستجابات. الخيار ${k("flush")} يحدد التوقيت: ${k("pre")} افتراضيًا قبل تحديث DOM، و${k("post")} بعده، و${k("sync")} فورًا. والـ watchers في ${k("setup")} تتوقف تلقائيًا مع المكوّن، أما المنشأة بعد await فيجب إيقافها يدويًا.`),
          p(`${k("watch")} observes an explicit source (a ref, a getter or an array of them) and gives you the new and old value, while ${k("watchEffect")} runs the function immediately and automatically tracks everything it reads. To watch a property inside a reactive object use a getter, since passing the property itself is not tracked. Watching a reactive object is deep by default.`) + C18 +
          p(`The ${k("onCleanup")} function runs before the next call or on stop, and it is the right place to cancel stale requests and avoid response races. The ${k("flush")} option sets timing: ${k("pre")} by default before the DOM update, ${k("post")} after it, and ${k("sync")} immediately. Watchers created in ${k("setup")} stop automatically with the component, while ones created after an await must be stopped manually.`)) },
    ],
    interview: [
      IQ("junior", "متى أستخدم watch ومتى computed؟", "When do I use watch and when computed?",
        `${k("computed")} لاشتقاق قيمة من حالة أخرى (مخزّنة مؤقتًا وبلا آثار جانبية). ${k("watch")} لتنفيذ أثر جانبي استجابة لتغيّر، مثل طلب شبكة أو حفظ في التخزين. إن كان الناتج قيمة تُعرض فاستخدم computed.`,
        `${k("computed")} derives a value from other state (cached and free of side effects). ${k("watch")} performs a side effect in response to a change, such as a network request or saving to storage. If the result is a value to display, use computed.`),
      IQ("junior", "ما الفرق بين watch و watchEffect؟", "What is the difference between watch and watchEffect?",
        `${k("watch")} يحدد مصدره صراحة ويكون كسولًا افتراضيًا ويعطي القيمة القديمة. ${k("watchEffect")} يشتغل فورًا ويتتبع الاعتماديات تلقائيًا من داخل الدالة، ولا يعطي القيمة القديمة، وهو أقصر عندما تكون الاعتماديات كثيرة.`,
        `${k("watch")} names its source explicitly, is lazy by default and gives the old value. ${k("watchEffect")} runs immediately and tracks dependencies automatically from inside the function, does not give the old value, and is shorter when there are many dependencies.`),
      IQ("mid", "لماذا لا يعمل watch على خاصية داخل reactive عند تمريرها مباشرة؟", "Why does watch not work on a property inside reactive when passed directly?",
        `لأن ${k("watch(state.count, cb)")} يمرر رقمًا عاديًا لحظة الاستدعاء ولا مصدرًا تفاعليًا. الصيغة الصحيحة getter: ${k("watch(() => state.count, cb)")} ليقرأ Vue الخاصية داخل effect ويتتبعها.`,
        `Because ${k("watch(state.count, cb)")} passes a plain number at call time and not a reactive source. The correct form is a getter: ${k("watch(() => state.count, cb)")} so Vue reads the property inside an effect and tracks it.`),
      IQ("mid", "كيف تتفادى سباق الطلبات داخل watcher؟", "How do you avoid request races inside a watcher?",
        `استخدم ${k("onCleanup")} لإلغاء الطلب السابق بـ ${k("AbortController")} أو لتعليم نتيجته كمتجاوزة قبل أن يعالج الطلب الجديد. بدون ذلك قد تصل استجابة قديمة متأخرة بعد الجديدة فتكتب فوقها.`,
        `Use ${k("onCleanup")} to cancel the previous request with ${k("AbortController")} or to mark its result stale before the new request is handled. Without it an old late response may arrive after the new one and overwrite it.`),
      IQ("senior", "ما مخاطر watchers على التصميم وما البدائل؟", "What risks do watchers pose to design and what are the alternatives?",
        `سلاسل watchers التي تعدّل حالة تثير watchers أخرى تصنع تدفقًا يصعب تتبعه وقد تدور في حلقات، وتُخفي السبب الحقيقي للتغيّر. أفضّل computed للاشتقاق، ومعالجة الحدث مباشرة عند مصدره (دالة تغيّر الحالة وتنفذ الأثر)، وأبقي watch للآثار الجانبية الحقيقية المرتبطة بتغيّر خارجي كمعاملات الراوتر.`,
        `Chains of watchers that mutate state and trigger other watchers create a flow that is hard to trace and can loop, and they hide the real cause of a change. I prefer computed for derivation and handling the event directly at its source (a function that changes state and performs the effect), and keep watch for real side effects tied to an external change such as router params.`),
    ],
    refs: [
      vue("guide/essentials/watchers.html", "Watchers", "Watchers"),
      vue("guide/essentials/computed.html", "الخصائص المحسوبة", "Computed properties"),
    ],
    quiz: [
      Q(`<code>watch(() => state.user, cb)</code> ثم <code>state.user.name = &quot;B&quot;</code>. هل يُستدعى <code>cb</code>؟`,
        `<code>watch(() => state.user, cb)</code> then <code>state.user.name = &quot;B&quot;</code>. Is <code>cb</code> called?`,
        [[`نعم دائمًا`, `Yes, always`],
         [`لا، لأن الـ getter يرجع المرجع نفسه فلا يتغير، إلا مع الخيار deep`, `No, because the getter returns the same reference which does not change, unless the deep option is used`],
         [`نعم مرتين`, `Yes, twice`], [`خطأ`, `An error`]], 1,
        `الـ getter يتتبع ${k("state.user")} فقط لا الخصائص الداخلية. أضف ${k("{ deep: true }")} لتتبعها.`,
        `The getter tracks only ${k("state.user")}, not the inner properties. Add ${k("{ deep: true }")} to track them.`),
    ],
  },

  "vue-19": {
    deep: [
      { t: D("دورة الحياة: ما يجري ومتى", "Lifecycle: what happens and when"),
        html: D(
          p(`ترتيب المكوّن: إنشاء (setup) ثم ${k("onBeforeMount")} فالتركيب ${k("onMounted")}، وعند تغيّر الحالة ${k("onBeforeUpdate")} و${k("onUpdated")}، وعند الإزالة ${k("onBeforeUnmount")} و${k("onUnmounted")}. DOM الخاص بالمكوّن متاح في ${k("onMounted")} فقط، وكل ما يُنشأ هناك من مؤقتات ومستمعات خارجية يجب إزالته في ${k("onBeforeUnmount")}.`) + C19 +
          p(`${k("onUpdated")} يُستدعى بعد كل تحديث DOM فلا تعدّل فيه الحالة لأنك قد تصنع حلقة. لانتظار تحديث DOM بعد تغيير بعينه استخدم ${k("nextTick")}. في الأب والابن يُركَّب الابن قبل الأب (mounted للابن أولًا)، وفي التصيير على الخادم (SSR) لا تُنفَّذ hooks التركيب.`),
          p(`Component order: creation (setup), then ${k("onBeforeMount")} and mount ${k("onMounted")}, on state change ${k("onBeforeUpdate")} and ${k("onUpdated")}, and on removal ${k("onBeforeUnmount")} and ${k("onUnmounted")}. The component DOM is available only in ${k("onMounted")}, and everything created there such as timers and external listeners must be removed in ${k("onBeforeUnmount")}.`) + C19 +
          p(`${k("onUpdated")} runs after every DOM update so do not mutate state in it because you may create a loop. To wait for the DOM after a specific change use ${k("nextTick")}. With parent and child the child is mounted before the parent (the child's mounted runs first), and in server-side rendering (SSR) the mount hooks do not run.`)) },
    ],
    interview: [
      IQ("junior", "أين أجلب البيانات الأولية للمكوّن؟", "Where do I fetch the initial data of a component?",
        `يمكن البدء مباشرة في ${k("setup")} (أو ${k("await")} في ${k("script setup")} مع Suspense)، أو في ${k("onMounted")} إن احتجت DOM. المهم عرض حالة تحميل وخطأ، وإلغاء الطلب عند الإزالة.`,
        `You can start directly in ${k("setup")} (or ${k("await")} in ${k("script setup")} with Suspense), or in ${k("onMounted")} if you need the DOM. What matters is showing loading and error states, and cancelling the request on unmount.`),
      IQ("junior", "ما الفرق بين onMounted و onBeforeMount؟", "What is the difference between onMounted and onBeforeMount?",
        `في ${k("onBeforeMount")} لم يُنشأ DOM المكوّن بعد، وفي ${k("onMounted")} صار موجودًا ويمكن قياسه أو تمرير عناصره لمكتبة. معظم الأعمال تحتاج الثاني.`,
        `In ${k("onBeforeMount")} the component DOM has not been created yet, while in ${k("onMounted")} it exists and can be measured or handed to a library. Most work needs the second one.`),
      IQ("mid", "كيف تنظف الموارد ولماذا؟", "How do you clean up resources and why?",
        `أزل المؤقتات والمستمعات على ${k("window")} والاشتراكات في ${k("onBeforeUnmount")} أو ${k("onUnmounted")}. إهمال ذلك يسرّب الذاكرة ويُبقي معالجات تعمل على مكوّن مدمَّر. وفي composables استخدم ${k("onScopeDispose")} ليعمل التنظيف أينما استُخدم.`,
        `Remove timers, ${k("window")} listeners and subscriptions in ${k("onBeforeUnmount")} or ${k("onUnmounted")}. Neglecting this leaks memory and leaves handlers running on a destroyed component. In composables use ${k("onScopeDispose")} so cleanup works wherever they are used.`),
      IQ("mid", "ما دور nextTick ومتى تحتاجه؟", "What does nextTick do and when do you need it?",
        `تغييرات الحالة تُجمَّع ويُحدَّث DOM بشكل غير متزامن. ${k("await nextTick()")} ينتظر انتهاء التحديث فتقرأ DOM المحدَّث، مثل قياس عنصر بعد إضافته أو تركيز حقل ظهر للتو.`,
        `State changes are batched and the DOM is updated asynchronously. ${k("await nextTick()")} waits for the update to finish so you read the updated DOM, such as measuring an element after adding it or focusing a field that just appeared.`),
      IQ("senior", "كيف تتعامل hooks مع SSR و KeepAlive والأخطاء؟", "How do hooks interact with SSR, KeepAlive and errors?",
        `في SSR تعمل ${k("setup")} فقط ولا تعمل hooks التركيب، فلا تلمس ${k("window")} خارجها. مع KeepAlive لا يُدمَّر المكوّن عند التبديل، فتُستخدم ${k("onActivated")} و${k("onDeactivated")} لإيقاف العمل واستئنافه. ويلتقط ${k("onErrorCaptured")} أخطاء الأحفاد، وإرجاع false يوقف تصاعدها إلى المعالج العام.`,
        `In SSR only ${k("setup")} runs and the mount hooks do not, so do not touch ${k("window")} outside them. With KeepAlive the component is not destroyed on switching, so ${k("onActivated")} and ${k("onDeactivated")} are used to pause and resume work. ${k("onErrorCaptured")} catches errors from descendants, and returning false stops them from propagating to the global handler.`),
    ],
    refs: [
      vue("guide/essentials/lifecycle.html", "دورة حياة المكوّن", "Lifecycle hooks"),
      vue("api/composition-api-lifecycle.html", "واجهة Lifecycle hooks", "Lifecycle hooks API"),
    ],
    quiz: [
      Q(`أب وابن كلاهما يستخدم <code>onMounted</code>. ما الترتيب؟`,
        `A parent and a child both use <code>onMounted</code>. What is the order?`,
        [[`الأب ثم الابن`, `Parent then child`],
         [`الابن ثم الأب لأن التركيب يكتمل من الداخل للخارج`, `Child then parent because mounting completes from the inside out`],
         [`معًا في نفس اللحظة`, `Both at the same moment`], [`عشوائي`, `Random`]], 1,
        `يُركَّب الأبناء أولًا، لذا يرى ${k("onMounted")} في الأب DOM الأبناء مكتملًا.`,
        `Children mount first, so ${k("onMounted")} in the parent sees the children's DOM complete.`),
    ],
  },

  "vue-20": {
    deep: [
      { t: D("النماذج والتحقق: تصميم الحالة ورسائل الخطأ", "Forms and validation: state design and error messages"),
        html: D(
          p(`ابدأ بحالة نموذج واحدة (reactive) وخريطة touched وخاصية محسوبة للأخطاء مشتقة من القيم. اعرض الخطأ للحقل فقط بعد لمسه أو بعد محاولة الإرسال، وإلا يرى المستخدم أخطاء قبل أن يكتب. وعطّل زر الإرسال أثناء الطلب لمنع التكرار.`) + C20 +
          p(`التحقق في المتصفح لتحسين التجربة فقط، ويجب تكراره في الخادم لأنه لا يمكن الوثوق بالعميل. أعد أخطاء الخادم إلى الحقول الصحيحة. واستخدم سمات HTML الأصلية (${k("required")} و${k("type=&quot;email&quot;")} و${k("pattern")}) مع ${k("aria-invalid")} و${k("aria-describedby")} لإتاحة الوصول، ومكتبات مثل VeeValidate أو Zod عند تعقّد القواعد.`),
          p(`Start with one form state (reactive), a touched map and a computed property for errors derived from the values. Show an error for a field only after it was touched or after a submit attempt, otherwise the user sees errors before typing. Disable the submit button during the request to prevent duplicates.`) + C20 +
          p(`Browser validation only improves the experience and must be repeated on the server because the client cannot be trusted. Map server errors back to the right fields. Use native HTML attributes (${k("required")}, ${k("type=&quot;email&quot;")}, ${k("pattern")}) together with ${k("aria-invalid")} and ${k("aria-describedby")} for accessibility, and libraries such as VeeValidate or Zod when rules grow complex.`)) },
    ],
    interview: [
      IQ("junior", "كيف تمنع إعادة تحميل الصفحة عند إرسال النموذج؟", "How do you prevent page reload on form submit?",
        `بالمعدِّل ${k("@submit.prevent=&quot;onSubmit&quot;")} الذي يستدعي ${k("preventDefault")} ثم تنفذ منطقك بنفسك. بدونه يرسل المتصفح النموذج ويعيد تحميل الصفحة.`,
        `With the modifier ${k("@submit.prevent=&quot;onSubmit&quot;")} which calls ${k("preventDefault")} and then you run your own logic. Without it the browser submits the form and reloads the page.`),
      IQ("junior", "لماذا نحتاج التحقق في الخادم رغم التحقق في العميل؟", "Why do we need server validation despite client validation?",
        `لأن العميل يمكن تعديله أو تجاوزه بسهولة (أدوات المطور أو طلب مباشر)، فالتحقق في المتصفح للراحة فقط، وحماية البيانات والأمان تُبنى على الخادم.`,
        `Because the client can be modified or bypassed easily (developer tools or a direct request), so browser validation is for convenience only, and data protection and security are built on the server.`),
      IQ("mid", "متى تعرض رسالة الخطأ؟", "When do you show an error message?",
        `بعد أن يلمس المستخدم الحقل (عند blur) أو عند محاولة الإرسال، وتُحدَّث لحظيًا بعد ذلك. عرضها من أول ضغطة يزعج المستخدم، وعرضها عند الإرسال فقط يؤخر التصحيح. وأربطها بالحقل بـ ${k("aria-describedby")}.`,
        `After the user touches the field (on blur) or on a submit attempt, and update it live afterward. Showing it from the first keystroke annoys the user, and showing it only on submit delays correction. Link it to the field with ${k("aria-describedby")}.`),
      IQ("mid", "كيف تعالج رفع الملفات ومدخلات الأرقام في v-model؟", "How do you handle file uploads and number inputs with v-model?",
        `${k("v-model")} لا يعمل مع ${k("type=&quot;file&quot;")}، فاستمع إلى ${k("@change")} واقرأ ${k("event.target.files")}. وللأرقام يطبق Vue تحويلًا تلقائيًا على ${k("type=&quot;number&quot;")}، لكن الحقل الفارغ يعطي نصًا فارغًا لذا تحقق منه ولا تفترض رقمًا.`,
        `${k("v-model")} does not work with ${k("type=&quot;file&quot;")}, so listen to ${k("@change")} and read ${k("event.target.files")}. For numbers Vue converts automatically on ${k("type=&quot;number&quot;")}, but an empty field gives an empty string so check for it and do not assume a number.`),
      IQ("senior", "كيف تصمم نظام نماذج قابلًا للتوسع عبر التطبيق؟", "How would you design a scalable form system across an application?",
        `أفصل ثلاث طبقات: مخطط قواعد (Zod أو ما شابه) يُشارك بين العميل والخادم، وcomposable ${k("useForm")} يدير القيم وtouched والأخطاء والإرسال، ومكوّنات حقول عامة تستقبل الاسم والخطأ. هذا يضمن اتساق الرسائل وسهولة الاختبار، ويجعل أخطاء الخادم تُدمج في نفس مسار الأخطاء.`,
        `I separate three layers: a rules schema (Zod or similar) shared between client and server, a ${k("useForm")} composable that manages values, touched, errors and submission, and generic field components that receive the name and error. This ensures consistent messages and easy testing, and lets server errors merge into the same error path.`),
    ],
    refs: [
      vue("guide/essentials/forms.html", "ربط مدخلات النماذج", "Form input bindings"),
      vue("guide/best-practices/accessibility.html", "إتاحة الوصول", "Accessibility"),
    ],
    quiz: [
      Q(`حقل <code>&lt;input type=&quot;number&quot; v-model=&quot;age&quot;&gt;</code> تُرك فارغًا. ما قيمة <code>age</code>؟`,
        `A field <code>&lt;input type=&quot;number&quot; v-model=&quot;age&quot;&gt;</code> is left empty. What is the value of <code>age</code>?`,
        [[`الرقم 0`, `The number 0`], [`سلسلة فارغة`, `An empty string`], [`null`, `null`], [`NaN`, `NaN`]], 1,
        `التحويل الرقمي لا ينجح مع نص فارغ فيبقى ${k("&quot;&quot;")}، ولذلك يجب التحقق من الفراغ قبل استخدام القيمة كرقم.`,
        `Numeric conversion does not apply to empty text so it stays ${k("&quot;&quot;")}, which is why you must check for emptiness before using the value as a number.`),
    ],
  },

  "vue-21": {
    deep: [
      { t: D("Vue Router: المسارات والحراس والبيانات", "Vue Router: routes, guards and data"),
        html: D(
          p(`يطابق الراوتر المسار مع ${k("routes")} وتُمرَّر المعاملات الديناميكية (${k(":id")}) إلى المكوّن عبر ${k("useRoute")} أو الخيار ${k("props: true")} الذي يفصل المكوّن عن الراوتر. المسار الشامل ${k("/:pathMatch(.*)*")} يلتقط الصفحات غير الموجودة. وعند تغيّر المعامل فقط يُعاد استخدام نفس المكوّن، فلا تعتمد على ${k("onMounted")} بل راقب ${k("route.params")}.`) + C21 +
          p(`الحراس تتحكم بالتنقل: يرجع الحارس ${k("false")} للإلغاء أو وجهة جديدة للتحويل أو لا شيء للمتابعة. استخدم ${k("meta")} للتعليم (مثل auth). وتذكّر أن حارس العميل لا يحمي البيانات، بل يجب أن يرفض الخادم الطلبات. والتحميل الكسول بـ ${k("() => import(...)")} يقسّم الحزمة لكل مسار.`),
          p(`The router matches the path against ${k("routes")} and dynamic parameters (${k(":id")}) are passed to the component through ${k("useRoute")} or the ${k("props: true")} option which decouples the component from the router. The catch-all ${k("/:pathMatch(.*)*")} captures pages that do not exist. When only the parameter changes the same component is reused, so do not rely on ${k("onMounted")} but watch ${k("route.params")}.`) + C21 +
          p(`Guards control navigation: a guard returns ${k("false")} to cancel, a new destination to redirect, or nothing to continue. Use ${k("meta")} for tagging (such as auth). Remember that a client guard does not protect data, the server must reject requests. And lazy loading with ${k("() => import(...)")} splits the bundle per route.`)) },
    ],
    interview: [
      IQ("junior", "ما الفرق بين router-link و a العادي؟", "What is the difference between router-link and a plain a?",
        `${k("router-link")} يتنقل دون إعادة تحميل الصفحة عبر History API ويضيف صنف الرابط النشط، بينما ${k("a")} العادي يطلب الصفحة من الخادم من جديد. استخدم الأول للتنقل الداخلي والثاني للروابط الخارجية.`,
        `${k("router-link")} navigates without reloading the page through the History API and adds the active link class, while a plain ${k("a")} requests the page from the server again. Use the first for internal navigation and the second for external links.`),
      IQ("junior", "كيف أقرأ معامل المسار مثل id؟", "How do I read a route parameter such as id?",
        `بتعريف المسار ${k("/users/:id")} ثم ${k("useRoute().params.id")} في المكوّن، أو تفعيل ${k("props: true")} ليصل ${k("id")} كـ prop. تذكّر أن القيمة نص دائمًا فحوّلها إلى رقم عند الحاجة.`,
        `Define the path ${k("/users/:id")} and then ${k("useRoute().params.id")} in the component, or enable ${k("props: true")} so ${k("id")} arrives as a prop. Remember the value is always a string so convert it to a number when needed.`),
      IQ("mid", "ما الفرق بين وضع history ووضع hash؟", "What is the difference between history mode and hash mode?",
        `${k("createWebHistory")} يعطي روابط نظيفة (${k("/users/1")}) لكنه يحتاج الخادم لإرجاع ${k("index.html")} لكل المسارات وإلا ظهر 404 عند التحديث. ${k("createWebHashHistory")} يضع المسار بعد # فلا يحتاج الخادم إعدادًا لكنه أقل ملاءمة لـ SEO والروابط.`,
        `${k("createWebHistory")} gives clean URLs (${k("/users/1")}) but needs the server to return ${k("index.html")} for all paths otherwise a refresh shows 404. ${k("createWebHashHistory")} puts the path after # so the server needs no configuration but is less suited to SEO and links.`),
      IQ("mid", "كيف تحمي صفحات تتطلب تسجيل الدخول؟", "How do you protect pages that require login?",
        `أعلّم المسارات بـ ${k("meta: { auth: true }")} وأفحص في ${k("router.beforeEach")} ثم أحوّل غير المسجل إلى صفحة الدخول مع المسار المطلوب في query للعودة بعده. هذه تجربة مستخدم فقط، فالحماية الحقيقية في الخادم.`,
        `I tag routes with ${k("meta: { auth: true }")} and check in ${k("router.beforeEach")} then redirect an unauthenticated user to the login page with the requested path in the query to return afterward. This is user experience only, the real protection is on the server.`),
      IQ("senior", "كيف تدير تحميل البيانات مع التنقل وتتفادى الوميض وسباق الطلبات؟", "How do you manage data loading with navigation while avoiding flashes and races?",
        `خياران: جلب البيانات داخل المكوّن مع watch على ${k("route.params")} وإلغاء الطلب القديم وعرض هيكل تحميل، أو جلبها في حارس قبل الدخول فلا تظهر الصفحة قبل جاهزيتها لكن يتأخر الانتقال. أختار حسب أهمية الاستجابة، وأضيف ${k("scrollBehavior")} وأعالج الأخطاء وصفحات 404 بوضوح.`,
        `Two options: fetch data inside the component with a watch on ${k("route.params")}, cancelling the old request and showing a loading skeleton, or fetch it in a guard before entering so the page does not show before it is ready but the transition is delayed. I choose by how much responsiveness matters, and add ${k("scrollBehavior")} and handle errors and 404 pages clearly.`),
    ],
    refs: [
      rt("guide/", "مقدمة Vue Router", "Vue Router introduction"),
      rt("guide/advanced/navigation-guards.html", "حراس التنقل", "Navigation guards"),
    ],
    quiz: [
      Q(`المسار <code>/users/:id</code> والمستخدم ينتقل من <code>/users/1</code> إلى <code>/users/2</code>. ماذا يحدث لمكوّن User؟`,
        `The route is <code>/users/:id</code> and the user moves from <code>/users/1</code> to <code>/users/2</code>. What happens to the User component?`,
        [[`يُدمَّر ويُنشأ من جديد`, `It is destroyed and recreated`],
         [`يُعاد استخدام نفس النسخة ولا تُستدعى hooks التركيب مجددًا، فيلزم مراقبة المعاملات`, `The same instance is reused and mount hooks are not called again, so you need to watch the params`],
         [`يُحمَّل من الخادم`, `It is loaded from the server`], [`يظهر خطأ`, `An error appears`]], 1,
        `الراوتر يعيد استخدام المكوّن لنفس السجل. راقب ${k("route.params.id")} أو استخدم ${k("&lt;RouterView :key=&quot;route.fullPath&quot;&gt;")}.`,
        `The router reuses the component for the same record. Watch ${k("route.params.id")} or use ${k("&lt;RouterView :key=&quot;route.fullPath&quot;&gt;")}.`),
    ],
  },

  "vue-22": {
    deep: [
      { t: D("إدارة الحالة مع Pinia: متى وكيف", "State management with Pinia: when and how"),
        html: D(
          p(`Pinia هو المخزن الرسمي: يعرّف ${k("defineStore")} حالة وgetters (computed) وactions، ويدعم صيغة الإعداد (setup) التي تشبه Composition API. لا يلزم mutations، ويدعم TypeScript وأدوات التطوير. المخزن مفرد لكل تطبيق، ويُستدعى ${k("useCart()")} داخل المكوّنات.`) + C22 +
          p(`فكّك الحالة بـ ${k("storeToRefs")} لا بالتفكيك المباشر حتى لا تفقد التفاعل، وخذ الـ actions من المخزن مباشرة. ${k("$patch")} يجمع تعديلات عدة في تحديث واحد. وفي SSR أنشئ Pinia جديدة لكل طلب لتفادي تسرب الحالة بين المستخدمين. ولا تضع كل شيء في المخزن: حالة الواجهة المحلية تبقى في المكوّن.`),
          p(`Pinia is the official store: ${k("defineStore")} defines state, getters (computed) and actions, and supports the setup syntax that resembles the Composition API. No mutations are required, and it supports TypeScript and devtools. A store is a singleton per app, and ${k("useCart()")} is called inside components.`) + C22 +
          p(`Extract state with ${k("storeToRefs")} rather than direct destructuring so you do not lose reactivity, and take actions from the store directly. ${k("$patch")} batches several changes into one update. In SSR create a new Pinia per request to avoid state leaking between users. And do not put everything in the store: local UI state stays in the component.`)) },
    ],
    interview: [
      IQ("junior", "ما الحاجة إلى مخزن حالة مثل Pinia؟", "Why do we need a state store such as Pinia?",
        `حين تحتاج مكوّنات كثيرة وبعيدة نفس البيانات (المستخدم الحالي، السلة)، فتمرير props وأحداث عبر طبقات يصبح مرهقًا. المخزن مصدر مشترك واحد للحالة والمنطق المرتبط بها بدل تكراره.`,
        `When many distant components need the same data (the current user, the cart), passing props and events through layers becomes exhausting. A store is one shared source for state and its related logic instead of repeating it.`),
      IQ("junior", "ما مكوّنات المخزن في Pinia؟", "What are the parts of a Pinia store?",
        `الحالة ${k("state")} للبيانات، و${k("getters")} لقيم مشتقة مخزّنة مؤقتًا مثل computed، و${k("actions")} لدوال تغيّر الحالة وتنفذ المنطق (ويمكن أن تكون غير متزامنة). وفي صيغة الإعداد تقابلها refs وcomputed ودوال تُرجَع من الدالة.`,
        `${k("state")} for the data, ${k("getters")} for cached derived values like computed, and ${k("actions")} for functions that change state and run logic (and can be asynchronous). In the setup syntax they correspond to refs, computed and functions returned from the function.`),
      IQ("mid", "لماذا نستخدم storeToRefs؟", "Why do we use storeToRefs?",
        `لأن تفكيك المخزن إلى متغيرات يعطي نسخًا ثابتة تفقد التفاعل. ${k("storeToRefs")} يحوّل الحالة والـ getters إلى refs تحافظ على الاتصال، بينما تؤخذ الـ actions مباشرة من المخزن لأنها دوال لا تحتاج تفاعلًا.`,
        `Because destructuring a store into variables gives fixed copies that lose reactivity. ${k("storeToRefs")} turns state and getters into refs that keep the connection, while actions are taken directly from the store because they are functions that do not need reactivity.`),
      IQ("mid", "متى تضع الحالة في مخزن ومتى تبقيها محلية؟", "When do you put state in a store and when keep it local?",
        `الحالة المشتركة بين فروع بعيدة أو التي تعيش أطول من المكوّن (جلسة، سلة، إعدادات) تذهب إلى المخزن. حالة لا تهم غيره (فتح قائمة، قيمة حقل مؤقتة) تبقى محلية، وإلا تضخم المخزن وصعب فهم من يغيّر ماذا.`,
        `State shared between distant branches or that outlives the component (session, cart, settings) goes into the store. State that matters to nobody else (an open menu, a temporary field value) stays local, otherwise the store bloats and it becomes hard to see who changes what.`),
      IQ("senior", "كيف تصمم المخازن وتعالج SSR والاستمرارية والاختبار؟", "How do you design stores and handle SSR, persistence and testing?",
        `أقسّم المخازن حسب المجال (auth وcart) لا حسب الصفحة، وأجعل actions هي المكان الوحيد لتغيير الحالة المعقدة، وتتواصل المخازن عبر استدعاء بعضها داخل actions لا عند التعريف لتفادي الدورات. في SSR أنشئ Pinia لكل طلب وأعد ترطيب الحالة. للاستمرارية استخدم إضافة وتجنّب تخزين الأسرار. وفي الاختبار ينشئ ${k("setActivePinia(createPinia())")} مخزنًا نظيفًا لكل اختبار.`,
        `I split stores by domain (auth, cart) not by page, make actions the only place that changes complex state, and let stores talk by calling each other inside actions and not at definition time to avoid cycles. In SSR I create a Pinia per request and rehydrate state. For persistence I use a plugin and avoid storing secrets. In tests ${k("setActivePinia(createPinia())")} creates a clean store for each test.`),
    ],
    refs: [
      pi("introduction.html", "مقدمة Pinia", "Pinia introduction"),
      pi("core-concepts/", "المفاهيم الأساسية", "Core concepts"),
    ],
    quiz: [
      Q(`<code>const { items } = useCart()</code> ثم <code>cart.add(x)</code> في مكان آخر. هل يتحدث ما يعتمد على <code>items</code>؟`,
        `<code>const { items } = useCart()</code> and then <code>cart.add(x)</code> elsewhere. Does what depends on <code>items</code> update?`,
        [[`نعم دائمًا`, `Yes, always`],
         [`لا إن كانت items نسخة مفككة من قيمة مُستبدلة؛ الصحيح storeToRefs`, `Not if items is a destructured copy of a replaced value; the correct way is storeToRefs`],
         [`يظهر خطأ`, `An error appears`], [`يُحدَّث بعد إعادة التحميل فقط`, `It updates only after reload`]], 1,
        `التفكيك المباشر لا يحافظ على الاتصال التفاعلي بالحالة. استخدم ${k("storeToRefs(cart)")} لأخذ refs.`,
        `Direct destructuring does not keep the reactive link to state. Use ${k("storeToRefs(cart)")} to get refs.`),
    ],
  },
};
