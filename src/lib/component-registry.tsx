import { Button } from "@/components/ui/button";
import { buttonDetail } from "./components-data/button";
import { ComponentDetail } from "@/types/component";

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
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
      </div>
    ),
  },
];

const componentDetails: Record<string, ComponentDetail> = {
  button: buttonDetail,
};

export function getComponentById(id: string): ComponentDetail | undefined {
  return componentDetails[id];
}

export function getComponentMetadata(id: string): ComponentMetadata | undefined {
  return componentRegistry.find((component) => component.id === id);
}
