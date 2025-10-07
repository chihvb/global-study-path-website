"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

interface Client {
  id: string
  current_step: number
  payment_status: string
  total_fee: number
  amount_paid: number
  notes: string | null
}

export function UpdateClientForm({ client }: { client: Client }) {
  const [currentStep, setCurrentStep] = useState(client.current_step.toString())
  const [paymentStatus, setPaymentStatus] = useState(client.payment_status)
  const [totalFee, setTotalFee] = useState(client.total_fee.toString())
  const [amountPaid, setAmountPaid] = useState(client.amount_paid.toString())
  const [notes, setNotes] = useState(client.notes || "")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    setSuccess(false)

    try {
      const supabase = createClient()

      const { error } = await supabase
        .from("clients")
        .update({
          current_step: Number.parseInt(currentStep),
          payment_status: paymentStatus,
          total_fee: Number.parseFloat(totalFee),
          amount_paid: Number.parseFloat(amountPaid),
          notes,
          updated_at: new Date().toISOString(),
        })
        .eq("id", client.id)

      if (error) throw error

      setSuccess(true)
      router.refresh()
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="currentStep">Current Step</Label>
          <Select value={currentStep} onValueChange={setCurrentStep}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((step) => (
                <SelectItem key={step} value={step.toString()}>
                  Step {step}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="paymentStatus">Payment Status</Label>
          <Select value={paymentStatus} onValueChange={setPaymentStatus}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="partial">Partial</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="totalFee">Total Fee (DZD)</Label>
          <Input
            id="totalFee"
            type="number"
            step="0.01"
            value={totalFee}
            onChange={(e) => setTotalFee(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="amountPaid">Amount Paid (DZD)</Label>
          <Input
            id="amountPaid"
            type="number"
            step="0.01"
            value={amountPaid}
            onChange={(e) => setAmountPaid(e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Notes</Label>
        <Textarea
          id="notes"
          placeholder="Add any notes about this client..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={4}
        />
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}
      {success && <p className="text-sm text-primary">Client updated successfully!</p>}

      <Button type="submit" disabled={isLoading}>
        {isLoading ? "Updating..." : "Update Client"}
      </Button>
    </form>
  )
}
