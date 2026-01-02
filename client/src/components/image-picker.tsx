import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ObjectUploader } from "@/components/ObjectUploader";
import { Image, Upload, Check, X, Search } from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Media } from "@shared/schema";

interface ImagePickerProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  placeholder?: string;
}

export function ImagePicker({ value, onChange, label, placeholder }: ImagePickerProps) {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();

  const { data: mediaItems = [], isLoading } = useQuery<Media[]>({
    queryKey: ["/api/media"],
  });

  const mediaMutation = useMutation({
    mutationFn: async (data: Partial<Media>) => {
      return apiRequest("POST", "/api/media", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/media"] });
    },
  });

  const getUploadParams = async (file: { name: string; size: number; type: string }) => {
    const response = await fetch("/api/uploads/request-url", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: file.name,
        size: file.size,
        contentType: file.type,
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to get upload URL");
    }

    const data = await response.json();
    return {
      method: "PUT" as const,
      url: data.uploadURL,
      objectPath: data.objectPath,
    };
  };

  const handleUploadComplete = async (result: any) => {
    const file = result.successful?.[0];
    if (file) {
      const objectPath = file.response?.body?.objectPath || file.uploadURL?.split("?")[0]?.split("/").slice(-2).join("/");
      
      const mediaData = {
        filename: file.name,
        originalName: file.name,
        mimeType: file.type,
        size: file.size,
        objectPath: objectPath,
        altText: file.name.replace(/\.[^/.]+$/, ""),
        category: "page-content",
      };

      await mediaMutation.mutateAsync(mediaData);
      
      const imageUrl = `/objects/${objectPath}`;
      onChange(imageUrl);
      setOpen(false);
      toast({ title: "Image uploaded and selected" });
    }
  };

  const handleSelectMedia = (item: Media) => {
    const imageUrl = `/objects/${item.objectPath}`;
    onChange(imageUrl);
    setOpen(false);
  };

  const handleSelectGenerated = (path: string) => {
    onChange(path);
    setOpen(false);
  };

  const clearSelection = () => {
    onChange("");
  };

  const filteredMedia = mediaItems.filter(item => 
    item.mimeType.startsWith("image/") &&
    (item.originalName.toLowerCase().includes(searchQuery.toLowerCase()) ||
     item.altText?.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const generatedImages = [
    { path: "/assets/generated_images/cinematic_production_studio_interior.png", name: "Cinematic Studio Interior" },
    { path: "/assets/generated_images/studio_a_broadcast_production_space.png", name: "Studio A Broadcast Space" },
    { path: "/assets/generated_images/studio_b_kitchen_bar_studio.png", name: "Studio B Kitchen Bar" },
    { path: "/assets/generated_images/corporate_broadcast_event.png", name: "Corporate Broadcast Event" },
    { path: "/assets/generated_images/brand_content_production_shoot.png", name: "Brand Content Shoot" },
    { path: "/assets/generated_images/culinary_activation_showcase.png", name: "Culinary Activation" },
  ];

  const filteredGenerated = generatedImages.filter(img =>
    img.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getDisplayUrl = (url: string) => {
    if (url.startsWith("/objects/")) {
      return `https://storage.googleapis.com/${process.env.DEFAULT_OBJECT_STORAGE_BUCKET_ID || 'bucket'}${url.replace("/objects", "")}`;
    }
    return url;
  };

  return (
    <div className="space-y-2">
      {label && <Label>{label}</Label>}
      
      <div className="flex gap-2">
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder || "Enter image URL or select from library"}
          className="flex-1"
          data-testid="input-image-url"
        />
        
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button type="button" variant="outline" size="icon" data-testid="button-open-image-picker">
              <Image className="h-4 w-4" />
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl max-h-[80vh]">
            <DialogHeader>
              <DialogTitle>Select Image</DialogTitle>
            </DialogHeader>
            
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search images..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
                data-testid="input-search-images"
              />
            </div>
            
            <Tabs defaultValue="library" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="library" data-testid="tab-media-library">Media Library</TabsTrigger>
                <TabsTrigger value="generated" data-testid="tab-generated-images">Generated Images</TabsTrigger>
                <TabsTrigger value="upload" data-testid="tab-upload">Upload New</TabsTrigger>
              </TabsList>
              
              <TabsContent value="library" className="mt-4">
                <ScrollArea className="h-[400px]">
                  {isLoading ? (
                    <div className="text-center py-8 text-muted-foreground">Loading...</div>
                  ) : filteredMedia.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      {searchQuery ? "No matching images found" : "No images in media library"}
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 gap-3 p-1">
                      {filteredMedia.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectMedia(item)}
                          className="group relative aspect-square bg-muted rounded-md overflow-hidden border hover-elevate focus:outline-none focus:ring-2 focus:ring-ring"
                          data-testid={`button-select-media-${item.id}`}
                        >
                          <img
                            src={`https://storage.googleapis.com/${process.env.DEFAULT_OBJECT_STORAGE_BUCKET_ID || 'bucket'}/${item.objectPath}`}
                            alt={item.altText || item.originalName}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <Check className="h-8 w-8 text-white" />
                          </div>
                          <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-1">
                            <p className="text-xs text-white truncate">{item.originalName}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </ScrollArea>
              </TabsContent>
              
              <TabsContent value="generated" className="mt-4">
                <ScrollArea className="h-[400px]">
                  {filteredGenerated.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      No matching generated images found
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 gap-3 p-1">
                      {filteredGenerated.map((img) => (
                        <button
                          key={img.path}
                          type="button"
                          onClick={() => handleSelectGenerated(img.path)}
                          className="group relative aspect-square bg-muted rounded-md overflow-hidden border hover-elevate focus:outline-none focus:ring-2 focus:ring-ring"
                          data-testid={`button-select-generated-${img.name.replace(/\s+/g, '-').toLowerCase()}`}
                        >
                          <img
                            src={img.path}
                            alt={img.name}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <Check className="h-8 w-8 text-white" />
                          </div>
                          <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-1">
                            <p className="text-xs text-white truncate">{img.name}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </ScrollArea>
              </TabsContent>
              
              <TabsContent value="upload" className="mt-4">
                <div className="flex flex-col items-center justify-center py-12 border-2 border-dashed rounded-lg">
                  <Upload className="h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground mb-4">Upload an image from your computer</p>
                  <ObjectUploader
                    maxNumberOfFiles={1}
                    maxFileSize={10485760}
                    onGetUploadParameters={async (file) => {
                      const params = await getUploadParams({
                        name: file.name,
                        size: file.size || 0,
                        type: file.type || "application/octet-stream",
                      });
                      (file as any).objectPath = params.objectPath;
                      return {
                        method: params.method,
                        url: params.url,
                      };
                    }}
                    onComplete={handleUploadComplete}
                  >
                    <Button type="button" data-testid="button-upload-image">
                      <Upload className="h-4 w-4 mr-2" />
                      Choose File
                    </Button>
                  </ObjectUploader>
                </div>
              </TabsContent>
            </Tabs>
          </DialogContent>
        </Dialog>
        
        {value && (
          <Button 
            type="button" 
            variant="outline" 
            size="icon" 
            onClick={clearSelection}
            data-testid="button-clear-image"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
      
      {value && (
        <div className="relative w-full h-32 bg-muted rounded-md overflow-hidden border">
          <img
            src={value.startsWith("/objects/") ? getDisplayUrl(value) : value}
            alt="Selected image preview"
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        </div>
      )}
    </div>
  );
}
