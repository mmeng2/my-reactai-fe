#!/bin/bash

# 创建目录结构
mkdir -p public \
  src/assets/images \
  src/assets/styles \
  src/components \
  src/consts \
  src/page/demo \
  src/page/error \
  src/page/pixel-office-list \
  src/page/pixel-office-view \
  src/page/module3 \
  src/router \
  src/services \
  src/utils

# package.json
cat << 'EOF' > package.json
{
  "name": "pixel-office-fe",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview"
  }
}
EOF

# vite.config.ts
cat << 'EOF' > vite.config.ts
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig(({ command, mode }) => {
  const envs = loadEnv(mode, process.cwd(), 'DEV');
  const { DEV_TARGET } = envs;

  return {
    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      host: 'localhost',
      port: 9000,
      proxy: {
        '/api/v1/': {
          target: DEV_TARGET,
          secure: false,
          changeOrigin: true, // 是否跨域
        },
      },
    },
  };
});
EOF

# tsconfig.json
cat << 'EOF' > tsconfig.json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,

    /* Bundler mode */
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",

    /* Linting */
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
EOF

# tsconfig.node.json
cat << 'EOF' > tsconfig.node.json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}
EOF

# index.html
cat << 'EOF' > index.html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>像素办公室</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
EOF

# src/main.tsx
cat << 'EOF' > src/main.tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
EOF

# src/App.tsx
cat << 'EOF' > src/App.tsx
import { RouterProvider } from 'react-router-dom';
import router from './router';
import './App.css';

function App() {
  return <RouterProvider router={router} />;
}

export default App;
EOF

# src/App.css
cat << 'EOF' > src/App.css
/* App global styles if any */
EOF

# src/index.css
cat << 'EOF' > src/index.css
@tailwind base;
@tailwind components;
@tailwind utilities;
EOF

# tailwind.config.js
cat << 'EOF' > tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
EOF

# postcss.config.js
cat << 'EOF' > postcss.config.js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
EOF

# src/router/index.tsx
cat << 'EOF' > src/router/index.tsx
import { createHashRouter } from 'react-router-dom';
import PixelOfficeList from '../page/pixel-office-list';
import PixelOfficeView from '../page/pixel-office-view';
import ErrorPage from '../page/error';

const router = createHashRouter([
    {
        path: '/',
        element: <PixelOfficeList />,
    },
    {
        path: '/pixel-office/:id',
        element: <PixelOfficeView />,
    },
    {
        path: '*',
        element: <ErrorPage />,
    },
]);

export default router;
EOF

# src/page/pixel-office-list/index.tsx
cat << 'EOF' > src/page/pixel-office-list/index.tsx
export default function PixelOfficeList() {
    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold">像素办公室列表</h1>
        </div>
    );
}
EOF

# src/page/pixel-office-view/index.tsx
cat << 'EOF' > src/page/pixel-office-view/index.tsx
import { useParams } from 'react-router-dom';

export default function PixelOfficeView() {
    const { id } = useParams();
    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold">像素办公室详情页 - {id}</h1>
        </div>
    );
}
EOF

# src/page/error/index.tsx
cat << 'EOF' > src/page/error/index.tsx
import './index.less';

export default function ErrorPage() {
    return (
        <div className="error-page p-4">
            <h1 className="text-2xl font-bold text-red-500">404 - 页面未找到</h1>
        </div>
    );
}
EOF

# src/page/error/index.less
cat << 'EOF' > src/page/error/index.less
.error-page {
    text-align: center;
    margin-top: 50px;
}
EOF

# 创建空白文件
touch src/assets/styles/global.less src/assets/styles/index.less src/assets/styles/var.less
touch src/consts/global.js src/consts/index.js src/consts/settings.js
touch src/services/index.ts

# README.md
cat << 'EOF' > README.md
# 像素办公室 (pixel-office-fe)

基于 Vite + React + TypeScript 构建的前端项目。
EOF
