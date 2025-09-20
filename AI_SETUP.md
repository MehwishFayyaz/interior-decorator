# 🤖 Real AI Setup Instructions

## Get API Keys for World's Best Image Generators

### Option 1: Replicate (Recommended - Best for Interior Design)

1. **Sign up** at [https://replicate.com](https://replicate.com)
2. **Get $10 free credits** (enough for 200+ generations)
3. **Copy your API token** from your account settings
4. **Create `.env.local`** in your project root:
```
REPLICATE_API_TOKEN=r8_your_actual_token_here
```

### Option 2: OpenAI DALL-E 3 (Alternative)

1. **Sign up** at [https://platform.openai.com](https://platform.openai.com)
2. **Add payment method** ($0.04 per image)
3. **Create API key** in API settings
4. **Create `.env.local`** in your project root:
```
OPENAI_API_KEY=sk-your_actual_key_here
```

### Final Steps

1. **Restart server**:
```bash
npm run dev
```

2. **Test the app**:
   - Upload any room picture
   - Choose decoration style
   - Click "Generate" 
   - Wait 30-60 seconds for real AI magic! 🎨

## AI Models Used

- **Replicate**: Stable Diffusion XL (SDXL) - Best for interior design
- **OpenAI**: DALL-E 3 - Alternative high-quality generator

## Cost Breakdown

- **Replicate**: ~$0.05 per image (200 images with free $10)
- **OpenAI**: ~$0.04 per image

Both services generate **professional-quality interior designs** that will amaze you!

---

*Get your API key and experience real AI magic! 🏠✨*