import { useState } from "react";
import ProposalForm, { type ProposalData } from "@/components/ProposalForm";
import ProposalPreview from "@/components/ProposalPreview";
import logoImg from "@/assets/clickverse-logo.jpeg";

const Index = () => {
  const [proposalData, setProposalData] = useState<ProposalData | null>(null);

  return (
    <div className="min-h-screen bg-background">
      {!proposalData ? (
        <div className="max-w-4xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="text-center mb-8">
            <img src={logoImg} alt="ClickVerse Entertainment" className="w-40 mx-auto mb-4" />
            <h1 className="text-3xl font-bold font-display" style={{ color: "hsl(152 65% 32%)" }}>
              Sponsorship Proposal Generator
            </h1>
            <p className="text-muted-foreground mt-2 font-body">
              Anubhav Singh Bassi – "Kisi Ko Batana Mat" Tour • Dehradun • 3rd April
            </p>
          </div>

          {/* Form Card */}
          <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
            <ProposalForm onGenerate={setProposalData} />
          </div>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto px-4 py-4">
          <ProposalPreview data={proposalData} onBack={() => setProposalData(null)} />
        </div>
      )}
    </div>
  );
};

export default Index;
