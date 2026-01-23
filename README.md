# Micro-Frontend Demo: React Host + Vue 3 Remote



A minimal demonstration of Module Federation using Webpack 5, with React as the host application and Vue 3 as the remote micro-frontend.

## PDF 
[Micro-Frontend-Architecture.pdf](https://github.com/user-attachments/files/24814626/Micro-Frontend-Architecture.1.pdf)

## 📁 Project Structure



```
mircro_frontend/
├── react-host/          # React host application (port 3000)
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── index.js     # Entry point with async bootstrap
│   │   ├── bootstrap.js # React app initialization with createRoot
│   │   └── App.js       # Main component that loads Vue remote
│   ├── package.json
│   └── webpack.config.js
│
└── vue-remote/          # Vue 3 remote application (port 3001)
    ├── src/
    │   ├── components/
    │   │   └── HelloVue.vue  # Exposed Vue component
    │   ├── index.js          # Entry point
    │   └── bootstrap.js
    ├── package.json
    └── webpack.config.js
```

## 🚀 How to Run

### Step 1: Install Dependencies

```bash
# Install Vue remote dependencies
cd vue-remote
npm install

# Install React host dependencies
cd ../react-host
npm install
```

### Step 2: Start Vue Remote (must start first)

```bash
cd vue-remote
npm start
```

Vue remote will run on **http://localhost:3001**

### Step 3: Start React Host

```bash
cd react-host
npm start
```

React host will run on **http://localhost:3000**

### Step 4: Open Browser

Navigate to **http://localhost:3000** to see the React app consuming the Vue component.

## 🔧 How It Works

### Vue Remote (Port 3001)
- **Exposes**: `HelloVue.vue` component via Module Federation
- **Webpack Config**: Uses `ModuleFederationPlugin` to expose `./HelloVue`
- **Component**: Simple Vue 3 composition API component with reactive state

### React Host (Port 3000)
- **Consumes**: Vue component from `vueRemote@http://localhost:3001/remoteEntry.js`
- **Dynamic Import**: Uses `import('vueRemote/HelloVue')` to load the remote component
- **Mounting**: Uses Vue's `createApp()` to mount the component in a React ref div
- **React 18**: Uses `createRoot` for rendering

## 📝 Key Configuration

**Vue Remote webpack.config.js:**
```javascript
new ModuleFederationPlugin({
  name: 'vueRemote',
  filename: 'remoteEntry.js',
  exposes: {
    './HelloVue': './src/components/HelloVue.vue',
  },
})
```

**React Host webpack.config.js:**
```javascript
new ModuleFederationPlugin({
  name: 'reactHost',
  remotes: {
    vueRemote: 'vueRemote@http://localhost:3001/remoteEntry.js',
  },
})
```

## ⚠️ Important Notes

- **Start Order**: Always start Vue remote (3001) before React host (3000)
- **Demo Only**: This is a minimal demo, not production-ready
- **No Routing**: No React Router or Vue Router included
- **No State Management**: No Redux, Vuex, or Pinia
- **Shared Dependencies**: Vue is shared between both apps to avoid duplication

## 🎯 What You'll See

- React app with a heading and description
- A Vue 3 component rendered inside the React app
- Interactive button in the Vue component showing reactive state
- Different styling to distinguish React (host) from Vue (remote)
