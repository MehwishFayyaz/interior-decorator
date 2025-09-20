'use client';

import { useState } from 'react';
import { ImageUpload, StyleSelector, ResultDisplay } from './components';

export default function Home() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<string>('modern');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleImageUpload = (imageUrl: string) => {
    setUploadedImage(imageUrl);
    setGeneratedImage(null);
  };

  const handleStyleSelect = (style: string) => {
    setSelectedStyle(style);
  };

  const handleGenerate = async () => {
    if (!uploadedImage) {
      alert('Please upload an image first!');
      return;
    }
    
    setIsGenerating(true);
    setGeneratedImage(null);
    
    try {
      console.log('🚀 Starting image generation...');
      console.log('Image URL length:', uploadedImage.length);
      console.log('Selected style:', selectedStyle);
      
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          imageUrl: uploadedImage,
          style: selectedStyle,
        }),
      });

      console.log('📡 API Response status:', response.status);
      
      if (response.ok) {
        const data = await response.json();
        console.log('✅ API Response:', data);
        
        if (data.success && data.generatedImage) {
          setGeneratedImage(data.generatedImage);
          if (data.message) {
            console.log('🎉 Success:', data.message);
          }
        } else if (data.error) {
          throw new Error(data.error);
        } else {
          throw new Error('No generated image received');
        }
      } else {
        // Handle API errors
        let errorMessage = 'Failed to generate image';
        try {
          const errorData = await response.json();
          console.log('❌ Error response:', errorData);
          
          if (errorData.instructions) {
            // Show API setup instructions
            const instructions = errorData.instructions;
            alert(`AI Service Setup Required:\n\n${instructions.step1}\n${instructions.replicate}\n${instructions.openai}\n\n${instructions.step2}\n${instructions.example}\n\n${instructions.step3}`);
            return;
          } else if (errorData.error) {
            errorMessage = errorData.error;
          }
        } catch (parseError) {
          console.error('Failed to parse error response:', parseError);
        }
        throw new Error(errorMessage);
      }
    } catch (error) {
      console.error('❌ Generation failed:', error);
      
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      
      if (errorMessage.includes('API') || errorMessage.includes('token') || errorMessage.includes('key')) {
        alert(`AI Service Error: ${errorMessage}\n\nPlease check your API keys in the .env.local file.`);
      } else {
        alert(`Generation Error: ${errorMessage}\n\nPlease try again or use a different image.`);
      }
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 dark:text-white mb-4">
            AI Interior Decorator 🏠✨
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Transform any space with AI-powered interior design. Upload a photo of your room, wall, garden, or any space and get beautifully decorated versions.
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Side - Upload and Options */}
            <div className="space-y-6">
              <ImageUpload onImageUpload={handleImageUpload} />
              
              {uploadedImage && (
                <>
                  <StyleSelector 
                    selectedStyle={selectedStyle}
                    onStyleSelect={handleStyleSelect}
                  />
                  
                  <button
                    onClick={handleGenerate}
                    disabled={isGenerating || !uploadedImage}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-8 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                  >
                    {isGenerating ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                        Decorating Your Space...
                      </div>
                    ) : (
                      'Generate Decorated Design'
                    )}
                  </button>
                </>
              )}
            </div>

            {/* Right Side - Results */}
            <div>
              <ResultDisplay 
                originalImage={uploadedImage}
                generatedImage={generatedImage}
                isGenerating={isGenerating}
                selectedStyle={selectedStyle}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
