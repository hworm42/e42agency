
"use client";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PlusCircle, Search, DollarSign } from "lucide-react";
import { eachMonthOfInterval, startOfMonth, format } from 'date-fns';
import { tr } from 'date-fns/locale';
import { useToast } from "@/components/ui/use-toast";

type Brand = {
  id: string;
  name: string;
  createdAt: string; // ISO date string
  fee: number;
  currency: string;
};

type Payment = {
    description: string;
    amount: number;
    date: string; // ISO date string
};

type PaymentData = { [key: string]: Payment[] };

const initialBrands: Brand[] = [
  { id: '1', name: 'Teknoloji A.Ş.', createdAt: '2023-01-15T10:00:00Z', fee: 15000, currency: 'TRY' },
  { id: '2', name: 'Modaevi.com', createdAt: '2023-03-01T10:00:00Z', fee: 22500, currency: 'TRY' },
  { id: '3', name: 'Global Lojistik', createdAt: '2023-05-20T10:00:00Z', fee: 3200, currency: 'USD' },
  { id: '4', name: 'Lezzet Dünyası', createdAt: '2024-02-10T10:00:00Z', fee: 9800, currency: 'TRY' },
];

const initialPaymentData: PaymentData = {
    '1-2024-07': [{ description: "Tam Ödeme", amount: 15000, date: '2024-07-05T10:00:00Z' }],
    '1-2024-06': [{ description: "Kısmi Ödeme", amount: 10000, date: '2024-06-10T10:00:00Z' }],
    '1-2024-05': [{ description: "Kısmi Ödeme", amount: 7500, date: '2024-05-15T10:00:00Z' }],
};


const formatCurrency = (amount: number, currency: string) => {
  return new Intl.NumberFormat('tr-TR', { style: 'currency', currency, minimumFractionDigits: 0 }).format(amount);
};

const formatDate = (dateString: string) => {
    return format(new Date(dateString), 'dd.MM.yyyy');
}


export default function CariPage() {
  const [selectedBrandId, setSelectedBrandId] = useState<string | null>(null);
  const [brands, setBrands] = useState(initialBrands);
  const [paymentData, setPaymentData] = useState<PaymentData>(initialPaymentData);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [paymentContext, setPaymentContext] = useState<{brand: Brand; month: {name: string; key: string; fee: number}} | null>(null);
  const { toast } = useToast();

  const cariData = useMemo(() => {
    if (!selectedBrandId) return null;
    const brand = brands.find(b => b.id === selectedBrandId);
    if (!brand) return null;

    const startDate = startOfMonth(new Date(brand.createdAt));
    const endDate = startOfMonth(new Date());

    const months = eachMonthOfInterval({ start: startDate, end: endDate }).reverse();
    
    let totalBorc = 0;
    let totalAlacak = 0;

    const aylar = months.map(monthDate => {
        const monthKey = `${brand.id}-${format(monthDate, 'yyyy-MM')}`;
        const payments = paymentData[monthKey] || [];
        const borc = brand.fee;
        const alacak = payments.reduce((acc, p) => acc + p.amount, 0);

        totalBorc += borc;
        totalAlacak += alacak;

        return {
            name: format(monthDate, 'MMMM yyyy', { locale: tr }),
            key: monthKey,
            borc,
            alacak,
            bakiye: borc - alacak,
            payments,
        };
    });

    return {
        totalBorc,
        totalAlacak,
        bakiye: totalBorc - totalAlacak,
        currency: brand.currency,
        aylar,
    }

  }, [selectedBrandId, brands, paymentData]);

  const handleOpenPaymentModal = (brand: Brand, month: { name: string; key: string; borc: number; }) => {
    setPaymentContext({ brand, month: { name: month.name, key: month.key, fee: month.borc } });
    setIsPaymentModalOpen(true);
  }

  const handleAddPayment = (amount: number, description: string) => {
    if (!paymentContext) return;

    const { brand, month } = paymentContext;
    
    setPaymentData(prev => {
        const newPayment: Payment = { description, amount, date: new Date().toISOString() };
        const newPayments = [...(prev[month.key] || []), newPayment];
        return { ...prev, [month.key]: newPayments };
    });

    toast({
        title: "Ödeme Eklendi",
        description: `${brand.name} için ${formatCurrency(amount, brand.currency)} tutarında ödeme eklendi.`,
    });
  }

  const handleFullPayment = (brand: Brand, month: { key: string; bakiye: number; }) => {
      const remainingAmount = month.bakiye;
      if (remainingAmount > 0) {
          const monthKey = month.key;
          setPaymentData(prev => {
              const newPayment: Payment = { description: "Tam Ödeme", amount: remainingAmount, date: new Date().toISOString() };
              const newPayments = [...(prev[monthKey] || []), newPayment];
              return { ...prev, [monthKey]: newPayments };
          });
          toast({
              title: "Tam Ödeme Gerçekleşti",
              description: `${brand.name} için ${formatCurrency(remainingAmount, brand.currency)} tutarında ödeme eklendi.`,
          });
      }
  }
  
  const handlePaymentFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!paymentContext) return;
    
    const formData = new FormData(event.currentTarget);
    const amount = Number(formData.get('amount'));
    const description = formData.get('description') as string;

    handleAddPayment(amount, description);
    setIsPaymentModalOpen(false);
  }

  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Cari Hesap Takibi</h1>
            <p className="text-gray-500 mt-1">Markaların ödeme geçmişini ve bakiye durumunu takip edin.</p>
        </div>
        <div className="w-full sm:w-72">
            <Select onValueChange={(value) => setSelectedBrandId(value)} value={selectedBrandId || ""}>
                <SelectTrigger>
                    <SelectValue placeholder="Bir Marka Seçin..." />
                </SelectTrigger>
                <SelectContent>
                    {brands.map(brand => (
                        <SelectItem key={brand.id} value={brand.id}>{brand.name}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
      </div>

        {!selectedBrandId || !cariData ? (
             <Card className="shadow-sm border text-center text-gray-500 p-12">
                <div className="flex justify-center mb-4">
                    <Search className="w-12 h-12 text-gray-300" />
                </div>
                <h3 className="mt-2 text-lg font-medium text-gray-900">Lütfen Bir Marka Seçin</h3>
                <p className="mt-1 text-sm text-gray-500">Cari hesabını görüntülemek için yukarıdan bir marka seçin.</p>
             </Card>
        ) : (
             <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="shadow-sm">
                        <CardHeader><CardTitle className="text-sm text-muted-foreground font-medium">Toplam Borç</CardTitle></CardHeader>
                        <CardContent><p className="text-3xl font-bold">{formatCurrency(cariData.totalBorc, cariData.currency)}</p></CardContent>
                    </Card>
                     <Card className="shadow-sm">
                        <CardHeader><CardTitle className="text-sm text-muted-foreground font-medium">Toplam Ödenen</CardTitle></CardHeader>
                        <CardContent><p className="text-3xl font-bold text-green-600">{formatCurrency(cariData.totalAlacak, cariData.currency)}</p></CardContent>
                    </Card>
                     <Card className="shadow-sm">
                        <CardHeader><CardTitle className="text-sm text-muted-foreground font-medium">Genel Bakiye</CardTitle></CardHeader>
                        <CardContent><p className="text-3xl font-bold text-primary">{formatCurrency(cariData.bakiye, cariData.currency)}</p></CardContent>
                    </Card>
                </div>
                <Card className="shadow-sm">
                    <CardHeader>
                        <CardTitle>Aylık Hesap Dökümü</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {cariData.aylar.map((month, index) => (
                             <div key={index} className="border rounded-lg p-4">
                                <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                                    <h3 className="font-bold text-lg">{month.name}</h3>
                                    <div className="flex gap-2">
                                        <Button variant="outline" size="sm" onClick={() => handleFullPayment(brands.find(b => b.id === selectedBrandId)!, month)} disabled={month.bakiye <= 0}>
                                           <DollarSign className="h-4 w-4 mr-2"/>
                                            Tamamını Öde
                                        </Button>
                                        <Button variant="outline" size="sm" onClick={() => handleOpenPaymentModal(brands.find(b => b.id === selectedBrandId)!, month)}>
                                            <PlusCircle className="h-4 w-4 mr-2"/>
                                            Ödeme Ekle
                                        </Button>
                                    </div>
                                </div>
                                <div className="mt-4 text-sm space-y-2">
                                     <div className="flex justify-between items-center p-2 rounded bg-red-50 text-red-800">
                                        <span>Aylık Hizmet Bedeli (Borç)</span>
                                        <span className="font-mono font-semibold">{formatCurrency(month.borc, cariData.currency)}</span>
                                    </div>
                                    {month.payments.map((payment, pIndex) => (
                                        <div key={pIndex} className="flex justify-between items-center p-2 rounded bg-green-50 text-green-800">
                                            <span>{payment.description} ({formatDate(payment.date)})</span>
                                            <span className="font-mono font-semibold">-{formatCurrency(payment.amount, cariData.currency)}</span>
                                        </div>
                                    ))}
                                    <hr className="my-1"/>
                                    <div className="flex justify-between items-center font-semibold p-2">
                                        <span>Ay Sonu Bakiyesi:</span>
                                        <span className={ month.bakiye > 0 ? 'text-primary' : '' }>{formatCurrency(month.bakiye, cariData.currency)}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
             </div>
        )}

       {/* Payment Modal */}
       <Dialog open={isPaymentModalOpen} onOpenChange={setIsPaymentModalOpen}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{paymentContext?.brand.name} için Ödeme Ekle</DialogTitle>
                    <DialogDescription>{paymentContext?.month.name} ayı için ödeme bilgisi girin.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handlePaymentFormSubmit}>
                    <div className="space-y-4 py-4">
                        <div>
                            <Label htmlFor="amount">Tutar</Label>
                            <Input id="amount" name="amount" type="number" required placeholder={formatCurrency(paymentContext?.month.fee ?? 0, paymentContext?.brand.currency ?? "TRY")} />
                        </div>
                        <div>
                            <Label htmlFor="description">Açıklama</Label>
                            <Input id="description" name="description" defaultValue="Kısmi Ödeme" required />
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button type="button" variant="secondary">İptal</Button>
                        </DialogClose>
                        <Button type="submit">Ödemeyi Kaydet</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    </div>
  );
}
