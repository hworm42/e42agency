
"use client";
import { useState, useMemo, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download, Search, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

type BrandOption = {
    value: number;
    label: string;
};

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

const allBrandsForSelection: BrandOption[] = [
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
    const inputRef = useRef<HTMLInputElement>(null);
    const [open, setOpen] = useState(false);
    const [selectedBrands, setSelectedBrands] = useState<BrandOption[]>([]);
    const [inputValue, setInputValue] = useState("");

    const handleUnselect = useCallback((brand: BrandOption) => {
        setSelectedBrands(prev => prev.filter(s => s.value !== brand.value));
    }, []);

    const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
        const input = inputRef.current;
        if (input) {
            if (e.key === "Delete" || e.key === "Backspace") {
                if (input.value === "") {
                    setSelectedBrands(prev => {
                        const newSelected = [...prev];
                        newSelected.pop();
                        return newSelected;
                    });
                }
            }
            if (e.key === "Escape") {
                input.blur();
            }
        }
    }, []);
    
    const selectables = allBrandsForSelection.filter(brand => !selectedBrands.some(s => s.value === brand.value));

    const filteredHistory = useMemo(() => {
        if (selectedBrands.length === 0) {
            return historyData;
        }
        const selectedIds = selectedBrands.map(b => b.value);
        return historyData.map(month => ({
            ...month,
            payments: month.payments.filter(p => selectedIds.includes(p.id))
        })).filter(month => month.payments.length > 0);
    }, [selectedBrands]);

    const handleExport = () => {
        if (filteredHistory.length === 0) return;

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
                    <p className="text-gray-500">Tüm zamanlardaki ödeme geçmişini görüntüleyin ve dışa aktarın.</p>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
                     <Command onKeyDown={handleKeyDown} className="overflow-visible bg-transparent">
                        <div className="group border border-input px-3 py-2 text-sm ring-offset-background rounded-md focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2">
                             <div className="flex gap-1 flex-wrap">
                                {selectedBrands.map((brand) => (
                                    <Badge key={brand.value} variant="secondary">
                                        {brand.label}
                                        <button
                                            className="ml-1 ring-offset-background rounded-full outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                                            onKeyDown={(e) => { if (e.key === "Enter") handleUnselect(brand);}}
                                            onMouseDown={(e) => { e.preventDefault(); e.stopPropagation();}}
                                            onClick={() => handleUnselect(brand)}
                                        >
                                            <X className="h-3 w-3 text-muted-foreground hover:text-foreground" />
                                        </button>
                                    </Badge>
                                ))}
                                <CommandInput
                                    ref={inputRef}
                                    value={inputValue}
                                    onValueChange={setInputValue}
                                    onBlur={() => setOpen(false)}
                                    onFocus={() => setOpen(true)}
                                    placeholder="Filtrelemek için marka seçin..."
                                    className="ml-2 bg-transparent outline-none placeholder:text-muted-foreground flex-1 p-0 border-0 h-auto focus-visible:ring-0"
                                />
                            </div>
                        </div>
                        <div className="relative mt-2">
                            {open && selectables.length > 0 ? (
                                <div className="absolute w-full z-10 top-0 rounded-md border bg-popover text-popover-foreground shadow-md outline-none animate-in">
                                    <CommandList>
                                        <CommandEmpty>Marka bulunamadı.</CommandEmpty>
                                        <CommandGroup>
                                            <ScrollArea className="h-48">
                                                {selectables.map((brand) => (
                                                    <CommandItem
                                                        key={brand.value}
                                                        onMouseDown={(e) => {
                                                            e.preventDefault();
                                                            e.stopPropagation();
                                                        }}
                                                        onSelect={(currentValue) => {
                                                            setInputValue("");
                                                            setSelectedBrands(prev => {
                                                                const brandToAdd = allBrandsForSelection.find(b => b.label.toLowerCase() === currentValue);
                                                                if(brandToAdd && !prev.some(b => b.value === brandToAdd.value)) {
                                                                    return [...prev, brandToAdd];
                                                                }
                                                                return prev;
                                                            });
                                                        }}
                                                        className={"cursor-pointer"}
                                                    >
                                                        {brand.label}
                                                    </CommandItem>
                                                ))}
                                            </ScrollArea>
                                        </CommandGroup>
                                    </CommandList>
                                </div>
                            ) : null}
                        </div>
                    </Command>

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
