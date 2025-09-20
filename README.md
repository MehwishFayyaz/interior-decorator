# 🏠✨ AI Interior Decorator

Transform any space with AI-powered interior design! Upload photos of rooms, walls, gardens, or any space and get beautifully decorated versions in different styles.

## 🚀 Features

- **🖼️ Easy Image Upload**: Drag & drop or click to upload photos
- **🎨 Multiple Decoration Styles**: 8 different styles to choose from:
  - Modern Minimalist
  - Vintage Retro
  - Ultra Minimalist
  - Bohemian
  - Industrial
  - Scandinavian
  - Tropical Paradise
  - Luxury Premium
- **⚡ Real-time Generation**: AI-powered image transformation
- **📱 Responsive Design**: Works on desktop, tablet, and mobile
- **🌙 Dark Mode Support**: Automatic theme switching
- **💾 Download & Share**: Save and share your decorated spaces

## 🛠️ Technology Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **AI Integration**: OpenAI DALL-E, Replicate, Hugging Face
- **Image Processing**: Built-in browser APIs

## 🔧 Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure AI Service (Required for real AI generation)

Choose one of the following AI services:

#### Option A: OpenAI DALL-E (Recommended)
1. Get API key from [OpenAI](https://platform.openai.com/)
2. Create `.env.local` file:
```bash
OPENAI_API_KEY=your_openai_api_key_here
```

#### Option B: Replicate
1. Get API key from [Replicate](https://replicate.com/)
2. Create `.env.local` file:
```bash
REPLICATE_API_TOKEN=your_replicate_token_here
```

### 3. Run the Development Server
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the app!

## 📱 How to Use

1. **Upload Image**: Drag & drop an image or click to browse
2. **Choose Style**: Select from 8 different decoration styles
3. **Generate**: Click "Generate Decorated Design" 
4. **View Results**: Toggle between original and decorated versions
5. **Download & Share**: Save and share your decorated images

## 🎨 Decoration Styles

- **🏢 Modern**: Clean lines, minimalist design
- **🕰️ Vintage**: Classic retro styling from 1950s-70s
- **⚪ Minimalist**: Ultra-simple, uncluttered spaces
- **🌈 Bohemian**: Eclectic artistic style with colorful textiles
- **⚙️ Industrial**: Raw urban aesthetic with exposed materials
- **❄️ Scandinavian**: Light, cozy, functional design
- **🌴 Tropical**: Lush, natural, vibrant style
- **👑 Luxury**: Elegant premium finishes

---

**Transform your space, one click at a time! 🏠✨**
