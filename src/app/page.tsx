"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/lib/supabase";

export default function LandingPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (!supabase) {
        throw new Error("Supabase 未配置，请检查环境变量");
      }

      const { error } = await supabase
        .from("pre_orders")
        .insert({ email });

      if (error) throw error;
      setSubmitted(true);
    } catch (err: any) {
      setError(err.message || "提交失败，请重试");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🛠️</span>
            <span className="font-bold text-xl">蓝领掌柜</span>
          </div>
          <Badge variant="secondary">Coming Soon</Badge>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            蓝领工人的专属 CRM
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            一个 App 搞定客户、预约、收款，告别 Excel 和记事本
          </p>

          {/* 核心卖点 */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">📱 一体化管理</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  客户、预约、收款全搞定，告别 Excel 和记事本
                </CardDescription>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">🎤 语音输入</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  语音输入订单，不用打字，在路上也能记
                </CardDescription>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">💰 超值定价</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  月费$9，比传统 CRM 便宜 10 倍，适合个体户
                </CardDescription>
              </CardContent>
            </Card>
          </div>

          {/* Pre-order 表单 */}
          <Card className="max-w-md mx-auto">
            <CardHeader>
              <CardTitle>抢先体验</CardTitle>
              <CardDescription>
                留下邮箱，上线第一时间通知你
              </CardDescription>
            </CardHeader>
            <CardContent>
              {submitted ? (
                <div className="text-center py-4 text-green-600">
                  ✓ 感谢！上线时会通知你
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <Input
                    type="email"
                    placeholder="你的邮箱"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? "提交中..." : "立即预约"}
                  </Button>
                  {error && <p className="text-red-500 text-sm">{error}</p>}
                </form>
              )}
            </CardContent>
          </Card>

          {/* 目标用户 */}
          <div className="mt-16 text-gray-500">
            <p className="mb-4">适合以下职业：</p>
            <div className="flex flex-wrap justify-center gap-2">
              {["水管工", "电工", "美发师", "装修工人", "维修师傅", "个体户"].map((job) => (
                <Badge key={job} variant="outline">
                  {job}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-gray-50 mt-16">
        <div className="container mx-auto px-4 py-8 text-center text-gray-500 text-sm">
          <p>© 2026 蓝领掌柜 - 为蓝领工人设计的超简 CRM</p>
        </div>
      </footer>
    </div>
  );
}
