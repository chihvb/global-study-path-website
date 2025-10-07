"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle, XCircle, ExternalLink } from "lucide-react"

interface Document {
  id: string
  document_type: string
  file_name: string
  file_url: string
  status: string
  admin_notes: string | null
  uploaded_at: string
}

export function DocumentReviewList({ documents }: { documents: Document[] }) {
  const [expandedDoc, setExpandedDoc] = useState<string | null>(null)
  const [adminNotes, setAdminNotes] = useState<{ [key: string]: string }>({})
  const [isLoading, setIsLoading] = useState<string | null>(null)
  const router = useRouter()

  const handleUpdateStatus = async (docId: string, status: string) => {
    setIsLoading(docId)
    try {
      const supabase = createClient()

      const { error } = await supabase
        .from("documents")
        .update({
          status,
          admin_notes: adminNotes[docId] || null,
          reviewed_at: new Date().toISOString(),
        })
        .eq("id", docId)

      if (error) throw error

      router.refresh()
      setExpandedDoc(null)
    } catch (error) {
      console.error("Error updating document:", error)
    } finally {
      setIsLoading(null)
    }
  }

  if (documents.length === 0) {
    return <p className="text-sm text-muted-foreground text-center py-8">No documents uploaded yet</p>
  }

  return (
    <div className="space-y-3">
      {documents.map((doc) => (
        <div key={doc.id} className="border rounded-lg p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <p className="font-medium">{doc.document_type}</p>
              <p className="text-sm text-muted-foreground">{doc.file_name}</p>
              <p className="text-xs text-muted-foreground mt-1">
                Uploaded: {new Date(doc.uploaded_at).toLocaleDateString()}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge
                variant={
                  doc.status === "approved" ? "default" : doc.status === "rejected" ? "destructive" : "secondary"
                }
              >
                {doc.status}
              </Badge>
              <Button size="sm" variant="ghost" asChild>
                <a href={doc.file_url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>

          {expandedDoc === doc.id ? (
            <div className="space-y-3 pt-3 border-t">
              <Textarea
                placeholder="Add notes about this document..."
                value={adminNotes[doc.id] || doc.admin_notes || ""}
                onChange={(e) => setAdminNotes({ ...adminNotes, [doc.id]: e.target.value })}
                rows={3}
              />
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="default"
                  onClick={() => handleUpdateStatus(doc.id, "approved")}
                  disabled={isLoading === doc.id}
                >
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Approve
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => handleUpdateStatus(doc.id, "rejected")}
                  disabled={isLoading === doc.id}
                >
                  <XCircle className="mr-2 h-4 w-4" />
                  Reject
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setExpandedDoc(null)}>
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <div className="pt-3 border-t">
              {doc.admin_notes && <p className="text-sm text-muted-foreground mb-2">Notes: {doc.admin_notes}</p>}
              <Button size="sm" variant="outline" onClick={() => setExpandedDoc(doc.id)}>
                Review Document
              </Button>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
