'use client';

import { useState } from 'react';
import Image from 'next/image';

interface ResultDisplayProps {
  originalImage: string | null;
  generatedImage: string | null;
  isGenerating: boolean;
  selectedStyle: string;
}

export default function ResultDisplay({ 
  originalImage, 
  generatedImage, 
  isGenerating, 
  selectedStyle 
}: ResultDisplayProps) {
  const [showComparison, setShowComparison] = useState(false);

  const downloadImage = (imageUrl: string, filename: string) => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
        Your Decorated Space
      </h2>

      {!originalImage ? (
        <div className="flex items-center justify-center h-96 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl">
          <div className="text-center">
            <div className="text-6xl mb-4">🎨</div>
            <p className="text-gray-500 dark:text-gray-400">
              Upload an image to see the magic happen!
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Toggle buttons for comparison */}
          {generatedImage && (
            <div className="flex justify-center">
              <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                <button
                  onClick={() => setShowComparison(false)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    !showComparison
                      ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow'
                      : 'text-gray-600 dark:text-gray-300'
                  }`}
                >
                  Decorated
                </button>
                <button
                  onClick={() => setShowComparison(true)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    showComparison
                      ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow'
                      : 'text-gray-600 dark:text-gray-300'
                  }`}
                >
                  Compare
                </button>
              </div>
            </div>
          )}

          {/* Image display */}
          <div className="relative">
            {showComparison && generatedImage ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Original
                  </h3>
                  <div className="relative aspect-square rounded-xl overflow-hidden">
                    <Image
                      src={originalImage}
                      alt="Original image"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {selectedStyle.charAt(0).toUpperCase() + selectedStyle.slice(1)} Style
                  </h3>
                  <div className="relative aspect-square rounded-xl overflow-hidden">
                    <Image
                      src={generatedImage}
                      alt="Generated image"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative aspect-square rounded-xl overflow-hidden">
                {isGenerating ? (
                  <div className="absolute inset-0 bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
                      <p className="text-gray-600 dark:text-gray-300 text-lg font-medium">
                        Creating your {selectedStyle} design...
                      </p>
                      <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">
                        This may take a few moments
                      </p>
                    </div>
                  </div>
                ) : generatedImage ? (
                  <Image
                    src={generatedImage}
                    alt="Generated decorated space"
                    fill
                    className="object-cover"
                  />
                ) : (
                  <Image
                    src={originalImage}
                    alt="Original image"
                    fill
                    className="object-cover"
                  />
                )}
              </div>
            )}
          </div>

          {/* Style info */}
          {originalImage && !isGenerating && (
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl p-4">
              <p className="text-sm text-blue-700 dark:text-blue-300">
                <strong>Style:</strong> {selectedStyle.charAt(0).toUpperCase() + selectedStyle.slice(1)}
                {generatedImage && ' - Ready to download!'}
                {!generatedImage && ' - Click "Generate" to transform your space!'}
              </p>
            </div>
          )}

          {/* Download button */}
          {generatedImage && (
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => downloadImage(generatedImage, `decorated-${selectedStyle}-${Date.now()}.jpg`)}
                className="flex-1 bg-green-600 text-white py-3 px-6 rounded-xl font-medium hover:bg-green-700 transition-colors flex items-center justify-center"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download Decorated Image
              </button>
              
              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: 'My AI-decorated space',
                      text: `Check out how AI transformed my space with ${selectedStyle} style!`,
                      url: window.location.href,
                    });
                  } else {
                    navigator.clipboard.writeText(window.location.href);
                    alert('Link copied to clipboard!');
                  }
                }}
                className="flex-1 sm:flex-none bg-blue-600 text-white py-3 px-6 rounded-xl font-medium hover:bg-blue-700 transition-colors flex items-center justify-center"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                </svg>
                Share
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}