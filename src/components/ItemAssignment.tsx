import React, { useState } from 'react';
import { ArrowLeft, Check, Users } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Person, Item } from '../App';

interface ItemAssignmentProps {
  people: Person[];
  items: Item[];
  onBack: () => void;
  onNext: (items: Item[]) => void;
}

export function ItemAssignment({ people, items: initialItems, onBack, onNext }: ItemAssignmentProps) {
  const [items, setItems] = useState<Item[]>(initialItems);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  const toggleItemAssignment = (itemId: string, personId: string) => {
    setItems(prev => prev.map(item => {
      if (item.id !== itemId) return item;
      
      const currentAssignments = item.assignedTo || [];
      const isAssigned = currentAssignments.includes(personId);
      
      return {
        ...item,
        assignedTo: isAssigned 
          ? currentAssignments.filter(id => id !== personId)
          : [...currentAssignments, personId]
      };
    }));
  };

  const getPersonById = (id: string) => people.find(p => p.id === id);

  const assignedItems = items.filter(item => item.assignedTo && item.assignedTo.length > 0);
  const unassignedItems = items.filter(item => !item.assignedTo || item.assignedTo.length === 0);

  const handleContinue = () => {
    onNext(items);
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
            <h1>Assign Items</h1>
            <p className="text-sm text-muted-foreground">
              Tap items to assign them to people
            </p>
          </div>
        </div>

        {/* Progress */}
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <Users className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <p className="font-medium">
                {assignedItems.length} of {items.length} items assigned
              </p>
              <div className="w-full bg-muted rounded-full h-2 mt-1">
                <div 
                  className="bg-primary h-2 rounded-full transition-all"
                  style={{ width: `${(assignedItems.length / items.length) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </Card>

        {/* People Row */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {people.map((person) => (
            <div key={person.id} className="flex-shrink-0 text-center">
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center text-white text-lg mb-2"
                style={{ backgroundColor: person.color }}
              >
                <span>{person.avatar}</span>
              </div>
              <p className="text-xs text-muted-foreground max-w-16 truncate">
                {person.name}
              </p>
            </div>
          ))}
        </div>

        {/* Items List */}
        <div className="space-y-3">
          {items.map((item) => (
            <Card 
              key={item.id} 
              className={`p-4 cursor-pointer transition-all ${
                selectedItem === item.id ? 'ring-2 ring-primary' : ''
              } ${
                item.assignedTo && item.assignedTo.length > 0 ? 'bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800' : ''
              }`}
              onClick={() => setSelectedItem(selectedItem === item.id ? null : item.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-muted-foreground">${item.price.toFixed(2)}</p>
                </div>
                
                {item.assignedTo && item.assignedTo.length > 0 && (
                  <div className="flex items-center gap-1">
                    <Check className="w-4 h-4 text-green-600" />
                    <Badge variant="secondary" className="text-xs">
                      {item.assignedTo.length}
                    </Badge>
                  </div>
                )}
              </div>

              {/* Assigned People */}
              {item.assignedTo && item.assignedTo.length > 0 && (
                <div className="flex gap-1 mt-2 flex-wrap">
                  {item.assignedTo.map((personId) => {
                    const person = getPersonById(personId);
                    if (!person) return null;
                    return (
                      <div 
                        key={personId}
                        className="flex items-center gap-1 bg-white dark:bg-gray-800 rounded-full px-2 py-1 text-xs"
                      >
                        <div 
                          className="w-4 h-4 rounded-full flex items-center justify-center text-white text-xs"
                          style={{ backgroundColor: person.color }}
                        >
                          <span className="text-[10px]">{person.avatar}</span>
                        </div>
                        <span>{person.name}</span>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Assignment Buttons */}
              {selectedItem === item.id && (
                <div className="mt-3 pt-3 border-t grid grid-cols-2 gap-2">
                  {people.map((person) => {
                    const isAssigned = item.assignedTo?.includes(person.id) || false;
                    return (
                      <Button
                        key={person.id}
                        variant={isAssigned ? "default" : "outline"}
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleItemAssignment(item.id, person.id);
                        }}
                        className="gap-2 justify-start"
                      >
                        <div 
                          className="w-4 h-4 rounded-full flex items-center justify-center text-white text-xs"
                          style={{ backgroundColor: person.color }}
                        >
                          <span className="text-[10px]">{person.avatar}</span>
                        </div>
                        <span className="truncate">{person.name}</span>
                      </Button>
                    );
                  })}
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* Continue Button */}
        <div className="space-y-3">
          {unassignedItems.length > 0 && (
            <Card className="p-3 bg-orange-50 dark:bg-orange-950/20 border-orange-200 dark:border-orange-800">
              <p className="text-sm text-orange-700 dark:text-orange-300">
                {unassignedItems.length} item{unassignedItems.length === 1 ? '' : 's'} still unassigned
              </p>
            </Card>
          )}
          
          <Button 
            className="w-full" 
            size="lg"
            onClick={handleContinue}
          >
            View Results
          </Button>
        </div>
      </div>
    </div>
  );
}