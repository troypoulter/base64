import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy } from "lucide-react";
import { type ChangeEvent, type ClipboardEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { captureEvent } from "@/lib/analytics";
import { isUrlSafeBase64, lengthBucket } from "@/lib/analytics-meta";
import { decodeBase64, encodeBase64, isLikelyInvalidBase64Input } from "@/lib/base64";

export const Route = createFileRoute("/")({
  component: IndexPage,
  head: () => ({
    meta: [
      { title: "Base64" },
      {
        name: "description",
        content:
          "A secure and user-friendly website that instantly encodes and decodes Base64, ensuring your data stays private and never leaves your device.",
      },
    ],
  }),
});

function IndexPage() {
  const [encodedText, setEncodedText] = useState("");
  const [decodedText, setDecodedText] = useState("");
  const [decodeWarning, setDecodeWarning] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<"decoded" | "encoded" | null>(null);

  const handleEncodedChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    const encodedValue = event.target.value;
    setEncodedText(encodedValue);
    setDecodeWarning(
      isLikelyInvalidBase64Input(encodedValue)
        ? "This may not be valid Base64. Decoded output can look like garbage."
        : null,
    );
    setDecodedText(decodeBase64(encodedValue));
  };

  const handleDecodedChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    const decodedValue = event.target.value;
    setDecodedText(decodedValue);
    setEncodedText(encodeBase64(decodedValue));
    setDecodeWarning(null);
  };

  const handleResetDataClick = () => {
    setDecodedText("");
    setEncodedText("");
    setDecodeWarning(null);
    captureEvent("input_cleared");
  };

  const handleShowExample = () => {
    const exampleValue = "Hello, World!";
    setDecodedText(exampleValue);
    setEncodedText(encodeBase64(exampleValue));
    setDecodeWarning(null);
    captureEvent("example_loaded");
  };

  const handleDecodedPaste = (event: ClipboardEvent<HTMLTextAreaElement>) => {
    const pastedLength = event.clipboardData.getData("text").length;
    if (pastedLength === 0) return;
    captureEvent("base64_encoded", {
      source: "paste",
      input_length_bucket: lengthBucket(pastedLength),
    });
  };

  const handleEncodedPaste = (event: ClipboardEvent<HTMLTextAreaElement>) => {
    const pasted = event.clipboardData.getData("text");
    const pastedLength = pasted.length;
    if (pastedLength === 0) return;
    captureEvent("base64_decoded", {
      source: "paste",
      input_length_bucket: lengthBucket(pastedLength),
      is_url_safe: isUrlSafeBase64(pasted),
    });
  };

  const copyText = async (field: "decoded" | "encoded", value: string) => {
    if (!value) return;
    await navigator.clipboard.writeText(value);
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 2000);
    captureEvent("output_copied", {
      field,
      output_length_bucket: lengthBucket(value.length),
      ...(field === "encoded" ? { is_url_safe: isUrlSafeBase64(value) } : {}),
    });
  };

  return (
    <section className="container grid items-center gap-6 py-6 md:pt-10">
      <div className="flex flex-col items-start gap-2">
        <h1 className="text-3xl leading-tight font-extrabold tracking-tighter sm:text-3xl md:text-5xl lg:text-6xl">
          Effortlessly encode and decode Base64 data.
        </h1>
        <p className="text-lg text-muted-foreground sm:text-xl">
          Securely encode and decode Base64 instantly within your browser, ensuring your data stays
          private and never leaves your device.
        </p>
      </div>
      <Card className="container grid items-center gap-6 p-6 shadow-md">
        <div className="grid w-full gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <Label htmlFor="decoded-data">Decoded data</Label>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-8 gap-1.5 px-2"
              disabled={!decodedText}
              onClick={() => copyText("decoded", decodedText)}
            >
              {copiedField === "decoded" ? (
                <Check className="size-4" />
              ) : (
                <Copy className="size-4" />
              )}
              Copy
            </Button>
          </div>
          <Textarea
            placeholder="Type your decoded data here."
            id="decoded-data"
            value={decodedText}
            onChange={handleDecodedChange}
            onPaste={handleDecodedPaste}
          />
        </div>
        <div className="grid w-full gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <Label htmlFor="encoded-data">Encoded data</Label>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-8 gap-1.5 px-2"
              disabled={!encodedText}
              onClick={() => copyText("encoded", encodedText)}
            >
              {copiedField === "encoded" ? (
                <Check className="size-4" />
              ) : (
                <Copy className="size-4" />
              )}
              Copy
            </Button>
          </div>
          <Textarea
            placeholder="Type your encoded data here."
            id="encoded-data"
            value={encodedText}
            onChange={handleEncodedChange}
            onPaste={handleEncodedPaste}
          />
          {decodeWarning ? (
            <p className="text-sm text-amber-600 dark:text-amber-400" role="status">
              {decodeWarning}
            </p>
          ) : null}
        </div>
        <Separator />
        <Button onClick={handleResetDataClick}>Reset data</Button>
        <Button variant="outline" onClick={handleShowExample}>
          Show me an example!
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          Note: We use <strong>UTF-8</strong> as the default charset.
        </p>
      </Card>
    </section>
  );
}
