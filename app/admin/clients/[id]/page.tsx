import { redirect, notFound } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Mail, Phone, Calendar } from "lucide-react"
import Link from "next/link"
import { UpdateClientForm } from "@/components/admin/update-client-form"
import { DocumentReviewList } from "@/components/admin/document-review-list"

export default async function AdminClientDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Check if user is admin
  const { data: adminUser } = await supabase.from("admin_users").select("*").eq("id", user.id).single()

  if (!adminUser) {
    redirect("/portal")
  }

  // Get client data
  const { data: client, error } = await supabase.from("clients").select("*").eq("id", id).single()

  if (error || !client) {
    notFound()
  }

  // Get client documents
  const { data: documents } = await supabase
    .from("documents")
    .select("*")
    .eq("client_id", id)
    .order("uploaded_at", { ascending: false })

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center">
          <Link href="/admin/clients" className="flex items-center gap-2">
            <ArrowLeft className="h-5 w-5" />
            <span className="font-medium">Back to Clients</span>
          </Link>
        </div>
      </header>

      <main className="container py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">{client.full_name}</h1>
          <p className="text-muted-foreground">Client ID: {client.id}</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            {/* Client Information */}
            <Card>
              <CardHeader>
                <CardTitle>Client Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium">{client.email}</p>
                  </div>
                </div>
                {client.phone && (
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <p className="font-medium">{client.phone}</p>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Registered</p>
                    <p className="font-medium">{new Date(client.created_at).toLocaleDateString()}</p>
                  </div>
                </div>
                {client.university_preference && (
                  <div>
                    <p className="text-sm text-muted-foreground">University Preference</p>
                    <p className="font-medium">{client.university_preference}</p>
                  </div>
                )}
                {client.program_preference && (
                  <div>
                    <p className="text-sm text-muted-foreground">Program Preference</p>
                    <p className="font-medium">{client.program_preference}</p>
                  </div>
                )}
                {client.notes && (
                  <div>
                    <p className="text-sm text-muted-foreground">Notes</p>
                    <p className="text-sm">{client.notes}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Update Progress */}
            <Card>
              <CardHeader>
                <CardTitle>Update Application</CardTitle>
                <CardDescription>Update client progress and payment status</CardDescription>
              </CardHeader>
              <CardContent>
                <UpdateClientForm client={client} />
              </CardContent>
            </Card>

            {/* Documents */}
            <Card>
              <CardHeader>
                <CardTitle>Documents</CardTitle>
                <CardDescription>Review and manage client documents</CardDescription>
              </CardHeader>
              <CardContent>
                <DocumentReviewList documents={documents || []} />
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Application Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Current Step</p>
                  <Badge variant="default" className="text-base">
                    Step {client.current_step} of 8
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Payment Status</p>
                  <Badge
                    variant={
                      client.payment_status === "completed"
                        ? "default"
                        : client.payment_status === "partial"
                          ? "secondary"
                          : "outline"
                    }
                  >
                    {client.payment_status}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total Fee</span>
                  <span className="font-medium">{client.total_fee} DZD</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Amount Paid</span>
                  <span className="font-medium text-primary">{client.amount_paid} DZD</span>
                </div>
                <div className="flex justify-between text-sm pt-3 border-t">
                  <span className="text-muted-foreground">Remaining</span>
                  <span className="font-medium">{client.total_fee - client.amount_paid} DZD</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
