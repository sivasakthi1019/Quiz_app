const QUIZ_TIME = 20;
const LEADERBOARD_KEY = "quizsphere_leaderboard_v1";
const RESUME_KEY = "quizsphere_resume_v1";

const BASE_BANK = {
  html: {
    label: "HTML",
    easy: [
      q("Which tag creates a hyperlink?", ["<a>", "<link>", "<href>", "<url>"], 0),
      q("Which tag is used for largest heading?", ["<h1>", "<h6>", "<head>", "<title>"], 0),
      q("Which attribute provides alternate text for images?", ["alt", "title", "src", "name"], 0),
      q("Which tag creates a paragraph?", ["<p>", "<para>", "<text>", "<pg>"], 0),
      q("Which element creates a numbered list?", ["<ol>", "<ul>", "<li>", "<list>"], 0),
      q("Which tag is used for line break?", ["<br>", "<lb>", "<break>", "<newline>"], 0)
    ],
    medium: [
      q("Which semantic element holds navigation links?", ["<nav>", "<main>", "<aside>", "<section>"], 0),
      q("Default form method is?", ["GET", "POST", "PUT", "PATCH"], 0),
      q("Which input type masks characters?", ["password", "secret", "mask", "hidden"], 0),
      q("Which element groups form controls?", ["<fieldset>", "<group>", "<legend>", "<section>"], 0),
      q("`required` attribute does what?", ["Prevents empty submission", "Encrypts field", "Auto validates email", "Adds help text"], 0),
      q("Which tag defines table header cell?", ["<th>", "<td>", "<tr>", "<thead>"], 0)
    ],
    hard: [
      q("Which meta tag enables responsive viewport?", ["meta name='viewport'", "meta name='responsive'", "meta device='fit'", "meta content='mobile'"], 0),
      q("Which element best describes self-contained reusable content?", ["<article>", "<div>", "<span>", "<mark>"], 0),
      q("Which attribute links label to input?", ["for", "idref", "bind", "input"], 0),
      q("Which element represents machine-readable datetime?", ["<time>", "<date>", "<datetime>", "<clock>"], 0),
      q("Best element for figure caption?", ["<figcaption>", "<caption>", "<legend>", "<summary>"], 0),
      q("Which is valid for custom metadata in body?", ["data-*", "meta-*", "custom-*", "attr-*"], 0)
    ]
  },
  css: {
    label: "CSS",
    easy: [
      q("Which property changes text color?", ["color", "font-color", "text-style", "paint"], 0),
      q("Which property controls inner spacing?", ["padding", "margin", "gap", "space"], 0),
      q("Which property rounds corners?", ["border-radius", "corner", "curve", "shape"], 0),
      q("Which unit is relative to root font-size?", ["rem", "px", "pt", "cm"], 0),
      q("Which property makes text bold?", ["font-weight", "text-style", "font-size", "font-bold"], 0),
      q("Which property centers text horizontally?", ["text-align", "align-items", "justify-content", "center"], 0)
    ],
    medium: [
      q("Which layout model is one-dimensional?", ["Flexbox", "Grid", "Float", "Table"], 0),
      q("What does z-index control?", ["Stacking order", "Blur", "Opacity", "Rotation"], 0),
      q("Pseudo-class for hover state?", [":hover", ":focus", ":active", ":checked"], 0),
      q("Which property controls space between flex/grid children?", ["gap", "margin", "padding", "spacing"], 0),
      q("What does overflow:hidden do?", ["Clips overflowing content", "Adds scrollbar", "Expands parent", "Fixes z-index"], 0),
      q("Which display value removes element from layout flow?", ["none", "hidden", "collapse", "block"], 0)
    ],
    hard: [
      q("Which position sticks after threshold while scrolling?", ["sticky", "fixed", "relative", "absolute"], 0),
      q("`backdrop-filter` affects?", ["Pixels behind element", "Only text", "Only border", "HTML tree"], 0),
      q("Function to clamp responsive values?", ["clamp()", "minmax()", "calcmax()", "fit()"], 0),
      q("Which selector has highest specificity?", ["Inline style", "#id", ".class", "element"], 0),
      q("Which property enables smooth scroll in-page?", ["scroll-behavior", "scroll-mode", "smooth-scroll", "behavior"], 0),
      q("What does `fr` represent in CSS Grid?", ["Fraction of available space", "Fixed row", "Font ratio", "Frame unit"], 0)
    ]
  },
  javascript: {
    label: "JavaScript",
    easy: [
      q("Block-scoped variable keyword?", ["let", "var", "const", "scope"], 0),
      q("Convert JSON text to object?", ["JSON.parse()", "JSON.stringify()", "JSON.toObject()", "JSON.read()"], 0),
      q("Single-line comment starts with?", ["//", "#", "--", "**"], 0),
      q("Array method to add at end?", ["push()", "pop()", "shift()", "unshift()"], 0),
      q("Value for declared not assigned variable?", ["undefined", "null", "NaN", "false"], 0),
      q("Method to select by id?", ["getElementById", "queryElement", "selectById", "findId"], 0)
    ],
    medium: [
      q("Array method for transformed array?", ["map()", "forEach()", "find()", "every()"], 0),
      q("Exception handling syntax?", ["try...catch", "if...else", "switch", "guard"], 0),
      q("`===` compares?", ["Value and type", "Only value", "Only type", "Reference only"], 0),
      q("Method to check item exists in array?", ["includes()", "contains()", "exists()", "hasValue()"], 0),
      q("What does setTimeout do?", ["Runs once after delay", "Repeats forever", "Stops event loop", "Blocks thread"], 0),
      q("Template literals use which symbol?", ["`", "'", '"', "~"], 0)
    ],
    hard: [
      q("`typeof null` returns?", ["object", "null", "undefined", "number"], 0),
      q("Promise.all behavior?", ["Waits all promises", "Resolves first only", "Cancels others", "Runs sync"], 0),
      q("Function scope keyword in old JS?", ["var", "let", "const", "scope"], 0),
      q("Event loop handles?", ["Async callback scheduling", "CSS parsing", "DOM rendering only", "Storage cleanup"], 0),
      q("Method converting object to JSON string?", ["JSON.stringify()", "JSON.parse()", "toJSONObj()", "serializeJSON()"], 0),
      q("Which is truthy?", ["[]", "0", "''", "null"], 0)
    ]
  },
  python: {
    label: "Python",
    easy: [
      q("Which keyword defines a function in Python?", ["def", "func", "function", "lambda"], 0),
      q("Which data type is ordered and mutable?", ["list", "tuple", "set", "str"], 0),
      q("How do you start a comment in Python?", ["#", "//", "/*", "--"], 0),
      q("Which function prints output to console?", ["print()", "echo()", "console.log()", "show()"], 0),
      q("What is the result type of 5 / 2 in Python 3?", ["float", "int", "str", "bool"], 0),
      q("Which keyword is used for conditional branching?", ["if", "when", "switch", "case"], 0),
      q("Which symbol is used for exponentiation?", ["**", "^", "^^", "*^"], 0),
      q("Which function returns the length of a list?", ["len()", "size()", "count()", "length()"], 0),
      q("Which of these creates a tuple?", ["(1, 2, 3)", "[1, 2, 3]", "{1, 2, 3}", "{'a': 1}"], 0),
      q("Which statement is used to stop a loop early?", ["break", "stop", "exit", "return"], 0)
    ],
    medium: [
      q("Which keyword handles exceptions?", ["try", "catch", "handle", "excepts"], 0),
      q("What does list comprehension create?", ["A new list from an expression", "A tuple only", "A set only", "A class"], 0),
      q("Which method adds one item to the end of a list?", ["append()", "extend()", "insert()", "add()"], 0),
      q("Difference between `is` and `==`?", ["`is` checks identity, `==` checks value", "`is` checks value only", "`==` checks type only", "No difference"], 0),
      q("Which module is used for regular expressions?", ["re", "regexpy", "rx", "regexp"], 0),
      q("What does `dict.get('k')` return if key not found and no default is provided?", ["None", "KeyError", "0", "False"], 0),
      q("Which file mode opens file for appending text?", ["a", "w", "r", "x"], 0),
      q("What does `enumerate()` provide in loops?", ["Index and value", "Only values", "Only indices", "Sorted values"], 0),
      q("Which statement creates an anonymous function?", ["lambda", "def", "anon", "fn"], 0),
      q("Which standard type is immutable?", ["tuple", "list", "dict", "set"], 0)
    ],
    hard: [
      q("Which decorator turns a method into a class method?", ["@classmethod", "@staticmethod", "@property", "@class"], 0),
      q("What is the purpose of `yield`?", ["Creates a generator and pauses state", "Returns multiple values at once", "Stops function permanently", "Casts value type"], 0),
      q("MRO in Python stands for?", ["Method Resolution Order", "Module Runtime Object", "Memory Reference Operation", "Method Runtime Override"], 0),
      q("What does `__name__ == '__main__'` check?", ["Script executed directly", "Package imported", "Function is private", "Thread is main"], 0),
      q("Which protocol enables use of `with` statement?", ["Context manager (`__enter__`/`__exit__`)", "Iterator protocol", "Descriptor protocol", "Metaclass protocol"], 0),
      q("What does `@property` primarily provide?", ["Method access like attribute", "Static method binding", "Class inheritance", "Object serialization"], 0),
      q("Which built-in helps with lazy iterable processing and functional style?", ["itertools", "threading", "pickle", "pathlib"], 0),
      q("What is true about Python sets?", ["Unordered collection of unique items", "Ordered collection with duplicates", "Key-value storage", "Index-based immutable sequence"], 0),
      q("Which exception is raised on missing dictionary key via `d[key]`?", ["KeyError", "IndexError", "TypeError", "NameError"], 0),
      q("What does GIL stand for?", ["Global Interpreter Lock", "General Instruction Layer", "Graph Integration Link", "Global Iteration Loop"], 0)
    ]
  },
  web_development: {
    label: "Web Development",
    easy: [
      q("Which language is used to structure web pages?", ["HTML", "CSS", "Java", "SQL"], 0),
      q("Which language is mainly used for styling web pages?", ["CSS", "HTML", "Python", "C"], 0),
      q("Which language adds interactivity in the browser?", ["JavaScript", "PHP", "Go", "Kotlin"], 0),
      q("Which tag is used to include JavaScript in HTML?", ["<script>", "<js>", "<code>", "<style>"], 0),
      q("Which tag links an external CSS file?", ["<link>", "<style>", "<css>", "<import>"], 0),
      q("Which HTTP method is generally used to fetch data?", ["GET", "POST", "PUT", "DELETE"], 0),
      q("Which code indicates a successful HTTP request?", ["200", "404", "500", "301"], 0),
      q("Which tool helps inspect elements in browser?", ["DevTools", "Task Manager", "Registry", "Compiler"], 0),
      q("What does URL stand for?", ["Uniform Resource Locator", "Universal Route Link", "Unified Resource Layer", "Unique Routing Locator"], 0),
      q("Which port is default for HTTP?", ["80", "21", "443", "25"], 0),
      q("Which port is default for HTTPS?", ["443", "80", "22", "110"], 0),
      q("Which tag defines the title shown on browser tab?", ["<title>", "<meta>", "<head>", "<header>"], 0),
      q("Which HTML element is used for images?", ["<img>", "<image>", "<pic>", "<src>"], 0),
      q("What does CSS stand for?", ["Cascading Style Sheets", "Computer Style System", "Creative Styling Syntax", "Colorful Style Sheets"], 0),
      q("Which symbol starts an ID selector in CSS?", ["#", ".", "*", "@"], 0),
      q("Which symbol starts a class selector in CSS?", [".", "#", "$", ":"], 0),
      q("Which property changes background color?", ["background-color", "color", "bg", "background-style"], 0),
      q("Which property changes font size?", ["font-size", "text-size", "font-style", "size"], 0),
      q("Which value makes an element bold text?", ["font-weight: bold", "text-style: bold", "font: heavy", "weight: 700px"], 0),
      q("Which HTML tag creates an unordered list?", ["<ul>", "<ol>", "<li>", "<list>"], 0),
      q("Which HTML tag creates a list item?", ["<li>", "<ul>", "<ol>", "<item>"], 0),
      q("Which input type is used for passwords?", ["password", "text", "hidden", "secure"], 0),
      q("Which attribute is used to provide form input name?", ["name", "id", "value", "label"], 0),
      q("Which JavaScript keyword declares a constant?", ["const", "let", "var", "constant"], 0),
      q("Which JavaScript function shows a popup alert?", ["alert()", "prompt()", "console.log()", "warn()"], 0),
      q("Which DOM method selects first matching CSS selector?", ["querySelector()", "getElement()", "selectOne()", "queryAll()"], 0),
      q("Which event fires when a button is clicked?", ["click", "change", "load", "submit"], 0),
      q("What does API stand for?", ["Application Programming Interface", "Advanced Program Integration", "Applied Protocol Interface", "Automated Program Input"], 0),
      q("Which file usually contains page styles?", ["style.css", "index.html", "app.json", "routes.js"], 0),
      q("Which HTML section commonly contains metadata and links?", ["<head>", "<body>", "<footer>", "<main>"], 0)
    ],
    medium: [
      q("What is the main purpose of semantic HTML?", ["Improve structure and accessibility", "Reduce file size only", "Replace CSS", "Speed up database"], 0),
      q("Which CSS layout system is two-dimensional?", ["Grid", "Flexbox", "Float", "Table"], 0),
      q("What does CORS control?", ["Cross-origin request permissions", "Cookie expiration", "Image compression", "Route naming"], 0),
      q("Which status code means resource not found?", ["404", "401", "302", "201"], 0),
      q("What is a REST API?", ["An API following resource-based HTTP conventions", "A CSS framework", "A browser extension", "A database engine"], 0),
      q("Which header is commonly used for JSON responses?", ["Content-Type: application/json", "Accept: text/html", "Cache-Control: none", "X-Frame-Options: allow"], 0),
      q("Purpose of responsive design?", ["Adapt UI to different screen sizes", "Disable mobile browsers", "Prevent caching", "Avoid JavaScript"], 0),
      q("What does `npm` primarily manage?", ["JavaScript packages", "DNS records", "Browser tabs", "SQL tables"], 0),
      q("Which attribute improves image accessibility?", ["alt", "aria-hidden", "title", "rel"], 0),
      q("What is the role of a CDN?", ["Deliver static assets from distributed servers", "Compile JavaScript locally", "Manage relational data", "Run unit tests"], 0),
      q("What does HTTP 301 usually indicate?", ["Permanent redirect", "Unauthorized", "Server error", "Created"], 0),
      q("What does HTTP 302 usually indicate?", ["Temporary redirect", "Not found", "Forbidden", "Bad gateway"], 0),
      q("What does HTTP 204 indicate?", ["Success with no response body", "Partial content", "Resource moved", "Payment required"], 0),
      q("Main purpose of `aria-label`?", ["Provide accessible name for assistive tech", "Improve SEO ranking directly", "Add CSS class", "Enable CORS"], 0),
      q("Which CSS unit is relative to viewport width?", ["vw", "rem", "em", "px"], 0),
      q("Which CSS unit is relative to viewport height?", ["vh", "ch", "mm", "pt"], 0),
      q("Which property controls how flex items wrap?", ["flex-wrap", "wrap-items", "item-wrap", "flex-flow-only"], 0),
      q("What does `justify-content` do in flexbox?", ["Aligns items on main axis", "Aligns items on cross axis", "Sets z-index", "Creates grid tracks"], 0),
      q("What does `align-items` do in flexbox?", ["Aligns items on cross axis", "Aligns items on main axis", "Adds spacing", "Sorts children"], 0),
      q("Which JS method converts JSON string to object?", ["JSON.parse()", "JSON.stringify()", "JSON.object()", "JSON.decodeText()"], 0),
      q("Which JS method converts object to JSON string?", ["JSON.stringify()", "JSON.parse()", "JSON.encode()", "JSON.serializeObj()"], 0),
      q("What is event delegation?", ["Attach one handler on ancestor for child events", "Adding events to every child manually", "Removing all event listeners", "Using only inline events"], 0),
      q("What does `preventDefault()` do?", ["Stops default browser action", "Stops all JavaScript", "Reloads page", "Prevents event bubbling"], 0),
      q("Purpose of browser localStorage?", ["Store key-value data in browser persistently", "Execute SQL queries", "Cache DNS lookups", "Run service workers"], 0),
      q("What does `async` keyword before a function imply?", ["Function returns a Promise", "Function runs in new thread", "Function becomes synchronous", "Function cannot use await"], 0),
      q("Why use source maps in development?", ["Map bundled code to original source for debugging", "Reduce CSS size", "Disable minification", "Encrypt JavaScript"], 0),
      q("What is a SPA?", ["Single Page Application", "Server Process Adapter", "Simple Public API", "Static Page Archive"], 0),
      q("Purpose of `rel=\"noopener\"` on external links?", ["Prevents new page from controlling opener tab", "Improves font rendering", "Adds SEO keywords", "Enables caching"], 0),
      q("What does form validation do?", ["Checks input correctness before processing", "Encrypts all form data", "Stores data in cookies automatically", "Creates DB tables"], 0),
      q("What is lazy loading of images?", ["Load images only when near viewport", "Compress all images permanently", "Disable images on mobile", "Convert images to SVG"], 0)
    ],
    hard: [
      q("What is hydration in modern frontend frameworks?", ["Attaching client-side behavior to server-rendered HTML", "Compressing CSS", "Encrypting cookies", "Preloading fonts"], 0),
      q("Difference between authentication and authorization?", ["Authentication verifies identity; authorization controls access", "They are identical terms", "Authorization verifies identity only", "Authentication controls permissions only"], 0),
      q("What problem does code splitting solve?", ["Reduces initial bundle size", "Increases SQL speed", "Eliminates CORS", "Replaces caching"], 0),
      q("Which caching strategy serves stale content while revalidating in background?", ["stale-while-revalidate", "no-store", "private", "must-reject"], 0),
      q("What is CSRF?", ["A forged request attack using authenticated sessions", "A CSS rendering bug", "A database deadlock", "A DNS caching method"], 0),
      q("Why use `defer` on script tags?", ["Execute script after HTML parsing without blocking", "Run script before HTML", "Disable JavaScript errors", "Inline all modules"], 0),
      q("What does the `SameSite` cookie attribute help mitigate?", ["Cross-site request forgery risks", "XSS only", "Memory leaks", "DNS poisoning"], 0),
      q("Purpose of a reverse proxy in web architecture?", ["Route requests, handle SSL, and shield backend services", "Write frontend components", "Optimize database schema", "Replace browser cache"], 0),
      q("Which metric measures the delay before first user input can be handled?", ["INP", "TTFB", "CLS", "SRI"], 0),
      q("What is the primary benefit of server-side rendering (SSR)?", ["Faster perceived load and improved SEO", "No need for CSS", "Removes need for APIs", "Disables JavaScript"], 0),
      q("What does CSP (Content Security Policy) help prevent?", ["Injection attacks like XSS", "Slow database queries", "Broken image links", "DNS resolution delays"], 0),
      q("Primary benefit of HTTP/2 over HTTP/1.1?", ["Multiplexing multiple streams on one connection", "Built-in SQL support", "No TLS needed", "Only text responses"], 0),
      q("What is meant by idempotent HTTP method?", ["Repeated requests have same effect", "Request always fails first", "Only works over HTTPS", "Requires cookies"], 0),
      q("Which methods are typically idempotent?", ["GET, PUT, DELETE", "POST only", "PATCH only", "CONNECT only"], 0),
      q("What does TTFB measure?", ["Time until first byte from server", "Time to final bundle", "Total transfer bandwidth", "Text-to-font balance"], 0),
      q("What is CLS in Core Web Vitals?", ["Cumulative Layout Shift", "Client Link Speed", "Cache Load Sequence", "Critical Latency Score"], 0),
      q("Main purpose of service workers?", ["Enable caching/offline features and request interception", "Compile TypeScript", "Replace DNS", "Encrypt HTML"], 0),
      q("What is cache busting?", ["Changing asset URL/version to force fresh fetch", "Deleting all browser history", "Disabling server cache", "Increasing cache TTL"], 0),
      q("What is a preflight request in CORS?", ["Automatic OPTIONS request to check permissions", "Initial HTML fetch", "DNS handshake packet", "TLS certificate renewal"], 0),
      q("What does `Access-Control-Allow-Origin` header define?", ["Which origins can access the resource", "Which cookies are blocked", "Which HTTP methods are encrypted", "Which IP is trusted"], 0),
      q("Main risk of storing JWT in localStorage?", ["Higher exposure to XSS token theft", "Token cannot expire", "JWT becomes invalid on reload", "Prevents HTTPS"], 0),
      q("Difference between PUT and PATCH?", ["PUT replaces resource; PATCH partially updates", "PATCH replaces fully; PUT partial", "No difference", "PUT is read-only"], 0),
      q("What does optimistic UI update mean?", ["Update UI before server confirms, then reconcile", "Wait for three server retries", "Disable loading states", "Block all user actions"], 0),
      q("Why use database indexing in web apps?", ["Improve query performance", "Encrypt rows by default", "Prevent all deadlocks", "Reduce RAM to zero"], 0),
      q("What is SSRF?", ["Server-Side Request Forgery", "Secure Script Rendering Framework", "Session State Restore Failure", "Server Style Resource Format"], 0),
      q("Purpose of rate limiting in APIs?", ["Protect from abuse and traffic spikes", "Increase response payload size", "Disable monitoring", "Auto-generate docs"], 0),
      q("What is blue-green deployment?", ["Two production environments for safer releases", "A CSS color system", "A CDN routing algorithm", "A browser testing mode"], 0),
      q("Why use connection pooling on backend?", ["Reuse DB connections to reduce overhead", "Store frontend state", "Compress JS bundles", "Avoid SSL certificates"], 0),
      q("What is eventual consistency?", ["Data converges over time, not instantly", "All replicas always identical immediately", "No replication involved", "Only applies to CSS"], 0),
      q("What is the main purpose of an API gateway?", ["Centralize auth, routing, and policies for APIs", "Render frontend templates", "Replace all microservices", "Store browser local data"], 0)
    ]
  },
  react: {
    label: "React",
    easy: [
      q("Hook for local state?", ["useState", "useEffect", "useMemo", "useRef"], 0),
      q("JSX stands for?", ["JavaScript XML", "JSON XML", "Java Syntax eXtension", "JSX Markup"], 0),
      q("Props are used to?", ["Pass data to child", "Store database", "Compile code", "Style only"], 0),
      q("Component names should start with?", ["Capital letter", "Lowercase", "Number", "Underscore"], 0),
      q("Hook for side effects?", ["useEffect", "useState", "useReducer", "useLayout"], 0),
      q("List rendering requires?", ["unique key", "inline style", "router", "memo"], 0)
    ],
    medium: [
      q("React state updates are often?", ["Asynchronous", "Always synchronous", "Only class-based", "Static"], 0),
      q("useMemo is mainly for?", ["Memoizing expensive calculations", "HTTP requests", "Global state", "Routing"], 0),
      q("Context API helps with?", ["Sharing deep tree data", "Animations", "DOM queries", "SSR setup"], 0),
      q("Controlled component means?", ["Input value driven by state", "Input disabled", "Input from API", "Input hidden"], 0),
      q("Fragment shorthand is?", ["<></>", "<fragment>", "<f>", "<React.Fragment/> only"], 0),
      q("useRef can store?", ["Mutable value without re-render", "Only DOM style", "Only strings", "Only class instances"], 0)
    ],
    hard: [
      q("React.memo optimizes by?", ["Skipping unnecessary re-renders", "Faster network", "Minifying bundle", "Creating hooks"], 0),
      q("useReducer is preferred when?", ["Complex related state transitions", "Styling components", "Adding routes", "Simple boolean only"], 0),
      q("Hydration in React refers to?", ["Attaching events to SSR markup", "Loading CSS", "Fetching API", "Rendering canvas"], 0),
      q("What triggers component re-render?", ["State/props change", "Local variable change", "Console log", "Comment update"], 0),
      q("Portal is used to?", ["Render outside parent DOM hierarchy", "Fetch remote data", "Manage context", "Optimize hooks"], 0),
      q("StrictMode in dev mainly?", ["Highlights potential problems", "Improves FPS", "Minifies code", "Disables warnings"], 0)
    ]
  },
  general_knowledge: {
    label: "General Knowledge",
    easy: [
      q("Capital of Japan?", ["Tokyo", "Seoul", "Kyoto", "Osaka"], 0),
      q("Leap year has how many days?", ["366", "365", "364", "360"], 0),
      q("Red Planet is?", ["Mars", "Jupiter", "Venus", "Saturn"], 0),
      q("Largest mammal?", ["Blue whale", "Elephant", "Giraffe", "Hippopotamus"], 0),
      q("Water freezes at?", ["0°C", "10°C", "-10°C", "100°C"], 0),
      q("Fastest land animal?", ["Cheetah", "Lion", "Horse", "Leopard"], 0)
    ],
    medium: [
      q("Who wrote Hamlet?", ["William Shakespeare", "George Orwell", "Mark Twain", "Charles Dickens"], 0),
      q("Largest ocean?", ["Pacific", "Atlantic", "Indian", "Arctic"], 0),
      q("Plants absorb which gas?", ["Carbon dioxide", "Oxygen", "Nitrogen", "Helium"], 0),
      q("Currency of Japan?", ["Yen", "Won", "Dollar", "Ringgit"], 0),
      q("Human body has how many chambers in heart?", ["4", "2", "3", "5"], 0),
      q("UN headquarters located in?", ["New York", "Geneva", "Paris", "London"], 0)
    ],
    hard: [
      q("Country with most time zones?", ["France", "Russia", "USA", "UK"], 0),
      q("SI unit of resistance?", ["Ohm", "Volt", "Ampere", "Watt"], 0),
      q("Theory of relativity by?", ["Albert Einstein", "Newton", "Galileo", "Maxwell"], 0),
      q("Smallest prime number?", ["2", "1", "3", "0"], 0),
      q("Chemical symbol of potassium?", ["K", "P", "Po", "Pt"], 0),
      q("First element in periodic table?", ["Hydrogen", "Helium", "Lithium", "Oxygen"], 0)
    ]
  },
  aptitude: {
    label: "Aptitude",
    easy: [
      q("15% of 200?", ["30", "15", "20", "25"], 0),
      q("If 5x = 25, x = ?", ["5", "10", "4", "2"], 0),
      q("Series: 2, 4, 8, 16, ?", ["32", "24", "30", "34"], 0),
      q("Half of 3/4 is?", ["3/8", "1/2", "1/4", "2/8"], 0),
      q("10 + 20 / 5 = ?", ["14", "6", "30", "12"], 0),
      q("25% of 80?", ["20", "25", "15", "30"], 0)
    ],
    medium: [
      q("Train at 60 km/h covers 120 km in?", ["2 hours", "1 hour", "3 hours", "2.5 hours"], 0),
      q("Average of 10, 20, 30?", ["20", "25", "15", "30"], 0),
      q("Simple interest on 1000 at 10% for 2 years?", ["200", "100", "250", "150"], 0),
      q("Ratio 2:3 equals ?", ["4:6", "6:8", "8:10", "3:4"], 0),
      q("If CP=50, SP=65, profit%?", ["30%", "15%", "20%", "25%"], 0),
      q("25 workers finish in 8 days. 50 workers in?", ["4 days", "16 days", "6 days", "8 days"], 0)
    ],
    hard: [
      q("Probability of head in one fair toss?", ["1/2", "1/3", "1/4", "2/3"], 0),
      q("If A:B=3:5 and A=24, B=?", ["40", "36", "30", "45"], 0),
      q("Compound interest on 1000 at 10% for 2 years?", ["210", "200", "220", "190"], 0),
      q("If x^2 - 9 = 0, positive x?", ["3", "9", "6", "-3"], 0),
      q("Boat speed 10 km/h, stream 2 km/h, downstream speed?", ["12 km/h", "8 km/h", "10 km/h", "14 km/h"], 0),
      q("Permutation of 4 distinct items?", ["24", "16", "12", "8"], 0)
    ]
  }
};

const state = {
  user: "",
  category: "html",
  difficulty: "easy",
  quizQuestions: [],
  answers: [],
  times: [],
  index: 0,
  timer: QUIZ_TIME,
  score: 0,
  intervalId: null,
  questionCount: 10
};

const el = {
  body: document.body,
  setupForm: byId("setup-form"), username: byId("username"), category: byId("category"), difficulty: byId("difficulty"), questionCount: byId("question-count"),
  landingView: byId("landing-view"), quizView: byId("quiz-view"), resultView: byId("result-view"), themeToggle: byId("theme-toggle"),
  resumeBtn: byId("resume-btn"), clearLeaderboard: byId("clear-leaderboard"), leaderboard: byId("leaderboard"),
  categoryBadge: byId("category-badge"), difficultyBadge: byId("difficulty-badge"), progressText: byId("progress-text"), scoreText: byId("score-text"), timerText: byId("timer-text"),
  progressFill: byId("progress-fill"), timerFill: byId("timer-fill"), questionTitle: byId("question-title"), answers: byId("answers"), prevBtn: byId("prev-btn"), nextBtn: byId("next-btn"),
  resultSummary: byId("result-summary"), percentage: byId("percentage"), correctCount: byId("correct-count"), wrongCount: byId("wrong-count"), avgTime: byId("avg-time"), reviewList: byId("review-list"),
  certificateBtn: byId("certificate-btn"), restartBtn: byId("restart-btn")
};

init();

function init() {
  populateCategories();
  renderLeaderboard();
  bindEvents();
  applySavedTheme();
  toggleResumeAvailability();
}

function bindEvents() {
  el.setupForm.addEventListener("submit", startQuiz);
  el.prevBtn.addEventListener("click", () => moveQuestion(-1));
  el.nextBtn.addEventListener("click", () => moveQuestion(1));
  el.restartBtn.addEventListener("click", resetToLanding);
  el.certificateBtn.addEventListener("click", generateCertificatePdf);
  el.clearLeaderboard.addEventListener("click", clearLeaderboard);
  el.themeToggle.addEventListener("click", toggleTheme);
  el.resumeBtn.addEventListener("click", resumeQuiz);
}

function populateCategories() {
  Object.entries(BASE_BANK).forEach(([key, info]) => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = info.label;
    el.category.append(option);
  });
}

function startQuiz(event) {
  event.preventDefault();
  if (!el.setupForm.reportValidity()) return;
  const pool = BASE_BANK[el.category.value][el.difficulty.value];

  state.user = el.username.value.trim();
  state.category = el.category.value;
  state.difficulty = el.difficulty.value;
  state.questionCount = Number(el.questionCount.value);
  state.quizQuestions = shuffle(pool).slice(0, Math.min(state.questionCount, pool.length));
  state.answers = Array(state.quizQuestions.length).fill(null);
  state.times = Array(state.quizQuestions.length).fill(0);
  state.index = 0;
  state.score = 0;

  setMetaBadges();
  setView("quiz");
  loadQuestion();
}

function resumeQuiz() {
  const snapshot = getResume();
  if (!snapshot) return;
  Object.assign(state, snapshot);
  state.intervalId = null;
  setMetaBadges();
  setView("quiz");
  loadQuestion();
}

function loadQuestion() {
  stopTimer();
  const current = state.quizQuestions[state.index];
  if (!current) return finishQuiz();

  state.timer = QUIZ_TIME;
  el.questionTitle.textContent = current.question;
  el.answers.innerHTML = "";

  current.options.forEach((optionText, idx) => {
    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.type = "button";
    btn.role = "radio";
    btn.setAttribute("aria-checked", "false");
    btn.textContent = optionText;
    btn.addEventListener("click", () => selectAnswer(idx));
    el.answers.append(btn);
  });

  if (state.answers[state.index] !== null) paintSelection(state.answers[state.index]);
  updateTopStats();
  updateProgress();
  startTimer();
  persistResume();
}

function selectAnswer(selectedIdx) {
  if (state.answers[state.index] !== null) return;
  state.answers[state.index] = selectedIdx;
  state.times[state.index] = QUIZ_TIME - state.timer;
  if (selectedIdx === state.quizQuestions[state.index].answerIndex) {
    state.score += 1;
    playSound("correct");
  } else {
    playSound("wrong");
  }
  paintSelection(selectedIdx);
  stopTimer();
  updateTopStats();
  persistResume();
}

function paintSelection(selectedIdx) {
  const correctIdx = state.quizQuestions[state.index].answerIndex;
  [...el.answers.children].forEach((node, idx) => {
    node.disabled = true;
    node.setAttribute("aria-checked", idx === selectedIdx ? "true" : "false");
    if (idx === selectedIdx) node.classList.add("selected");
    if (idx === correctIdx) node.classList.add("correct");
    if (idx === selectedIdx && idx !== correctIdx) node.classList.add("wrong");
  });
}

function moveQuestion(step) {
  const nextIndex = state.index + step;
  if (nextIndex < 0) return;
  if (step > 0 && state.index === state.quizQuestions.length - 1) return finishQuiz();
  if (nextIndex >= state.quizQuestions.length) return finishQuiz();
  state.index = nextIndex;
  loadQuestion();
}

function startTimer() {
  refreshTimerUI();
  state.intervalId = setInterval(() => {
    state.timer -= 1;
    refreshTimerUI();
    if (state.timer <= 0) {
      stopTimer();
      if (state.answers[state.index] === null) {
        state.answers[state.index] = -1;
        state.times[state.index] = QUIZ_TIME;
        paintSelection(-1);
        playSound("wrong");
        persistResume();
      }
    }
  }, 1000);
}

function stopTimer() { if (state.intervalId) { clearInterval(state.intervalId); state.intervalId = null; } }
function refreshTimerUI() { el.timerText.textContent = `${state.timer}s`; el.timerFill.style.width = `${Math.max(0, (state.timer / QUIZ_TIME) * 100)}%`; }
function updateTopStats() { el.progressText.textContent = `${state.index + 1} / ${state.quizQuestions.length}`; el.scoreText.textContent = String(state.score); }
function updateProgress() { const pct = ((state.index + 1) / state.quizQuestions.length) * 100; el.progressFill.style.width = `${pct}%`; document.querySelector(".progress-track").setAttribute("aria-valuenow", String(Math.round(pct))); }

function finishQuiz() {
  stopTimer();
  clearResume();
  const total = state.quizQuestions.length;
  const correct = state.score;
  const wrong = total - correct;
  const pct = total ? Math.round((correct / total) * 100) : 0;
  const avg = total ? (state.times.reduce((a, b) => a + b, 0) / total).toFixed(1) : "0.0";

  el.resultSummary.textContent = `${state.user}, you scored ${correct} out of ${total} in ${BASE_BANK[state.category].label} (${state.difficulty}).`;
  el.percentage.textContent = `${pct}%`;
  el.correctCount.textContent = String(correct);
  el.wrongCount.textContent = String(wrong);
  el.avgTime.textContent = `${avg}s`;

  renderReview();
  saveLeaderboard({ name: state.user, category: BASE_BANK[state.category].label, difficulty: state.difficulty, score: correct, total, percentage: pct, timestamp: new Date().toISOString() });
  renderLeaderboard();
  setView("result");
}

function renderReview() {
  el.reviewList.innerHTML = "";
  state.quizQuestions.forEach((item, idx) => {
    const chosen = state.answers[idx];
    const chosenText = chosen >= 0 ? item.options[chosen] : "No answer";
    const row = document.createElement("article");
    row.className = "review-item";
    row.innerHTML = `<strong>Q${idx + 1}. ${item.question}</strong><div>Your answer: ${chosenText}</div><div>Correct answer: ${item.options[item.answerIndex]}</div>`;
    el.reviewList.append(row);
  });
}

function generateCertificatePdf() {
  if (!window.jspdf || !window.jspdf.jsPDF) {
    alert("PDF generator failed to load. Please check internet connection and try again.");
    return;
  }

  const pct = state.quizQuestions.length ? Math.round((state.score / state.quizQuestions.length) * 100) : 0;
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation: "landscape", unit: "pt", format: "a4" });

  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 34;
  const frameW = pageW - margin * 2;
  const frameH = pageH - margin * 2;

  doc.setFillColor(245, 248, 255);
  doc.rect(0, 0, pageW, pageH, "F");

  doc.setDrawColor(29, 78, 216);
  doc.setLineWidth(8);
  doc.rect(margin, margin, frameW, frameH);

  doc.setDrawColor(15, 23, 42);
  doc.setLineWidth(1.5);
  doc.rect(margin + 12, margin + 12, frameW - 24, frameH - 24);

  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(40);
  doc.text("Certificate of Achievement", pageW / 2, 135, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(18);
  doc.text("This certifies that", pageW / 2, 182, { align: "center" });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(34);
  doc.text(state.user || "Participant", pageW / 2, 235, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(18);
  const categoryLabel = BASE_BANK[state.category].label;
  doc.text(`has successfully completed the ${categoryLabel} quiz (${state.difficulty})`, pageW / 2, 282, { align: "center" });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(24);
  doc.setTextColor(29, 78, 216);
  doc.text(`Score: ${state.score}/${state.quizQuestions.length} (${pct}%)`, pageW / 2, 335, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(16);
  doc.setTextColor(51, 65, 85);
  doc.text(`Date: ${new Date().toLocaleDateString()}`, pageW / 2, 374, { align: "center" });

  const safeName = (state.user || "participant").trim().replace(/\s+/g, "_").toLowerCase();
  doc.save(`quiz-certificate-${safeName}.pdf`);
}

function saveLeaderboard(entry) { const b = getLeaderboard(); b.push(entry); b.sort((a, c) => c.percentage - a.percentage || c.score - a.score); localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(b.slice(0, 15))); }
function renderLeaderboard() {
  const b = getLeaderboard();
  if (!b.length) { el.leaderboard.innerHTML = "<p class='muted'>No attempts yet. Be the first to set a score.</p>"; return; }
  el.leaderboard.innerHTML = "";
  b.forEach((x, i) => {
    const row = document.createElement("div");
    row.className = "leaderboard-item";
    row.innerHTML = `<span>#${i + 1} ${x.name} - ${x.category} (${x.difficulty})</span><strong>${x.score}/${x.total} (${x.percentage}%)</strong>`;
    el.leaderboard.append(row);
  });
}
function getLeaderboard() { try { return JSON.parse(localStorage.getItem(LEADERBOARD_KEY) || "[]"); } catch { return []; } }
function clearLeaderboard() { localStorage.removeItem(LEADERBOARD_KEY); renderLeaderboard(); }

function persistResume() {
  const snapshot = {
    user: state.user, category: state.category, difficulty: state.difficulty, quizQuestions: state.quizQuestions,
    answers: state.answers, times: state.times, index: state.index, score: state.score, questionCount: state.questionCount
  };
  localStorage.setItem(RESUME_KEY, JSON.stringify(snapshot));
  toggleResumeAvailability();
}
function getResume() { try { return JSON.parse(localStorage.getItem(RESUME_KEY) || "null"); } catch { return null; } }
function clearResume() { localStorage.removeItem(RESUME_KEY); toggleResumeAvailability(); }
function toggleResumeAvailability() { el.resumeBtn.disabled = !getResume(); }

function setMetaBadges() { el.categoryBadge.textContent = BASE_BANK[state.category].label; el.difficultyBadge.textContent = state.difficulty.toUpperCase(); }
function setView(view) {
  el.landingView.classList.remove("active"); el.quizView.classList.remove("active"); el.resultView.classList.remove("active");
  if (view === "landing") el.landingView.classList.add("active");
  if (view === "quiz") el.quizView.classList.add("active");
  if (view === "result") el.resultView.classList.add("active");
}
function resetToLanding() { stopTimer(); el.setupForm.reset(); setView("landing"); }
function toggleTheme() { el.body.classList.toggle("light"); localStorage.setItem("quizsphere_theme", el.body.classList.contains("light") ? "light" : "dark"); }
function applySavedTheme() { if (localStorage.getItem("quizsphere_theme") === "light") el.body.classList.add("light"); }

function playSound(type) {
  const context = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.connect(gain); gain.connect(context.destination);
  oscillator.type = "sine"; oscillator.frequency.value = type === "correct" ? 640 : 220;
  gain.gain.setValueAtTime(0.001, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.15, context.currentTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.22);
  oscillator.start(); oscillator.stop(context.currentTime + 0.24);
}

function byId(id) { return document.getElementById(id); }
function q(question, options, answerIndex) { return { question, options, answerIndex }; }
function shuffle(items) { const copy = [...items]; for (let i = copy.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [copy[i], copy[j]] = [copy[j], copy[i]]; } return copy; }
function escapeHtml(value) { return value.replace(/[&<>'"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[ch])); }

