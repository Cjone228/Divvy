import React, { useState, useRef } from 'react';
import { Camera, Upload, ArrowLeft, Check } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Item } from '../App';

interface ReceiptScanProps {
  onBack: () => void;
  onNext: (items: Item[]) => void;
}

export function ReceiptScan({ onBack, onNext }: ReceiptScanProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Mock OCR processing - simulates scanning a grocery receipt
  const mockOCRResults: Item[] = [
    { id: '1', name: 'Milk (1 gallon)', price: 4.99 },
    { id: '2', name: 'Bread (whole wheat)', price: 3.49 },
    { id: '3', name: 'Eggs (dozen)', price: 3.99 },
    { id: '4', name: 'Bananas (2 lbs)', price: 2.18 },
    { id: '5', name: 'Chicken breast (2 lbs)', price: 8.99 },
    { id: '6', name: 'Rice (5 lbs)', price: 6.49 },
    { id: '7', name: 'Yogurt (Greek, 32oz)', price: 5.99 },
    { id: '8', name: 'Spinach (organic)', price: 4.49 },
    { id: '9', name: 'Tomatoes (3 lbs)', price: 4.99 },
    { id: '10', name: 'Cheese (cheddar block)', price: 7.99 },
  ];

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const simulateOCRProcessing = () => {
    setIsProcessing(true);
    
    // Simulate processing time
    setTimeout(() => {
      setIsProcessing(false);
      onNext(mockOCRResults);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <h1 className="flex-1">Scan Receipt</h1>
        </div>

        {/* Camera/Upload Area */}
        <Card className="p-6">
          {!uploadedImage ? (
            <div className="space-y-6">
              <div className="text-center space-y-4">
                <div className="w-24 h-24 bg-muted rounded-2xl flex items-center justify-center mx-auto">
                  <Camera className="w-8 h-8 text-muted-foreground" />
                </div>
                <div>
                  <h3>Upload your receipt</h3>
                  <p className="text-sm text-muted-foreground">
                    Take a photo or upload an existing image
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <Button 
                  className="w-full gap-2" 
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Camera className="w-4 h-4" />
                  Take Photo
                </Button>
                
                <Button 
                  variant="outline" 
                  className="w-full gap-2"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="w-4 h-4" />
                  Upload Image
                </Button>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,application/pdf"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative">
                <img 
                  src={uploadedImage} 
                  alt="Uploaded receipt" 
                  className="w-full h-64 object-cover rounded-lg"
                />
                <div className="absolute inset-0 bg-green-500/10 rounded-lg flex items-center justify-center">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                    <Check className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
              
              <div className="text-center">
                <h3>Receipt uploaded!</h3>
                <p className="text-sm text-muted-foreground">
                  We'll extract the items automatically
                </p>
              </div>
            </div>
          )}
        </Card>

        {/* Processing or Continue */}
        {uploadedImage && (
          <div className="space-y-4">
            {isProcessing ? (
              <Card className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                  <div>
                    <p className="font-medium">Processing receipt...</p>
                    <p className="text-sm text-muted-foreground">This may take a few seconds</p>
                  </div>
                </div>
              </Card>
            ) : (
              <Button 
                className="w-full" 
                size="lg"
                onClick={simulateOCRProcessing}
              >
                Process Receipt
              </Button>
            )}
          </div>
        )}

        {/* Tip */}
        <Card className="p-4 bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
          <div className="flex gap-2">
            <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-white text-xs">💡</span>
            </div>
            <div>
              <h4 className="text-sm text-blue-700 dark:text-blue-300">Pro tip</h4>
              <p className="text-sm text-blue-600 dark:text-blue-400">
                Make sure the receipt is well-lit and all text is clearly visible for best results.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}