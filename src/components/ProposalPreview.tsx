import { useRef, useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Download, FileText, ArrowLeft, Pencil, Eye } from "lucide-react";
import type { ProposalData } from "./ProposalForm";
import logoImg from "@/assets/clickverse-logo.jpeg";

interface Props {
  data: ProposalData;
  onBack: () => void;
}

const ProposalPreview = ({ data, onBack }: Props) => {
  const proposalRef = useRef<HTMLDivElement>(null);
  const [editing, setEditing] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const categoriesString = data.sponsorships.map(s => s.category).join(" & ");

  const handleDownloadPDF = async () => {
    if (!proposalRef.current) return;
    setDownloading(true);
    try {
      const html2pdf = (await import("html2pdf.js")).default;
      const element = proposalRef.current;
      const opt = {
        margin: 0,
        filename: `${data.sponsorName || data.brandName}_Proposal.pdf`,
        image: { type: "jpeg" as const, quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: "mm" as const, format: "a4" as const, orientation: "portrait" as const },
        pagebreak: { mode: ["avoid-all" as const, "css" as const, "legacy" as const] },
      };
      await html2pdf().set(opt).from(element).save();
    } finally {
      setDownloading(false);
    }
  };

  const handleDownloadWord = async () => {
    setDownloading(true);
    try {
      const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, AlignmentType, BorderStyle } = await import("docx");
      const { saveAs } = await import("file-saver");

      const borderNone = {
        top: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
        bottom: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
        left: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
        right: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
      };

      const borderAll = {
        top: { style: BorderStyle.SINGLE, size: 1, color: "000000" },
        bottom: { style: BorderStyle.SINGLE, size: 1, color: "000000" },
        left: { style: BorderStyle.SINGLE, size: 1, color: "000000" },
        right: { style: BorderStyle.SINGLE, size: 1, color: "000000" },
      };

      const doc = new Document({
        sections: [{
          properties: { page: { margin: { top: 720, bottom: 720, left: 720, right: 720 } } },
          children: [
            new Paragraph({
              alignment: AlignmentType.RIGHT,
              children: [
                new TextRun({ text: "GSTIN: 05CLPPC8880A1Z3", size: 18, font: "Calibri" }),
              ],
            }),
            new Paragraph({
              alignment: AlignmentType.RIGHT,
              children: [
                new TextRun({ text: "+91 6262252574  |  contact@clickverse.in  |  www.clickverse.in", size: 18, font: "Calibri" }),
              ],
            }),
            new Paragraph({
              alignment: AlignmentType.CENTER,
              children: [
                new TextRun({
                  text: `${categoriesString} Proposal – Bassi Live Show`,
                  bold: true, size: 28, font: "Calibri", color: "1a7a4c",
                }),
              ],
            }),
            new Paragraph({ children: [new TextRun({ text: "" })] }),
            new Paragraph({
              children: [
                new TextRun({ text: `${data.greeting} ${data.contactPerson},`, size: 22, font: "Calibri" }),
              ],
            }),
            new Paragraph({ children: [new TextRun({ text: "" })] }),
            new Paragraph({
              children: [
                new TextRun({ text: "Greetings from ClickVerse Entertainment.", size: 22, font: "Calibri" }),
              ],
            }),
            new Paragraph({ children: [new TextRun({ text: "" })] }),
            new Paragraph({
              children: [
                new TextRun({
                  text: `We are pleased to present a ${categoriesString} Proposal for ${data.brandName} for the upcoming Anubhav Singh Bassi Live Stand-Up Comedy Show in Dehradun.`,
                  size: 22, font: "Calibri",
                }),
              ],
            }),
            new Paragraph({ children: [new TextRun({ text: "" })] }),
            new Paragraph({
              children: [
                new TextRun({
                  text: `ClickVerse Entertainment is proud to bring Anubhav Singh Bassi, one of India's most popular stand-up comedians, for his highly anticipated tour "Kisi Ko Batana Mat". The show is expected to attract a large and highly engaged audience of young professionals, students, entrepreneurs, and urban consumers, making it an excellent platform for brand visibility and product showcase.`,
                  size: 22, font: "Calibri",
                }),
              ],
            }),
            new Paragraph({ children: [new TextRun({ text: "" })] }),
            new Paragraph({
              children: [
                new TextRun({ text: "Event Details", bold: true, size: 26, font: "Calibri", color: "1a7a4c" }),
              ],
            }),
            new Table({
              width: { size: 100, type: WidthType.PERCENTAGE },
              rows: [
                ["Event", "Bassi Live – Kisi Ko Batana Mat Tour"],
                ["Artist", "Anubhav Singh Bassi"],
                ["City", "Dehradun"],
                ["Venue", "Himalayan Cultural Centre"],
                ["Date", "3rd April"],
                ["Shows", "2 Shows"],
                ["Expected Audience", "1600–2000+ Attendees"],
              ].map(([k, v]) => new TableRow({
                children: [
                  new TableCell({ borders: borderAll, width: { size: 35, type: WidthType.PERCENTAGE }, children: [new Paragraph({ children: [new TextRun({ text: k, bold: true, size: 22, font: "Calibri" })] })] }),
                  new TableCell({ borders: borderAll, width: { size: 65, type: WidthType.PERCENTAGE }, children: [new Paragraph({ children: [new TextRun({ text: v, size: 22, font: "Calibri" })] })] }),
                ],
              })),
            }),
            ...data.sponsorships.flatMap((s: any) => {
               const sBenefits = [
                 ...(s.benefits || data.benefits || []),
                 ...((s.customBenefits !== undefined ? s.customBenefits : data.customBenefits) || "").split("\n").filter((b: string) => b.trim()),
               ];
               
               if (sBenefits.length === 0) return [];

               return [
                 new Paragraph({ children: [new TextRun({ text: "" })] }),
                 new Paragraph({
                   children: [
                     new TextRun({ text: `Sponsorship Investment (${s.category})`, bold: true, size: 26, font: "Calibri", color: "1a7a4c" }),
                   ],
                 }),
                 new Table({
                   width: { size: 100, type: WidthType.PERCENTAGE },
                   rows: [
                     new TableRow({
                       children: [
                         new TableCell({ borders: borderAll, children: [new Paragraph({ children: [new TextRun({ text: `${s.category} Investment`, bold: true, size: 22, font: "Calibri" })] })] }),
                         new TableCell({ borders: borderAll, children: [new Paragraph({ children: [new TextRun({ text: `₹${s.amount} + GST`, bold: true, size: 22, font: "Calibri" })] })] }),
                       ],
                     })
                   ],
                 }),
                 new Paragraph({ children: [new TextRun({ text: "" })] }),
                 new Paragraph({
                   children: [
                     new TextRun({
                       text: `Through this collaboration, ${data.brandName} will be positioned as a ${s.category} of the event, with significant brand visibility and engagement opportunities in front of a large and premium audience.`,
                       size: 22, font: "Calibri",
                     }),
                   ],
                 }),
                 new Paragraph({ children: [new TextRun({ text: "" })] }),
                 new Paragraph({
                   children: [
                     new TextRun({ text: `Deliverables for ${data.brandName} as ${s.category}`, bold: true, size: 26, font: "Calibri", color: "1a7a4c" }),
                   ],
                 }),
                 ...sBenefits.map((b) => new Paragraph({
                   bullet: { level: 0 },
                   children: [new TextRun({ text: b, size: 22, font: "Calibri" })],
                 })),
               ];
            }),
            new Paragraph({ children: [new TextRun({ text: "" })] }),
            new Paragraph({
              children: [
                new TextRun({
                  text: `This collaboration offers ${data.brandName} a strong opportunity to directly engage with a large youth-driven audience while showcasing its brand to a premium crowd in a high-energy entertainment environment.`,
                  size: 22, font: "Calibri",
                }),
              ],
            }),
            new Paragraph({ children: [new TextRun({ text: "" })] }),
            new Paragraph({
              children: [
                new TextRun({
                  text: `We would be delighted to have ${data.brandName} as our ${categoriesString} and look forward to the opportunity of working together for this exciting event.`,
                  size: 22, font: "Calibri",
                }),
              ],
            }),
            new Paragraph({ children: [new TextRun({ text: "" })] }),
            new Paragraph({
              children: [
                new TextRun({ text: "Warm Regards,", size: 22, font: "Calibri" }),
              ],
            }),
            new Paragraph({
              children: [
                new TextRun({ text: "Shivendra", bold: true, size: 22, font: "Calibri" }),
              ],
            }),
            new Paragraph({
              children: [
                new TextRun({ text: "ClickVerse Entertainment", bold: true, size: 22, font: "Calibri", color: "1a7a4c" }),
              ],
            }),
          ],
        }],
      });

      const blob = await Packer.toBlob(doc);
      saveAs(blob, `${data.sponsorName || data.brandName}_Proposal.docx`);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 sticky top-0 z-10 bg-background py-3 border-b border-border">
        <Button variant="outline" onClick={onBack} className="gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Form
        </Button>
        <Button
          variant={editing ? "default" : "outline"}
          onClick={() => setEditing(!editing)}
          className="gap-2"
        >
          {editing ? <Eye className="w-4 h-4" /> : <Pencil className="w-4 h-4" />}
          {editing ? "Preview Mode" : "Edit Proposal"}
        </Button>
        <div className="flex-1" />
        <Button onClick={handleDownloadPDF} disabled={downloading} className="gap-2">
          <Download className="w-4 h-4" /> Download PDF
        </Button>
        <Button onClick={handleDownloadWord} disabled={downloading} variant="outline" className="gap-2">
          <FileText className="w-4 h-4" /> Download Word
        </Button>
      </div>

      <div
        ref={proposalRef}
        contentEditable={editing}
        suppressContentEditableWarning
        className={`proposal-page ${editing ? "ring-2 ring-primary/30 outline-none" : ""}`}
        style={{ fontFamily: "'Source Sans 3', 'Calibri', sans-serif", lineHeight: 1.6, color: "#1e1e1e" }}
      >
        {/* Header */}
        <div className="proposal-header flex items-start justify-between mb-6">
          <img src={logoImg} alt="ClickVerse Entertainment" className="w-48 object-contain" />
          <div className="text-right text-xs" style={{ color: "hsl(0 0% 45%)" }}>
            <p>GSTIN: 05CLPPC8880A1Z3</p>
            <p>+91 6262252574</p>
            <p>contact@clickverse.in</p>
            <p>www.clickverse.in</p>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-center mb-6" style={{ color: "hsl(152 65% 32%)", fontFamily: "'Playfair Display', serif" }}>
          {categoriesString} Proposal – Bassi Live Show
        </h1>

        {/* Greeting */}
        <p className="mb-2">{data.greeting} {data.contactPerson},</p>
        <p className="mb-4">Greetings from ClickVerse Entertainment.</p>

        {/* Intro */}
        <p className="mb-4">
          We are pleased to present a {categoriesString} Proposal for <strong>{data.brandName}</strong> for the upcoming Anubhav Singh Bassi Live Stand-Up Comedy Show in Dehradun.
        </p>
        <p className="mb-6">
          ClickVerse Entertainment is proud to bring Anubhav Singh Bassi, one of India's most popular stand-up comedians, for his highly anticipated tour <strong>"Kisi Ko Batana Mat"</strong>. The show is expected to attract a large and highly engaged audience of young professionals, students, entrepreneurs, and urban consumers, making it an excellent platform for brand visibility and product showcase.
        </p>

        {/* Event Details */}
        <h2 className="text-lg font-bold mb-3" style={{ color: "hsl(152 65% 32%)", fontFamily: "'Playfair Display', serif" }}>
          Event Details
        </h2>
        <table className="proposal-table mb-6">
          <tbody>
            {[
              ["Event", "Bassi Live – Kisi Ko Batana Mat Tour"],
              ["Artist", "Anubhav Singh Bassi"],
              ["City", "Dehradun"],
              ["Venue", "Himalayan Cultural Centre"],
              ["Date", "3rd April"],
              ["Shows", "2 Shows"],
              ["Expected Audience", "1600–2000+ Attendees"],
            ].map(([k, v]) => (
              <tr key={k}>
                <td className="font-semibold" style={{ width: "35%", backgroundColor: "hsl(152 50% 95%)" }}>{k}</td>
                <td>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {data.sponsorships.map((s: any, i) => {
          const sBenefits = [
            ...(s.benefits || data.benefits || []),
            ...((s.customBenefits !== undefined ? s.customBenefits : data.customBenefits) || "").split("\n").filter((b: string) => b.trim()),
          ];
          if (sBenefits.length === 0) return null;
          
          return (
            <div key={i} className="mb-8">
              {/* Investment */}
              <h2 className="text-lg font-bold mb-3" style={{ color: "hsl(152 65% 32%)", fontFamily: "'Playfair Display', serif" }}>
                Sponsorship Investment ({s.category})
              </h2>
              <table className="proposal-table mb-6">
                <tbody>
                  <tr>
                    <td className="font-semibold" style={{ backgroundColor: "hsl(152 50% 95%)" }}>{s.category} Investment</td>
                    <td className="font-bold">₹{s.amount} + GST</td>
                  </tr>
                </tbody>
              </table>

              <p className="mb-6">
                Through this collaboration, <strong>{data.brandName}</strong> will be positioned as a {s.category} of the event, with significant brand visibility and engagement opportunities in front of a large and premium audience.
              </p>

              {/* Deliverables */}
              <h2 className="text-lg font-bold mb-3" style={{ color: "hsl(152 65% 32%)", fontFamily: "'Playfair Display', serif" }}>
                Deliverables for {data.brandName} as {s.category}
              </h2>
              <ul className="list-disc pl-6 space-y-1">
                {sBenefits.map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>
            </div>
          );
        })}

        {/* Closing */}
        <p className="mb-4">
          This collaboration offers <strong>{data.brandName}</strong> a strong opportunity to directly engage with a large youth-driven audience while showcasing its brand to a premium crowd in a high-energy entertainment environment.
        </p>
        <p className="mb-6">
          We would be delighted to have <strong>{data.brandName}</strong> as our {categoriesString} and look forward to the opportunity of working together for this exciting event.
        </p>

        <div className="mt-8">
          <p>Warm Regards,</p>
          <p className="font-bold">Shivendra</p>
          <p className="font-bold" style={{ color: "hsl(152 65% 32%)" }}>ClickVerse Entertainment</p>
        </div>
      </div>
    </div>
  );
};

export default ProposalPreview;
