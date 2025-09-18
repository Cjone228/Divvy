import React, { useState } from 'react';
import { ArrowLeft, Edit2, Plus, Trash2, Check } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Label } from './ui/label';
import { Item } from '../App';

interface ItemReviewProps {
  items: Item[];
  onBack: () => void;
  onNext: (items: Item[], tax: number, tip: number) => void;
}

export function ItemReview({ items: initialItems, onBack, onNext }: ItemReviewProps) {
  const [items, setItems] = useState<Item[]>(initialItems);
  const [tax, setTax] = useState(8.25);
  const [tip, setTip] = useState(0);
  const [editingId, setEditingId] = useState<string | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const taxAmount = (subtotal * tax) / 100;
  const total = subtotal + taxAmount + tip;

  const updateItem = (id: string, updates: Partial<Item>) => {
    setItems(prev => prev.map(item => 
      item.id === id ? { ...item, ...updates } : item
    ));
  };

  const deleteItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const addItem = () => {
    const newItem: Item = {
      id: Date.now().toString(),
      name: 'New Item',
      price: 0, // This will be handled better in the input
    };
    setItems(prev => [...prev, newItem]);
    setEditingId(newItem.id);
  };

  const handleContinue = () => {
    if (items.length === 0) return;
    onNext(items, tax, tip);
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
            <h1>Review Items</h1>
            <p className="text-sm text-muted-foreground">
              We found {items.length} items. Edit if needed.
            </p>
          </div>
        </div>

        {/* Items List */}
        <div className="space-y-3">
          {items.map((item) => (
            <Card key={item.id} className="p-4">
              {editingId === item.id ? (
                <div className="space-y-3">
                  <Input
                    value={item.name}
                    onChange={(e) => updateItem(item.id, { name: e.target.value })}
                    placeholder="Item name"
                  />
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <Input
                        type="number"
                        step="0.01"
                        value={item.price === 0 ? '' : item.price}
                        onChange={(e) => updateItem(item.id, { price: parseFloat(e.target.value) || 0 })}
                        onFocus={(e) => {
                          if (item.price === 0) {
                            e.target.value = '';
                          }
                        }}
                        placeholder="0.00"
                      />
                    </div>
                    <Button 
                      size="sm" 
                      onClick={() => setEditingId(null)}
                      className="gap-1"
                    >
                      <Check className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-muted-foreground">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="flex gap-1">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => setEditingId(item.id)}
                    >
                      <Edit2 className="w-3 h-3" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => deleteItem(item.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          ))}

          {/* Add Item Button */}
          <Button 
            variant="outline" 
            className="w-full h-12 gap-2 border-dashed"
            onClick={addItem}
          >
            <Plus className="w-4 h-4" />
            Add Item
          </Button>
        </div>

        {/* Tax and Tip */}
        <Card className="p-4 space-y-4">
          <h3>Additional Costs</h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="tax">Tax (%)</Label>
              <Input
                id="tax"
                type="number"
                step="0.01"
                value={tax}
                onChange={(e) => setTax(parseFloat(e.target.value) || 0)}
              />
            </div>
            <div>
              <Label htmlFor="tip">Tip ($)</Label>
              <Input
                id="tip"
                type="number"
                step="0.01"
                value={tip === 0 ? '' : tip}
                onChange={(e) => setTip(parseFloat(e.target.value) || 0)}
                onFocus={(e) => {
                  if (tip === 0) {
                    e.target.value = '';
                  }
                }}
                placeholder="0.00"
              />
            </div>
          </div>

          <div className="pt-2 border-t space-y-1">
            <div className="flex justify-between text-sm">
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Tax ({tax}%):</span>
              <span>${taxAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Tip:</span>
              <span>${tip.toFixed(2)}</span>
            </div>
            <div className="flex justify-between pt-1 border-t">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </Card>

        {/* Continue Button */}
        <Button 
          className="w-full" 
          size="lg"
          onClick={handleContinue}
          disabled={items.length === 0}
        >
          Continue to People ({items.length} items)
        </Button>
      </div>
    </div>
  );
}