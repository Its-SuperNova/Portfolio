export interface CaseStudyScreen {
  id: string;
  /** Sidebar label; also the card heading unless `heading` is set. */
  title: string;
  heading?: string;
  description: string;
  /** Path under /public. Screens without an image render as text cards. */
  image?: string;
  /** Split layout only: plays inside the phone frame. */
  video?: string;
  /** "split" shows a square with a phone frame on the left and the text on the right; `image` becomes the square's background. */
  layout?: "card" | "split";
}

export interface PhoneScreen {
  /** Path under /public or a video URL; screens without either show blank. */
  image?: string;
  video?: string;
  label?: string;
}

export interface TechCategory {
  label: string;
  /** Leave empty until confirmed; empty categories are hidden. */
  items: string[];
}

export const duchessPastry = {
  overview: {
    title: "A Digital Home for Duchess Pastry",
    paragraphs: [
      "Duchess Pastry is a bakery business looking to expand its presence online and make ordering more convenient for its customers.",
      "I designed and developed a complete e-commerce platform that allows customers to explore products, place orders, make secure payments, and track their purchases — all in one place.",
      "The platform also includes a dedicated admin portal, giving the business complete control over its products, orders, and day-to-day operations.",
    ],
  },

  challenge: {
    title: "From Manual Orders to a Digital Storefront",
    paragraphs: [
      "The business primarily relied on manual communication to receive and manage customer orders. As the business grew, handling enquiries, collecting order details, tracking payments, and keeping customers updated became increasingly difficult.",
      "There was no centralized platform for customers to browse available products or independently place and track their orders. The client also needed a flexible way to manage products and incoming orders without depending on a developer for every update.",
    ],
    keyChallenges: [
      "No dedicated online storefront to showcase products.",
      "Orders handled manually through conversations.",
      "No centralized order management system.",
      "Limited visibility into order status for customers.",
      "Product updates required manual intervention.",
      "No integrated online payment experience.",
    ],
  },

  solution: {
    title: "One Platform. Two Seamless Experiences.",
    paragraphs: [
      "I designed and developed a complete e-commerce application with two interconnected experiences: a customer-facing online store and a powerful admin dashboard.",
      "For customers, I created a seamless shopping experience where they can explore the bakery's offerings, select products, place orders, complete payments, and track their orders.",
      "For the business, I developed a dedicated admin portal that allows the client to independently manage products, monitor incoming orders, access customer details, and oversee the entire ordering process from one centralized dashboard.",
    ],
    features: [
      {
        title: "Customer Storefront",
        description:
          "Browse and explore bakery products. View individual product details. Add products to cart. Place orders through a checkout process. Complete online payments. Track order status.",
      },
      {
        title: "Admin Dashboard",
        description:
          "Secure admin access. View and manage incoming orders. Access customer and order details. Update order statuses. Manage the product catalogue. Add, edit, and delete products independently. Monitor business orders from one centralized interface.",
      },
    ],
  },

  feedback: {
    title: "A Little Love from the Client",
    quote:
      "Working with Ashwin was such a wonderful experience! He understood the vision behind Duchess Pastry and transformed our ideas into a beautiful digital experience. From the design to the overall functionality, every detail was thoughtfully crafted. The entire process was smooth, communication was great, and the final website turned out even better than we expected. Truly happy to see our brand come to life online.",
    clientName: "Tharani Subramanian",
    clientRole: "Senior Designer & Owner",
    business: "Duchess Pastry",
  },

  designProcess: {
    title: "From Ideas to Interface",
    intro:
      "The design process focused on creating a simple, intuitive, and convenient shopping experience while ensuring the business could manage its operations independently.",
    stages: [
      "Understanding the client's requirements.",
      "Planning the customer shopping journey.",
      "Structuring the storefront and admin portal.",
      "Creating wireframes and user flows.",
      "Designing the user interface.",
      "Refining the experience based on functionality and usability.",
    ],
  },

  storefront: {
    title: "Inside the Storefront",
    intro:
      "The customer-facing storefront was designed to make discovering and purchasing bakery products straightforward. Customers can explore the available products, view product information, manage their cart, complete checkout, and track their orders.",
    screens: [
      {
        id: "storefront-discovery",
        title: "Discovery & Browsing",
        heading: "The Shopping Experience",
        description:
          "Discover products, place orders, and enjoy a seamless shopping experience.",
        layout: "split",
        image: "/images/mock/bg-1.png",
        video:
          "https://res.cloudinary.com/dat4ejvpa/video/upload/v1793774262/r1_qb7b83.mp4",
      },
    ] as CaseStudyScreen[],
    gallery: {
      title: "Other Screens of Duchess Pastry",
      screens: [
        {
          video:
            "https://res.cloudinary.com/dat4ejvpa/video/upload/v1794566128/WhatsApp_Video_2026-11-13_at_3.50.03_PM_2_vdtejy.mp4",
        },
        {
          video:
            "https://res.cloudinary.com/dat4ejvpa/video/upload/v1794566129/WhatsApp_Video_2026-11-13_at_3.49.58_PM_jl6war.mp4",
        },
        {
          video:
            "https://res.cloudinary.com/dat4ejvpa/video/upload/v1794566130/WhatsApp_Video_2026-11-13_at_3.50.03_PM_iapxdx.mp4",
        },
        {
          video:
            "https://res.cloudinary.com/dat4ejvpa/video/upload/v1794566132/WhatsApp_Video_2026-11-13_at_3.50.03_PM_1_jo3mdf.mp4",
        },
        {
          video:
            "https://res.cloudinary.com/dat4ejvpa/video/upload/v1796301414/WhatsApp_Video_2026-12-03_at_6.01.41_PM_copliw.mp4",
        },
        {
          video:
            "https://res.cloudinary.com/dat4ejvpa/video/upload/v1797149590/WhatsApp_Video_2026-12-13_at_12.52.54_PM_abei8q.mp4",
        },
        {
          video:
            "https://res.cloudinary.com/dat4ejvpa/video/upload/v1797149589/WhatsApp_Video_2026-12-13_at_12.52.00_PM_vlykmp.mp4",
        },
        {
          video:
            "https://res.cloudinary.com/dat4ejvpa/video/upload/v1797231733/WhatsApp_Video_2026-12-14_at_12.30.53_PM_e8igkg.mp4",
        },
      ] as PhoneScreen[],
    },
  },

  adminPortal: {
    title: "Behind the Dashboard",
    intro:
      "The admin portal gives Duchess Pastry complete control over its online business operations. Instead of relying on manual updates, the client can manage products, review incoming orders, access customer information, and update order statuses through a centralized dashboard.",
    screens: [
      {
        id: "admin-dashboard",
        title: "Dashboard & Overview",
        description:
          "Secure admin access to monitor business orders from one centralized interface.",
      },
      {
        id: "admin-products",
        title: "Product Management",
        description:
          "Manage the product catalogue — add, edit, and delete products independently.",
      },
      {
        id: "admin-orders",
        title: "Order Management",
        description:
          "View and manage incoming orders, and update order statuses.",
      },
      {
        id: "admin-customers",
        title: "Customer Management",
        description: "Access customer and order details.",
      },
    ] as CaseStudyScreen[],
  },

  development: {
    title: "Under the Hood",
    intro:
      "The project involved building a complete full-stack e-commerce application, connecting the customer storefront with the backend services and admin portal.",
    stack: [
      {
        label: "Languages",
        items: ["TypeScript", "JavaScript", "HTML5", "CSS3", "SQL"],
      },
      {
        label: "Frontend",
        items: [
          "Next.js",
          "React",
          "Tailwind CSS",
          "PostCSS",
          "Styled Components",
        ],
      },
      {
        label: "Backend",
        items: [
          "Node.js",
          "Next.js App Router",
          "REST API",
          "Server Actions",
          "Middleware",
        ],
      },
      {
        label: "Database & Caching",
        items: ["PostgreSQL", "Supabase", "Redis", "ioredis", "SWR"],
      },
      {
        label: "Authentication & Security",
        items: ["Auth.js", "Google OAuth", "RBAC", "AES-GCM", "Web Crypto API"],
      },
      {
        label: "UI & Components",
        items: [
          "shadcn/ui",
          "Radix UI",
          "Lucide",
          "Iconify",
          "Framer Motion",
          "Lottie",
        ],
      },
      {
        label: "Integrations",
        items: [
          "Razorpay",
          "Google Maps API",
          "Cloudinary",
          "Nodemailer",
          "SMTP",
        ],
      },
      {
        label: "Forms & Validation",
        items: ["React Hook Form", "Zod"],
      },
      {
        label: "Testing & Analytics",
        items: ["Jest", "ts-jest", "Recharts", "Vercel Analytics"],
      },
      {
        label: "Tools",
        items: ["npm", "dotenv", "date-fns", "UUID"],
      },
    ] as TechCategory[],
    engineeringHighlights: {
      title: "Engineering Highlights",
      subtitle: "Behind the Implementation",
      items: [
        {
          title: "Role-Based Access Control",
          body: "Implemented role-based access control for customers, administrators and shop workers.",
        },
        {
          title: "REST APIs & Server Actions",
          body: "Developed REST API endpoints and server-side actions for e-commerce operations.",
        },
        {
          title: "Redis Caching",
          body: "Integrated Redis caching for OTPs, checkout sessions, coupons and delivery charges.",
        },
        {
          title: "Razorpay HMAC Verification",
          body: "Implemented Razorpay payment verification using HMAC signatures.",
        },
        {
          title: "PostgreSQL Data Model",
          body: "Designed PostgreSQL database structures for products, carts, orders, payments and delivery.",
        },
        {
          title: "Maps-Based Delivery Pricing",
          body: "Integrated Google Maps APIs for geocoding, distance calculations and delivery pricing.",
        },
      ],
    },
  },
};
