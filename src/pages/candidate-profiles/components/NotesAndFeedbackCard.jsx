import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const NotesAndFeedbackCard = ({ notes, onAddNote }) => {
  const [isAddingNote, setIsAddingNote] = useState(false);
  const [newNote, setNewNote] = useState('');
  const [noteType, setNoteType] = useState('general');

  const getNoteTypeIcon = (type) => {
    const icons = {
      'general': 'MessageSquare',
      'interview': 'Video',
      'hr': 'Users',
      'technical': 'Code',
      'recommendation': 'Star'
    };
    return icons?.[type] || 'MessageSquare';
  };

  const getNoteTypeColor = (type) => {
    const colors = {
      'general': 'text-text-secondary',
      'interview': 'text-primary',
      'hr': 'text-success',
      'technical': 'text-warning',
      'recommendation': 'text-accent'
    };
    return colors?.[type] || 'text-text-secondary';
  };

  const handleAddNote = () => {
    if (newNote?.trim()) {
      const note = {
        id: Date.now(),
        content: newNote,
        type: noteType,
        author: 'Current User',
        timestamp: new Date()?.toISOString(),
        isPrivate: false
      };
      onAddNote(note);
      setNewNote('');
      setIsAddingNote(false);
    }
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);
    
    if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`;
    } else if (diffInHours < 168) {
      return `${Math.floor(diffInHours / 24)}d ago`;
    } else {
      return date?.toLocaleDateString();
    }
  };

  return (
    <div className="glass rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
          <Icon name="MessageCircle" size={20} className="text-primary" />
          Notes & Feedback
        </h2>
        <Button
          variant="outline"
          size="sm"
          iconName="Plus"
          onClick={() => setIsAddingNote(true)}
        >
          Add Note
        </Button>
      </div>
      {/* Add Note Form */}
      {isAddingNote && (
        <div className="mb-6 p-4 bg-surface/30 rounded-lg border border-border/50">
          <div className="mb-4">
            <label className="block text-sm font-medium text-foreground mb-2">Note Type</label>
            <div className="flex flex-wrap gap-2">
              {['general', 'interview', 'hr', 'technical', 'recommendation']?.map((type) => (
                <button
                  key={type}
                  onClick={() => setNoteType(type)}
                  className={`px-3 py-1 rounded-full text-xs font-medium capitalize transition-all duration-200 ${
                    noteType === type
                      ? 'bg-primary text-background' :'bg-surface text-text-secondary hover:text-foreground'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
          
          <Input
            type="text"
            placeholder="Add your note or feedback..."
            value={newNote}
            onChange={(e) => setNewNote(e?.target?.value)}
            className="mb-4"
          />
          
          <div className="flex gap-2">
            <Button variant="default" onClick={handleAddNote}>
              Add Note
            </Button>
            <Button variant="ghost" onClick={() => setIsAddingNote(false)}>
              Cancel
            </Button>
          </div>
        </div>
      )}
      {/* Notes List */}
      <div className="space-y-4">
        {notes?.map((note) => (
          <div key={note?.id} className="p-4 bg-surface/30 rounded-lg border border-border/50">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-surface rounded-lg flex items-center justify-center">
                  <Icon 
                    name={getNoteTypeIcon(note?.type)} 
                    size={16} 
                    className={getNoteTypeColor(note?.type)} 
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-foreground">{note?.author}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${
                      note?.type === 'recommendation' ? 'bg-accent/10 text-accent' :
                      note?.type === 'technical' ? 'bg-warning/10 text-warning' :
                      note?.type === 'hr' ? 'bg-success/10 text-success' :
                      note?.type === 'interview'? 'bg-primary/10 text-primary' : 'bg-muted/10 text-text-secondary'
                    }`}>
                      {note?.type}
                    </span>
                    {note?.isPrivate && (
                      <Icon name="Lock" size={12} className="text-text-secondary" />
                    )}
                  </div>
                  <span className="text-xs text-text-secondary">{formatTimestamp(note?.timestamp)}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" className="w-8 h-8">
                  <Icon name="Edit" size={14} />
                </Button>
                <Button variant="ghost" size="icon" className="w-8 h-8 text-destructive">
                  <Icon name="Trash2" size={14} />
                </Button>
              </div>
            </div>
            
            <p className="text-sm text-text-secondary leading-relaxed">
              {note?.content}
            </p>
            
            {note?.attachments && note?.attachments?.length > 0 && (
              <div className="mt-3 pt-3 border-t border-border/30">
                <div className="flex items-center gap-2 text-xs text-text-secondary">
                  <Icon name="Paperclip" size={12} />
                  <span>{note?.attachments?.length} attachment(s)</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {notes?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="MessageCircle" size={48} className="text-text-secondary mx-auto mb-4" />
          <p className="text-text-secondary">No notes or feedback yet</p>
          <p className="text-sm text-text-secondary mt-2">
            Add your first note to start tracking candidate insights
          </p>
        </div>
      )}
    </div>
  );
};

export default NotesAndFeedbackCard;