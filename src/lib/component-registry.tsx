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
import { Tooltip } from "@/components/ui/tooltip";
import { tooltipDetail } from "./components-data/tooltip";
import { Popover } from "@/components/ui/popover";
import { popoverDetail } from "./components-data/popover";
import { formWrapperDetail } from "./components-data/form-wrapper";
import { toastDetail } from "./components-data/toast";
import { modalDetail } from "./components-data/modal";
import { Modal } from "@/components/ui/modal";
import * as Slider from "@/components/ui/slider";
import { sliderDetail } from "./components-data/slider";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { tabsDetail } from "./components-data/tabs";
import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
} from "@/components/ui/context-menu";
import { contextMenuDetail } from "./components-data/context-menu";
import { Switch } from "@/components/ui/switch";
import { switchDetail } from "./components-data/switch";
import { Card } from "@/components/ui/card";
import { cardDetail } from "./components-data/card";
import { CommandPalette } from "@/components/ui/command-palette";
import { commandPaletteDetail } from "./components-data/command-palette";
import { Confirmation } from "@/components/ui/confirmation";
import { confirmationComponentDetail } from "./components-data/confirmation";
import { ComponentDetail } from "@/types/component";
import { FaWpforms, FaBell, FaCircleQuestion, FaWindowRestore, FaSliders, FaToggleOn } from "react-icons/fa6";
import { FaPencil, FaKeyboard, FaShieldHalved } from "react-icons/fa6";

export type ComponentCategory =
  | 'input'
  | 'display'
  | 'feedback'
  | 'navigation'
  | 'container'
  | 'action'
  | 'composition'

export interface ComponentMetadata {
  id: string;
  name: string;
  description: string;
  preview: React.ReactNode;
  category: ComponentCategory;
  relatedComponents: string[];
}

export const componentRegistry: ComponentMetadata[] = [
  {
    id: "button",
    name: buttonDetail.name,
    description: buttonDetail.description,
    category: 'action',
    relatedComponents: [],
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
    category: 'input',
    relatedComponents: ['label', 'form-wrapper'],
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
    category: 'display',
    relatedComponents: ['input', 'checkbox', 'radio'],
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
    category: 'input',
    relatedComponents: ['input', 'label', 'form-wrapper'],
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
    category: 'input',
    relatedComponents: ['input', 'label', 'form-wrapper'],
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
    category: 'input',
    relatedComponents: ['radio', 'switch', 'label'],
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
    category: 'input',
    relatedComponents: ['checkbox', 'switch', 'label'],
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
    category: 'display',
    relatedComponents: [],
    preview: (
      <div className="flex flex-wrap gap-2">
        <Badge variant="success">Success</Badge>
        <Badge variant="warning">Warning</Badge>
        <Badge variant="danger">Danger</Badge>
      </div>
    ),
  },
  {
    id: "tooltip",
    name: tooltipDetail.name,
    description: tooltipDetail.description,
    category: 'display',
    relatedComponents: ['popover'],
    preview: (
      <div className="flex items-center justify-center h-22">
        <Tooltip content="Hover information">
          <FaCircleQuestion className="w-9 h-9 text-accent-500 cursor-help" />
        </Tooltip>
      </div>
    ),
  },
  {
    id: "popover",
    name: popoverDetail.name,
    description: popoverDetail.description,
    category: 'feedback',
    relatedComponents: ['tooltip'],
    preview: (
      <div className="flex items-center justify-center h-22">
        <Popover content="Click to show">
          <button className="px-3 py-2 rounded-lg bg-background-100 text-background-950 hover:bg-background-200 text-sm">
            Click me
          </button>
        </Popover>
      </div>
    ),
  },
  {
    id: "form-wrapper",
    name: formWrapperDetail.name,
    description: formWrapperDetail.description,
    category: 'composition',
    relatedComponents: ['input', 'button', 'label'],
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
    category: 'feedback',
    relatedComponents: [],
    preview: (
      <div className="flex items-center justify-center h-22">
        <FaBell className="w-9 h-9 text-accent-500" />
      </div>
    ),
  },
  {
    id: "modal",
    name: modalDetail.name,
    description: modalDetail.description,
    category: 'container',
    relatedComponents: ['button', 'card'],
    preview: (
      <div className="flex items-center justify-center h-22">
        <FaWindowRestore className="w-9 h-9 text-accent-500" />
      </div>
    ),
  },
  {
    id: "slider",
    name: sliderDetail.name,
    description: sliderDetail.description,
    category: 'input',
    relatedComponents: ['input', 'label'],
    preview: (
      <div className="w-48">
        <Slider.Root min={0} max={100} defaultValue={[50]}>
          <Slider.Thumb />
        </Slider.Root>
      </div>
    ),
  },
  {
    id: "tabs",
    name: tabsDetail.name,
    description: tabsDetail.description,
    category: 'navigation',
    relatedComponents: ['card'],
    preview: (
      <Tabs defaultValue="tab1">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2">Tab 2</TabsTrigger>
          <TabsTrigger value="tab3">Tab 3</TabsTrigger>
        </TabsList>
      </Tabs>
    ),
  },
  {
    id: "context-menu",
    name: contextMenuDetail.name,
    description: contextMenuDetail.description,
    category: 'navigation',
    relatedComponents: ['popover'],
    preview: (
      <div className="flex items-center justify-center h-22">
        <ContextMenu>
          <ContextMenuTrigger className="px-4 py-2 rounded-lg bg-background-700 text-foreground-50 hover:bg-background-600 transition-colors text-sm cursor-context-menu">
            Right click
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem>Copy</ContextMenuItem>
            <ContextMenuItem>Paste</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </div>
    ),
  },
  {
    id: "switch",
    name: switchDetail.name,
    description: switchDetail.description,
    category: 'input',
    relatedComponents: ['checkbox', 'radio', 'label'],
    preview: (
      <div className="flex items-center gap-3">
        <Switch defaultChecked={false} />
        <Switch defaultChecked={true} />
      </div>
    ),
  },
  {
    id: "card",
    name: cardDetail.name,
    description: cardDetail.description,
    category: 'container',
    relatedComponents: ['modal'],
    preview: (
      <Card className="max-w-sm">
        <Card.Header>
          <h3 className="font-semibold text-foreground-100">Card Title</h3>
        </Card.Header>
        <Card.Body>
          <p className="text-foreground-300">Card content goes here</p>
        </Card.Body>
      </Card>
    ),
  },
  {
    id: "command-palette",
    name: commandPaletteDetail.name,
    description: commandPaletteDetail.description,
    category: 'action',
    relatedComponents: ['modal', 'input'],
    preview: (
      <div className="flex items-center justify-center h-22">
        <FaKeyboard className="w-9 h-9 text-accent-500" />
      </div>
    ),
  },
  {
    id: "confirmation",
    name: confirmationComponentDetail.name,
    description: confirmationComponentDetail.description,
    category: 'action',
    relatedComponents: ['modal', 'button', 'card'],
    preview: (
      <div className="flex items-center justify-center h-22">
        <FaShieldHalved className="w-9 h-9 text-accent-500" />
      </div>
    ),
  },
];

// Helper functions
export function getComponentsByCategory(category: ComponentCategory): ComponentMetadata[] {
  return componentRegistry.filter(c => c.category === category)
}

export function getRelatedComponents(id: string): ComponentMetadata[] {
  const component = componentRegistry.find(c => c.id === id)
  if (!component) return []
  return component.relatedComponents
    .map(id => componentRegistry.find(c => c.id === id))
    .filter(Boolean) as ComponentMetadata[]
}

const componentDetails: Record<string, ComponentDetail> = {
  button: buttonDetail,
  input: inputDetail,
  label: labelDetail,
  select: selectDetail,
  textarea: textareaDetail,
  checkbox: checkboxDetail,
  radio: radioDetail,
  badge: badgeDetail,
  tooltip: tooltipDetail,
  popover: popoverDetail,
  "form-wrapper": formWrapperDetail,
  toast: toastDetail,
  modal: modalDetail,
  slider: sliderDetail,
  tabs: tabsDetail,
  "context-menu": contextMenuDetail,
  switch: switchDetail,
  card: cardDetail,
  "command-palette": commandPaletteDetail,
  confirmation: confirmationComponentDetail,
};

export function getComponentById(id: string): ComponentDetail | undefined {
  return componentDetails[id];
}

export function getComponentMetadata(id: string): ComponentMetadata | undefined {
  return componentRegistry.find((component) => component.id === id);
}
