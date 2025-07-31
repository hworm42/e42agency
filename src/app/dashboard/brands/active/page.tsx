
"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreVertical, PlusCircle } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useRouter } from "next/navigation";

type Brand = {
  id: number;
  name: string;
  serviceName: string;
  fee: number;
  currency: "TRY" | "USD" | "EUR";
  paid: number;
  color: string;
  contact: {
    person: string;
    email: string;
    phone: string;
  };
};

const initialBrands: Brand[] = [
  { id: 1, name: 'Teknoloji A.Ş.', serviceName: 'Google Ads Yönetimi', fee: 15000, currency: 'TRY', paid: 10000, color: '#3b82f6', contact: { person: 'Ahmet Yılmaz', email: 'ahmet@teknoloji.com', phone: '5551112233' } },
  { id: 2, name: 'Modaevi.com', serviceName: 'Sosyal Medya Yönetimi', fee: 22500, currency: 'TRY', paid: 22500, color: '#ec4899', contact: { person: 'Ayşe Kaya', email: 'ayse@modaevi.com', phone: '5552223344' } },
  { id: 3, name: 'Global Lojistik', serviceName: 'SEO Danışmanlığı', fee: 3200, currency: 'USD', paid: 0, color: '#f97316', contact: { person: 'John Doe', email: 'john@globallog.com', phone: '5553334455' } },
  { id: 4, name: 'Lezzet Dünyası', serviceName: 'İçerik Pazarlaması', fee: 9800, currency: 'TRY', paid: 0, color: '#84cc16', contact: { person: 'Fatma Öztürk', email: 'fatma@lezzet.com', phone: '5554445566' } },
];

const formatCurrency = (amount: number, currency: string) => {
  return new Intl.NumberFormat('tr-TR', { style: 'currency', currency, minimumFractionDigits: 0 }).format(amount);
};


export default function ActiveBrandsPage() {
  const [brands, setBrands] = useState(initialBrands);
  const [isNewBrandModalOpen, setIsNewBrandModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const router = useRouter();


  const getStatus = (brand: Brand) => {
    if (brand.paid >= brand.fee) return { text: 'Ödendi', color: 'bg-green-600' };
    if (brand.paid > 0) return { text: 'Kısmi Ödendi', color: 'bg-yellow-500' };
    return { text: 'Ödeme Bekleniyor', color: 'bg-primary' };
  };
  
  const handleContactClick = (brand: Brand) => {
    setSelectedBrand(brand);
    setIsContactModalOpen(true);
  };
  
  const handleGoToCari = () => {
    router.push('/dashboard/cari');
  }

  const handleAddNewBrand = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Logic to add a new brand
    console.log('Adding new brand...');
    setIsNewBrandModalOpen(false);
  };

  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Aktif Markalar</h1>
            <p className="text-gray-500">Şu anda hizmet verilen markaların listesi.</p>
        </div>
        <Button onClick={() => setIsNewBrandModalOpen(true)} className="shadow-md">
          <PlusCircle className="mr-2" />
          Yeni Marka
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {brands.map((brand) => (
          <Card key={brand.id} className="shadow-sm border-l-4 flex flex-col transition hover:shadow-lg" style={{ borderColor: brand.color }}>
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-lg">{brand.name}</CardTitle>
                        <CardDescription>{brand.serviceName}</CardDescription>
                    </div>
                     <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                                <MoreVertical className="h-5 w-5" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleContactClick(brand)}>İletişim Bilgileri</DropdownMenuItem>
                            <DropdownMenuSeparator />
                             <DropdownMenuLabel>Durumu Değiştir</DropdownMenuLabel>
                             <DropdownMenuItem onClick={() => router.push('/dashboard/brands/passive')}>Beklemede</DropdownMenuItem>
                             <DropdownMenuItem onClick={() => router.push('/dashboard/brands/passive')}>Kaybedildi</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-2xl font-bold my-2">{formatCurrency(brand.fee, brand.currency)}</p>
              <Progress value={(brand.paid / brand.fee) * 100} className="h-2.5 mb-2" />
              <p className="text-xs text-gray-500">
                {formatCurrency(brand.paid, brand.currency)} / {formatCurrency(brand.fee, brand.currency)}
              </p>
            </CardContent>
            <CardFooter className="grid grid-cols-2 gap-2">
                <Button variant="outline" size="sm" onClick={handleGoToCari}>Cari Hesap</Button>
                <div className={`w-full font-bold py-2 px-4 rounded-lg text-xs text-white flex items-center justify-center ${getStatus(brand).color}`}>
                    {getStatus(brand).text}
                </div>
            </CardFooter>
          </Card>
        ))}
      </div>
       {/* New Brand Modal */}
      <Dialog open={isNewBrandModalOpen} onOpenChange={setIsNewBrandModalOpen}>
        <DialogContent className="sm:max-w-[625px]">
          <DialogHeader>
            <DialogTitle>Yeni Marka Ekle</DialogTitle>
            <DialogDescription>Yeni bir marka ve tüm detaylarını sisteme ekleyin.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddNewBrand}>
            <div className="p-2 space-y-4 max-h-[70vh] overflow-y-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div><Label htmlFor="name">Marka Adı</Label><Input id="name" required /></div>
                    <div><Label htmlFor="serviceName">Hizmet Adı</Label><Input id="serviceName" required /></div>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="text-sm font-bold text-gray-600 mb-2">İletişim Bilgileri</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div><Label htmlFor="contactPerson">Yetkili Kişi</Label><Input id="contactPerson" required /></div>
                        <div><Label htmlFor="contactEmail">E-posta</Label><Input type="email" id="contactEmail" required /></div>
                        <div className="col-span-2"><Label htmlFor="contactPhone">Telefon</Label><Input type="tel" id="contactPhone" /></div>
                    </div>
                </div>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <Label htmlFor="fee">Aylık Fee</Label>
                        <Input type="number" id="fee" required />
                    </div>
                    <div>
                        <Label htmlFor="currency">Para Birimi</Label>
                         <Select required defaultValue="TRY">
                            <SelectTrigger id="currency">
                                <SelectValue placeholder="Seçiniz" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="TRY">TRY</SelectItem>
                                <SelectItem value="USD">USD</SelectItem>
                                <SelectItem value="EUR">EUR</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <Label htmlFor="cycleDay">Ödeme Günü (1-31)</Label>
                        <Input type="number" id="cycleDay" min="1" max="31" required />
                    </div>
                    <div>
                        <Label htmlFor="color">Marka Rengi</Label>
                        <Input type="color" id="color" defaultValue="#e50023" required className="h-10"/>
                    </div>
                </div>
            </div>
            <DialogFooter className="pt-4 border-t mt-2">
                <DialogClose asChild>
                  <Button type="button" variant="secondary">İptal</Button>
                </DialogClose>
                <Button type="submit">Markayı Kaydet</Button>
            </DialogFooter>
           </form>
        </DialogContent>
      </Dialog>
      {/* Contact Info Modal */}
      <Dialog open={isContactModalOpen} onOpenChange={setIsContactModalOpen}>
        <DialogContent className="sm:max-w-md">
            <DialogHeader>
                <DialogTitle>{selectedBrand?.name} İletişim Bilgileri</DialogTitle>
            </DialogHeader>
            <div className="p-4 space-y-4">
                <div className="text-sm">
                    <p className="font-semibold block text-gray-800">{selectedBrand?.contact.person}</p>
                    <p className="text-gray-500">Yetkili Kişi</p>
                </div>
                 <div className="text-sm">
                    <p className="font-semibold block text-gray-800">{selectedBrand?.contact.email}</p>
                    <p className="text-gray-500">E-posta</p>
                </div>
                 <div className="text-sm">
                    <p className="font-semibold block text-gray-800">{selectedBrand?.contact.phone}</p>
                    <p className="text-gray-500">Telefon</p>
                </div>
            </div>
            <DialogFooter>
                 <DialogClose asChild>
                    <Button type="button" variant="secondary">Kapat</Button>
                 </DialogClose>
            </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
