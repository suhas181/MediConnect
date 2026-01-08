import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface PatientFormProps {
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

const PatientForm = ({ onSubmit, onCancel }: PatientFormProps) => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    condition: "",
    riskScore: "75" // Default to 75 (medium risk)
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      age: parseInt(formData.age),
      riskScore: parseInt(formData.riskScore)
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Full Name *</Label>
        <Input
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          placeholder="Enter patient's full name"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="age">Age *</Label>
          <Input
            id="age"
            name="age"
            type="number"
            min="0"
            max="120"
            value={formData.age}
            onChange={handleChange}
            required
            placeholder="Enter age"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="riskScore">Risk Score *</Label>
          <Select value={formData.riskScore} onValueChange={(value) => handleSelectChange('riskScore', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select risk score" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="90">Excellent (90)</SelectItem>
              <SelectItem value="80">Good (80)</SelectItem>
              <SelectItem value="70">Fair (70)</SelectItem>
              <SelectItem value="60">Moderate (60)</SelectItem>
              <SelectItem value="45">Poor (45)</SelectItem>
              <SelectItem value="35">Critical (35)</SelectItem>
              <SelectItem value="25">Severe (25)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="condition">Condition *</Label>
        <Input
          id="condition"
          name="condition"
          value={formData.condition}
          onChange={handleChange}
          required
          placeholder="Enter primary condition"
        />
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Add Patient</Button>
      </div>
    </form>
  );
};

export default PatientForm;