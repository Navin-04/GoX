import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DocumentsCard = ({ documents = [], onDocumentUpload }) => {
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  const getDocumentIcon = (type) => {
    const icons = {
      'pdf': 'FileText',
      'doc': 'FileText',
      'docx': 'FileText',
      'image': 'Image',
      'video': 'Video',
      'link': 'ExternalLink'
    };
    return icons?.[type] || 'File';
  };

  const getDocumentColor = (type) => {
    const colors = {
      'pdf': 'text-destructive',
      'doc': 'text-primary',
      'docx': 'text-primary',
      'image': 'text-success',
      'video': 'text-accent',
      'link': 'text-secondary'
    };
    return colors?.[type] || 'text-text-secondary';
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  const handlePreview = (document) => {
    setSelectedDocument(document);
  };

  const handleDownload = (document) => {
    // Mock download functionality
    console.log('Downloading:', document?.name);
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      // Simulate upload process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const newDocument = {
        id: Date.now().toString(),
        name: file.name,
        type: getFileType(file.name),
        category: getFileCategory(file.name),
        size: file.size,
        uploadDate: new Date().toLocaleDateString('en-US', { 
          month: 'short', 
          day: 'numeric', 
          year: 'numeric' 
        }),
        version: '1.0',
        isLatest: true
      };

      if (onDocumentUpload) {
        onDocumentUpload(newDocument);
      }
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setIsUploading(false);
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const getFileType = (filename) => {
    const extension = filename.split('.').pop()?.toLowerCase();
    if (['pdf'].includes(extension)) return 'pdf';
    if (['doc', 'docx'].includes(extension)) return 'doc';
    if (['jpg', 'jpeg', 'png', 'gif'].includes(extension)) return 'image';
    if (['mp4', 'avi', 'mov'].includes(extension)) return 'video';
    return 'file';
  };

  const getFileCategory = (filename) => {
    const name = filename.toLowerCase();
    if (name.includes('resume') || name.includes('cv')) return 'Resume';
    if (name.includes('portfolio')) return 'Portfolio';
    if (name.includes('cover')) return 'Cover Letter';
    if (name.includes('certificate') || name.includes('cert')) return 'Certificates';
    if (name.includes('reference')) return 'Reference';
    if (name.includes('assessment') || name.includes('test')) return 'Assessment';
    return 'Document';
  };

  return (
  <div className="glass rounded-xl p-6 w-full max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
          <Icon name="FolderOpen" size={20} className="text-primary" />
          Documents & Portfolio
        </h2>
        <Button 
          variant="outline" 
          size="sm" 
          iconName={isUploading ? "Loader2" : "Upload"}
          onClick={handleUploadClick}
          disabled={isUploading}
          className={isUploading ? "animate-pulse" : ""}
        >
          {isUploading ? "Uploading..." : "Upload Document"}
        </Button>
        
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.gif,.mp4,.avi,.mov"
          onChange={handleFileUpload}
          className="hidden"
        />
      </div>
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {documents?.length > 0 ? documents?.map((document) => (
          <div key={document?.id} className="flex flex-col justify-between p-4 bg-surface/30 rounded-lg border border-border/50 hover:border-primary/30 transition-all duration-200 h-full min-h-[220px]">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="w-10 h-10 bg-surface rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
                  {/* If image fails, show SVG logo */}
                  <img 
                    src="/assets/images/male_student.png" 
                    alt="Male Student" 
                    className="w-full h-full object-cover rounded-lg" 
                    onError={e => {
                      e.target.onerror = null;
                      e.target.style.display = 'none';
                      e.target.parentNode.innerHTML += `<svg width='40' height='40' viewBox='0 0 40 40' fill='none' xmlns='http://www.w3.org/2000/svg'><circle cx='20' cy='20' r='20' fill='#3B82F6'/><text x='50%' y='55%' text-anchor='middle' fill='white' font-size='16' font-family='Arial' dy='.3em'>M</text></svg>`;
                    }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-foreground text-sm leading-tight mb-1 line-clamp-2">{document?.name}</h4>
                  <p className="text-xs text-text-secondary truncate">{document?.category}</p>
                </div>
              </div>
              
              {document?.isLatest && (
                <span className="px-2 py-1 bg-success/10 text-success text-xs font-medium rounded-full flex-shrink-0 ml-2">
                  Latest
                </span>
              )}
            </div>

            <div className="flex items-center justify-end text-xs text-text-secondary mb-3">
              <span className="font-mono text-right w-full">{document?.uploadDate}</span>
            </div>

            <div className="flex flex-col gap-2 mt-auto w-full">
              <Button
                variant="outline"
                size="sm"
                iconName="Eye"
                onClick={() => handlePreview(document)}
                className="w-full text-xs h-8"
              >
                Preview
              </Button>
              <Button
                variant="primary"
                size="icon"
                iconName="Download"
                onClick={() => handleDownload(document)}
                className="w-full h-8 flex items-center justify-center"
              />
            </div>

            {document?.version && (
              <div className="mt-2 pt-2 border-t border-border/30">
                <span className="text-xs text-text-secondary font-mono">Version {document?.version}</span>
              </div>
            )}
          </div>
        )) : (
          <div className="col-span-full text-center py-12">
            <div className="w-16 h-16 bg-muted/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="FolderOpen" size={24} className="text-text-secondary" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">No documents yet</h3>
            <p className="text-text-secondary mb-4">Upload documents to get started</p>
            <Button 
              variant="outline" 
              size="sm" 
              iconName="Upload"
              onClick={handleUploadClick}
            >
              Upload First Document
            </Button>
          </div>
        )}
      </div>
      {/* Document Preview Modal */}
      {selectedDocument && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
          <div className="bg-card rounded-xl border border-border max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-3">
                <Icon 
                  name={getDocumentIcon(selectedDocument?.type)} 
                  size={20} 
                  className={getDocumentColor(selectedDocument?.type)} 
                />
                <div>
                  <h3 className="font-semibold text-foreground">{selectedDocument?.name}</h3>
                  <p className="text-sm text-text-secondary">{selectedDocument?.category}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  iconName="Download"
                  onClick={() => handleDownload(selectedDocument)}
                  className="h-8 w-8 flex items-center justify-center"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSelectedDocument(null)}
                >
                  <Icon name="X" size={20} />
                </Button>
              </div>
            </div>
            
            <div className="p-4 h-96 bg-surface/30 flex items-center justify-center">
              <div className="text-center">
                <Icon name="FileText" size={48} className="text-text-secondary mx-auto mb-4" />
                <p className="text-text-secondary">Document preview would appear here</p>
                <p className="text-sm text-text-secondary mt-2">
                  {selectedDocument?.name} • {formatFileSize(selectedDocument?.size)}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DocumentsCard;