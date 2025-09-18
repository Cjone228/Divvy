import React, { useState } from 'react';
import { ArrowLeft, Plus, Trash2, User } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Person } from '../App';

interface PeopleSetupProps {
  people: Person[];
  onBack: () => void;
  onNext: (people: Person[]) => void;
}

const COLORS = [
  '#3B82F6', // blue
  '#EF4444', // red
  '#10B981', // green
  '#F59E0B', // yellow
  '#8B5CF6', // purple
  '#F97316', // orange
  '#06B6D4', // cyan
  '#84CC16', // lime
  '#EC4899', // pink
  '#6B7280', // gray
];

const AVATARS = ['👤', '🧑', '👩', '👨', '🧑‍💼', '👩‍💼', '👨‍💼', '🧑‍🎓', '👩‍🎓', '👨‍🎓'];

export function PeopleSetup({ people: initialPeople, onBack, onNext }: PeopleSetupProps) {
  const [people, setPeople] = useState<Person[]>(initialPeople.length > 0 ? initialPeople : [
    { id: '1', name: '', color: COLORS[0], avatar: AVATARS[0] }
  ]);

  const addPerson = () => {
    const newPerson: Person = {
      id: Date.now().toString(),
      name: '',
      color: COLORS[people.length % COLORS.length],
      avatar: AVATARS[people.length % AVATARS.length],
    };
    setPeople(prev => [...prev, newPerson]);
  };

  const updatePerson = (id: string, updates: Partial<Person>) => {
    setPeople(prev => prev.map(person => 
      person.id === id ? { ...person, ...updates } : person
    ));
  };

  const deletePerson = (id: string) => {
    if (people.length > 1) {
      setPeople(prev => prev.filter(person => person.id !== id));
    }
  };

  const handleContinue = () => {
    const validPeople = people.filter(person => person.name.trim());
    if (validPeople.length < 2) return;
    onNext(validPeople);
  };

  const validPeopleCount = people.filter(person => person.name.trim()).length;

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div className="flex-1">
            <h1>Add People</h1>
            <p className="text-sm text-muted-foreground">
              Who's splitting this bill?
            </p>
          </div>
        </div>

        {/* People List */}
        <div className="space-y-3">
          {people.map((person, index) => (
            <Card key={person.id} className="p-4">
              <div className="flex items-center gap-3">
                {/* Avatar */}
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white text-lg"
                  style={{ backgroundColor: person.color }}
                >
                  <span>{person.avatar}</span>
                </div>

                {/* Name Input */}
                <div className="flex-1">
                  <Input
                    value={person.name}
                    onChange={(e) => updatePerson(person.id, { name: e.target.value })}
                    placeholder={`Person ${index + 1}`}
                    className="h-12"
                  />
                </div>

                {/* Delete Button */}
                {people.length > 1 && (
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => deletePerson(person.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </div>

              {/* Avatar Selection */}
              <div className="mt-3 flex gap-2 flex-wrap">
                {AVATARS.map((avatar) => (
                  <button
                    key={avatar}
                    onClick={() => updatePerson(person.id, { avatar })}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm transition-colors ${
                      person.avatar === avatar 
                        ? 'bg-primary text-primary-foreground' 
                        : 'bg-muted hover:bg-muted/80'
                    }`}
                  >
                    {avatar}
                  </button>
                ))}
              </div>

              {/* Color Selection */}
              <div className="mt-2 flex gap-2">
                {COLORS.map((color) => (
                  <button
                    key={color}
                    onClick={() => updatePerson(person.id, { color })}
                    className={`w-6 h-6 rounded-full border-2 transition-all ${
                      person.color === color 
                        ? 'border-foreground scale-110' 
                        : 'border-transparent'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </Card>
          ))}

          {/* Add Person Button */}
          {people.length < 8 && (
            <Button 
              variant="outline" 
              className="w-full h-12 gap-2 border-dashed"
              onClick={addPerson}
            >
              <Plus className="w-4 h-4" />
              Add Person
            </Button>
          )}
        </div>

        {/* Continue Button */}
        <div className="space-y-3">
          {validPeopleCount < 2 && (
            <Card className="p-3 bg-yellow-50 dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800">
              <p className="text-sm text-yellow-700 dark:text-yellow-300">
                Add at least 2 people to continue
              </p>
            </Card>
          )}
          
          <Button 
            className="w-full" 
            size="lg"
            onClick={handleContinue}
            disabled={validPeopleCount < 2}
          >
            Continue to Assignment ({validPeopleCount} people)
          </Button>
        </div>
      </div>
    </div>
  );
}