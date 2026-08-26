import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  CreditCard,
  CheckCircle2,
  Sparkles,
  Download,
  Plus,
  ArrowUpRight,
  ShieldCheck,
  Building,
  AlertCircle,
  FileText,
} from "lucide-react";

import { SectionCard } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/settings/billing")({
  head: () => ({
    meta: [
      { title: "Billing & Subscription — Creativa Settings" },
      {
        name: "description",
        content: "Manage your subscription plan, payment methods, and invoice history.",
      },
    ],
  }),
  component: BillingSettingsPage,
});

interface Invoice {
  id: string;
  date: string;
  amount: string;
  status: "Paid" | "Pending" | "Failed";
  pdfUrl: string;
}

interface PaymentMethod {
  id: string;
  brand: string;
  last4: string;
  expMonth: number;
  expYear: number;
  isDefault: boolean;
}

export function BillingSettingsPage() {
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("yearly");

  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    {
      id: "pm_1",
      brand: "Visa",
      last4: "4242",
      expMonth: 12,
      expYear: 2028,
      isDefault: true,
    },
    {
      id: "pm_2",
      brand: "Mastercard",
      last4: "8888",
      expMonth: 8,
      expYear: 2027,
      isDefault: false,
    },
  ]);

  const invoices: Invoice[] = [
    {
      id: "INV-2026-007",
      date: "Jul 01, 2026",
      amount: "$49.00",
      status: "Paid",
      pdfUrl: "#",
    },
    {
      id: "INV-2026-006",
      date: "Jun 01, 2026",
      amount: "$49.00",
      status: "Paid",
      pdfUrl: "#",
    },
    {
      id: "INV-2026-005",
      date: "May 01, 2026",
      amount: "$49.00",
      status: "Paid",
      pdfUrl: "#",
    },
  ];

  const handleSetDefaultPM = (id: string) => {
    setPaymentMethods(
      paymentMethods.map((pm) => ({
        ...pm,
        isDefault: pm.id === id,
      }))
    );
  };

  const handleRemovePM = (id: string) => {
    if (paymentMethods.length <= 1) {
      alert("You must keep at least one payment method on file.");
      return;
    }
    setPaymentMethods(paymentMethods.filter((pm) => pm.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Overview & Current Plan Card */}
      <SectionCard>
        <div className="flex flex-col justify-between gap-4 border-b pb-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display text-lg font-semibold tracking-tight">
                  Pro Workspace Plan
                </h2>
                <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  Active
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                Your plan renews automatically on <strong>August 1, 2026</strong>.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              Cancel Plan
            </Button>
            <Button size="sm" onClick={() => setIsUpgradeModalOpen(true)}>
              Upgrade Plan
            </Button>
          </div>
        </div>

        {/* Usage Progress Metrics */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border bg-muted/30 p-4 space-y-2">
            <div className="flex justify-between text-xs font-medium">
              <span className="text-muted-foreground">Team Seats</span>
              <span>8 / 10 used</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full bg-brand rounded-full" style={{ width: "80%" }} />
            </div>
            <p className="text-[11px] text-muted-foreground">2 additional seats available</p>
          </div>

          <div className="rounded-xl border bg-muted/30 p-4 space-y-2">
            <div className="flex justify-between text-xs font-medium">
              <span className="text-muted-foreground">API Requests</span>
              <span>142.8k / 500k</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full bg-brand rounded-full" style={{ width: "28%" }} />
            </div>
            <p className="text-[11px] text-muted-foreground">Resets in 3 days</p>
          </div>

          <div className="rounded-xl border bg-muted/30 p-4 space-y-2">
            <div className="flex justify-between text-xs font-medium">
              <span className="text-muted-foreground">Asset Storage</span>
              <span>48.2 GB / 100 GB</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full bg-brand rounded-full" style={{ width: "48%" }} />
            </div>
            <p className="text-[11px] text-muted-foreground">51.8 GB remaining</p>
          </div>
        </div>
      </SectionCard>

      {/* Payment Methods */}
      <SectionCard>
        <div className="flex flex-col justify-between gap-4 border-b pb-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
              <CreditCard className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold tracking-tight">
                Payment Methods
              </h2>
              <p className="text-xs text-muted-foreground">
                Manage your payment cards and billing info.
              </p>
            </div>
          </div>
          <Button size="sm" variant="outline">
            <Plus className="mr-1.5 h-3.5 w-3.5" /> Add Payment Method
          </Button>
        </div>

        <div className="mt-4 space-y-3">
          {paymentMethods.map((pm) => (
            <div
              key={pm.id}
              className="flex flex-col justify-between gap-4 rounded-xl border bg-card p-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-12 items-center justify-center rounded-md border bg-muted/50 font-mono text-xs font-bold">
                  {pm.brand}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold">•••• •••• •••• {pm.last4}</span>
                    {pm.isDefault && (
                      <Badge variant="secondary" className="text-[10px]">
                        Default
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Expires {pm.expMonth.toString().padStart(2, "0")}/{pm.expYear}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {!pm.isDefault && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-xs"
                    onClick={() => handleSetDefaultPM(pm.id)}
                  >
                    Make Default
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-xs text-destructive hover:bg-destructive/10"
                  onClick={() => handleRemovePM(pm.id)}
                >
                  Remove
                </Button>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Invoice History */}
      <SectionCard>
        <div className="flex items-center justify-between border-b pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold tracking-tight">
                Invoice History
              </h2>
              <p className="text-xs text-muted-foreground">
                Download past billing receipts and statements.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b text-muted-foreground">
                <th className="pb-3 font-medium">Invoice ID</th>
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 font-medium">Amount</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 text-right font-medium">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-muted/30">
                  <td className="py-3 font-mono font-medium">{inv.id}</td>
                  <td className="py-3 text-muted-foreground">{inv.date}</td>
                  <td className="py-3 font-medium">{inv.amount}</td>
                  <td className="py-3">
                    <Badge
                      variant="secondary"
                      className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px]"
                    >
                      {inv.status}
                    </Badge>
                  </td>
                  <td className="py-3 text-right">
                    <a
                      href={inv.pdfUrl}
                      className="inline-flex items-center gap-1 font-medium text-brand hover:underline"
                    >
                      <Download className="h-3.5 w-3.5" /> PDF
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* UPGRADE PLAN MODAL */}
      {isUpgradeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-2xl rounded-xl border bg-card p-6 shadow-xl space-y-6">
            <div className="flex justify-between items-center border-b pb-4">
              <div>
                <h3 className="font-display text-lg font-semibold">Change Subscription Plan</h3>
                <p className="text-xs text-muted-foreground">
                  Choose the plan that best fits your workflow requirements.
                </p>
              </div>
              <div className="flex items-center rounded-lg border bg-muted p-1 text-xs">
                <button
                  className={`px-3 py-1 rounded-md font-medium transition-all ${
                    billingCycle === "monthly" ? "bg-card shadow-sm text-foreground" : "text-muted-foreground"
                  }`}
                  onClick={() => setBillingCycle("monthly")}
                >
                  Monthly
                </button>
                <button
                  className={`px-3 py-1 rounded-md font-medium transition-all ${
                    billingCycle === "yearly" ? "bg-card shadow-sm text-foreground" : "text-muted-foreground"
                  }`}
                  onClick={() => setBillingCycle("yearly")}
                >
                  Yearly <span className="text-[10px] text-emerald-500 font-semibold">(Save 20%)</span>
                </button>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {/* Pro Plan */}
              <div className="rounded-xl border-2 border-brand bg-brand/5 p-4 space-y-3 relative">
                <Badge className="absolute top-3 right-3 bg-brand text-brand-foreground text-[10px]">
                  Current Plan
                </Badge>
                <h4 className="font-semibold text-base">Pro Plan</h4>
                <div className="text-2xl font-bold">
                  {billingCycle === "yearly" ? "$49" : "$59"}
                  <span className="text-xs font-normal text-muted-foreground"> / month</span>
                </div>
                <ul className="space-y-2 text-xs text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-brand" /> Up to 10 Team Seats
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-brand" /> 500k API Requests/mo
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-brand" /> 100 GB Asset Storage
                  </li>
                </ul>
              </div>

              {/* Enterprise Plan */}
              <div className="rounded-xl border p-4 space-y-3">
                <h4 className="font-semibold text-base">Enterprise</h4>
                <div className="text-2xl font-bold">
                  {billingCycle === "yearly" ? "$199" : "$239"}
                  <span className="text-xs font-normal text-muted-foreground"> / month</span>
                </div>
                <ul className="space-y-2 text-xs text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" /> Unlimited Team Seats
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" /> Dedicated API Quota
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" /> 1 TB Asset Storage
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" /> 24/7 Priority Support
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t">
              <Button variant="outline" size="sm" onClick={() => setIsUpgradeModalOpen(false)}>
                Cancel
              </Button>
              <Button size="sm" onClick={() => setIsUpgradeModalOpen(false)}>
                Confirm Upgrade Plan
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}