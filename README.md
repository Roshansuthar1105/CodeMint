# 🎨 CodeMint

An open-source hub for frontend developers to discover, learn, and contribute components, CSS snippets, UI blocks, effects, and color utilities.

## 🚀 Features

- **Components Gallery**: Reusable React components with copy-paste code
- **CSS Snippets Hub**: Useful CSS snippets for modern designs
- **UI Blocks Library**: Ready-to-use UI sections and templates
- **Effects Lab**: Interactive CSS effects and animations
- **Color Utilities**: Beautiful color palettes and gradients
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Works on all device sizes
- **Contributor-Friendly**: Easy to add new content

## 🛠️ Tech Stack

- React 18
- Tailwind CSS
- Framer Motion (animations)
- React Router DOM (routing)
- Vite (build tool)

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/roshansuthar1105/frontend-playground.git
cd frontend-playground
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📁 Project Structure

```
frontend-playground/
├── public/
├── src/
│   ├── components/          # Shared components (Navbar, Footer)
│   ├── pages/              # Page components
│   │   ├── ComponentsGallery/
│   │   │   └── components/ # Individual component files
│   │   ├── UIBlocksLibrary/
│   │   │   └── blocks/     # Individual block files
│   │   └── ...other pages
│   ├── data/               # JSON data files
│   ├── utils/              # Utility functions
│   ├── routes/             # App routing
│   └── main.jsx
├── tailwind.config.js
└── package.json
```

## 🤝 How to Contribute

We welcome contributions from developers of all skill levels! Here's how you can help:

1. Fork and Clone the Repository
Click the Fork button at the top right of this repository to create your own copy.

Clone your forked repository to your local machine:

bash
git clone https://github.com/your-username/project-name.git
Navigate into the project directory:

bash
cd project-name
2. Create a New Branch
Before making any changes, create a new branch:

bash
git checkout -b feature/your-feature-name
Use a descriptive branch name that reflects your change or feature.

3. Make Your Changes
Edit, add, or remove files as needed. Ensure your changes align with the project’s coding style and structure.

4. Commit Your Changes
Once you’ve made your updates, commit them with a meaningful message:

bash
git add .
git commit -m "Add: short description of your change"
5. Push and Create a Pull Request
Push your branch to your forked repository:

bash
git push origin feature/your-feature-name
Then go to the original repository on GitHub, and you’ll see a prompt to create a Pull Request.
Provide a clear title and explanation of your changes before submitting.

6. Basic Contribution Rules
Keep your code clean and consistent with the project style.

Write clear commit messages.

Ensure your work does not break existing functionality.

Be respectful and collaborative in code reviews and discussions.

Contributions should be tested locally before submitting a Pull Request.

### Adding Components

1. Create a new `.jsx` file in `src/pages/ComponentsGallery/components/`
2. Export your component as default
3. Add metadata to `src/data/components.json`:
```json
{
  "title": "Your Component",
  "path": "YourComponent",
  "tags": ["button", "UI"],
  "contributor": "YourUsername"
}
```

### Adding CSS Snippets

Add your snippet to `src/data/snippets.json`:
```json
{
  "title": "Your Snippet",
  "css": ".your-class { color: red; }",
  "type": "effect",
  "contributor": "yourname",
  "contributor_github": "yourgithuburl",
  "tags": ["animation", "hover"]
}
```

### Adding UI Blocks

1. Create a new `.jsx` file in `src/pages/UIBlocksLibrary/blocks/`
2. Add metadata to `src/data/blocks.json`

### Adding Effects

Add your effect to `src/data/effects.json`:
```json
{
  "name": "Your Effect",
  "type": "animation",
  "previewClass": "your-effect",
  "css": "@keyframes your-effect { ... }",
  "contributor": "yourname",
  "contributor_github": "yourgithuburl",
  "tags": ["animation", "hover"]
}
```

### Adding Colors

Add your color palette to `src/data/colors.json`:
```json
{
  "name": "Your Palette",
  "type": "gradient",
  "colors": ["#hex1", "#hex2", "#hex3"],
  "contributor": "yourname",
  "contributor_github": "yourgithuburl",
  "tags": ["warm", "vibrant"]
}
```

## 📝 Guidelines

- Ensure your code is responsive and accessible
- Use Tailwind CSS for styling
- Include proper TypeScript types if applicable
- Test your components on different screen sizes
- Follow React best practices

## 🎯 Roadmap

- [ ] TypeScript migration
- [ ] Component search and filtering
- [ ] User authentication
- [ ] Favorites system
- [ ] Component playground
- [ ] More animation examples

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🙏 Acknowledgments

Thanks to all our contributors and the amazing frontend community!

---

Made with ❤️ by the Community