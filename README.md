# kubectl.dev - Interactive Kubernetes Terminal Journey

An interactive terminal-themed showcase of Kubernetes learning journey through Minikube, kubectl commands, and cloud-native deployments.

## Project Overview

**Student**: GARCIA, KEN PATRICK A.  
**Course**: IV - ACSAD  
**Assignment**: #5 - Kubernetes Home Lab Activity

This Next.js application presents a terminal-style interface that walks through three comprehensive Kubernetes tutorials:

1. **Hello Minikube** - Cluster setup and first deployment
2. **Shell Access** - Interactive debugging with kubectl exec
3. **WordPress + MySQL** - Stateful applications with persistent storage

## Features

- Terminal-themed UI with CRT effects
- WCAG AA compliant color scheme
- Interactive typing animations
- Step-by-step command demonstrations
- Progress tracking and navigation
- Responsive design

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Fonts**: Geist Sans & Geist Mono

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, pnpm, or bun

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build for Production

```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

## Project Structure

```
kubectl.dev/
├── app/
│   ├── layout.tsx       # Root layout with metadata
│   ├── page.tsx         # Main interactive terminal component
│   └── globals.css      # Terminal theme and styles
├── components/
│   ├── TerminalWindow.tsx   # Terminal container with chrome
│   ├── TerminalHeader.tsx   # Window title bar
│   ├── CommandBlock.tsx     # Command display component
│   ├── OutputBlock.tsx      # Command output display
│   └── TypingText.tsx       # Typing animation component
├── data/
│   └── journey.ts       # Tutorial content and commands
└── hooks/
    └── useTypingEffect.ts   # Custom typing animation hook
```

## Terminal Features

### Color Scheme (WCAG AA Compliant)

- **Background**: `#0a0e14` - Dark blue-gray
- **Text**: `#d4d4d4` - Light gray (main text)
- **Cyan**: `#80d4ff` - Prompts and navigation
- **Green**: `#7dd3c0` - Success states
- **Yellow**: `#ffd580` - Commands
- **Red**: `#ff6666` - Errors

### Accessibility

- 4.5:1+ contrast ratios for all text
- Reduced motion support via `prefers-reduced-motion`
- Keyboard navigation friendly
- Screen reader compatible

## Kubernetes Tutorials Covered

### Part 1: Hello Minikube

- Starting a local Kubernetes cluster
- Creating deployments
- Exposing services
- Port forwarding

### Part 2: Shell Access

- Running pods
- Interactive shell sessions (kubectl exec)
- Container debugging
- File system navigation

### Part 3: WordPress + MySQL

- Kubernetes Secrets
- PersistentVolumeClaims
- StatefulSet deployments
- Multi-tier applications

## Reference Links

- [Kubernetes Documentation](https://kubernetes.io/docs/)
- [Hello Minikube Tutorial](https://kubernetes.io/docs/tutorials/hello-minikube/)
- [Get Shell to Running Container](https://kubernetes.io/docs/tasks/debug/debug-application/get-shell-running-container/)
- [WordPress + MySQL with Persistent Volumes](https://kubernetes.io/docs/tutorials/stateful-application/mysql-wordpress-persistent-volume/)

## Deploy on Vercel

The easiest way to deploy this Next.js app is using the [Vercel Platform](https://vercel.com/new).

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/KpG782/container-quest)

## License

MIT License - Educational project for Kubernetes learning demonstration.

---

## Author

<div align="center">

### **Ken Patrick A. Garcia**

_IV - ACSAD | Computer Science @ University of Makati_

**Container Quest - Kubernetes Journey**

[![Portfolio](https://img.shields.io/badge/Portfolio-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://kengarciaportfolio-kpg782s-projects.vercel.app)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/ken-patrick-garcia-ba5430285)
[![Gmail](https://img.shields.io/badge/Gmail-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:kenpatrickgarcia123@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/KpG782)

---

### About This Project

This interactive terminal-themed application showcases my Kubernetes learning journey through hands-on tutorials and real-world deployments. Built with modern web technologies and designed with accessibility in mind.

**Tech Stack:** Next.js 16 • TypeScript • Tailwind CSS v4 • Lucide Icons

**Key Features:**

- 🎨 WCAG AA compliant color scheme
- ⌨️ Terminal-themed interactive UI with CRT effects
- 📱 Responsive design for all devices
- ♿ Accessibility-first approach
- 🚀 Optimized performance with Next.js App Router

---

_Assignment #5 - Kubernetes Home Lab Activity_  
_Building meaningful solutions, one commit at a time_

![Made with Next.js](https://img.shields.io/badge/Made%20with-Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)

</div>
