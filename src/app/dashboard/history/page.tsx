
"use client";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download, Search, Check, ChevronsUpDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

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

const allBrandsForSelection = [
    { value: 1, label: 'Teknoloji A.Ş.'},
    { value: 2, label: 'Modaevi.com'},
    { value: 3, label: 'Global Lojistik'},
    { value: 4, label: 'Lezzet Dünyası'},
]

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
    const [selectedBrandIds, setSelectedBrandIds] = useState<number[]>([]);
    const [popoverOpen, setPopoverOpen] = useState(false);
    
    const filteredHistory = useMemo(() => {
        if (selectedBrandIds.length === 0) {
            return historyData;
        }
        return historyData.map(month => ({
            ...month,
            payments: month.payments.filter(p => selectedBrandIds.includes(p.id))
        })).filter(month => month.payments.length > 0);
    }, [selectedBrandIds]);

    const handleExport = () => {
        let csvContent = "data:text/csv;charset=utf-8,";
        csvContent += ["Ay", "Marka Adı", "Hizmet", "Tutar", "Durum"].join(",") + "\r\n";

        filteredHistory.forEach(month => {
            month.payments.forEach(payment => {
                const row = [
                    month.name,
                    `"${payment.name}"`,
                    `"${payment.serviceName}"`,
                    `"${formatCurrency(payment.fee, payment.currency)}"`,
                    payment.status
                ].join(",");
                csvContent += row + "\r\n";
            });
        });
        
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "odeme_gecmisi.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
    
    const toggleBrandSelection = (brandId: number) => {
        setSelectedBrandIds(prev => 
            prev.includes(brandId)
                ? prev.filter(id => id !== brandId)
                : [...prev, brandId]
        );
    }

    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Geçmiş Kayıtlar</h1>
                    <p className="text-gray-500">Tüm zamanlardaki ödeme geçmişini görüntüleyin ve dışa aktarın.</p>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
                    <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
                        <PopoverTrigger asChild>
                            <Button
                                variant="outline"
                                role="combobox"
                                aria-expanded={popoverOpen}
                                className="w-full sm:w-64 justify-between"
                            >
                                {selectedBrandIds.length > 0
                                    ? `${selectedBrandIds.length} marka seçildi`
                                    : "Marka Seç / Ara..."}
                                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-full sm:w-64 p-0">
                            <Command>
                                <CommandInput placeholder="Marka ara..." />
                                <CommandList>
                                <CommandEmpty>Marka bulunamadı.</CommandEmpty>
                                <CommandGroup>
                                    <ScrollArea className="h-48">
                                        {allBrandsForSelection.map((brand) => (
                                            <CommandItem
                                                key={brand.value}
                                                onSelect={(currentValue) => {
                                                  // This is needed to prevent the popover from closing on select.
                                                  // The actual selection logic is in the onClick handler.
                                                }}
                                                value={brand.label}
                                                className="cursor-pointer"
                                            >
                                                <div className="flex items-center w-full" onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleBrandSelection(brand.value) }}>
                                                <Check
                                                    className={cn(
                                                        "mr-2 h-4 w-4",
                                                        selectedBrandIds.includes(brand.value) ? "opacity-100" : "opacity-0"
                                                    )}
                                                />
                                                <span>{brand.label}</span>
                                                </div>
                                            </CommandItem>
                                        ))}
                                    </ScrollArea>
                                </CommandGroup>
                                </CommandList>
                            </Command>
                        </PopoverContent>
                    </Popover>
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
