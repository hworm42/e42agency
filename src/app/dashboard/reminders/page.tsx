
"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

type BrandReminder = {
    id: number;
    name: string;
    cycleDay: number;
    color: string;
};

const overduePayments: BrandReminder[] = [
    { id: 3, name: 'Global Lojistik', cycleDay: 15, color: '#f97316' },
    { id: 4, name: 'Lezzet Dünyası', cycleDay: 20, color: '#84cc16' },
];

const upcomingPayments: BrandReminder[] = [
    { id: 1, name: 'Teknoloji A.Ş.', cycleDay: 5, color: '#3b82f6' },
];

export default function RemindersPage() {
    return (
        <div className="flex flex-col gap-8">
            <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Ödeme Hatırlatıcıları</h1>
                <p className="text-gray-500 mt-1">Geciken ve yaklaşan ödemeleri yönetin.</p>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        Geciken Ödemeler
                        <Badge variant="destructive">{overduePayments.length}</Badge>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableBody>
                            {overduePayments.length === 0 ? (
                                <TableRow><TableCell colSpan={4} className="text-center text-muted-foreground py-8">Gecikmiş ödeme bulunmuyor.</TableCell></TableRow>
                            ) : (
                                overduePayments.map(brand => (
                                    <TableRow key={brand.id}>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: brand.color }}></div>
                                                <span className="font-bold">{brand.name}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-muted-foreground">{`Her ayın ${brand.cycleDay}. günü`}</TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="outline" size="sm">Hatırlatma Gönder</Button>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        Yaklaşan Ödemeler (7 Gün)
                         <Badge>{upcomingPayments.length}</Badge>
                    </CardTitle>
                </CardHeader>
                 <CardContent>
                    <Table>
                        <TableBody>
                            {upcomingPayments.length === 0 ? (
                                <TableRow><TableCell colSpan={4} className="text-center text-muted-foreground py-8">Yaklaşan ödeme bulunmuyor.</TableCell></TableRow>
                            ) : (
                                upcomingPayments.map(brand => (
                                    <TableRow key={brand.id}>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: brand.color }}></div>
                                                <span className="font-bold">{brand.name}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-muted-foreground">{`Her ayın ${brand.cycleDay}. günü`}</TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="outline" size="sm">Hatırlatma Gönder</Button>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
