import React from 'react';
import { Camera, FileText, Users } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface DashboardProps {
  onNavigate: (screen: 'scan' | 'review') => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-md mx-auto space-y-8 pt-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto">
            <Users className="w-8 h-8 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-3xl tracking-tight">Grocery Splitter</h1>
            <p className="text-muted-foreground mt-2">
              Split your grocery bills with friends and roommates
            </p>
          </div>
        </div>

        {/* Main Actions */}
        <div className="space-y-4">
          <Button 
            size="lg" 
            className="w-full h-16 text-lg gap-3"
            onClick={() => onNavigate('scan')}
          >
            <Camera className="w-6 h-6" />
            Scan Receipt
          </Button>

          <Button 
            variant="outline" 
            size="lg" 
            className="w-full h-12 gap-3"
            onClick={() => onNavigate('review')}
          >
            <FileText className="w-5 h-5" />
            Enter Manually
          </Button>
        </div>

        {/* Features */}
        <div className="space-y-4 pt-8">
          <h3 className="text-center text-muted-foreground">How it works</h3>
          <div className="grid gap-4">
            <Card className="p-4 flex items-start gap-3">
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-primary">1</span>
              </div>
              <div>
                <h4 className="text-sm">Scan or enter items</h4>
                <p className="text-sm text-muted-foreground">Upload your receipt or add items manually</p>
              </div>
            </Card>

            <Card className="p-4 flex items-start gap-3">
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-primary">2</span>
              </div>
              <div>
                <h4 className="text-sm">Assign to people</h4>
                <p className="text-sm text-muted-foreground">Drag items to assign them to your friends</p>
              </div>
            </Card>

            <Card className="p-4 flex items-start gap-3">
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-primary">3</span>
              </div>
              <div>
                <h4 className="text-sm">Get totals</h4>
                <p className="text-sm text-muted-foreground">See what everyone owes and share the results</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}