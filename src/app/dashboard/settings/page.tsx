
"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, Download, Image as ImageIcon } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { useState } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";


export default function SettingsPage() {
    const { toast } = useToast();
    const [useCustomSmtp, setUseCustomSmtp] = useState(false);
    const [logoSource, setLogoSource] = useState<'url' | 'upload'>('url');
    const [logoPreview, setLogoPreview] = useState<string | null>("https://e42art.com/wp-content/uploads/2022/02/e42art-logo.svg");

    const handleImport = (type: 'content' | 'settings') => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'application/json';
        input.onchange = e => {
            const file = (e.target as HTMLInputElement).files?.[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    try {
                        const json = JSON.parse(event.target?.result as string);
                        console.log(`İçe Aktarılan ${type}:`, json);
                        toast({ title: "Başarılı!", description: `${type === 'content' ? 'İçerik' : 'Ayarlar'} başarıyla içe aktarıldı. (Simülasyon)` });
                    } catch (error) {
                        console.error("İçe aktarma hatası:", error);
                        toast({ variant: "destructive", title: "Hata!", description: "JSON dosyası okunurken bir hata oluştu." });
                    }
                };
                reader.readAsText(file);
            }
        };
        input.click();
    };

    const handleExport = (type: 'content' | 'settings') => {
        const dataToExport = type === 'content'
            ? { brands: [], payments: [] } // Replace with actual data from state
            : { siteTitle: "e42art - Gelişmiş Yönetim Paneli", smtp: {}, templates: {} }; // Replace with actual settings
        
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(dataToExport, null, 2));
        const downloadAnchorNode = document.createElement('a');
        downloadAnchorNode.setAttribute("href", dataStr);
        downloadAnchorNode.setAttribute("download", `${type}_export.json`);
        document.body.appendChild(downloadAnchorNode);
        downloadAnchorNode.click();
        downloadAnchorNode.remove();
        toast({ title: "Başarılı!", description: `${type === 'content' ? 'İçerik' : 'Ayarlar'} başarıyla dışa aktarıldı.` });
    };

     const handleLogoFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setLogoPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="flex flex-col gap-8">
            <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Genel Ayarlar</h1>
                <p className="text-gray-500 mt-1">Panelinizin genel ayarlarını ve otomasyonlarını yönetin.</p>
            </div>

            <Tabs defaultValue="general">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="general">Genel</TabsTrigger>
                    <TabsTrigger value="automation">Otomasyon & SMTP</TabsTrigger>
                    <TabsTrigger value="backup">Yedekleme</TabsTrigger>
                </TabsList>
                <TabsContent value="general" className="mt-6">
                     <Card>
                        <CardHeader>
                            <CardTitle>Görünüm Ayarları</CardTitle>
                            <CardDescription>Panelinizin başlığını, logosunu ve renklerini kişiselleştirin.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                             <div>
                                <Label htmlFor="siteTitle">Site Başlığı</Label>
                                <Input id="siteTitle" defaultValue="e42art - Gelişmiş Yönetim Paneli" />
                            </div>
                            <div className="space-y-4">
                                <Label>Logo</Label>
                                <RadioGroup defaultValue="url" onValueChange={(value: 'url' | 'upload') => setLogoSource(value)} className="flex gap-4">
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="url" id="logo-url" />
                                        <Label htmlFor="logo-url">URL</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="upload" id="logo-upload" />
                                        <Label htmlFor="logo-upload">Dosya Yükle</Label>
                                    </div>
                                </RadioGroup>

                                {logoSource === 'url' ? (
                                    <Input id="logoUrl" defaultValue={logoPreview || ""} onChange={e => setLogoPreview(e.target.value)} placeholder="https://example.com/logo.png"/>
                                ) : (
                                    <div className="flex items-center gap-4">
                                         <Input id="logo-file-input" type="file" className="hidden" onChange={handleLogoFileChange} accept="image/*" />
                                         <Button asChild variant="outline">
                                            <Label htmlFor="logo-file-input" className="cursor-pointer">
                                                <Upload className="mr-2 h-4 w-4"/>
                                                Logo Seç
                                            </Label>
                                         </Button>
                                    </div>
                                )}
                                {logoPreview && (
                                    <div className="mt-4 p-4 border rounded-lg flex items-center justify-center bg-gray-50 max-w-[200px]">
                                        <img src={logoPreview} alt="Logo Önizleme" className="max-h-20" onError={(e) => { e.currentTarget.style.display='none'; e.currentTarget.nextSibling?.classList.remove('hidden')}} />
                                        <div className="hidden text-muted-foreground text-center">
                                            <ImageIcon className="mx-auto h-8 w-8 mb-2"/>
                                            <p className="text-xs">Görsel yüklenemedi</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                                <div>
                                    <Label htmlFor="accentColor">Ana Renk</Label>
                                    <Input type="color" id="accentColor" defaultValue="#e50023" className="p-1" />
                                </div>
                                <div>
                                    <Label htmlFor="menuBg">Menü Arkaplan</Label>
                                    <Input type="color" id="menuBg" defaultValue="#ffffff" className="p-1"/>
                                </div>
                                 <div>
                                    <Label htmlFor="menuText">Menü Yazı</Label>
                                    <Input type="color" id="menuText" defaultValue="#4b5563" className="p-1"/>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="automation" className="mt-6">
                    <div className="space-y-8">
                        <Card>
                            <CardHeader>
                                <CardTitle>Hatırlatma Otomasyonu</CardTitle>
                                <CardDescription>Yaklaşan ve geciken ödemeler için otomatik e-posta hatırlatmaları ayarlayın.</CardDescription>
                            </CardHeader>
                             <CardContent className="space-y-6">
                                 <div className="flex items-center justify-between p-4 border rounded-lg">
                                    <Label htmlFor="automation-active" className="font-semibold text-base">Otomasyon Aktif</Label>
                                    <Switch id="automation-active" defaultChecked />
                                </div>
                                 <div className="space-y-4 mt-4 pt-4 border-t">
                                    <div className="flex items-center justify-between">
                                        <Label htmlFor="enableUpcoming">Yaklaşan ödeme hatırlat</Label>
                                        <Switch id="enableUpcoming" defaultChecked />
                                    </div>
                                     <div className="flex items-center justify-between">
                                        <Label htmlFor="upcomingStartDays">X gün kala hatırlatmaya başla:</Label>
                                        <Input type="number" id="upcomingStartDays" defaultValue={3} className="w-20" />
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <Label htmlFor="upcomingInterval">Her X günde bir hatırlat:</Label>
                                        <Input type="number" id="upcomingInterval" defaultValue={1} className="w-20" />
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <Label htmlFor="upcomingMaxDays" className="text-sm">Maksimum hatırlatma günü:</Label>
                                        <Input type="number" id="upcomingMaxDays" defaultValue={3} className="w-20" />
                                    </div>
                                </div>
                                 <div className="space-y-4 mt-4 pt-4 border-t">
                                    <div className="flex items-center justify-between">
                                        <Label htmlFor="enableOverdue">Geciken ödeme hatırlat</Label>
                                        <Switch id="enableOverdue" defaultChecked />
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <Label htmlFor="overdueInterval">Her X günde bir hatırlat:</Label>
                                        <Input type="number" id="overdueInterval" defaultValue={5} className="w-20" />
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <Label htmlFor="overdueMaxDays" className="text-sm">Maksimum hatırlatma günü:</Label>
                                        <Input type="number" id="overdueMaxDays" defaultValue={15} className="w-20" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                         <Card>
                            <CardHeader>
                                <CardTitle>E-posta Şablonları</CardTitle>
                                <CardDescription>Otomatik gönderilecek e-posta metinlerini düzenleyin.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <Label htmlFor="upcomingTemplate">Yaklaşan Ödeme Mail Şablonu</Label>
                                    <Textarea id="upcomingTemplate" rows={6} defaultValue="Merhaba {{marka_adi}} ekibi, Bu bir dostane hatırlatmadır. {{odeme_gunu}} tarihinde yapılması gereken {{tutar}} tutarındaki aylık hizmet bedeli ödemeniz yaklaşmaktadır." />
                                    <p className="text-xs text-muted-foreground mt-2">Değişkenler: `{'{{marka_adi}}'}`, `{'{{tutar}}'}`, `{'{{odeme_gunu}}'}`</p>
                                </div>
                                 <div>
                                    <Label htmlFor="overdueTemplate">Geciken Ödeme Mail Şablonu</Label>
                                    <Textarea id="overdueTemplate" rows={6} defaultValue="Merhaba {{marka_adi}} ekibi, Sistemlerimizi kontrol ettiğimizde, son ödeme tarihi {{gecikme_suresi}} gün geçmiş olan {{tutar}} tutarındaki ödemenizin henüz yapılmadığını fark ettik." />
                                     <p className="text-xs text-muted-foreground mt-2">Değişkenler: `{'{{marka_adi}}'}`, `{'{{tutar}}'}`, `{'{{gecikme_suresi}}'}`</p>
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                             <CardHeader>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <CardTitle>Özel SMTP Ayarları</CardTitle>
                                        <CardDescription>E-posta gönderimleri için kendi SMTP sunucunuzu kullanın.</CardDescription>
                                    </div>
                                    <Switch checked={useCustomSmtp} onCheckedChange={setUseCustomSmtp} />
                                </div>
                            </CardHeader>
                            {useCustomSmtp && (
                                <CardContent className="space-y-4 pt-4 border-t">
                                     <div>
                                        <Label htmlFor="smtpHost">Sunucu Adresi (Host)</Label>
                                        <Input id="smtpHost" placeholder="smtp.example.com" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <Label htmlFor="smtpPort">Port</Label>
                                            <Input type="number" id="smtpPort" defaultValue="587" />
                                        </div>
                                        <div>
                                            <Label htmlFor="smtpEncryption">Şifreleme</Label>
                                            <Select defaultValue="tls">
                                                <SelectTrigger id="smtpEncryption"><SelectValue /></SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="tls">TLS</SelectItem>
                                                    <SelectItem value="ssl">SSL</SelectItem>
                                                    <SelectItem value="none">Hiçbiri</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                     <div>
                                        <Label htmlFor="smtpUsername">Kullanıcı Adı</Label>
                                        <Input id="smtpUsername" />
                                    </div>
                                    <div>
                                        <Label htmlFor="smtpPassword">Şifre</Label>
                                        <Input type="password" id="smtpPassword" />
                                    </div>
                                    <div className="flex justify-end pt-4 border-t">
                                        <Button>SMTP Ayarlarını Test Et</Button>
                                    </div>
                                </CardContent>
                            )}
                        </Card>
                    </div>
                </TabsContent>
                 <TabsContent value="backup" className="mt-6">
                      <Card>
                        <CardHeader>
                            <CardTitle>İçe / Dışa Aktar</CardTitle>
                            <CardDescription>Tüm uygulama verilerini veya ayarları bir JSON dosyası olarak yedekleyin veya geri yükleyin.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="p-4 border rounded-lg flex flex-col sm:flex-row items-center justify-between gap-4">
                                <div>
                                    <h4 className="font-semibold">İçerik Verileri</h4>
                                    <p className="text-sm text-muted-foreground">Tüm markaları, ödemeleri ve cari hesap bilgilerini içerir.</p>
                                </div>
                                <div className="flex gap-2">
                                    <Button variant="outline" onClick={() => handleImport('content')}><Upload className="mr-2 h-4 w-4" /> İçe Aktar</Button>
                                    <Button variant="outline" onClick={() => handleExport('content')}><Download className="mr-2 h-4 w-4" /> Dışa Aktar</Button>
                                </div>
                            </div>
                            <div className="p-4 border rounded-lg flex flex-col sm:flex-row items-center justify-between gap-4">
                                <div>
                                    <h4 className="font-semibold">Uygulama Ayarları</h4>
                                    <p className="text-sm text-muted-foreground">Genel, otomasyon ve e-posta şablonu ayarlarını içerir.</p>
                                </div>
                                <div className="flex gap-2">
                                    <Button variant="outline" onClick={() => handleImport('settings')}><Upload className="mr-2 h-4 w-4" /> İçe Aktar</Button>
                                    <Button variant="outline" onClick={() => handleExport('settings')}><Download className="mr-2 h-4 w-4" /> Dışa Aktar</Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
            <div className="flex justify-end mt-4">
                <Button size="lg">Ayarları Kaydet</Button>
            </div>
        </div>
    );

    