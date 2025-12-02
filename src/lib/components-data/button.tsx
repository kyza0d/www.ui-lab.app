import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";
import { ComponentDetail } from "@/types/component";
import { ControlDef } from "@/components/component-configurator";

// Control definitions for the button configurator
const buttonControls: ControlDef[] = [
  {
    name: "variant",
    label: "Variant",
    type: "select",
    options: [
      { label: "Default", value: "default" },
      { label: "Secondary", value: "secondary" },
      { label: "Outline", value: "outline" },
      { label: "Ghost", value: "ghost" },
    ],
    defaultValue: "default",
  },
  {
    name: "size",
    label: "Size",
    type: "select",
    options: [
      { label: "Small", value: "sm" },
      { label: "Medium", value: "md" },
      { label: "Large", value: "lg" },
    ],
    defaultValue: "md",
  },
  {
    name: "disabled",
    label: "Disabled",
    type: "toggle",
    defaultValue: false,
  },
];

const buttonBasicCode = `import { Button } from "@/components/ui/button";

export function Example() {
  return <Button>Click me</Button>;
}`;

const buttonVariantsCode = `import { Button } from "@/components/ui/button";

export function Example() {
  return (
    <div className="flex gap-3">
      <Button variant="default">Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
    </div>
  );
}`;

const buttonSizesCode = `import { Button } from "@/components/ui/button";

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  );
}`;

const buttonDisabledCode = `import { Button } from "@/components/ui/button";

export function Example() {
  return (
    <div className="flex gap-3">
      <Button disabled>Disabled</Button>
      <Button variant="secondary" disabled>
        Disabled Secondary
      </Button>
    </div>
  );
}`;

const buttonLoadingCode = `import { Button } from "@/components/ui/button";

export function Example() {
  return (
    <Button disabled>
      Loading...
    </Button>
  );
}`;

const buttonWithIconCode = `import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";

export function Example() {
  return (
    <div className="flex gap-3">
      <Button>
        <Icon icon="fa7-solid:download" width={16} height={16} className="mr-2" />
        Download
      </Button>
      <Button variant="outline">
        <Icon icon="fa7-solid:trash" width={16} height={16} />
      </Button>
    </div>
  );
}`;

const buttonGroupCode = `import { Button } from "@/components/ui/button";

export function Example() {
  return (
    <div className="flex gap-0 rounded-lg border border-background-700 overflow-hidden">
      <Button variant="outline" className="rounded-none border-r">
        Previous
      </Button>
      <Button variant="outline" className="rounded-none">
        Next
      </Button>
    </div>
  );
}`;

const buttonFormCode = `import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";

export function Example() {
  return (
    <div className="flex gap-3">
      <Button type="submit">
        <Icon icon="fa7-solid:check" width={16} height={16} className="mr-2" />
        Submit Form
      </Button>
      <Button type="reset" variant="outline">
        Clear
      </Button>
    </div>
  );
}`;

const buttonIconOnlyCode = `import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";

export function Example() {
  return (
    <div className="flex gap-2">
      <Button size="sm">
        <Icon icon="fa7-solid:heart" width={16} height={16} />
      </Button>
      <Button size="sm" variant="secondary">
        <Icon icon="fa7-solid:star" width={16} height={16} />
      </Button>
      <Button size="sm" variant="outline">
        <Icon icon="fa7-solid:share" width={16} height={16} />
      </Button>
      <Button size="sm" variant="ghost">
        <Icon icon="fa7-solid:ellipsis" width={16} height={16} />
      </Button>
    </div>
  );
}`;

const buttonCtaCode = `import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";

export function Example() {
  return (
    <div className="space-y-3 max-w-md">
      <Button className="w-full">
        <Icon icon="fa7-solid:rocket" width={16} height={16} className="mr-2" />
        Get Started Now
      </Button>
      <Button variant="outline" className="w-full">
        Learn More
      </Button>
    </div>
  );
}`;

const buttonDestructiveCode = `import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";

export function Example() {
  return (
    <div className="flex gap-3">
      <Button className="bg-red-600 hover:bg-red-700 active:bg-red-900">
        <Icon icon="fa7-solid:trash" width={16} height={16} className="mr-2" />
        Delete Account
      </Button>
      <Button variant="outline" className="border-red-700/50 text-red-600 hover:bg-red-950/20">
        <Icon icon="fa7-solid:warning" width={16} height={16} className="mr-2" />
        Confirm Delete
      </Button>
    </div>
  );
}`;

const buttonCompactCode = `import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";

export function Example() {
  return (
    <div className="flex items-center gap-1">
      <Button size="sm" variant="ghost">
        <Icon icon="fa7-solid:minus" width={14} height={14} />
      </Button>
      <span className="px-3 py-1 bg-background-800 rounded text-sm">5</span>
      <Button size="sm" variant="ghost">
        <Icon icon="fa7-solid:plus" width={14} height={14} />
      </Button>
    </div>
  );
}`;

export const buttonDetail: ComponentDetail = {
  id: "button",
  name: "Button",
  description: "A versatile button component with multiple variants, sizes, and states. Perfect for user interactions and actions.",
  overview: (
    <div className="space-y-4 text-foreground-300">
      <p>
        The Button component is a fundamental building block for any user interface. It supports multiple variants for different use cases, multiple sizes for different contexts, and various states including disabled and loading states.
      </p>
      <p>
        Buttons use a clear visual hierarchy with the accent color for primary actions, ensuring users can easily identify the most important action on the page.
      </p>
    </div>
  ),

  examples: [
    {
      id: "basic",
      title: "Basic Button",
      description: "The simplest form of a button with the default variant and size.",
      code: buttonBasicCode,
      preview: <Button>Click me</Button>,
      controls: buttonControls,
      renderPreview: (props: any) => (
        <Button
          variant={props.variant as any}
          size={props.size as any}
          disabled={props.disabled}
        >
          Click me
        </Button>
      ),
    },
    {
      id: "variants",
      title: "Button Variants",
      description: "Buttons support four different variants for various semantic meanings.",
      code: buttonVariantsCode,
      preview: (
        <div className="flex flex-wrap gap-3">
          <Button variant="default">Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
        </div>
      ),
    },
    {
      id: "sizes",
      title: "Button Sizes",
      description: "Choose from three size options depending on the context.",
      code: buttonSizesCode,
      preview: (
        <div className="flex items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
      ),
    },
    {
      id: "disabled",
      title: "Disabled State",
      description: "Buttons can be disabled to prevent user interaction.",
      code: buttonDisabledCode,
      preview: (
        <div className="flex gap-3">
          <Button disabled>Disabled</Button>
          <Button variant="secondary" disabled>
            Disabled Secondary
          </Button>
        </div>
      ),
    },
    {
      id: "loading",
      title: "Loading State",
      description: "Use disabled state with loading text to indicate async operations.",
      code: buttonLoadingCode,
      preview: <Button disabled>Loading...</Button>,
    },
    {
      id: "with-icon",
      title: "With Icons",
      description: "Buttons can include icons for better visual communication.",
      code: buttonWithIconCode,
      preview: (
        <div className="flex gap-3">
          <Button>
            <Icon icon="fa7-solid:download" width={16} height={16} className="mr-2" />
            Download
          </Button>
          <Button variant="outline">
            <Icon icon="fa7-solid:trash" width={16} height={16} />
          </Button>
        </div>
      ),
    },
    {
      id: "group",
      title: "Button Groups",
      description: "Combine multiple buttons for grouped actions.",
      code: buttonGroupCode,
      preview: (
        <div className="flex gap-0 rounded-lg border border-background-700 overflow-hidden">
          <Button variant="outline" className="rounded-none border-r">
            Previous
          </Button>
          <Button variant="outline" className="rounded-none">
            Next
          </Button>
        </div>
      ),
    },
    {
      id: "form",
      title: "Form Actions",
      description: "Use buttons for form submission and reset actions.",
      code: buttonFormCode,
      preview: (
        <div className="flex gap-3">
          <Button type="submit">
            <Icon icon="fa7-solid:check" width={16} height={16} className="mr-2" />
            Submit Form
          </Button>
          <Button type="reset" variant="outline">
            Clear
          </Button>
        </div>
      ),
    },
    {
      id: "icon-only",
      title: "Icon-Only Buttons",
      description: "Use icons alone for compact button interfaces or toolbars.",
      code: buttonIconOnlyCode,
      preview: (
        <div className="flex gap-2">
          <Button size="sm">
            <Icon icon="fa7-solid:heart" width={16} height={16} />
          </Button>
          <Button size="sm" variant="secondary">
            <Icon icon="fa7-solid:star" width={16} height={16} />
          </Button>
          <Button size="sm" variant="outline">
            <Icon icon="fa7-solid:share" width={16} height={16} />
          </Button>
          <Button size="sm" variant="ghost">
            <Icon icon="fa7-solid:ellipsis" width={16} height={16} />
          </Button>
        </div>
      ),
    },
    {
      id: "cta",
      title: "Call-to-Action",
      description: "Full-width buttons for prominent call-to-action sections.",
      code: buttonCtaCode,
      preview: (
        <div className="space-y-3 max-w-md">
          <Button className="w-full">
            <Icon icon="fa7-solid:rocket" width={16} height={16} className="mr-2" />
            Get Started Now
          </Button>
          <Button variant="outline" className="w-full">
            Learn More
          </Button>
        </div>
      ),
    },
    {
      id: "destructive",
      title: "Destructive Actions",
      description: "Use red-colored buttons for dangerous operations like deletion.",
      code: buttonDestructiveCode,
      preview: (
        <div className="flex gap-3">
          <Button className="bg-red-600 hover:bg-red-700 active:bg-red-900">
            <Icon icon="fa7-solid:trash" width={16} height={16} className="mr-2" />
            Delete Account
          </Button>
          <Button variant="outline" className="border-red-700/50 text-red-600 hover:bg-red-950/20">
            <Icon icon="fa7-solid:warning" width={16} height={16} className="mr-2" />
            Confirm Delete
          </Button>
        </div>
      ),
    },
    {
      id: "compact",
      title: "Compact Controls",
      description: "Compact button controls for quantity selectors and similar patterns.",
      code: buttonCompactCode,
      preview: (
        <div className="flex items-center gap-1">
          <Button size="sm" variant="ghost">
            <Icon icon="fa7-solid:minus" width={14} height={14} />
          </Button>
          <span className="px-3 py-1 bg-background-800 rounded text-sm">5</span>
          <Button size="sm" variant="ghost">
            <Icon icon="fa7-solid:plus" width={14} height={14} />
          </Button>
        </div>
      ),
    },
  ],

  variants: [
    {
      id: "default",
      name: "Default",
      description: "Primary action button with accent background. Use for main call-to-actions.",
      code: buttonBasicCode,
      preview: <Button variant="default">Default Button</Button>,
    },
    {
      id: "secondary",
      name: "Secondary",
      description: "Secondary action button. Use for supplementary actions.",
      code: `<Button variant="secondary">Secondary</Button>`,
      preview: <Button variant="secondary">Secondary Button</Button>,
    },
    {
      id: "outline",
      name: "Outline",
      description: "Outlined button with border. Use for tertiary actions.",
      code: `<Button variant="outline">Outline Button</Button>`,
      preview: <Button variant="outline">Outline Button</Button>,
    },
    {
      id: "ghost",
      name: "Ghost",
      description: "Minimal ghost button. Use for low-priority actions.",
      code: `<Button variant="ghost">Ghost Button</Button>`,
      preview: <Button variant="ghost">Ghost Button</Button>,
    },
  ]
};
