import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const style = body.style as string;
    
    console.log(`🏠 Generating ${style} room design...`);
    
    const svg = generateRoomSVG(style);
    const base64 = Buffer.from(svg).toString('base64');
    const dataURL = `data:image/svg+xml;base64,${base64}`;
    
    return NextResponse.json({
      success: true,
      generatedImage: dataURL,
      style: style,
      message: `Beautiful ${style} room design generated offline!`
    });
  } catch (error) {
    console.error('Generation error:', error);
    return NextResponse.json({ error: 'Generation failed' }, { status: 500 });
  }
}

function generateRoomSVG(style: string): string {
  const styleConfigs = {
    modern: {
      bg: '#f8f9fa', wall: '#ffffff', floor: '#e9ecef', 
      furniture: '#6c757d', accent: '#007bff', text: '#343a40'
    },
    vintage: {
      bg: '#f5f3f0', wall: '#deb887', floor: '#8b4513',
      furniture: '#a0522d', accent: '#daa520', text: '#654321'
    },
    minimalist: {
      bg: '#ffffff', wall: '#ffffff', floor: '#f8f9fa',
      furniture: '#e9ecef', accent: '#28a745', text: '#6c757d'
    },
    bohemian: {
      bg: '#fdf6e3', wall: '#deb887', floor: '#d2691e',
      furniture: '#8b4513', accent: '#ff4500', text: '#654321'
    },
    industrial: {
      bg: '#2f2f2f', wall: '#8b0000', floor: '#696969',
      furniture: '#404040', accent: '#ffa500', text: '#f8f9fa'
    },
    scandinavian: {
      bg: '#ffffff', wall: '#e6f3ff', floor: '#f5deb3',
      furniture: '#ffffff', accent: '#32cd32', text: '#495057'
    },
    tropical: {
      bg: '#f0fff0', wall: '#87ceeb', floor: '#daa520',
      furniture: '#deb887', accent: '#228b22', text: '#2d5a2d'
    },
    luxury: {
      bg: '#faf0e6', wall: '#f8f8ff', floor: '#f8f8ff',
      furniture: '#4b0082', accent: '#ffd700', text: '#2c1810'
    }
  };

  const config = styleConfigs[style as keyof typeof styleConfigs] || styleConfigs.modern;

  return `<svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
    <!-- Background -->
    <rect width="800" height="600" fill="${config.bg}"/>
    
    <!-- Floor -->
    <rect y="500" width="800" height="100" fill="${config.floor}"/>
    <line x1="0" y1="500" x2="800" y2="500" stroke="${config.accent}" stroke-width="2" opacity="0.3"/>
    
    <!-- Wall -->
    <rect width="800" height="500" fill="${config.wall}"/>
    
    <!-- Main Sofa -->
    <rect x="150" y="350" width="220" height="85" fill="${config.furniture}" rx="12"/>
    <rect x="140" y="340" width="240" height="20" fill="${config.accent}" rx="10" opacity="0.7"/>
    
    <!-- Coffee Table -->
    <rect x="200" y="420" width="130" height="65" fill="${config.furniture}" rx="8"/>
    <rect x="210" y="430" width="110" height="45" fill="${config.bg}" rx="5" opacity="0.8"/>
    
    <!-- Entertainment Unit -->
    <rect x="450" y="300" width="280" height="130" fill="${config.furniture}" rx="8"/>
    <rect x="470" y="320" width="240" height="90" fill="#000000" rx="5"/>
    <circle cx="590" cy="365" r="3" fill="${config.accent}" opacity="0.8"/>
    
    <!-- Plants -->
    <circle cx="120" cy="410" r="30" fill="${config.accent}"/>
    <circle cx="115" cy="400" r="25" fill="#228b22"/>
    <rect x="115" y="440" width="10" height="60" fill="#6f4e37"/>
    
    <!-- Floor Lamp -->
    <rect x="600" y="180" width="10" height="220" fill="${config.furniture}"/>
    <circle cx="605" cy="160" r="28" fill="${config.bg}" stroke="${config.accent}" stroke-width="3"/>
    
    <!-- Window -->
    <rect x="50" y="50" width="140" height="180" fill="#e3f2fd" stroke="${config.accent}" stroke-width="4"/>
    <line x1="120" y1="50" x2="120" y2="230" stroke="${config.accent}" stroke-width="3"/>
    <line x1="50" y1="140" x2="190" y2="140" stroke="${config.accent}" stroke-width="3"/>
    
    <!-- Ceiling Light -->
    <circle cx="400" cy="60" r="30" fill="${config.accent}" opacity="0.8"/>
    <circle cx="400" cy="60" r="15" fill="#ffffff" opacity="0.9"/>
    
    <!-- Wall Art -->
    <rect x="250" y="120" width="100" height="80" fill="${config.accent}" opacity="0.6" rx="5"/>
    <rect x="260" y="130" width="80" height="60" fill="${config.bg}" opacity="0.8"/>
    
    <!-- Side Table -->
    <rect x="80" y="380" width="50" height="70" fill="${config.furniture}" rx="25"/>
    <circle cx="105" cy="360" r="20" fill="${config.bg}" opacity="0.8"/>
    
    <!-- Style Label -->
    <text x="20" y="30" fill="${config.text}" font-family="Arial, sans-serif" font-size="24" font-weight="bold">
      ${style.charAt(0).toUpperCase() + style.slice(1)} Style Room
    </text>
    
    ${getStyleSpecificElements(style, config)}
  </svg>`;
}

function getStyleSpecificElements(style: string, config: any): string {
  switch (style) {
    case 'vintage':
      return `
        <!-- Vintage Radio -->
        <rect x="520" y="360" width="60" height="45" fill="${config.furniture}" rx="8"/>
        <circle cx="540" cy="375" r="6" fill="${config.accent}"/>
        <circle cx="560" cy="375" r="6" fill="${config.accent}"/>
        <rect x="530" y="390" width="40" height="8" fill="${config.accent}"/>
        
        <!-- Antique Lamp -->
        <rect x="300" y="200" width="8" height="60" fill="${config.furniture}"/>
        <polygon points="290,180 310,180 305,200 295,200" fill="${config.accent}"/>
      `;
    case 'bohemian':
      return `
        <!-- Colorful Cushions -->
        <circle cx="200" cy="380" r="20" fill="#ff4500"/>
        <circle cx="250" cy="390" r="18" fill="#9932cc"/>
        <circle cx="300" cy="385" r="22" fill="#ff1493"/>
        
        <!-- Hanging Plants -->
        <line x1="100" y1="50" x2="100" y2="150" stroke="#228b22" stroke-width="3"/>
        <circle cx="100" cy="170" r="18" fill="#32cd32"/>
      `;
    case 'industrial':
      return `
        <!-- Exposed Pipes -->
        <rect x="30" y="80" width="12" height="320" fill="${config.floor}"/>
        <rect x="60" y="80" width="12" height="320" fill="${config.floor}"/>
        <rect x="30" y="120" width="42" height="12" fill="${config.floor}"/>
        
        <!-- Metal Shelving -->
        <rect x="500" y="150" width="120" height="120" fill="${config.floor}" opacity="0.8"/>
        <line x1="500" y1="190" x2="620" y2="190" stroke="${config.accent}" stroke-width="2"/>
        <line x1="500" y1="230" x2="620" y2="230" stroke="${config.accent}" stroke-width="2"/>
      `;
    case 'luxury':
      return `
        <!-- Chandelier -->
        <circle cx="400" cy="80" r="35" fill="${config.accent}" opacity="0.9"/>
        <circle cx="380" cy="110" r="6" fill="#ffffff"/>
        <circle cx="400" cy="115" r="8" fill="#ffffff"/>
        <circle cx="420" cy="110" r="6" fill="#ffffff"/>
        
        <!-- Gold Frame Art -->
        <rect x="500" y="120" width="80" height="100" fill="${config.accent}" stroke="#b8860b" stroke-width="4"/>
        <rect x="510" y="130" width="60" height="80" fill="${config.wall}"/>
      `;
    case 'tropical':
      return `
        <!-- Palm Leaves -->
        <ellipse cx="700" cy="300" rx="30" ry="80" fill="#228b22" transform="rotate(15 700 300)"/>
        <ellipse cx="720" cy="280" rx="25" ry="70" fill="#32cd32" transform="rotate(30 720 280)"/>
        
        <!-- Ceiling Fan -->
        <circle cx="300" cy="70" r="4" fill="${config.furniture}"/>
        <ellipse cx="250" cy="70" rx="40" ry="6" fill="${config.furniture}"/>
        <ellipse cx="350" cy="70" rx="40" ry="6" fill="${config.furniture}"/>
      `;
    case 'scandinavian':
      return `
        <!-- Simple Bookshelf -->
        <rect x="650" y="200" width="80" height="150" fill="${config.furniture}"/>
        <line x1="650" y1="240" x2="730" y2="240" stroke="${config.accent}" stroke-width="1"/>
        <line x1="650" y1="280" x2="730" y2="280" stroke="${config.accent}" stroke-width="1"/>
        <line x1="650" y1="320" x2="730" y2="320" stroke="${config.accent}" stroke-width="1"/>
        
        <!-- Pendant Light -->
        <line x1="300" y1="50" x2="300" y2="120" stroke="${config.furniture}" stroke-width="1"/>
        <circle cx="300" cy="130" r="15" fill="${config.bg}" stroke="${config.furniture}"/>
      `;
    case 'minimalist':
      return `
        <!-- Single Accent Wall -->
        <rect x="0" y="100" width="5" height="300" fill="${config.accent}"/>
        
        <!-- Clean Lines -->
        <line x1="400" y1="50" x2="400" y2="500" stroke="${config.accent}" stroke-width="1" opacity="0.3"/>
      `;
    default:
      return `
        <!-- Modern Accent -->
        <rect x="400" y="120" width="120" height="80" fill="${config.accent}" opacity="0.3" rx="10"/>
      `;
  }
}
