# ThreeJS with Vite Starter Pack

## Project Overview
This is an interactive 3D camera tour application built with Three.js and powered by Vite. The project demonstrates advanced 3D scene creation, camera animations, and user interactions in a WebGL environment.

## Key Features Implemented

### Core 3D Scene Architecture
• Created a complete Three.js scene with perspective camera, WebGL renderer, and orbit controls for manual navigation
• Implemented a shadow-enabled lighting system with ambient and directional lights for realistic 3D object rendering
• Added a ground plane with grid helper for spatial orientation and visual reference
• Configured anti-aliasing and shadow mapping for enhanced visual quality

### Interactive 3D Objects
• Designed and positioned three distinct geometric objects in 3D space:
  - Red metallic cube located at coordinates (-6, 1, 0)
  - Green metallic sphere positioned at (0, 1.5, -4)
  - Blue metallic torus placed at (6, 1.5, 0) with rotated orientation
• Applied physically-based materials with customized roughness and metalness properties
• Enabled cast shadows for all objects to create realistic lighting interactions
• Added subtle continuous rotation animations to objects when not in camera tour mode

### Advanced Camera System
• Developed a sophisticated camera tour system with predefined positions for each object
• Implemented smooth camera transitions between points of interest using GSAP animations
• Created quaternion-based camera rotations for seamless orientation changes
• Integrated camera look-at targeting to ensure objects remain centered during tours
• Added animation state management to prevent conflicts between manual controls and automated tours

### User Interface & Experience
• Built a clean, intuitive control panel with labeled buttons for each tour step
• Implemented real-time status updates to inform users of current actions
• Designed responsive UI elements with hover effects and disabled states during animations
• Centered UI controls for optimal accessibility and visual balance
• Added semi-transparent backgrounds for improved text readability

### Technical Implementation Details
• Utilized ES6 modules for organized, maintainable code structure
• Leveraged GSAP (GreenSock Animation Platform) for high-performance animations
• Implemented event-driven architecture for user interactions and system responses
• Added window resize handling for responsive design across devices
• Used import maps for efficient Three.js library loading from CDN
• Integrated OrbitControls for optional manual camera manipulation
• Applied damping effects for smooth manual camera movements

### Performance Optimizations
• Enabled WebGL antialiasing for smooth object edges
• Configured PCF soft shadow mapping for realistic shadow rendering
• Implemented animation frame optimization with requestAnimationFrame
• Added conditional rendering to pause object rotations during camera tours
• Utilized efficient geometry and material definitions for optimal performance

### Development Environment
• Configured Vite as the development server with hot module replacement
• Set up modern ES module workflow with import/export syntax
• Integrated Three.js via CDN imports for fast loading and caching
• Implemented automatic browser refresh during development

## Prerequisites
Before you start, make sure you have Node.js installed on your machine: (https://nodejs.org/en/download/)

## Installation
Once you've cloned or downloaded this project file to your local machine, navigate to this project directory in your terminal.

Run the following command to install the necessary dependencies:

```bash
npm install
```

## Running the project
To start the development server, run the following command:

```bash
npm run dev
```

This will start the server and open your default browser to your localhost. The site will reload automatically as you make changes to your code.