import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts"
import {
  LayoutDashboardIcon,
  PackageIcon,
  SettingsIcon,
  ShoppingCartIcon,
  TrendingDownIcon,
  TrendingUpIcon,
  TruckIcon,
  UsersIcon,
  WalletIcon,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { TooltipProvider } from "@/components/ui/tooltip"

const nav = [
  {
    label: "업무",
    items: [
      { title: "대시보드", icon: LayoutDashboardIcon, active: true },
      { title: "주문 관리", icon: ShoppingCartIcon },
      { title: "재고 관리", icon: PackageIcon },
      { title: "물류 / 배송", icon: TruckIcon },
    ],
  },
  {
    label: "경영",
    items: [
      { title: "회계 / 정산", icon: WalletIcon },
      { title: "거래처", icon: UsersIcon },
      { title: "설정", icon: SettingsIcon },
    ],
  },
]

const kpis = [
  { title: "이번 달 매출", value: "₩1억 2,840만", delta: "+12.4%", up: true, note: "전월 대비" },
  { title: "신규 주문", value: "1,284건", delta: "+8.1%", up: true, note: "전월 대비" },
  { title: "미수금", value: "₩2,310만", delta: "-3.2%", up: false, note: "전월 대비" },
  { title: "재고 부족 품목", value: "17개", delta: "+4", up: false, note: "어제 대비" },
]

const monthly = [
  { month: "6월", sales: 8400, purchase: 5200 },
  { month: "7월", sales: 9100, purchase: 5800 },
  { month: "8월", sales: 8700, purchase: 5400 },
  { month: "9월", sales: 10200, purchase: 6100 },
  { month: "10월", sales: 11400, purchase: 6700 },
  { month: "11월", sales: 12840, purchase: 7300 },
]

const weekly = [
  { day: "월", orders: 182 },
  { day: "화", orders: 214 },
  { day: "수", orders: 197 },
  { day: "목", orders: 236 },
  { day: "금", orders: 251 },
  { day: "토", orders: 128 },
  { day: "일", orders: 76 },
]

const salesConfig = {
  sales: { label: "매출", color: "var(--chart-1)" },
  purchase: { label: "매입", color: "var(--chart-3)" },
} satisfies ChartConfig

const orderConfig = {
  orders: { label: "주문", color: "var(--chart-1)" },
} satisfies ChartConfig

type Status = "출고 완료" | "배송 중" | "결제 대기" | "취소"

const statusVariant: Record<Status, "default" | "secondary" | "outline" | "destructive"> = {
  "출고 완료": "default",
  "배송 중": "secondary",
  "결제 대기": "outline",
  취소: "destructive",
}

const orders: { id: string; customer: string; item: string; amount: string; status: Status }[] = [
  { id: "SO-20261127-001", customer: "(주)한빛전자", item: "산업용 센서 모듈 x 200", amount: "₩4,800,000", status: "출고 완료" },
  { id: "SO-20261127-002", customer: "대성물산", item: "알루미늄 프레임 x 80", amount: "₩2,160,000", status: "배송 중" },
  { id: "SO-20261126-017", customer: "미래테크", item: "제어 보드 x 150", amount: "₩6,375,000", status: "결제 대기" },
  { id: "SO-20261126-012", customer: "(주)에이원로직스", item: "포장 박스 x 1,000", amount: "₩980,000", status: "출고 완료" },
  { id: "SO-20261125-029", customer: "세진산업", item: "베어링 세트 x 60", amount: "₩1,320,000", status: "취소" },
]

const stock = [
  { name: "산업용 센서 모듈", qty: 120, max: 600 },
  { name: "알루미늄 프레임", qty: 310, max: 500 },
  { name: "제어 보드", qty: 45, max: 400 },
  { name: "포장 박스", qty: 2200, max: 3000 },
]

export function App() {
  return (
    <TooltipProvider>
      <SidebarProvider>
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-2 px-2 py-1.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <LayoutDashboardIcon />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold">Mini ERP</span>
                <span className="text-xs text-muted-foreground">목업 데모</span>
              </div>
            </div>
          </SidebarHeader>
          <SidebarContent>
            {nav.map((group) => (
              <SidebarGroup key={group.label}>
                <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {group.items.map((item) => (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton isActive={item.active}>
                          <item.icon />
                          <span>{item.title}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            ))}
          </SidebarContent>
          <SidebarFooter>
            <div className="flex items-center gap-2 px-2 py-1.5">
              <Avatar>
                <AvatarFallback>김</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="text-sm font-medium">김담당</span>
                <span className="text-xs text-muted-foreground">운영팀</span>
              </div>
            </div>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset>
          <header className="flex h-14 items-center gap-2 border-b px-4">
            <SidebarTrigger />
            <Separator orientation="vertical" className="h-4" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbPage>대시보드</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </header>

          <main className="flex flex-col gap-4 p-4 md:p-6">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {kpis.map((k) => (
                <Card key={k.title}>
                  <CardHeader>
                    <CardDescription>{k.title}</CardDescription>
                    <CardTitle className="text-2xl">{k.value}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Badge variant={k.up ? "secondary" : "outline"}>
                        {k.up ? (
                          <TrendingUpIcon data-icon="inline-start" />
                        ) : (
                          <TrendingDownIcon data-icon="inline-start" />
                        )}
                        {k.delta}
                      </Badge>
                      {k.note}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>월별 매출 / 매입</CardTitle>
                  <CardDescription>최근 6개월 (단위: 만원)</CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={salesConfig} className="h-64 w-full">
                    <AreaChart data={monthly} margin={{ left: 4, right: 4 }}>
                      <CartesianGrid vertical={false} />
                      <XAxis dataKey="month" tickLine={false} axisLine={false} />
                      <YAxis tickLine={false} axisLine={false} width={44} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Area
                        isAnimationActive={false}
                        dataKey="purchase"
                        type="monotone"
                        fill="var(--color-purchase)"
                        fillOpacity={0.15}
                        stroke="var(--color-purchase)"
                      />
                      <Area
                        isAnimationActive={false}
                        dataKey="sales"
                        type="monotone"
                        fill="var(--color-sales)"
                        fillOpacity={0.25}
                        stroke="var(--color-sales)"
                      />
                    </AreaChart>
                  </ChartContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>요일별 주문</CardTitle>
                  <CardDescription>이번 주 주문 건수</CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={orderConfig} className="h-64 w-full">
                    <BarChart data={weekly}>
                      <CartesianGrid vertical={false} />
                      <XAxis dataKey="day" tickLine={false} axisLine={false} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar isAnimationActive={false} dataKey="orders" fill="var(--color-orders)" radius={4} />
                    </BarChart>
                  </ChartContainer>
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>최근 주문</CardTitle>
                  <CardDescription>오늘 접수된 주문 현황</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>주문번호</TableHead>
                        <TableHead>거래처</TableHead>
                        <TableHead className="hidden md:table-cell">품목</TableHead>
                        <TableHead className="text-right">금액</TableHead>
                        <TableHead>상태</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {orders.map((o) => (
                        <TableRow key={o.id}>
                          <TableCell className="font-mono text-xs">{o.id}</TableCell>
                          <TableCell>{o.customer}</TableCell>
                          <TableCell className="hidden md:table-cell">{o.item}</TableCell>
                          <TableCell className="text-right">{o.amount}</TableCell>
                          <TableCell>
                            <Badge variant={statusVariant[o.status]}>{o.status}</Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>재고 현황</CardTitle>
                  <CardDescription>주요 품목 재고율</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  {stock.map((s) => {
                    const pct = Math.round((s.qty / s.max) * 100)
                    return (
                      <div key={s.name} className="flex flex-col gap-1.5">
                        <div className="flex items-center justify-between text-sm">
                          <span>{s.name}</span>
                          <span className="flex items-center gap-2 text-muted-foreground">
                            {s.qty.toLocaleString()} / {s.max.toLocaleString()}
                            {pct < 30 && <Badge variant="destructive">부족</Badge>}
                          </span>
                        </div>
                        <Progress value={pct} />
                      </div>
                    )
                  })}
                </CardContent>
              </Card>
            </div>
          </main>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  )
}

export default App
