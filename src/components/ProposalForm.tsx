import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { FileText } from "lucide-react";

export interface ProposalData {
  sponsorName: string;
  contactPerson: string;
  brandName: string;
  sponsorships: { category: string; amount: string; benefits: string[]; customBenefits: string; }[];
  greeting: string;
}

const CATEGORIES = [
  "Title Sponsor",
  "Powered By Sponsor",
  "Co-Powered By Sponsor",
  "Associate Sponsor",
  "Hospitality Partner",
  "Beverage Partner",
  "Food Partner",
  "Media Partner",
  "Digital Partner",
];

const BENEFITS = [
  "Exclusive car/product display at venue entrance",
  "Dedicated space for product display and customer interaction",
  "Logo placement on posters, banners, and promotional creatives",
  "Brand visibility on venue banners and event branding",
  "LED screen brand visibility before and after the show",
  "Logo placement on digital creatives and social media promotions",
  "Distribute brochures, coupons, or promotional material to attendees",
  "Social media mention from official event page",
  "Brand acknowledgment during event announcements",
  "Product kiosk at venue",
  "Coupon distribution to attendees",
];

interface Props {
  onGenerate: (data: ProposalData) => void;
}

const ProposalForm = ({ onGenerate }: Props) => {
  const [form, setForm] = useState<ProposalData>({
    sponsorName: "",
    contactPerson: "",
    brandName: "",
    sponsorships: [{ 
      category: "Associate Sponsor", 
      amount: "2,00,000",
      benefits: [
        "Logo placement on posters, banners, and promotional creatives",
        "Brand visibility on venue banners and event branding",
        "LED screen brand visibility before and after the show",
        "Logo placement on digital creatives and social media promotions",
        "Social media mention from official event page",
        "Brand acknowledgment during event announcements",
      ],
      customBenefits: "",
    }],
    greeting: "Good Evening",
  });

  const toggleBenefit = (index: number, benefit: string) => {
    const newSponsorships = [...form.sponsorships];
    const currentBenefits = newSponsorships[index].benefits;
    newSponsorships[index] = {
      ...newSponsorships[index],
      benefits: currentBenefits.includes(benefit)
        ? currentBenefits.filter((b) => b !== benefit)
        : [...currentBenefits, benefit],
    };
    setForm({ ...form, sponsorships: newSponsorships });
  };

  const handleAddSponsorship = () => {
    setForm({
      ...form,
      sponsorships: [...form.sponsorships, { category: "Associate Sponsor", amount: "", benefits: [], customBenefits: "" }]
    });
  };

  const handleUpdateSponsorship = (index: number, field: "category" | "amount" | "customBenefits", value: string) => {
    const newSponsorships = [...form.sponsorships];
    newSponsorships[index] = { ...newSponsorships[index], [field]: value };
    setForm({ ...form, sponsorships: newSponsorships });
  };

  const handleRemoveSponsorship = (index: number) => {
    if (form.sponsorships.length > 1) {
      setForm({
        ...form,
        sponsorships: form.sponsorships.filter((_, i) => i !== index)
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="contactPerson">Contact Person</Label>
          <Input
            id="contactPerson"
            placeholder="e.g. Mr. Sahil Nanda"
            value={form.contactPerson}
            onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="brandName">Brand / Company Name</Label>
          <Input
            id="brandName"
            placeholder="e.g. Hyundai"
            value={form.brandName}
            onChange={(e) => setForm({ ...form, brandName: e.target.value })}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="sponsorName">Sponsor File Name</Label>
          <Input
            id="sponsorName"
            placeholder="e.g. Hyundai_Associate_Sponsor"
            value={form.sponsorName}
            onChange={(e) => setForm({ ...form, sponsorName: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="greeting">Greeting</Label>
          <Select value={form.greeting} onValueChange={(v) => setForm({ ...form, greeting: v })}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Good Morning">Good Morning</SelectItem>
              <SelectItem value="Good Afternoon">Good Afternoon</SelectItem>
              <SelectItem value="Good Evening">Good Evening</SelectItem>
              <SelectItem value="Dear">Dear</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label className="text-base font-semibold">Sponsorships</Label>
          <Button type="button" variant="outline" size="sm" onClick={handleAddSponsorship}>
            + Add Sponsorship
          </Button>
        </div>
        
        {form.sponsorships.map((sponsorship, index) => (
          <div key={index} className="flex flex-col bg-muted/50 p-4 rounded-lg relative gap-4">
            {form.sponsorships.length > 1 && (
              <Button
                type="button"
                variant="destructive"
                size="icon"
                className="absolute -right-2 -top-2 h-6 w-6 rounded-full"
                onClick={() => handleRemoveSponsorship(index)}
              >
                &times;
              </Button>
            )}
            <div className="flex flex-col md:flex-row gap-4 w-full">
              <div className="space-y-2 flex-1 w-full">
                <Label>Sponsorship Category</Label>
                <Select value={sponsorship.category} onValueChange={(v) => handleUpdateSponsorship(index, "category", v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((c) => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 flex-1 w-full">
                <Label>Sponsorship Amount (₹)</Label>
                <Input
                  placeholder="e.g. 2,00,000"
                  value={sponsorship.amount}
                  onChange={(e) => handleUpdateSponsorship(index, "amount", e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-border/50">
              <Label className="text-sm font-medium">Sponsorship Benefits / Deliverables</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {BENEFITS.map((b) => (
                  <label key={b} className="flex items-start gap-2 cursor-pointer text-sm">
                    <Checkbox
                      checked={sponsorship.benefits.includes(b)}
                      onCheckedChange={() => toggleBenefit(index, b)}
                    />
                    <span>{b}</span>
                  </label>
                ))}
              </div>
              <div className="space-y-2 mt-3">
                <Label htmlFor={`customBenefits-${index}`} className="text-sm font-normal">Additional Custom Benefits (one per line)</Label>
                <Textarea
                  id={`customBenefits-${index}`}
                  placeholder="Enter any additional benefits..."
                  value={sponsorship.customBenefits}
                  onChange={(e) => handleUpdateSponsorship(index, "customBenefits", e.target.value)}
                  rows={2}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <Button type="submit" size="lg" className="w-full gap-2">
        <FileText className="w-5 h-5" />
        Generate Proposal
      </Button>
    </form>
  );
};

export default ProposalForm;
