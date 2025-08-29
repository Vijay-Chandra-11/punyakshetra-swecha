# Punyaksetra Samacharamu - Sacred Temple Heritage Archive

**Punyaksetra Samacharamu** is a modern, community-driven web application dedicated to preserving the sacred heritage of temples through a digital archive. It empowers users to contribute photos, videos, audio recordings, and stories, creating a rich, collaborative resource for devotees, scholars, and future generations.

---

## ✨ Features

* **Dual Authentication:** Secure login using either a traditional password or a one-time password (OTP) sent to the user's phone.
* **Contributor Dashboard:** A personalized dashboard for users to track their contributions, view key statistics (like total uploads and media duration), and see their recent activity.
* **Rich Content Uploads:** A comprehensive upload system supporting:
    * Images, videos, and audio with a robust chunked uploading mechanism to handle large files efficiently.
    * A dedicated form for submitting text-based content like stories, legends, and historical accounts.
* **Content Exploration:** A dynamic "Explore" page with features for searching, filtering by media type, and switching between grid and list views to browse the archive.
* **Profile Management:** Users can easily view and update their profile information (name, email, etc.) on a dedicated settings page.
* **Custom Design System:** A beautiful, temple-inspired theme built with Tailwind CSS, featuring custom colors, gradients, and animations for a unique and immersive user experience.

---

## 🚀 Tech Stack

* **Framework:** [React](https://react.dev/) & [Vite](https://vitejs.dev/)
* **Language:** [TypeScript](https://www.typescriptlang.org/)
* **Styling:** [Tailwind CSS](https://tailwindcss.com/) with [shadcn/ui](https://ui.shadcn.com/) for components.
* **Routing:** [React Router DOM](https://reactrouter.com/)
* **Data Fetching & State:** [TanStack Query](https://tanstack.com/query/) for managing server state.
* **Animations:** [Framer Motion](https://www.framer.com/motion/) for fluid UI animations.
* **Package Manager:** [Bun](https://bun.sh/) is recommended (indicated by the `bun.lockb` file). NPM is also supported.

---

## 🔧 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development.

### Prerequisites

You need to have [Bun](https://bun.sh/docs/installation) or [Node.js](https://nodejs.org/) (which includes npm) installed.

### Installation & Setup

1.  **Clone the repository:**
    ```sh
    git clone https://code.swecha.org/vijay1108/punyaksetra-samacharamu.git
    cd punyaksetra-samacharamu
    ```

2.  **Install dependencies (Bun is recommended):**
    ```sh
    bun install
    ```
    *Alternatively, using npm:*
    ```sh
    npm install
    ```

3.  **Run the development server:**
    ```sh
    bun run dev
    ```
    *Alternatively, using npm:*
    ```sh
    npm run dev
    ```

4.  Open your browser and navigate to `http://localhost:8080`.

### Environment Variables

For better maintainability, you can move the API URL to an environment variable.

1.  Create a `.env.local` file in the project root.
2.  Add the following line:
    ```
    VITE_API_BASE_URL="[https://api.corpus.swecha.org](https://api.corpus.swecha.org)"
    ```
3.  Update `src/lib/api/index.ts` to use this variable:
    ```typescript
    const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "[https://api.corpus.swecha.org](https://api.corpus.swecha.org)";
    ```

---

## License

This project is licensed under the AGPLv3 License - see the [LICENSE](LICENSE) file for details.

---

## 🌐 API Backend

This frontend application is designed to interface with the API hosted at `https://api.corpus.swecha.org`. All operations for authentication, user management, and content records are handled through this backend.