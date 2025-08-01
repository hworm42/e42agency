
"use client";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type BrandOption = {
    value: string;
    label: string;
};

type HistoryPayment = {
    id: number;
    name: string;
    serviceName: string;
    fee: number;
    paid: number;
    currency: string;
    status: 'paid' | 'partial' | 'pending';
    date: string; // ISO date string for payment
};

type HistoryMonth = {
    name: string;
    payments: HistoryPayment[];
};

const allBrandsForSelection: BrandOption[] = [
    { value: "1", label: 'Teknoloji A.Ş.'},
    { value: "2", label: 'Modaevi.com'},
    { value: "3", label: 'Global Lojistik'},
    { value: "4", label: 'Lezzet Dünyası'},
]

const historyData: HistoryMonth[] = [
    {
        name: "Temmuz 2024",
        payments: [
            { id: 1, name: 'Teknoloji A.Ş.', serviceName: 'Google Ads Yönetimi', fee: 15000, paid: 10000, currency: 'TRY', status: 'partial', date: '2024-07-10T00:00:00Z' },
            { id: 2, name: 'Modaevi.com', serviceName: 'Sosyal Medya Yönetimi', fee: 22500, paid: 22500, currency: 'TRY', status: 'paid', date: '2024-07-01T00:00:00Z' },
        ]
    },
    {
        name: "Haziran 2024",
        payments: [
            { id: 1, name: 'Teknoloji A.Ş.', serviceName: 'Google Ads Yönetimi', fee: 15000, paid: 15000, currency: 'TRY', status: 'paid', date: '2024-06-05T00:00:00Z' },
            { id: 3, name: 'Global Lojistik', serviceName: 'SEO Danışmanlığı', fee: 3200, paid: 0, currency: 'USD', status: 'pending', date: '2024-06-15T00:00:00Z' },
            { id: 4, name: 'Lezzet Dünyası', serviceName: 'İçerik Pazarlaması', fee: 9800, paid: 9800, currency: 'TRY', status: 'paid', date: '2024-06-20T00:00:00Z' },
        ]
    }
];

const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('tr-TR', { style: 'currency', currency, minimumFractionDigits: 0 }).format(amount);
};

const getStatusBadge = (status: HistoryPayment['status']) => {
    switch (status) {
        case 'paid': return <Badge variant="default" className="bg-green-100 text-green-800 hover:bg-green-200">Ödendi</Badge>;
        case 'partial': return <Badge variant="default" className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">Kısmi Ödendi</Badge>;
        case 'pending': return <Badge variant="destructive">Ödenmedi</Badge>;
    }
};


export default function HistoryPage() {
    const [selectedBrandId, setSelectedBrandId] = useState<string | null>(null);

    const filteredHistory = useMemo(() => {
        if (!selectedBrandId || selectedBrandId === "all") {
            return historyData;
        }
        const selectedId = parseInt(selectedBrandId, 10);
        return historyData.map(month => ({
            ...month,
            payments: month.payments.filter(p => p.id === selectedId)
        })).filter(month => month.payments.length > 0);
    }, [selectedBrandId]);

    const handleExport = () => {
        if (filteredHistory.length === 0) return;

        let csvContent = "data:text/csv;charset=utf-8,";
        csvContent += ["Ay", "Marka Adı", "Hizmet", "Tutar", "Ödenen", "Durum", "Ödeme Tarihi"].join(",") + "\r\n";

        filteredHistory.forEach(month => {
            month.payments.forEach(payment => {
                const row = [
                    month.name,
                    `"${payment.name}"`,
                    `"${payment.serviceName}"`,
                    `"${formatCurrency(payment.fee, payment.currency)}"`,
                    `"${formatCurrency(payment.paid, payment.currency)}"`,
                    payment.status,
                    new Date(payment.date).toLocaleDateString('tr-TR')
                ].join(",");
                csvContent += row + "\r\n";
            });
        });
        
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `odeme_gecmisi_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
    
    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Geçmiş Kayıtlar</h1>
                    <p className="text-gray-500 mt-1">Tüm zamanlardaki ödeme geçmişini görüntüleyin ve dışa aktarın.</p>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
                    <div className="w-full sm:w-72">
                         <Select onValueChange={(value) => setSelectedBrandId(value === "all" ? null : value)} value={selectedBrandId || "all"}>
                            <SelectTrigger>
                                <SelectValue placeholder="Bir Marka Filtrele..." />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">Tüm Markalar</SelectItem>
                                {allBrandsForSelection.map(brand => (
                                    <SelectItem key={brand.value} value={brand.value}>{brand.label}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <Button onClick={handleExport} disabled={filteredHistory.length === 0}>
                        <Download className="mr-2 h-4 w-4" />
                        CSV Aktar
                    </Button>
                </div>
            </div>

            <div className="space-y-10">
                {filteredHistory.length === 0 ? (
                     <Card className="shadow-sm border text-center text-gray-500 p-12">
                        <div className="flex justify-center mb-4">
                            <Search className="w-12 h-12 text-gray-300" />
                        </div>
                        <h3 className="mt-2 text-lg font-medium text-gray-900">Kayıt Bulunamadı</h3>
                        <p className="mt-1 text-sm text-gray-500">Seçili kriterlere uygun geçmiş kayıt bulunamadı.</p>
                     </Card>
                ) : (
                    filteredHistory.map((month, index) => (
                         <Card key={index}>
                            <CardHeader>
                                <CardTitle>{month.name}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Marka Adı</TableHead>
                                            <TableHead>Hizmet</TableHead>
                                            <TableHead>Tutar</TableHead>
                                            <TableHead>Ödenen</TableHead>
                                            <TableHead>Durum</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {month.payments.map(payment => (
                                            <TableRow key={payment.id}>
                                                <TableCell className="font-bold">{payment.name}</TableCell>
                                                <TableCell className="text-muted-foreground">{payment.serviceName}</TableCell>
                                                <TableCell>{formatCurrency(payment.fee, payment.currency)}</TableCell>
                                                <TableCell className="text-green-600 font-semibold">{formatCurrency(payment.paid, payment.currency)}</TableCell>
                                                <TableCell>{getStatusBadge(payment.status)}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );
}
