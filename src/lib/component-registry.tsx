import { Button } from "@/components/ui/button";
import { buttonDetail } from "./components-data/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { selectDetail } from "./components-data/select";
import { Input } from "@/components/ui/input";
import { inputDetail } from "./components-data/input";
import { Label } from "@/components/ui/label";
import { labelDetail } from "./components-data/label";
import { TextArea } from "@/components/ui/textarea";
import { textareaDetail } from "./components-data/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { checkboxDetail } from "./components-data/checkbox";
import { Radio } from "@/components/ui/radio";
import { radioDetail } from "./components-data/radio";
import { Badge } from "@/components/ui/badge";
import { badgeDetail } from "./components-data/badge";
import { formWrapperDetail } from "./components-data/form-wrapper";
import { toastDetail } from "./components-data/toast";
import { ComponentDetail } from "@/types/component";
import { FaWpforms, FaBell } from "react-icons/fa6";
import { FaPencil } from "react-icons/fa6";

export interface ComponentMetadata {
  id: string;
  name: string;
  description: string;
  preview: React.ReactNode;
}

export const componentRegistry: ComponentMetadata[] = [
  {
    id: "button",
    name: buttonDetail.name,
    description: buttonDetail.description,
    preview: (
      <div className="flex flex-wrap gap-2">
        <Button size="sm">Small</Button>
      </div>
    ),
  },
  {
    id: "input",
    name: inputDetail.name,
    description: inputDetail.description,
    preview: (
      <div className="flex flex-col gap-2 max-w-sm">
        <Input size="sm" placeholder="Small input" />
      </div>
    ),
  },
  {
    id: "label",
    name: labelDetail.name,
    description: labelDetail.description,
    preview: (
      <div className="flex flex-col gap-4">
        <Label>Default Label</Label>
      </div>
    ),
  },
  {
    id: "select",
    name: selectDetail.name,
    description: selectDetail.description,
    preview: (
      <Select>
        <SelectTrigger className="w-48">
          <SelectValue placeholder="Select an option" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="option1">Option 1</SelectItem>
          <SelectItem value="option2">Option 2</SelectItem>
          <SelectItem value="option3">Option 3</SelectItem>
        </SelectContent>
      </Select>
    ),
  },
  {
    id: "textarea",
    name: textareaDetail.name,
    description: textareaDetail.description,
    preview: (
      <div className="flex flex-col gap-2 max-w-sm">
        <TextArea size="sm" placeholder="Small textarea" />
      </div>
    ),
  },
  {
    id: "checkbox",
    name: checkboxDetail.name,
    description: checkboxDetail.description,
    preview: (
      <div className="flex flex-col gap-3">
        <Checkbox label="Unchecked" />
        <Checkbox label="Checked" checked />
      </div>
    ),
  },
  {
    id: "radio",
    name: radioDetail.name,
    description: radioDetail.description,
    preview: (
      <div className="flex flex-col gap-3">
        <Radio label="Unchecked" />
        <Radio label="Checked" checked />
      </div>
    ),
  },
  {
    id: "badge",
    name: badgeDetail.name,
    description: badgeDetail.description,
    preview: (
      <div className="flex flex-wrap gap-2">
        <Badge variant="default">Default</Badge>
        <Badge variant="success">Success</Badge>
        <Badge variant="warning">Warning</Badge>
      </div>
    ),
  },
  {
    id: "form-wrapper",
    name: formWrapperDetail.name,
    description: formWrapperDetail.description,
    preview: (
      <div className="flex items-center justify-center h-22">
        <FaPencil className="w-9 h-9 text-accent-500" />
      </div>
    ),
  },
  {
    id: "toast",
    name: toastDetail.name,
    description: toastDetail.description,
    preview: (
      <div className="flex items-center justify-center h-22">
        <FaBell className="w-9 h-9 text-accent-500" />
      </div>
    ),
  },
];

const componentDetails: Record<string, ComponentDetail> = {
  button: buttonDetail,
  input: inputDetail,
  label: labelDetail,
  select: selectDetail,
  textarea: textareaDetail,
  checkbox: checkboxDetail,
  radio: radioDetail,
  badge: badgeDetail,
  "form-wrapper": formWrapperDetail,
  toast: toastDetail,
};

export function getComponentById(id: string): ComponentDetail | undefined {
  return componentDetails[id];
}

export function getComponentMetadata(id: string): ComponentMetadata | undefined {
  return componentRegistry.find((component) => component.id === id);
}
