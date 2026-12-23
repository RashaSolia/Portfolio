/**
 * Case study content. Everything here comes from the three repositories: the
 * file structure, the dependencies, the routes and the commits. No employers,
 * metrics, dates or outcomes that are not in the code or on her CV.
 */
export const caseStudies = {
  marketly: {
    id: "marketly",
    name: "Marketly",
    kicker: "Case study — Team project, 2025",
    lede: "A supermarket delivery platform for shoppers and shop owners: a landing page that has to sell the service, a sign-up that has to sort people into the right role, and an operations dashboard that has to stay readable when a table runs to hundreds of rows.",
    summary:
      "React 19, Redux Toolkit and Supabase, built with a five-person team. My part was the landing page, the auth flow, the modal set and the dashboard tables.",
    pull: "Marketly is a supermarket that comes to the door.",
    role: "Frontend developer, one of five",
    year: "2025",
    live: "",
    code: "https://github.com/MohamedSalama25/Marketly",
    bar: "marketly-tau.vercel.app",
    badge: "Team project",
    media: {
      poster: "/previews/marketly.jpg",
      alt: "The Marketly landing page in Arabic: headline, a delivery illustration and a sign-in button.",
    },
    stackGroups: [
      { group: "App", items: ["React 19", "Vite", "React Router 7"] },
      { group: "State and data", items: ["Redux Toolkit", "Supabase"] },
      { group: "Forms and UI", items: ["Formik", "Yup", "Chakra UI", "Bootstrap 5"] },
      { group: "Also in the build", items: ["Recharts", "Leaflet", "Swiper", "framer-motion"] },
    ],
    problem: [
      "Marketly is a supermarket that comes to the door. Two very different people use it: someone ordering groceries from a phone, and a shop owner who needs their products, orders and returns in a table.",
      "That split is what shapes the frontend. The public side has to explain the service and sign the right kind of account up. The operations side has to hold dense tables of products, orders, returns, sales and delegates without turning into a wall of numbers.",
    ],
    built: [
      {
        title: "The landing page",
        body: "Hero, features, an FAQ accordion, a testimonials carousel, a companies strip, the nav and the footer. Each one a component that takes its copy as data, so the page can be re-ordered without touching markup.",
      },
      {
        title: "The auth flow",
        body: "Sign-in, sign-up, role selection and the shop-image upload, inside a shared auth layout: three screens, because the role has to be chosen before the rest of the form makes sense.",
      },
      {
        title: "The modal set",
        body: "Add delegate, categories and units, companies, edit product, profile and edit profile. Every one is a form that writes through the same slices the tables read.",
      },
      {
        title: "The dashboard tables",
        body: "Orders, products, most-selling, returns, sales and delegates, plus the shared table section, the activity feed, and the empty states a table falls back to when a filter comes back with nothing.",
      },
    ],
    decisions: [
      {
        title: "The role is chosen before the account exists",
        body: "Sign-up is split into choose-role, details and, for shop owners, an image upload. Doing it in one long form would have meant fields that only apply to half the people filling them in, and a validation schema trying to guess which half it is looking at.",
      },
      {
        title: "One modal per entity, opened from its own table",
        body: "A table renders rows and hands the row to the modal that owns that record type. The table does not know what editing a product involves, and the modal does not know where it was opened from.",
      },
      {
        title: "Empty states are components, not sentences",
        body: "EmptyState and EmptyTable exist because every table needs the same three things when there is nothing to show: what is missing, why, and the one action that fixes it. Writing that inline in eleven tables is how they drift apart.",
      },
      {
        title: "A slice per entity",
        body: "Products, orders, returns, delegates, companies and the rest each have their own slice. A modal's save updates the list behind it without passing anything back up through props, which is what keeps the dashboard feeling like one screen rather than a pile of panels.",
      },
    ],
    gallery: [
      {
        src: "/work/marketly-1.jpg",
        alt: "The Marketly landing page: headline, delivery illustration and sign-in call to action.",
        caption: "The landing page, in Arabic. Built from components that take their copy as data.",
      },
    ],
    note: "The live deployment is no longer online, so both links below lead to the code. The platform was built by five people; everything described here is the part that appears in my own commits.",
    next: "storefront",
  },

  storefront: {
    id: "storefront",
    name: "E-Commerce Storefront",
    kicker: "Case study — Solo build, 2024",
    lede: "An Angular storefront that has to do the whole shopping loop against a public API: browse, filter, open a product, fill a cart, pay through a hosted session, then find the order again. In Arabic and English, server-rendered.",
    summary:
      "Angular 17, TypeScript and RxJS. The catalogue, cart, checkout, order history, account screens, route guards and HTTP interceptors, with SSR and an Arabic/English UI.",
    pull: "The brief was the flow a real shop needs, not a gallery of components.",
    role: "Solo: design, build, deployment",
    year: "2024",
    live: "https://ecommerce-alpha-peach.vercel.app",
    code: "https://github.com/RashaSolia/Ecommerce",
    bar: "ecommerce-alpha-peach.vercel.app",
    badge: "Live site",
    media: {
      poster: "/previews/storefront.jpg",
      alt: "The storefront sign-in screen, with the login form above the app download panel.",
    },
    stackGroups: [
      { group: "App", items: ["Angular 17.3", "TypeScript", "RxJS", "Angular SSR + Express"] },
      { group: "UI", items: ["Bootstrap 5", "ngx-owl-carousel-o", "ngx-toastr", "ngx-spinner"] },
      { group: "Data and auth", items: ["REST API", "JWT", "jwt-decode", "HTTP interceptors"] },
      { group: "Language", items: ["ngx-translate", "Arabic RTL", "English"] },
    ],
    problem: [
      "The brief was the flow a real shop needs, not a gallery of components: catalogue, product, cart, checkout, orders, and the account screens around them.",
      "Two things made it more than CRUD. The same components have to run in Arabic and English, with the layout flipping direction for Arabic. And a shop page has to be readable before any JavaScript state exists, which is what the server-side rendering is for.",
    ],
    built: [
      {
        title: "Catalogue and browsing",
        body: "A home page with a product carousel, category and brand pages, a product listing, and a details page per product, which is the one route loaded lazily.",
      },
      {
        title: "Cart and checkout",
        body: "Add to cart, change quantity, remove; checkout through a hosted payment session; order history and a page per order.",
      },
      {
        title: "Accounts",
        body: "Sign up, sign in, and a forgot-password flow with a reset code. The JWT is kept in local storage and decoded for the user's data instead of asking the API for it again.",
      },
      {
        title: "The plumbing",
        body: "Two layouts with their own guards, three HTTP interceptors for the token header, errors and the loading spinner, and ngx-translate with a runtime language switch that also flips the document to RTL.",
      },
    ],
    decisions: [
      {
        title: "Guards on the layouts, not on every link",
        body: "The shopping layout has an auth guard and the account layout has a login guard, so a signed-out visitor is sent to sign-in by the route itself. Hiding links would have looked safer and failed on the first refresh.",
      },
      {
        title: "Interceptors instead of repeated code",
        body: "The token header, the error handling and the spinner live in three interceptors. Components ask a service for data and do not each re-implement what happens while it loads or when it fails.",
      },
      {
        title: "Decode the token rather than fetching the user again",
        body: "One request saved on every page load, at the cost of trusting the token's contents until the API rejects it. For a demo storefront that trade is worth it; for anything longer-lived I would re-validate.",
      },
      {
        title: "Only the product route is lazy",
        body: "The details page is the one that pulls in its own chunk. Lazy-loading every route would have added requests without saving enough bytes to notice.",
      },
    ],
    gallery: [
      {
        src: "/work/storefront-1.jpg",
        alt: "The storefront sign-in screen: an account form on the left, an illustrated panel on the right.",
        caption: "Sign in. The shop is behind an auth guard, so this is the first screen a visitor sees.",
      },
      {
        src: "/work/storefront-2.jpg",
        alt: "The storefront register screen, with the same account layout and form fields.",
        caption: "Register: the same account layout and validation, one screen further on.",
      },
    ],
    note: "The live demo opens on the sign-in screen: the shop is behind the auth guard, so register an account there and the catalogue is behind it.",
    next: "musafer",
  },

  musafer: {
    id: "musafer",
    name: "Musafer",
    kicker: "Case study — Graduation project, 2025",
    lede: "Musafer connects two people who would otherwise never meet: a resident who needs something from abroad, and a traveler with room in a suitcase. My graduation project, graded A+.",
    summary:
      "Angular 16 with JWT auth, against a .NET API. Two roles, requests, trips, orders and shipments, with client-side search and confirmation dialogs on the actions that cannot be undone.",
    pull: "Two roles, one dataset.",
    role: "Frontend, the Angular app",
    year: "2025",
    live: "",
    code: "https://github.com/RashaSolia/MusaferProject",
    bar: "github.com/RashaSolia/MusaferProject",
    badge: "Graded A+",
    media: {
      poster: "/previews/musafer.jpg",
      alt: "The Musafer sign-in screen: a form beside a photo of a package being handed over.",
    },
    stackGroups: [
      { group: "App", items: ["Angular 16", "TypeScript", "RxJS"] },
      { group: "Auth", items: ["JWT", "@auth0/angular-jwt", "HTTP interceptors", "Auth guard"] },
      { group: "UI", items: ["Bootstrap", "ng-bootstrap", "ngx-toastr", "SweetAlert2"] },
      { group: "API", items: [".NET REST API", "Custom pipes"] },
    ],
    problem: [
      "A resident posts an item they need from abroad, with its size and weight. A traveler posts the trip they are taking and the space they have. The match between the two is an order against a trip.",
      "Two roles, one dataset. Each side needs its own view of the same records, my trips and my shipments, and neither should be able to act on the other's by accident.",
    ],
    built: [
      {
        title: "Auth for two kinds of account",
        body: "Sign up, sign in, forgot password, reset code and reset password, with the JWT attached to every request by an interceptor and an auth guard in front of the pages that need a session.",
      },
      {
        title: "Requests and trips",
        body: "Post a request with the item's details, size and weight; browse the deals and trips on offer; add an order against a trip.",
      },
      {
        title: "My side",
        body: "My trips, my shipments, a details page per shipment and an orders list, so each role sees the records it owns.",
      },
      {
        title: "Search and feedback",
        body: "A custom pipe that filters the list as you type, plus toasts, notifications and SweetAlert2 confirmations on the actions that cannot be undone.",
      },
    ],
    decisions: [
      {
        title: "Search as a pipe, not a request",
        body: "The lists arrive with the page, so filtering happens in the template with a custom pipe. Typing is instant and the API is not called on every keystroke; the trade is that it only filters what the API already returned.",
      },
      {
        title: "Shipment details is a page, not a modal",
        body: "A shipment has enough of its own state to deserve a route: it can be linked to, refreshed and returned to. A modal would have made it a dead end.",
      },
      {
        title: "Confirm before anything destructive",
        body: "Cancelling an order or removing a shipment asks first, with SweetAlert2. The cost of a misclick here is someone else's trip.",
      },
      {
        title: "Auth in one place",
        body: "One guard and one interceptor mean a new page is protected by being under the guarded routes, rather than by remembering to check the session in the component.",
      },
    ],
    gallery: [
      {
        src: "/work/musafer-1.jpg",
        alt: "The Musafer sign-in screen: a form beside a photo of a package being handed over.",
        caption: "Sign in. The two roles share one entry point and are separated by the account they hold.",
      },
    ],
    note: "There is no public demo. The client expects its .NET API at localhost:7011, and that API is not part of this repository, so the data screens need the backend running.",
    next: "marketly",
  },
};

export const caseOrder = ["marketly", "storefront", "musafer"];
