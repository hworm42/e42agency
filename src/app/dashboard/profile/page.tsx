
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/components/ui/use-toast";
import { useAuth } from "@/components/auth-provider";
import { Upload } from "lucide-react";

export default function ProfilePage() {
    const { toast } = useToast();
    const { user } = useAuth();
    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

    const handlePasswordSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const newPassword = formData.get('newPassword');
        const confirmPassword = formData.get('confirmPassword');

        if (newPassword !== confirmPassword) {
            toast({
                variant: "destructive",
                title: "Hata",
                description: "Yeni şifreler eşleşmiyor.",
            });
            return;
        }

        // Simulate API call
        console.log("Şifre değiştirme gönderildi");
        toast({
            title: "Başarılı!",
            description: "Şifreniz başarıyla güncellendi.",
        });
        (e.target as HTMLFormElement).reset();
    };

    const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setAvatarPreview(reader.result as string);
                // Simulate API call to upload image
                toast({
                    title: "Başarılı!",
                    description: "Profil resminiz güncellendi.",
                });
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="flex flex-col gap-8 max-w-2xl mx-auto">
            <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Profil Ayarları</h1>
                <p className="text-gray-500 mt-1">Kişisel bilgilerinizi ve şifrenizi yönetin.</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Profil Resmi</CardTitle>
                    <CardDescription>Profil resminizi buradan değiştirebilirsiniz.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col sm:flex-row items-center gap-6">
                    <Avatar className="h-24 w-24">
                        <AvatarImage src={avatarPreview || "https://placehold.co/100x100.png"} alt="Kullanıcı avatarı" data-ai-hint="avatar person" />
                        <AvatarFallback>{user?.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-grow">
                        <Input id="avatar-file-input" type="file" className="hidden" onChange={handleAvatarChange} accept="image/*" />
                        <Button asChild>
                            <Label htmlFor="avatar-file-input" className="cursor-pointer">
                                <Upload className="mr-2 h-4 w-4"/>
                                Yeni Resim Yükle
                            </Label>
                        </Button>
                        <p className="text-xs text-muted-foreground mt-2">JPG, PNG veya GIF. Maksimum 800x800px.</p>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Şifre Değiştir</CardTitle>
                    <CardDescription>Güvenliğiniz için düzenli olarak şifrenizi değiştirmeniz önerilir.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handlePasswordSubmit} className="space-y-4">
                        <div>
                            <Label htmlFor="currentPassword">Mevcut Şifre</Label>
                            <Input id="currentPassword" name="currentPassword" type="password" required />
                        </div>
                        <div>
                            <Label htmlFor="newPassword">Yeni Şifre</Label>
                            <Input id="newPassword" name="newPassword" type="password" required />
                        </div>
                        <div>
                            <Label htmlFor="confirmPassword">Yeni Şifre (Tekrar)</Label>
                            <Input id="confirmPassword" name="confirmPassword" type="password" required />
                        </div>
                        <div className="flex justify-end">
                            <Button type="submit">Şifreyi Güncelle</Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
