
"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

type HistoryPayment = {
    id: number;
    name: string;
    serviceName: string;
    fee: number;
    currency: string;
    status: 'paid' | 'partial' | 'pending';
};

type HistoryMonth = {
    name: string;
    payments: HistoryPayment[];
};

const historyData: HistoryMonth[] = [
    {
        name: "Temmuz 2024",
        payments: [
            { id: 1, name: 'Teknoloji A.Ş.', serviceName: 'Google Ads Yönetimi', fee: 15000, currency: 'TRY', status: 'partial' },
            { id: 2, name: 'Modaevi.com', serviceName: 'Sosyal Medya Yönetimi', fee: 22500, currency: 'TRY', status: 'paid' },
        ]
    },
    {
        name: "Haziran 2024",
        payments: [
            { id: 1, name: 'Teknoloji A.Ş.', serviceName: 'Google Ads Yönetimi', fee: 15000, currency: 'TRY', status: 'paid' },
            { id: 3, name: 'Global Lojistik', serviceName: 'SEO Danışmanlığı', fee: 3200, currency: 'USD', status: 'pending' },
            { id: 4, name: 'Lezzet Dünyası', serviceName: 'İçerik Pazarlaması', fee: 9800, currency: 'TRY', status: 'paid' },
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
    const [searchTerm, setSearchTerm] = useState("");
    
    const filteredHistory = historyData.map(month => ({
        ...month,
        payments: month.payments.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
    })).filter(month => month.payments.length > 0);

    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Geçmiş Kayıtlar</h1>
                    <p className="text-gray-500">Tüm zamanlardaki ödeme geçmişini görüntüleyin ve dışa aktarın.</p>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
                    <div className="relative w-full sm:w-64">
                         <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input 
                            placeholder="Marka ara..." 
                            className="pl-9"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <Button>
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
                        <p className="mt-1 text-sm text-gray-500">Arama kriterlerinize uygun geçmiş kayıt bulunamadı.</p>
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
                                            <TableHead>Durum</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {month.payments.map(payment => (
                                            <TableRow key={payment.id}>
                                                <TableCell className="font-bold">{payment.name}</TableCell>
                                                <TableCell className="text-muted-foreground">{payment.serviceName}</TableCell>
                                                <TableCell>{formatCurrency(payment.fee, payment.currency)}</TableCell>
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
