"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/lib/supabase";

interface Order {
  id: string;
  title: string;
  description: string | null;
  amount: number | null;
  status: string;
  voice_note: string | null;
  customer_id: string | null;
  customers?: { name: string } | null;
  created_at: string;
}

interface Customer {
  id: string;
  name: string;
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [recording, setRecording] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    amount: "",
    customer_id: "",
    voice_note: "",
  });

  useEffect(() => {
    fetchOrders();
    fetchCustomers();
  }, []);

  const fetchOrders = async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("orders")
      .select("*, customers(name)")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setOrders(data);
    }
    setLoading(false);
  };

  const fetchCustomers = async () => {
    if (!supabase) return;

    const { data } = await supabase.from("customers").select("id, name");
    if (data) {
      setCustomers(data);
    }
  };

  const startVoiceRecording = () => {
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
      alert("您的浏览器不支持语音输入，请使用 Chrome 或 Edge");
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = "zh-CN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setRecording(true);
    recognition.onend = () => setRecording(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setFormData({ ...formData, description: formData.description + " " + transcript });
    };

    recognition.start();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;

    const { error } = await supabase.from("orders").insert({
      title: formData.title,
      description: formData.description || null,
      amount: formData.amount ? parseFloat(formData.amount) : null,
      customer_id: formData.customer_id || null,
      voice_note: formData.voice_note || null,
    });
    if (!error) {
      setFormData({ title: "", description: "", amount: "", customer_id: "", voice_note: "" });
      setOpen(false);
      fetchOrders();
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      pending: "default",
      paid: "secondary",
      cancelled: "destructive",
    };
    const labels: Record<string, string> = {
      pending: "待付款",
      paid: "已收款",
      cancelled: "已取消",
    };
    return <Badge variant={variants[status] || "outline"}>{labels[status] || status}</Badge>;
  };

  if (!supabase) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="py-8 text-center text-red-500">
            ⚠️ Supabase 未配置，请设置环境变量
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">订单管理</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>+ 创建订单</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>创建新订单</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium">订单标题 *</label>
                <Input
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder="例如：厨房水管维修"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">客户</label>
                <Select
                  value={formData.customer_id}
                  onValueChange={(value) =>
                    setFormData({ ...formData, customer_id: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="选择客户（可选）" />
                  </SelectTrigger>
                  <SelectContent>
                    {customers.map((c) => (
                      <SelectItem key={c.id} value={c.id}>
                        {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium">描述</label>
                <div className="flex gap-2">
                  <Input
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    placeholder="工作内容描述"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={startVoiceRecording}
                    disabled={recording}
                  >
                    {recording ? "🎤 录音中..." : "🎤 语音输入"}
                  </Button>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">金额（元）</label>
                <Input
                  type="number"
                  step="0.01"
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData({ ...formData, amount: e.target.value })
                  }
                  placeholder="0.00"
                />
              </div>
              <Button type="submit" className="w-full">保存订单</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <p>加载中...</p>
      ) : orders.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-gray-500">
            暂无订单，点击右上角创建
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Card key={order.id}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{order.title}</CardTitle>
                  <div className="flex items-center gap-2">
                    {getStatusBadge(order.status)}
                    {order.amount && (
                      <Badge variant="outline">¥{order.amount.toFixed(2)}</Badge>
                    )}
                  </div>
                </div>
                {order.customers && (
                  <CardDescription>👤 {order.customers.name}</CardDescription>
                )}
              </CardHeader>
              <CardContent>
                <div className="text-sm text-gray-600">
                  {order.description && <p className="mb-2">📝 {order.description}</p>}
                  <p className="text-xs text-gray-400">
                    创建于 {new Date(order.created_at).toLocaleString("zh-CN")}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
