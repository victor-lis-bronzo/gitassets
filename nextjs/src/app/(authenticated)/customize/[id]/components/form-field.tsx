import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface FieldDefinition {
  key: string;
  label: string;
  type: "text" | "number" | "color" | "select";
  placeholder?: string;
  description?: string;
  defaultValue?: any;
  options?: { value: string; label: string }[];
}

interface FormFieldProps {
  field: FieldDefinition;
  formData: Record<string, any>;
  onInputChange: (key: string, value: any) => void;
}

export function FormField({ field, formData, onInputChange }: FormFieldProps) {
  return (
    <div key={field.key} className="space-y-2">
      <div className="flex justify-between">
        <Label htmlFor={field.key} className="text-gray-300 text-sm font-medium">
          {field.label}
        </Label>
        {field.type === "color" && (
          <span className="text-xs text-gray-500 font-mono uppercase">
            {formData[field.key]}
          </span>
        )}
      </div>

      {(field.type === "text" || field.type === "number") && (
        <Input
          id={field.key}
          type={field.type}
          value={formData[field.key] || ""}
          onChange={(e) => onInputChange(field.key, e.target.value)}
          placeholder={field.placeholder}
          className="bg-gray-900 border-gray-700 text-white focus-visible:ring-blue-500"
        />
      )}

      {field.type === "color" && (
        <div className="flex gap-2">
          <div className="relative w-10 h-10 rounded-md overflow-hidden border border-gray-700 shadow-sm shrink-0">
            <input
              type="color"
              value={formData[field.key] || "#000000"}
              onChange={(e) => onInputChange(field.key, e.target.value)}
              className="absolute -top-2 -left-2 w-16 h-16 p-0 border-0 cursor-pointer"
            />
          </div>
          <Input
            type="text"
            value={formData[field.key] || ""}
            onChange={(e) => onInputChange(field.key, e.target.value)}
            className="bg-gray-900 border-gray-700 text-white font-mono flex-1 focus-visible:ring-blue-500"
          />
        </div>
      )}

      {field.type === "select" && field.options && (
        <Select
          value={formData[field.key]}
          onValueChange={(val) => onInputChange(field.key, val)}
        >
          <SelectTrigger className="bg-gray-900 border-gray-700 text-white w-full">
            <SelectValue placeholder="Select an option" />
          </SelectTrigger>
          <SelectContent className="bg-gray-900 border-gray-700 text-gray-300">
            {field.options.map((opt: any) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}

      {field.description && (
        <p className="text-xs text-gray-500">
          {field.description}
        </p>
      )}
    </div>
  );
}
