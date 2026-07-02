"use client";

import { ListChecks } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const LABEL_OVERRIDES = {
  firstname: "First Name",
  first_name: "First Name",
  lastname: "Last Name",
  last_name: "Last Name",
  email: "Email",
  company: "Company",
  phone: "Phone",
};

function formatLabel(key) {
  if (LABEL_OVERRIDES[key]) return LABEL_OVERRIDES[key];

  return key
    .replace(/[_-]+/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function formatValue(value) {
  if (value == null || value === "") return "—";
  if (Array.isArray(value)) return value.filter(Boolean).join(", ") || "—";
  if (typeof value === "object") return JSON.stringify(value, null, 2);
  return String(value);
}

export default function FormFieldsDialog({ formFields }) {
  const entries =
    formFields && typeof formFields === "object" && !Array.isArray(formFields)
      ? Object.entries(formFields)
      : [];

  if (entries.length === 0) {
    return <span className="text-muted-foreground">No form fields</span>;
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="xs" className="gap-1.5 cursor-pointer">
          <ListChecks className="w-3 h-3" />
          View All Fields
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-3xl lg:max-w-4xl">
        <DialogHeader>
          <DialogTitle>Form fields</DialogTitle>
          <DialogDescription>
            {entries.length} captured field{entries.length !== 1 ? "s" : ""}
          </DialogDescription>
        </DialogHeader>

        <div className="min-h-0 max-h-[60vh] overflow-auto rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-44">Field</TableHead>
                <TableHead>Value</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {entries.map(([key, value]) => (
                <TableRow key={key}>
                  <TableCell className="align-top">
                    <div className="space-y-1">
                      <div className="text-xs font-medium">
                        {formatLabel(key)}
                      </div>
                      <div className="font-mono text-[10px] text-muted-foreground break-all">
                        {key}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="align-top text-xs whitespace-normal break-words">
                    {typeof value === "object" && value !== null ? (
                      <pre className="whitespace-pre-wrap break-words text-[11px] leading-relaxed text-muted-foreground">
                        {formatValue(value)}
                      </pre>
                    ) : (
                      formatValue(value)
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </DialogContent>
    </Dialog>
  );
}
