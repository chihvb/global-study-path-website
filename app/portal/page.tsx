import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Circle, Upload, LogOut } from "lucide-react"
import Link from "next/link"

const steps = [
  "Initial Consultation",
  "University Selection",
  "Document Preparation",
  "Application Submission",
  "Pre-enrollment",
  "Visa Application",
  "Accommodation",
  "Final Enrollment",
]

export default async function PortalPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Get client data
  const { data: client } = await supabase.from("clients").select("*").eq("user_id", user.id).single()

  // Get documents
  const { data: documents } = await supabase
    .from("documents")
    .select("*")
    .eq("client_id", client?.id || "")
    .order("uploaded_at", { ascending: false })

  const currentStep = client?.current_step || 1
  const progress = (currentStep / steps.length) * 100

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-primary" />
            <span className="font-serif text-xl font-bold text-primary">Global Study Path</span>
          </Link>
          <form action="/auth/logout" method="post">
            <Button variant="ghost" size="sm">
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </form>
        </div>
      </header>

      <main className="container py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Welcome, {user.user_metadata?.full_name || "Student"}!
          </h1>
          <p className="text-muted-foreground">Track your application progress and manage your documents</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Progress Overview */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Application Progress</CardTitle>
                <CardDescription>
                  You are currently on step {currentStep} of {steps.length}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <Progress value={progress} className="h-2" />
                  <p className="text-sm text-muted-foreground mt-2">{Math.round(progress)}% Complete</p>
                </div>

                <div className="space-y-4">
                  {steps.map((step, index) => {
                    const stepNumber = index + 1
                    const isCompleted = stepNumber < currentStep
                    const isCurrent = stepNumber === currentStep
                    const isPending = stepNumber > currentStep

                    return (
                      <div
                        key={step}
                        className={`flex items-center gap-4 p-4 rounded-lg border transition-colors ${
                          isCurrent
                            ? "border-primary bg-primary/5"
                            : isCompleted
                              ? "border-border bg-muted/50"
                              : "border-border"
                        }`}
                      >
                        <div className="flex-shrink-0">
                          {isCompleted ? (
                            <CheckCircle2 className="h-6 w-6 text-primary" />
                          ) : (
                            <Circle className={`h-6 w-6 ${isCurrent ? "text-primary" : "text-muted-foreground"}`} />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className={`font-medium ${isCurrent ? "text-primary" : "text-foreground"}`}>
                            {stepNumber}. {step}
                          </p>
                        </div>
                        {isCurrent && (
                          <Badge variant="default" className="bg-primary">
                            Current
                          </Badge>
                        )}
                        {isCompleted && <Badge variant="secondary">Completed</Badge>}
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Documents */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Your Documents</CardTitle>
                    <CardDescription>Upload and track your application documents</CardDescription>
                  </div>
                  <Button asChild>
                    <Link href="/portal/upload">
                      <Upload className="mr-2 h-4 w-4" />
                      Upload
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {documents && documents.length > 0 ? (
                  <div className="space-y-3">
                    {documents.map((doc) => (
                      <div key={doc.id} className="flex items-center justify-between p-3 rounded-lg border">
                        <div>
                          <p className="font-medium text-sm">{doc.document_type}</p>
                          <p className="text-xs text-muted-foreground">{doc.file_name}</p>
                        </div>
                        <Badge
                          variant={
                            doc.status === "approved"
                              ? "default"
                              : doc.status === "rejected"
                                ? "destructive"
                                : "secondary"
                          }
                        >
                          {doc.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-8">
                    No documents uploaded yet. Click the upload button to get started.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Payment Status */}
            <Card>
              <CardHeader>
                <CardTitle>Payment Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Total Fee</span>
                      <span className="font-medium">{client?.total_fee || 0} DZD</span>
                    </div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Amount Paid</span>
                      <span className="font-medium text-primary">{client?.amount_paid || 0} DZD</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Remaining</span>
                      <span className="font-medium">{(client?.total_fee || 0) - (client?.amount_paid || 0)} DZD</span>
                    </div>
                  </div>
                  <Badge
                    variant={
                      client?.payment_status === "completed"
                        ? "default"
                        : client?.payment_status === "partial"
                          ? "secondary"
                          : "outline"
                    }
                    className="w-full justify-center"
                  >
                    {client?.payment_status || "pending"}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Contact Support */}
            <Card>
              <CardHeader>
                <CardTitle>Need Help?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Our team is here to support you throughout your journey.
                </p>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/contact">Contact Support</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
