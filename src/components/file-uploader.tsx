'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Loader2, UploadCloud, X } from 'lucide-react';

interface FileUploaderProps {
  onUrlChange: (url: string) => void;
  initialUrl?: string;
  uploadPath: string;
  uploadFileAction: (file: File, path: string) => Promise<string>;
}

export function FileUploader({ onUrlChange, initialUrl = '', uploadPath, uploadFileAction }: FileUploaderProps) {
  const [url, setUrl] = useState(initialUrl);
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(initialUrl);

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newUrl = e.target.value;
    setUrl(newUrl);
    setPreview(newUrl);
    onUrlChange(newUrl);
    setFile(null); 
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
      setUrl(''); 
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setIsUploading(true);
    try {
      const path = `${uploadPath}/${Date.now()}-${file.name}`;
      const downloadUrl = await uploadFileAction(file, path);
      setUrl(downloadUrl);
      onUrlChange(downloadUrl);
      setPreview(downloadUrl);
    } catch (error) {
      console.error("Upload failed:", error);
      // You might want to show a toast message here
    } finally {
      setIsUploading(false);
    }
  };
  
  const clearPreview = () => {
      setPreview(null);
      setFile(null);
      setUrl('');
      onUrlChange('');
  }

  return (
    <div className="space-y-4">
        {preview && (
            <div className="relative group w-full aspect-video rounded-md overflow-hidden">
                <Image src={preview} alt="Image preview" layout="fill" objectFit="cover" />
                 <Button 
                    variant="destructive" 
                    size="icon" 
                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={clearPreview}
                    >
                    <X className="h-4 w-4" />
                </Button>
            </div>
        )}

      <div className="space-y-2">
        <Label htmlFor="image-url">Image URL</Label>
        <Input
          id="image-url"
          placeholder="https://example.com/image.jpg"
          value={url}
          onChange={handleUrlChange}
          disabled={isUploading}
        />
      </div>
      
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">Or</span>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="file-upload">Upload from device</Label>
         <div className="flex gap-2">
            <Input
                id="file-upload"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                disabled={isUploading}
                className="flex-grow"
            />
            {file && (
                <Button onClick={handleUpload} disabled={isUploading || !file}>
                {isUploading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                    <UploadCloud className="mr-2 h-4 w-4" />
                )}
                Upload
                </Button>
            )}
        </div>
      </div>
    </div>
  );
}
