"use client";

import { useState } from "react";
import { OrderStatus } from "@/types/order";
import { Input } from "@/components/ui/input";

const VALID_TRANSITIONS: Partial<Record<OrderStatus, OrderStatus[]>> = {
  processing: ["shipped", "cancelled"],
  shipped: ["delivered"],
};

const statusLabels: Record<OrderStatus, string> = {
  processing: "Processing",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

type Step = "idle" | "select" | "tracking" | "confirm";

export function StatusChanger({
  currentStatus,
  onStatusChange,
}: {
  currentStatus: OrderStatus;
  onStatusChange: (status: OrderStatus, trackingNumber?: string) => void;
}) {
  const [step, setStep] = useState<Step>("idle");
  const [targetStatus, setTargetStatus] = useState<OrderStatus | null>(null);
  const [trackingNumber, setTrackingNumber] = useState("");

  const availableTransitions = VALID_TRANSITIONS[currentStatus];

  if (!availableTransitions || availableTransitions.length === 0) {
    return null;
  }

  function handleSelectStatus(status: OrderStatus) {
    setTargetStatus(status);
    if (status === "shipped") {
      setStep("tracking");
    } else {
      setStep("confirm");
    }
  }

  function handleConfirm() {
    if (targetStatus) {
      onStatusChange(targetStatus, targetStatus === "shipped" ? trackingNumber : undefined);
    }
    reset();
  }

  function reset() {
    setStep("idle");
    setTargetStatus(null);
    setTrackingNumber("");
  }

  return (
    <div className="space-y-3">
      {step === "idle" && (
        <button
          onClick={() => setStep("select")}
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
        >
          Change Status
        </button>
      )}

      {step === "select" && (
        <div className="space-y-2">
          <p className="text-sm font-medium">Select new status:</p>
          <div className="flex gap-2">
            {availableTransitions.map((status) => (
              <button
                key={status}
                onClick={() => handleSelectStatus(status)}
                className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                  status === "cancelled"
                    ? "bg-red-100 text-red-800 hover:bg-red-200"
                    : "bg-blue-100 text-blue-800 hover:bg-blue-200"
                }`}
              >
                {statusLabels[status]}
              </button>
            ))}
            <button
              onClick={reset}
              className="rounded-md px-4 py-2 text-sm text-muted-foreground hover:bg-muted transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {step === "tracking" && (
        <div className="space-y-2">
          <p className="text-sm font-medium">Enter tracking number:</p>
          <div className="flex gap-2">
            <Input
              value={trackingNumber}
              onChange={(e) => setTrackingNumber(e.target.value)}
              placeholder="e.g. 1Z999AA10123456784"
              className="max-w-xs"
            />
            <button
              onClick={() => {
                if (trackingNumber.trim()) setStep("confirm");
              }}
              disabled={!trackingNumber.trim()}
              className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
            <button
              onClick={reset}
              className="rounded-md px-4 py-2 text-sm text-muted-foreground hover:bg-muted transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {step === "confirm" && targetStatus && (
        <div className="rounded-md border border-amber-200 bg-amber-50 p-4 space-y-3">
          <p className="text-sm font-medium text-amber-900">
            Are you sure you want to change the status from{" "}
            <span className="font-semibold">{statusLabels[currentStatus]}</span> to{" "}
            <span className="font-semibold">{statusLabels[targetStatus]}</span>?
          </p>
          {targetStatus === "shipped" && (
            <p className="text-sm text-amber-800">
              Tracking number: <span className="font-mono font-semibold">{trackingNumber}</span>
            </p>
          )}
          {targetStatus === "cancelled" && (
            <p className="text-sm text-amber-800">This action cannot be undone.</p>
          )}
          <div className="flex gap-2">
            <button
              onClick={handleConfirm}
              className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                targetStatus === "cancelled"
                  ? "bg-red-600 text-white hover:bg-red-700"
                  : "bg-primary text-primary-foreground hover:bg-primary/90"
              }`}
            >
              Confirm
            </button>
            <button
              onClick={reset}
              className="rounded-md px-4 py-2 text-sm text-muted-foreground hover:bg-muted transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
