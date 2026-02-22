import { FileText, Upload } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export function ContentPage() {
  return (
    <div className="space-y-8 animate-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Content</h1>
        <p className="text-muted-foreground">
          Attach FAQs and documents to improve agent accuracy
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Knowledge base</CardTitle>
          <CardDescription>
            Upload documents or paste content to give your agents context
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border-2 border-dashed border-border p-12 text-center">
            <FileText className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 font-medium">Upload documents</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              PDF, Markdown, or HTML. Supports up to 10MB per file.
            </p>
            <Button className="mt-6" disabled>
              <Upload className="mr-2 h-4 w-4" />
              Upload (coming soon)
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
