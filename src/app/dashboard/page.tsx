import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { DollarSign, Users, CreditCard, Activity, Clock } from "lucide-react"
import { Overview } from "@/components/overview"

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Ajansın genel finansal durumuna hoş geldiniz.</p>
      </div>
      <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="shadow-sm border">
          <CardHeader className="p-5">
            <CardTitle className="text-sm text-gray-500 font-medium">Potansiyel Ciro</CardTitle>
          </CardHeader>
          <CardContent className="p-5 pt-0">
            <div className="text-2xl sm:text-3xl font-bold">₺125.400</div>
          </CardContent>
        </Card>
        <Card className="shadow-sm border">
          <CardHeader className="p-5">
            <CardTitle className="text-sm text-gray-500 font-medium">Tahsil Edilen Tutar</CardTitle>
          </CardHeader>
          <CardContent className="p-5 pt-0">
            <div className="text-2xl sm:text-3xl font-bold text-green-600">₺37.500</div>
          </CardContent>
        </Card>
        <Card className="shadow-sm border">
          <CardHeader className="p-5">
            <CardTitle className="text-sm text-gray-500 font-medium">Geciken Ödeme</CardTitle>
          </CardHeader>
          <CardContent className="p-5 pt-0">
            <div className="text-2xl sm:text-3xl font-bold text-primary">2</div>
          </CardContent>
        </Card>
        <Card className="shadow-sm border">
          <CardHeader className="p-5">
            <CardTitle className="text-sm text-gray-500 font-medium">Yaklaşan Ödeme</CardTitle>
          </CardHeader>
          <CardContent className="p-5 pt-0">
            <div className="text-2xl sm:text-3xl font-bold text-blue-600">1</div>
          </CardContent>
        </Card>
      </div>
       <Card className="shadow-sm border">
        <CardHeader className="p-4 sm:p-6">
          <CardTitle className="font-bold text-gray-800">Bu Ayki Ödeme Akışı</CardTitle>
           <div className="text-sm text-muted-foreground">
            <div className="flex flex-wrap items-center gap-4 text-xs mt-4">
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-primary"></div>Geciken</div>
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-blue-500"></div>Beklenen</div>
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-green-500"></div>Ödenen</div>
            </div>
           </div>
        </CardHeader>
        <CardContent className="p-4 sm:p-6 pt-0">
          <Overview />
        </CardContent>
      </Card>
    </div>
  )
}
