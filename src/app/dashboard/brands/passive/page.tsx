
"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { MoreVertical, Trash2, Edit, AlertTriangle } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useRouter } from "next/navigation";

type Brand = {
  id: number;
  name: string;
  serviceName: string;
  fee: number;
  currency: 'TRY' | 'USD' | 'EUR';
  color: string;
    contact: {
    person: string;
    email: string;
    phone: string;
  };
  createdAt: string; // ISO date string
  cycleDay: number;
  paid: number;
};

const initialPendingBrands: Brand[] = [
    { id: 5, name: 'İnşaat Projeleri', serviceName: 'Dijital Pazarlama', fee: 18000, currency: 'TRY', color: '#10b981', contact: { person: 'Mehmet Öztürk', email: 'mehmet@insaat.com', phone: '5556667788'}, createdAt: '2023-08-01T10:00:00Z', cycleDay: 10, paid: 0 },
];

const initialLostBrands: Brand[] = [
     { id: 6, name: 'E-Ticaret Girişimi', serviceName: 'Performans Pazarlaması', fee: 4500, currency: 'USD', color: '#6366f1', contact: { person: 'Sarah Connor', email: 'sarah@eticaret.com', phone: '5557778899'}, createdAt: '2023-09-15T10:00:00Z', cycleDay: 25, paid: 0 },
];

const formatCurrency = (amount: number, currency: string) => {
  return new Intl.NumberFormat('tr-TR', { style: 'currency', currency, minimumFractionDigits: 0 }).format(amount);
};


export default function PassiveBrandsPage() {
    const [pendingBrands, setPendingBrands] = useState(initialPendingBrands);
    const [lostBrands, setLostBrands] = useState(initialLostBrands);
    const [isFormModalOpen, setIsFormModalOpen] = useState(false);
    const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
    const [formMode, setFormMode] = useState<'new' | 'edit'>('new');
    const [brandToDelete, setBrandToDelete] = useState<{brand: Brand, status: 'pending' | 'lost'} | null>(null);
    const router = useRouter();

    const handleOpenFormModal = (mode: 'edit', brand: Brand) => {
        setFormMode(mode);
        setSelectedBrand(brand);
        setIsFormModalOpen(true);
    }

    const handleSubmitForm = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!selectedBrand) return;

        const formData = new FormData(event.currentTarget);
        const updatedBrandData = {
            name: formData.get('name') as string,
            serviceName: formData.get('serviceName') as string,
            fee: Number(formData.get('fee')),
            currency: formData.get('currency') as "TRY" | "USD" | "EUR",
            cycleDay: Number(formData.get('cycleDay')),
            color: formData.get('color') as string,
            contact: {
                person: formData.get('contactPerson') as string,
                email: formData.get('contactEmail') as string,
                phone: formData.get('contactPhone') as string,
            }
        };

        const updatedBrand = { ...selectedBrand, ...updatedBrandData };

        setPendingBrands(prev => prev.map(b => b.id === selectedBrand.id ? updatedBrand : b));
        setLostBrands(prev => prev.map(b => b.id === selectedBrand.id ? updatedBrand : b));
        
        setIsFormModalOpen(false);
        setSelectedBrand(null);
    };

    const handleDeleteBrand = () => {
        if (brandToDelete) {
            if (brandToDelete.status === 'pending') {
                setPendingBrands(prev => prev.filter(b => b.id !== brandToDelete.brand.id));
            } else {
                setLostBrands(prev => prev.filter(b => b.id !== brandToDelete.brand.id));
            }
            setBrandToDelete(null);
        }
    }
    
    const renderBrandCard = (brand: Brand, status: 'pending' | 'lost') => (
        <AlertDialog key={brand.id}>
            <Card className="shadow-sm border-l-4 flex flex-col transition hover:shadow-lg" style={{ borderColor: brand.color }}>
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
                                <DropdownMenuItem onClick={() => handleOpenFormModal('edit', brand)}><Edit className="mr-2 h-4 w-4"/>Düzenle</DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuLabel>Durumu Değiştir</DropdownMenuLabel>
                                <DropdownMenuItem onClick={() => router.push('/dashboard/brands/active')}>Aktif Yap</DropdownMenuItem>
                                {status === 'pending' && <DropdownMenuItem>Kaybedildi</DropdownMenuItem>}
                                {status === 'lost' && <DropdownMenuItem>Beklemede</DropdownMenuItem>}
                                <DropdownMenuSeparator />
                                <AlertDialogTrigger asChild>
                                    <DropdownMenuItem className="text-red-600" onSelect={(e) => e.preventDefault()}>
                                        <Trash2 className="mr-2 h-4 w-4"/>Sil
                                    </DropdownMenuItem>
                                </AlertDialogTrigger>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </CardHeader>
                <CardContent className="flex-grow">
                    <p className="text-2xl font-bold my-2">{formatCurrency(brand.fee, brand.currency)}</p>
                </CardContent>
            </Card>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Markayı Silmek Üzeresiniz</AlertDialogTitle>
                    <AlertDialogDescription>
                        <div className="flex items-center gap-4 mt-4">
                            <AlertTriangle className="h-12 w-12 text-red-500"/>
                            <span>
                                Bu işlem geri alınamaz. {brand.name} markasını ve ilişkili tüm verileri kalıcı olarak silmek istediğinizden emin misiniz?
                            </span>
                        </div>
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>İptal</AlertDialogCancel>
                    <AlertDialogAction onClick={() => setBrandToDelete({brand, status})} className="bg-red-600 hover:bg-red-700">Evet, Sil</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );

  return (
    <div className="flex flex-col gap-6 sm:gap-8">
        <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Pasif Markalar</h1>
            <p className="text-gray-500 mt-1">Çalışma durdurulmuş veya beklemede olan markalar.</p>
        </div>

      <Tabs defaultValue="pending">
        <TabsList>
          <TabsTrigger value="pending">
            Beklemede
            <Badge variant="secondary" className="ml-2">{pendingBrands.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="lost">
            Kaybedildi
            <Badge variant="secondary" className="ml-2">{lostBrands.length}</Badge>
          </TabsTrigger>
        </TabsList>
        <TabsContent value="pending" className="mt-6">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {pendingBrands.map(brand => renderBrandCard(brand, 'pending'))}
           </div>
        </TabsContent>
        <TabsContent value="lost" className="mt-6">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {lostBrands.map(brand => renderBrandCard(brand, 'lost'))}
           </div>
        </TabsContent>
      </Tabs>
      
      {/* Edit Brand Modal */}
      <Dialog open={isFormModalOpen} onOpenChange={setIsFormModalOpen}>
        <DialogContent className="sm:max-w-[625px]">
          <DialogHeader>
            <DialogTitle>Markayı Düzenle</DialogTitle>
            <DialogDescription>{`${selectedBrand?.name} bilgilerini güncelleyin.`}</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmitForm}>
            <div className="p-2 space-y-4 max-h-[70vh] overflow-y-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div><Label htmlFor="name">Marka Adı</Label><Input name="name" id="name" defaultValue={selectedBrand?.name} required /></div>
                    <div><Label htmlFor="serviceName">Hizmet Adı</Label><Input name="serviceName" id="serviceName" defaultValue={selectedBrand?.serviceName} required /></div>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="text-sm font-bold text-gray-600 mb-2">İletişim Bilgileri</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div><Label htmlFor="contactPerson">Yetkili Kişi</Label><Input name="contactPerson" id="contactPerson" defaultValue={selectedBrand?.contact.person} required /></div>
                        <div><Label htmlFor="contactEmail">E-posta</Label><Input type="email" name="contactEmail" id="contactEmail" defaultValue={selectedBrand?.contact.email} required /></div>
                        <div className="col-span-2"><Label htmlFor="contactPhone">Telefon</Label><Input type="tel" name="contactPhone" id="contactPhone" defaultValue={selectedBrand?.contact.phone} /></div>
                    </div>
                </div>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <Label htmlFor="fee">Aylık Ücret</Label>
                        <Input type="number" name="fee" id="fee" defaultValue={selectedBrand?.fee} required />
                    </div>
                    <div>
                        <Label htmlFor="currency">Para Birimi</Label>
                         <Select name="currency" required defaultValue={selectedBrand?.currency || "TRY"}>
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
                        <Input type="number" name="cycleDay" id="cycleDay" min="1" max="31" defaultValue={selectedBrand?.cycleDay} required />
                    </div>
                    <div>
                        <Label htmlFor="color">Marka Rengi</Label>
                        <Input type="color" name="color" id="color" defaultValue={selectedBrand?.color || "#e50023"} required className="h-10"/>
                    </div>
                </div>
            </div>
            <DialogFooter className="pt-4 border-t mt-2">
                <DialogClose asChild>
                  <Button type="button" variant="secondary">İptal</Button>
                </DialogClose>
                <Button type="submit">Kaydet</Button>
            </DialogFooter>
           </form>
        </DialogContent>
      </Dialog>
      
      {/* Delete Confirmation Logic */}
      <AlertDialog open={!!brandToDelete} onOpenChange={(isOpen) => !isOpen && setBrandToDelete(null)}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Onaylıyor musunuz?</AlertDialogTitle>
                    <AlertDialogDescription>
                        Bu eylem geri alınamaz. "{brandToDelete?.brand.name}" markasını silmek istediğinizden emin misiniz?
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel onClick={() => setBrandToDelete(null)}>İptal</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDeleteBrand} className="bg-red-600 hover:bg-red-700">Evet, Sil</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
       </AlertDialog>
    </div>
  );
}


      