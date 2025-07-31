
"use client";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle, Zap, BrainCircuit, Paintbrush, Languages, FileText, History } from "lucide-react";

const suggestions = [
  {
    icon: Zap,
    title: "Yapay Zeka Destekli Hatırlatma Maili",
    description: "Geciken veya yaklaşan ödemeler için kişiselleştirilmiş ve etkili e-posta metinleri üretmek üzere yapay zekadan faydalanın.",
    category: "Yapay Zeka / Otomasyon"
  },
  {
    icon: BrainCircuit,
    title: "Akıllı Marka Kategorizasyonu",
    description: "Markaları, verdikleri hizmetlere veya diğer kriterlere göre otomatik olarak kategorize etmek için bir yapay zeka modeli kullanın.",
    category: "Yapay Zeka / Veri Yönetimi"
  },
  {
    icon: History,
    title: "Performans Tahminlemesi",
    description: "Geçmiş verileri ve bir yapay zeka modelini kullanarak gelecekteki gelir ve ödeme trendlerini tahmin edin.",
    category: "Yapay Zeka / Raporlama"
  },
  {
    icon: Paintbrush,
    title: "Karanlık Mod Desteği",
    description: "Düşük ışıklı ortamlarda daha iyi bir kullanıcı deneyimi için panele bir karanlık mod seçeneği ekleyin.",
    category: "Arayüz / Kullanıcı Deneyimi"
  },
  {
    icon: Languages,
    title: "Çoklu Dil Desteği (i18n)",
    description: "Arayüz için birden fazla dil desteği ekleyerek panelin kullanım alanını genişletin.",
    category: "Arayüz / Kullanıcı Deneyimi"
  },
  {
    icon: FileText,
    title: "Gelişmiş Veri Aktarımı",
    description: "Mevcut CSV'ye ek olarak verileri PDF veya Excel gibi farklı formatlarda dışa aktarma seçenekleri sunun.",
    category: "Raporlama"
  },
];

export default function SuggestionsPage() {
    return (
        <div className="flex flex-col gap-8">
            <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Geliştirme Önerileri</h1>
                <p className="text-gray-500 mt-1">Projenizi bir sonraki seviyeye taşıyacak potansiyel geliştirmeler.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {suggestions.map((suggestion, index) => (
                    <Card key={index} className="flex flex-col transition hover:shadow-lg">
                        <CardHeader>
                            <div className="flex items-start gap-4">
                                <div className="bg-primary/10 text-primary p-3 rounded-full">
                                    <suggestion.icon className="h-6 w-6" />
                                </div>
                                <div>
                                    <CardTitle className="text-base">{suggestion.title}</CardTitle>
                                    <CardDescription className="text-xs font-semibold uppercase text-primary mt-1">{suggestion.category}</CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <p className="text-sm text-muted-foreground">{suggestion.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
