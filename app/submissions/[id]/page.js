import { fetchSubmissionById, fetchSubmissionsByEmail } from "@/lib/api";
import { formatDate } from "@/lib/utils";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ArrowLeft, Mail, Calendar } from "lucide-react";
import CartDataSection from "@/components/CartDataSection";
import FormFieldsDialog from "@/components/FormFieldsDialog";

export const revalidate = 10;

export async function generateMetadata({ params }) {
  const { id } = await params;
  const submission = await fetchSubmissionById(id);
  const { first_name, last_name } = submission ?? {};
  const fullName =
    [first_name, last_name].filter(Boolean).join(" ") || "Unknown";
  return {
    title: `${fullName} - Cart Submission | Print on Demand Catalog | Taylor`,
  };
}

function Field({ label, value, mono = false }) {
  return (
    <div>
      <dt className="text-xs font-medium text-muted-foreground mb-0.5">
        {label}
      </dt>
      <dd className={`text-sm break-all ${mono ? "font-mono text-xs" : ""}`}>
        {value != null ? (
          value
        ) : (
          <span className="text-muted-foreground">—</span>
        )}
      </dd>
    </div>
  );
}

export default async function SubmissionDetailPage({ params }) {
  const { id } = await params;
  let submission = null;
  let emailSubmissions = [];

  try {
    submission = await fetchSubmissionById(id);
    if (submission?.email) {
      emailSubmissions = await fetchSubmissionsByEmail(submission.email);
    }
  } catch (e) {
    console.error("Failed to fetch submission:", e.message);
    notFound();
  }

  if (!submission) notFound();

  const {
    first_name,
    last_name,
    email,
    submitted_at,
    cart_data,
    submission_id,
  } = submission;

  const fullName =
    [first_name, last_name].filter(Boolean).join(" ") || "Unknown";
  const initials =
    [first_name?.trim()[0], last_name?.trim()[0]].filter(Boolean).join("").toUpperCase() ||
    "?";
  const totalOrdersByEmail = emailSubmissions.length;

  // Check for duplicate submission_ids
  const duplicates = emailSubmissions.filter(
    (s) => s.submission_id === submission_id,
  );
  const hasDuplicates = duplicates.length > 1;

  // All scalar fields for the field values table (exclude cart_data)
  const displayValues = Object.entries(submission).filter(
    ([k]) => k !== "cart_data" && k !== "id",
  );

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-background border-b">
        <div className="max-w-screen-xl mx-auto px-6 h-14 flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            asChild
            className="gap-1.5 text-muted-foreground hover:text-foreground hover:bg-gray-100 transition-colors"
          >
            <Link href="/">
              <ArrowLeft className="w-3.5 h-3.5" />
              Dashboard
            </Link>
          </Button>
          <Separator orientation="vertical" className="h-4" />
          <span className="text-sm font-medium">{fullName}</span>
        </div>
      </header>

      <main className="max-w-screen-xl mx-auto px-6 py-8">
        {hasDuplicates && (
          <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 text-amber-800 rounded-lg p-4 mb-6 text-sm">
            <span className="text-lg leading-none">⚠️</span>
            <div>
              <p className="font-semibold">Duplicate submission ID detected</p>
              <p className="text-amber-700 mt-0.5">
                {duplicates.length} rows share the submission ID{" "}
                <code className="font-mono text-xs bg-amber-100 px-1 py-0.5 rounded">
                  {submission_id}
                </code>
                . Only the first match is shown.
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Left column */}
          <div className="space-y-4">
            {/* Contact card */}
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="w-16 h-16 rounded-full bg-black/10 flex items-center justify-center text-lg font-semibold text-black mx-auto mb-4">
                  {initials}
                </div>
                <h1 className="text-base font-semibold">{fullName}</h1>
                {email && (
                  <a
                    href={`mailto:${email}`}
                    className="text-sm text-muted-foreground hover:text-foreground hover:underline mt-1 inline-flex items-center gap-1 transition-colors"
                  >
                    <Mail className="w-3 h-3" />
                    {email}
                  </a>
                )}
                <div className="mt-4 pt-4 border-t flex items-center justify-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3" />
                  {formatDate(submitted_at)}
                </div>
                <div className="mt-3">
                  <Badge variant="default">Cart Submitted</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Metadata */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-semibold">
                  Metadata
                </CardTitle>
              </CardHeader>
              <CardContent>
                <dl className="space-y-3">
                  <Field label="Submission ID" value={submission_id} mono />
                  <Field
                    label="Submitted At"
                    value={formatDate(submitted_at)}
                  />
                  <Field
                    label="Total carts by this email"
                    value={totalOrdersByEmail}
                  />
                </dl>
              </CardContent>
            </Card>

            {/* All field values */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-semibold">
                  All field values
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-1/3">Field</TableHead>
                      <TableHead>Value</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {displayValues.map(([key, value]) => (
                      <TableRow key={key}>
                        <TableCell className="font-mono text-xs text-muted-foreground">
                          {key}
                        </TableCell>
                        <TableCell className="text-xs break-all">
                          {key === "form_fields" ? (
                            <FormFieldsDialog formFields={value} />
                          ) : key.endsWith("_at") &&
                          (typeof value === "number" ||
                            typeof value === "string") ? (
                            formatDate(value)
                          ) : typeof value === "object" && value !== null ? (
                            <pre className="whitespace-pre-wrap text-[10px] text-muted-foreground">
                              {JSON.stringify(value, null, 2)}
                            </pre>
                          ) : (
                            String(value ?? "—")
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Raw JSON */}
            <Card>
              <details className="group">
                <summary className="list-none cursor-pointer px-6 py-4 flex items-center justify-between">
                  <span className="text-sm font-semibold">Raw JSON</span>
                  <span className="text-xs text-muted-foreground">
                    <span className="group-open:hidden">Show</span>
                    <span className="hidden group-open:inline">Hide</span>
                  </span>
                </summary>
                <CardContent className="pt-0">
                  <pre className="text-xs bg-muted rounded-lg p-4 overflow-x-auto leading-relaxed">
                    {JSON.stringify(submission, null, 2)}
                  </pre>
                </CardContent>
              </details>
            </Card>
          </div>

          {/* Right column */}
          <div className="lg:col-span-2 space-y-4">
            {/* cart_data is already a parsed object from the new API */}
            <CartDataSection cartData={cart_data ?? null} />
          </div>
        </div>
      </main>
    </div>
  );
}
