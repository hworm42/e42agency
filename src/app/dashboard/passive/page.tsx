

"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { MoreVertical, Trash2, Edit } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";

type Brand = {
  id: number;
  name: string;
  serviceName: string;
  fee: number;
  currency: 'TRY' | 'USD' | 'EUR';
  color: string;
};

const pendingBrands: Brand[] = [
    { id: 5, name: 'İnşaat Projeleri', serviceName: 'Dijital Pazarlama', fee: 18000, currency: 'TRY', color: '#10b981' },
];

const lostBrands: Brand[] = [
     { id: 6, name: 'E-Ticaret Girişimi', serviceName: 'Performans Pazarlaması', fee: 4500, currency: 'USD', color: '#6366f1' },
];

const formatCurrency = (amount: number, currency: string) => {
  return new Intl.NumberFormat('tr-TR', { style: 'currency', currency, minimumFractionDigits: 0 }).format(amount);
};


export default function PassiveBrandsPage() {
    const router = useRouter();

  return (
    <div className="flex flex-col gap-6 sm:gap-8">
        <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Pasif Markalar</h1>
            <p className="text-gray-500">Çalışma durdurulmuş veya beklemede olan markalar.</p>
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
                {pendingBrands.map((brand) => (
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
                                         <DropdownMenuItem><Edit className="mr-2 h-4 w-4" />Düzenle</DropdownMenuItem>
                                         <DropdownMenuSeparator />
                                         <DropdownMenuLabel>Durumu Değiştir</DropdownMenuLabel>
                                         <DropdownMenuItem onClick={() => router.push('/dashboard/brands/active')}>Aktif</DropdownMenuItem>
                                         <DropdownMenuItem>Kaybedildi</DropdownMenuItem>
                                         <DropdownMenuSeparator />
                                         <DropdownMenuItem className="text-red-600"><Trash2 className="mr-2 h-4 w-4"/>Sil</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </CardHeader>
                        <CardContent>
                             <p className="text-2xl font-bold my-2">{formatCurrency(brand.fee, brand.currency)}</p>
                        </CardContent>
                    </Card>
                ))}
           </div>
        </TabsContent>
        <TabsContent value="lost" className="mt-6">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {lostBrands.map((brand) => (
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
                                         <DropdownMenuItem><Edit className="mr-2 h-4 w-4" />Düzenle</DropdownMenuItem>
                                         <DropdownMenuSeparator />
                                         <DropdownMenuLabel>Durumu Değiştir</DropdownMenuLabel>
                                         <DropdownMenuItem onClick={() => router.push('/dashboard/brands/active')}>Aktif</DropdownMenuItem>
                                         <DropdownMenuItem>Beklemede</DropdownMenuItem>
                                         <DropdownMenuSeparator />
                                         <DropdownMenuItem className="text-red-600"><Trash2 className="mr-2 h-4 w-4"/>Sil</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-2xl font-bold my-2">{formatCurrency(brand.fee, brand.currency)}</p>
                        </CardContent>
                    </Card>
                ))}
           </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

    

      