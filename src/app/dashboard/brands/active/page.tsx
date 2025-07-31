
"use client";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreVertical, PlusCircle, Trash2, Edit, AlertTriangle } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useRouter } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { format, getMonth, getYear } from 'date-fns';

type Brand = {
  id: number;
  name: string;
  serviceName: string;
  fee: number;
  currency: "TRY" | "USD" | "EUR";
  paid: number; // This will represent total paid for "all-time" view
  color: string;
  contact: {
    person: string;
    email: string;
    phone: string;
  };
  createdAt: string; // ISO date string
  cycleDay: number;
};

// Assuming a more detailed payment structure exists somewhere, like in cari/page.tsx
type Payment = { description: string; amount: number; };
type PaymentData = { [key: string]: Payment[] };

const initialBrands: Brand[] = [
  { id: 1, name: 'Teknoloji A.Ş.', serviceName: 'Google Ads Yönetimi', fee: 15000, currency: 'TRY', paid: 10000, color: '#3b82f6', contact: { person: 'Ahmet Yılmaz', email: 'ahmet@teknoloji.com', phone: '5551112233' }, createdAt: '2023-01-15T10:00:00Z', cycleDay: 5 },
  { id: 2, name: 'Modaevi.com', serviceName: 'Sosyal Medya Yönetimi', fee: 22500, currency: 'TRY', paid: 22500, color: '#ec4899', contact: { person: 'Ayşe Kaya', email: 'ayse@modaevi.com', phone: '5552223344' }, createdAt: '2023-03-01T10:00:00Z', cycleDay: 1 },
  { id: 3, name: 'Global Lojistik', serviceName: 'SEO Danışmanlığı', fee: 3200, currency: 'USD', paid: 0, color: '#f97316', contact: { person: 'John Doe', email: 'john@globallog.com', phone: '5553334455' }, createdAt: '2023-05-20T10:00:00Z', cycleDay: 15 },
  { id: 4, name: 'Lezzet Dünyası', serviceName: 'İçerik Pazarlaması', fee: 9800, currency: 'TRY', paid: 0, color: '#84cc16', contact: { person: 'Fatma Öztürk', email: 'fatma@lezzet.com', phone: '5554445566' }, createdAt: '2024-02-10T10:00:00Z', cycleDay: 20 },
];

const initialPaymentData: PaymentData = {
    // Let's assume some payments for the current month
    [`1-${format(new Date(), 'yyyy-MM')}`]: [{ description: "Bu ayki ödeme", amount: 5000 }],
    [`2-${format(new Date(), 'yyyy-MM')}`]: [{ description: "Aylık ödeme", amount: 22500 }],
    // And some from previous months to calculate total paid
    '1-2024-06': [{ description: "Geçen ayki ödeme", amount: 10000 }],
};


const formatCurrency = (amount: number, currency: string) => {
  return new Intl.NumberFormat('tr-TR', { style: 'currency', currency, minimumFractionDigits: 0 }).format(amount);
};


export default function ActiveBrandsPage() {
  const [brands, setBrands] = useState(initialBrands);
  const [paymentData, setPaymentData] = useState<PaymentData>(initialPaymentData);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [formMode, setFormMode] = useState<'new' | 'edit'>('new');
  const [brandToDelete, setBrandToDelete] = useState<Brand | null>(null);
  const [timeRange, setTimeRange] = useState<'thisMonth' | 'allTime'>('thisMonth');
  const router = useRouter();

  const getStatus = (paid: number, fee: number) => {
    if (paid >= fee) return { text: 'Ödendi', color: 'bg-green-600' };
    if (paid > 0) return { text: 'Kısmi Ödendi', color: 'bg-yellow-500' };
    return { text: 'Ödeme Bekleniyor', color: 'bg-primary' };
  };
  
  const handleContactClick = (brand: Brand) => {
    setSelectedBrand(brand);
    setIsContactModalOpen(true);
  };
  
  const handleGoToCari = () => {
    router.push('/dashboard/cari');
  }

  const handleOpenFormModal = (mode: 'new' | 'edit', brand?: Brand) => {
    setFormMode(mode);
    setSelectedBrand(brand || null);
    setIsFormModalOpen(true);
  }

  const handleSubmitForm = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const newBrandData = {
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

    if (formMode === 'new') {
        const newBrand: Brand = {
            id: Date.now(),
            ...newBrandData,
            paid: 0,
            createdAt: new Date().toISOString(),
        };
        setBrands(prev => [...prev, newBrand]);
    } else if (selectedBrand) {
        const updatedBrand: Brand = {
            ...selectedBrand,
            ...newBrandData,
        };
        setBrands(prev => prev.map(b => b.id === selectedBrand.id ? updatedBrand : b));
    }
    
    setIsFormModalOpen(false);
    setSelectedBrand(null);
  };
  
  const handleDeleteBrand = () => {
    if (brandToDelete) {
        setBrands(prev => prev.filter(b => b.id !== brandToDelete.id));
        setBrandToDelete(null);
    }
  }

  const processedBrands = useMemo(() => {
    return brands.map(brand => {
      let paidAmount = 0;
      if (timeRange === 'thisMonth') {
        const currentMonthKey = `${brand.id}-${format(new Date(), 'yyyy-MM')}`;
        paidAmount = (paymentData[currentMonthKey] || []).reduce((acc, p) => acc + p.amount, 0);
      } else { // allTime
        paidAmount = Object.entries(paymentData)
          .filter(([key]) => key.startsWith(`${brand.id}-`))
          .flatMap(([, payments]) => payments)
          .reduce((acc, p) => acc + p.amount, 0);
      }
      return { ...brand, calculatedPaid: paidAmount };
    });
  }, [brands, paymentData, timeRange]);

  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Aktif Markalar</h1>
            <p className="text-gray-500">Şu anda hizmet verilen markaların listesi.</p>
        </div>
        <Button onClick={() => handleOpenFormModal('new')} className="shadow-md">
          <PlusCircle className="mr-2" />
          Yeni Marka
        </Button>
      </div>

       <Tabs defaultValue="thisMonth" onValueChange={(value) => setTimeRange(value as any)} className="w-full sm:w-auto">
        <TabsList>
            <TabsTrigger value="thisMonth">Bu Ay</TabsTrigger>
            <TabsTrigger value="allTime">Tüm Zamanlar</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {processedBrands.map((brand) => {
            const status = getStatus(brand.calculatedPaid, brand.fee);
            return (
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
                                    <DropdownMenuItem onClick={() => handleContactClick(brand)}>İletişim Bilgileri</DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuLabel>Durumu Değiştir</DropdownMenuLabel>
                                    <DropdownMenuItem onClick={() => router.push('/dashboard/brands/passive')}>Beklemede</DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => router.push('/dashboard/brands/passive')}>Kaybedildi</DropdownMenuItem>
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
                    <Progress value={(brand.calculatedPaid / brand.fee) * 100} className="h-2.5 mb-2" />
                    <p className="text-xs text-gray-500">
                        {formatCurrency(brand.calculatedPaid, brand.currency)} / {formatCurrency(brand.fee, brand.currency)}
                    </p>
                    </CardContent>
                    <CardFooter className="grid grid-cols-2 gap-2">
                        <Button variant="outline" size="sm" onClick={handleGoToCari}>Cari Hesap</Button>
                        <div className={`w-full font-bold py-2 px-4 rounded-lg text-xs text-white flex items-center justify-center ${status.color}`}>
                            {status.text}
                        </div>
                    </CardFooter>
                </Card>
                <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Markayı Silmek Üzeresiniz</AlertDialogTitle>
                            <AlertDialogDescription>
                                <div className="flex items-center gap-4 mt-4">
                                    <AlertTriangle className="h-12 w-12 text-red-500"/>
                                    <span>
                                    Bu işlem geri alınamaz. {brand?.name} markasını ve ilişkili tüm verileri kalıcı olarak silmek istediğinizden emin misiniz?
                                    </span>
                                </div>
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>İptal</AlertDialogCancel>
                            <AlertDialogAction onClick={() => setBrandToDelete(brand)} className="bg-red-600 hover:bg-red-700">Evet, Sil</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            )}
        )}
      </div>
       {/* New/Edit Brand Modal */}
      <Dialog open={isFormModalOpen} onOpenChange={setIsFormModalOpen}>
        <DialogContent className="sm:max-w-[625px]">
          <DialogHeader>
            <DialogTitle>{formMode === 'new' ? 'Yeni Marka Ekle' : 'Markayı Düzenle'}</DialogTitle>
            <DialogDescription>{formMode === 'new' ? 'Yeni bir marka ve tüm detaylarını sisteme ekleyin.' : `${selectedBrand?.name} bilgilerini güncelleyin.`}</DialogDescription>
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
                        <Label htmlFor="fee">Aylık Fee</Label>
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

      {/* Delete Confirmation Logic */}
      <AlertDialog open={!!brandToDelete} onOpenChange={(isOpen) => !isOpen && setBrandToDelete(null)}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Onaylıyor misiniz?</AlertDialogTitle>
                    <AlertDialogDescription>
                        Bu eylem geri alınamaz. "{brandToDelete?.name}" markasını silmek istediğinizden emin misiniz?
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

    