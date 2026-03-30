import React, { useState } from 'react';
import { LeadershipModule, SkillCategory } from '../types/leadership';
import { useLeadership } from '../contexts/LeadershipContext';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription, 
  DialogFooter 
} from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { ScrollArea } from './ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import { toast } from 'sonner';

interface ModuleEditorProps {
  module: LeadershipModule;
  isOpen: boolean;
  onClose: () => void;
}

export const ModuleEditor: React.FC<ModuleEditorProps> = ({ module, isOpen, onClose }) => {
  const { updateModule } = useLeadership();
  const [editedModule, setEditedModule] = useState<LeadershipModule>({ ...module });

  const handleSave = () => {
    updateModule(module.id, editedModule);
    onClose();
  };

  const updateField = (field: keyof LeadershipModule, value: any) => {
    setEditedModule(prev => ({ ...prev, [field]: value }));
  };

  const updateCaseStudy = (field: keyof LeadershipModule['caseStudy'], value: string) => {
    setEditedModule(prev => ({
      ...prev,
      caseStudy: { ...prev.caseStudy, [field]: value }
    }));
  };

  const updateList = (field: 'keyTakeaways' | 'actionPlan', index: number, value: string) => {
    const newList = [...editedModule[field]];
    newList[index] = value;
    setEditedModule(prev => ({ ...prev, [field]: newList }));
  };

  const addListItem = (field: 'keyTakeaways' | 'actionPlan') => {
    setEditedModule(prev => ({
      ...prev,
      [field]: [...prev[field], '']
    }));
  };

  const removeListItem = (field: 'keyTakeaways' | 'actionPlan', index: number) => {
    setEditedModule(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh] flex flex-col p-0 overflow-hidden">
        <DialogHeader className="p-6 border-b">
          <DialogTitle className="text-2xl font-bold">Edit Leadership Skill: {module.title}</DialogTitle>
          <DialogDescription>
            Directly modify the content of this leadership module. These changes are saved in your browser.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="general" className="flex-1 flex flex-col min-h-0">
          <div className="px-6 pt-4 border-b bg-slate-50/50">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="general">General Info</TabsTrigger>
              <TabsTrigger value="explanation">Content & Case Study</TabsTrigger>
              <TabsTrigger value="checklists">Action Items</TabsTrigger>
            </TabsList>
          </div>

          <ScrollArea className="flex-1 p-6">
            <TabsContent value="general" className="space-y-6 mt-0">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input 
                    id="title" 
                    value={editedModule.title} 
                    onChange={(e) => updateField('title', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select 
                    value={editedModule.category} 
                    onValueChange={(val) => updateField('category', val as SkillCategory)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Personal">Personal</SelectItem>
                      <SelectItem value="Interpersonal">Interpersonal</SelectItem>
                      <SelectItem value="Strategic">Strategic</SelectItem>
                      <SelectItem value="Organizational">Organizational</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="description">Short Description (Cards)</Label>
                <Textarea 
                  id="description" 
                  value={editedModule.description} 
                  onChange={(e) => updateField('description', e.target.value)}
                  rows={2}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="imageUrl">Cover Image URL</Label>
                <Input 
                  id="imageUrl" 
                  value={editedModule.imageUrl || ''} 
                  onChange={(e) => updateField('imageUrl', e.target.value)}
                  placeholder="https://example.com/image.jpg"
                />
              </div>
            </TabsContent>

            <TabsContent value="explanation" className="space-y-8 mt-0">
              <div className="space-y-2">
                <Label htmlFor="explanation">Full Explanation</Label>
                <Textarea 
                  id="explanation" 
                  value={editedModule.explanation} 
                  onChange={(e) => updateField('explanation', e.target.value)}
                  rows={8}
                />
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-semibold text-lg flex items-center gap-2">
                  Case Study
                </h4>
                <div className="space-y-2">
                  <Label htmlFor="cs-title">Case Study Title</Label>
                  <Input 
                    id="cs-title" 
                    value={editedModule.caseStudy.title} 
                    onChange={(e) => updateCaseStudy('title', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cs-description">Problem / Context</Label>
                  <Textarea 
                    id="cs-description" 
                    value={editedModule.caseStudy.description} 
                    onChange={(e) => updateCaseStudy('description', e.target.value)}
                    rows={4}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cs-outcome">Resolution / Outcome</Label>
                  <Textarea 
                    id="cs-outcome" 
                    value={editedModule.caseStudy.outcome} 
                    onChange={(e) => updateCaseStudy('outcome', e.target.value)}
                    rows={4}
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="checklists" className="space-y-8 mt-0">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold">Key Takeaways</h4>
                  <Button variant="outline" size="sm" onClick={() => addListItem('keyTakeaways')}>Add Item</Button>
                </div>
                <div className="space-y-2">
                  {editedModule.keyTakeaways.map((item, idx) => (
                    <div key={idx} className="flex gap-2">
                      <Input 
                        value={item} 
                        onChange={(e) => updateList('keyTakeaways', idx, e.target.value)}
                      />
                      <Button variant="ghost" size="icon" onClick={() => removeListItem('keyTakeaways', idx)}>×</Button>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold">Action Plan</h4>
                  <Button variant="outline" size="sm" onClick={() => addListItem('actionPlan')}>Add Item</Button>
                </div>
                <div className="space-y-2">
                  {editedModule.actionPlan.map((item, idx) => (
                    <div key={idx} className="flex gap-2">
                      <Input 
                        value={item} 
                        onChange={(e) => updateList('actionPlan', idx, e.target.value)}
                      />
                      <Button variant="ghost" size="icon" onClick={() => removeListItem('actionPlan', idx)}>×</Button>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          </ScrollArea>
        </Tabs>

        <DialogFooter className="p-6 border-t bg-slate-50">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave} className="bg-indigo-600 hover:bg-indigo-700">Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};