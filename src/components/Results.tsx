import React from 'react';
import { ArrowLeft, Share2, RotateCcw, Copy, Check } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Person, Item } from '../App';
import { useState } from 'react';

interface ResultsProps {
  people: Person[];
  items: Item[];
  tax: number;
  tip: number;
  onBack: () => void;
  onStartOver: () => void;
}

export function Results({ people, items, tax, tip, onBack, onStartOver }: ResultsProps) {
  const [copiedPersonId, setCopiedPersonId] = useState<string | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const taxAmount = (subtotal * tax) / 100;
  const totalAdditional = taxAmount + tip;

  // Calculate each person's share
  const personTotals = people.map(person => {
    const assignedItems = items.filter(item => 
      item.assignedTo && item.assignedTo.includes(person.id)
    );
    
    const itemsTotal = assignedItems.reduce((sum, item) => {
      const sharedBy = item.assignedTo?.length || 1;
      return sum + (item.price / sharedBy);
    }, 0);

    // Split tax and tip proportionally based on items total
    const proportionalShare = itemsTotal / subtotal;
    const additionalCosts = totalAdditional * proportionalShare;
    const total = itemsTotal + additionalCosts;

    return {
      ...person,
      assignedItems,
      itemsTotal,
      additionalCosts,
      total,
    };
  });

  const copyPersonTotal = (personId: string, amount: number, name: string) => {
    const text = `${name} owes $${amount.toFixed(2)} for groceries`;
    navigator.clipboard.writeText(text);
    setCopiedPersonId(personId);
    setTimeout(() => setCopiedPersonId(null), 2000);
  };

  const shareResults = () => {
    const breakdown = personTotals
      .map(person => `${person.name}: $${person.total.toFixed(2)}`)
      .join('\n');
    
    const shareText = `Grocery Bill Split:\n\n${breakdown}\n\nTotal: $${(subtotal + totalAdditional).toFixed(2)}`;
    
    if (navigator.share) {
      navigator.share({
        title: 'Grocery Bill Split',
        text: shareText,
      });
    } else {
      navigator.clipboard.writeText(shareText);
    }
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div className="flex-1">
            <h1>All Squared Up! 🎉</h1>
            <p className="text-sm text-muted-foreground">
              Here's what everyone owes
            </p>
          </div>
        </div>

        {/* Total Summary */}
        <Card className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border-green-200 dark:border-green-800">
          <div className="text-center space-y-2">
            <h2>Total Bill</h2>
            <p className="text-3xl text-green-700 dark:text-green-300">
              ${(subtotal + totalAdditional).toFixed(2)}
            </p>
            <div className="text-sm text-green-600 dark:text-green-400 space-y-1">
              <div>Items: ${subtotal.toFixed(2)}</div>
              <div>Tax ({tax}%): ${taxAmount.toFixed(2)}</div>
              {tip > 0 && <div>Tip: ${tip.toFixed(2)}</div>}
            </div>
          </div>
        </Card>

        {/* Individual Totals */}
        <div className="space-y-3">
          <h3>Individual Breakdown</h3>
          {personTotals.map((person) => (
            <Card key={person.id} className="p-4">
              <div className="flex items-center gap-3 mb-3">
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white"
                  style={{ backgroundColor: person.color }}
                >
                  <span>{person.avatar}</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium">{person.name}</p>
                  <p className="text-2xl text-primary">${person.total.toFixed(2)}</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => copyPersonTotal(person.id, person.total, person.name)}
                  className="gap-1"
                >
                  {copiedPersonId === person.id ? (
                    <Check className="w-3 h-3" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                </Button>
              </div>

              {/* Breakdown */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Items ({person.assignedItems.length}):</span>
                  <span>${person.itemsTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax & tip:</span>
                  <span>${person.additionalCosts.toFixed(2)}</span>
                </div>
              </div>

              {/* Assigned Items */}
              {person.assignedItems.length > 0 && (
                <div className="mt-3 pt-3 border-t">
                  <div className="flex flex-wrap gap-1">
                    {person.assignedItems.map((item) => {
                      const sharedBy = item.assignedTo?.length || 1;
                      const itemCost = item.price / sharedBy;
                      return (
                        <Badge key={item.id} variant="secondary" className="text-xs">
                          {item.name} ${itemCost.toFixed(2)}
                          {sharedBy > 1 && ` (÷${sharedBy})`}
                        </Badge>
                      );
                    })}
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <Button 
            className="w-full gap-2" 
            size="lg"
            onClick={shareResults}
          >
            <Share2 className="w-4 h-4" />
            Share Results
          </Button>

          <Button 
            variant="outline" 
            className="w-full gap-2"
            onClick={onStartOver}
          >
            <RotateCcw className="w-4 h-4" />
            Split Another Bill
          </Button>
        </div>

        {/* Payment Suggestions */}
        <Card className="p-4 bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
          <div className="space-y-2">
            <h4 className="text-blue-700 dark:text-blue-300">Payment Options</h4>
            <p className="text-sm text-blue-600 dark:text-blue-400">
              Send payment requests via Venmo, Cash App, PayPal, or Zelle using the amounts above.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}