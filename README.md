# **Cute Dog Follows Cursor**

A simple and fun interactive web application built with React and Tailwind CSS. It features a cute, vector-based dog face that follows the user's cursor or touch input, creating a cool 3D parallax effect.

## **Features**

- **Interactive 3D Effect:** The dog's face rotates to "look" at your cursor, using CSS perspective and transform properties.
- **Vector Graphics:** The dog is rendered using simple HTML div elements and styled with Tailwind CSS, making it lightweight and scalable.
- **Fully Responsive:** The experience is smooth and works seamlessly on both desktop (mouse) and mobile (touch) devices.
- **Modern Tech Stack:** Built with Vite for a fast development experience, React for the UI, and Tailwind CSS for styling.

## **Getting Started**

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### **Prerequisites**

You need to have [Node.js](https://nodejs.org/) (which includes npm) and [Git](https://git-scm.com/) installed on your computer.

### **Installation**

1. **Clone the repository:**  
   git clone \[https://github.com/your-username/cute-dog-app.git\](https://github.com/your-username/cute-dog-app.git)

2. **Navigate to the project directory:**  
   cd cute-dog-app

3. **Install NPM packages:**  
   npm install

4. **Run the development server:**  
   npm run dev

This will start a local server, and you can view the application in your browser at http://localhost:5173. The page will automatically reload if you make any changes to the source files.

## **How It Works**

The core logic is contained within the App.jsx component.

- A useRef hook (dogContainerRef) is used to get a direct reference to the main div element containing the dog's face.
- A useEffect hook sets up event listeners for mousemove and touchmove events on the window.
- Inside the event handler (handleMouseMove), the component calculates the cursor's position relative to the center of the screen.
- Based on this position, it computes rotateX and rotateY values.
- These values are then applied to the transform style of the dog's container, creating the 3D illusion.
- A cleanup function inside useEffect removes the event listeners when the component is unmounted to prevent memory leaks.

## **Deployment**

This project is optimized for deployment on static hosting platforms.

**Cloudflare Pages** is a great free option. To deploy:

1. Push your project code to a GitHub repository.
2. Connect your GitHub repository to Cloudflare Pages.
3. Use the following build settings:
   - **Framework Preset:** Vite
   - **Build Command:** npm run build
   - **Build Output Directory:** dist

Cloudflare will automatically build and deploy your site.

## **Technologies Used**

- [React](https://reactjs.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
