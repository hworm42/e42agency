
"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PlusCircle, Search } from "lucide-react";

type Brand = {
  id: string;
  name: string;
};

const brands: Brand[] = [
  { id: '1', name: 'Teknoloji A.Ş.' },
  { id: '2', name: 'Modaevi.com' },
  { id: '3', name: 'Global Lojistik' },
  { id: '4', name: 'Lezzet Dünyası' },
];

const formatCurrency = (amount: number, currency: string) => {
  return new Intl.NumberFormat('tr-TR', { style: 'currency', currency, minimumFractionDigits: 0 }).format(amount);
};

const cariData = {
    totalBorc: 87500,
    totalAlacak: 32500,
    bakiye: 55000,
    currency: "TRY",
    aylar: [
        { name: "Temmuz 2024", borc: 15000, alacak: 15000, payments: [{ description: "Tam Ödeme", amount: 15000 }] },
        { name: "Haziran 2024", borc: 15000, alacak: 10000, payments: [{ description: "Kısmi Ödeme", amount: 10000 }] },
        { name: "Mayıs 2024", borc: 15000, alacak: 7500, payments: [{ description: "Kısmi Ödeme", amount: 7500 }] },
        { name: "Nisan 2024", borc: 15000, alacak: 0, payments: [] },
    ]
}


export default function CariPage() {
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Cari Hesap Takibi</h1>
            <p className="text-gray-500">Markaların ödeme geçmişini ve bakiye durumunu takip edin.</p>
        </div>
        <div className="w-full sm:w-72">
            <Select onValueChange={(value) => setSelectedBrand(value)}>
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

        {!selectedBrand ? (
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
                                <div className="flex justify-between items-center">
                                    <h3 className="font-bold">{month.name}</h3>
                                    <Button variant="outline" size="sm">
                                        <PlusCircle className="h-4 w-4 mr-2"/>
                                        Ödeme Ekle
                                    </Button>
                                </div>
                                <div className="mt-2 text-sm space-y-2">
                                     <div className="flex justify-between items-center p-2 rounded bg-red-50 text-red-800">
                                        <span>Aylık Hizmet Bedeli (Borç)</span>
                                        <span className="font-mono font-semibold">{formatCurrency(month.borc, cariData.currency)}</span>
                                    </div>
                                    {month.payments.map((payment, pIndex) => (
                                        <div key={pIndex} className="flex justify-between items-center p-2 rounded bg-green-50 text-green-800">
                                            <span>{payment.description}</span>
                                            <span className="font-mono font-semibold">-{formatCurrency(payment.amount, cariData.currency)}</span>
                                        </div>
                                    ))}
                                    <hr className="my-1"/>
                                    <div className="flex justify-between items-center font-semibold p-2">
                                        <span>Ay Sonu Bakiyesi:</span>
                                        <span className={ (month.borc - month.alacak) > 0 ? 'text-primary' : '' }>{formatCurrency(month.borc - month.alacak, cariData.currency)}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
             </div>
        )}

    </div>
  );
}
